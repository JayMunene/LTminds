import type { Metadata } from "next"
import AdminApp from "@/components/admin/AdminApp"

export const metadata: Metadata = { title: "Admin | LT Minds", robots: { index: false, follow: false } }

export default function Page() {
  return <AdminApp />
}
