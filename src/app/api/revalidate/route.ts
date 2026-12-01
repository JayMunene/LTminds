import { revalidatePath, revalidateTag } from "next/cache"
import { FUNCTION_URL, anonHeaders } from "@/lib/supabase"

// Called by the admin page after a save. Only a signed-in admin (verified against Supabase) can trigger it.
export async function POST(req: Request) {
  const token = req.headers.get("x-user-token")
  if (!token) return Response.json({ error: "Unauthorized" }, { status: 401 })
  const check = await fetch(`${FUNCTION_URL}/admin/whoami`, { headers: { ...anonHeaders, "x-user-token": token }, cache: "no-store" })
  if (!check.ok) return Response.json({ error: "Unauthorized" }, { status: 401 })
  revalidateTag("library", { expire: 0 })
  revalidatePath("/resources")
  return Response.json({ revalidated: true })
}
