import type { Metadata } from "next"
import Legal from "@/views/Legal"

export const metadata: Metadata = {
  title: "Confidentiality | LT Minds",
  description: "How LT Minds treats what you share with us.",
  alternates: { canonical: "/confidentiality" },
}

export default function Page() {
  return <Legal doc="confidentiality" />
}
