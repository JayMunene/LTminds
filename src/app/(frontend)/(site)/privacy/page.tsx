import type { Metadata } from "next"
import Legal from "@/views/Legal"

export const metadata: Metadata = {
  title: "Privacy Policy | LT Minds",
  description: "How LT Minds handles the details you share when you enquire or book.",
  alternates: { canonical: "/privacy" },
}

export default function Page() {
  return <Legal doc="privacy" />
}
