create table if not exists public.admin_setup_guard (
  id smallint primary key check (id = 1),
  window_started_at timestamptz not null default clock_timestamp(),
  failed_attempts integer not null default 0 check (failed_attempts >= 0),
  lock_expires_at timestamptz,
  completed_at timestamptz,
  updated_at timestamptz not null default clock_timestamp()
);

alter table public.admin_setup_guard enable row level security;
revoke all on table public.admin_setup_guard from public, anon, authenticated;
grant select, insert, update, delete on table public.admin_setup_guard to service_role;

insert into public.admin_setup_guard (id, completed_at)
values (
  1,
  case
    when exists (select 1 from public.kv_store_626492fc where key = 'admin:created')
      then clock_timestamp()
    else null
  end
)
on conflict (id) do nothing;

create or replace function public.claim_admin_setup_attempt(p_code_valid boolean)
returns table (decision text, retry_after_seconds integer)
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_guard public.admin_setup_guard%rowtype;
  v_now timestamptz := clock_timestamp();
  v_window constant interval := interval '15 minutes';
  v_max_attempts constant integer := 10;
  v_retry_after integer;
begin
  insert into public.admin_setup_guard (id) values (1) on conflict (id) do nothing;
  select * into v_guard from public.admin_setup_guard where id = 1 for update;

  if v_guard.completed_at is not null then
    return query select 'completed'::text, 0;
    return;
  end if;

  if v_guard.window_started_at <= v_now - v_window then
    update public.admin_setup_guard
      set window_started_at = v_now, failed_attempts = 0, updated_at = v_now
      where id = 1
      returning * into v_guard;
  end if;

  if v_guard.failed_attempts >= v_max_attempts then
    v_retry_after := greatest(1, ceil(extract(epoch from (v_guard.window_started_at + v_window - v_now)))::integer);
    return query select 'rate_limited'::text, v_retry_after;
    return;
  end if;

  if v_guard.lock_expires_at > v_now then
    v_retry_after := greatest(1, ceil(extract(epoch from (v_guard.lock_expires_at - v_now)))::integer);
    return query select 'in_progress'::text, v_retry_after;
    return;
  end if;

  if p_code_valid is not true then
    update public.admin_setup_guard
      set failed_attempts = failed_attempts + 1, updated_at = v_now
      where id = 1
      returning * into v_guard;

    if v_guard.failed_attempts >= v_max_attempts then
      v_retry_after := greatest(1, ceil(extract(epoch from (v_guard.window_started_at + v_window - v_now)))::integer);
      return query select 'rate_limited'::text, v_retry_after;
    else
      return query select 'invalid_code'::text, 0;
    end if;
    return;
  end if;

  update public.admin_setup_guard
    set lock_expires_at = v_now + interval '2 minutes', updated_at = v_now
    where id = 1;
  return query select 'claimed'::text, 0;
end;
$$;

revoke all on function public.claim_admin_setup_attempt(boolean) from public, anon, authenticated;
grant execute on function public.claim_admin_setup_attempt(boolean) to service_role;

create or replace function public.finish_admin_setup_attempt(p_completed boolean)
returns void
language sql
security definer
set search_path = pg_catalog, public
as $$
  update public.admin_setup_guard
  set completed_at = case
        when p_completed is true then coalesce(completed_at, clock_timestamp())
        else completed_at
      end,
      lock_expires_at = null,
      updated_at = clock_timestamp()
  where id = 1;
$$;

revoke all on function public.finish_admin_setup_attempt(boolean) from public, anon, authenticated;
grant execute on function public.finish_admin_setup_attempt(boolean) to service_role;
