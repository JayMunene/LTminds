import { FUNCTION_URL, anonHeaders, supabase } from "@/lib/supabase";
import type { RawArticle, RawDownload, RawEngagement, RawVideo } from "@/lib/library";

export class ApiError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

export async function accessToken() {
  return (await supabase().auth.getSession()).data.session?.access_token ?? "";
}

export async function call<T = unknown>(path: string, opts: { method?: string; body?: unknown; form?: FormData } = {}): Promise<T> {
  const headers: Record<string, string> = { ...anonHeaders, "x-user-token": await accessToken() };
  if (opts.body) headers["Content-Type"] = "application/json";
  const res = await fetch(`${FUNCTION_URL}${path}`, { method: opts.method ?? "GET", headers, body: opts.form ?? (opts.body ? JSON.stringify(opts.body) : undefined) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError((data as { error?: string }).error || "Something went wrong. Please try again.", res.status);
  return data as T;
}

export const getAdminLibrary = () => call<{ videos: RawVideo[]; engagements: RawEngagement[]; articles: RawArticle[]; downloads: RawDownload[] }>("/admin/library");

/** Tells the website to refresh its cached Resources page right away. */
export async function refreshSite() {
  try {
    await fetch("/api/revalidate", { method: "POST", headers: { "x-user-token": await accessToken() } });
  } catch { /* the page also refreshes itself every minute */ }
}
