import type { Metadata } from "next"
import Legal from "@/views/Legal"

export const metadata: Metadata = {
  title: "Terms of Use | LT Minds",
  description: "Session policies, cancellations and how appointments are confirmed at LT Minds.",
  alternates: { canonical: "/terms" },
}

export default function Page() {
  return <Legal doc="terms" />
}
