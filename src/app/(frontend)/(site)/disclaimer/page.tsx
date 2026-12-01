import type { Metadata } from "next"
import Legal from "@/views/Legal"

export const metadata: Metadata = {
  title: "Disclaimer & Crisis Support | LT Minds",
  description: "Important notice and crisis contacts. LT Minds is not an emergency service.",
  alternates: { canonical: "/disclaimer" },
}

export default function Page() {
  return <Legal doc="disclaimer" />
}
