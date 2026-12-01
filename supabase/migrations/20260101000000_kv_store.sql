-- Key-value table used by the edge function (supabase/functions/server).
create table if not exists public.kv_store_626492fc (
  key text not null primary key,
  value jsonb not null
);

-- Only the edge function (service role) reads or writes this table.
-- RLS with no policies blocks direct access with the public anon key.
alter table public.kv_store_626492fc enable row level security;
