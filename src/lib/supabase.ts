import { createClient } from "@supabase/supabase-js"

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "")
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to connect Supabase.")
}

const supabaseUrl = url
const supabaseAnonKey = anonKey

export const FUNCTION_URL = `${supabaseUrl}/functions/v1/make-server-626492fc`
export const anonHeaders = { apikey: supabaseAnonKey }

let client: ReturnType<typeof createClient> | null = null
/** Browser-side Supabase client (used only for admin sign-in and session handling). */
export function supabase() {
  client ??= createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true } })
  return client
}
