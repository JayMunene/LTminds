import type { Metadata } from "next"
import Home from "@/views/Home"

export const metadata: Metadata = {
  title: { absolute: "LT Minds | Psychologist in Nairobi | Therapy, Coaching & Wellness" },
  description: "Evidence-based, compassionate therapy, coaching and corporate wellness from LT Minds, a psychology practice in Nairobi, Kenya, with online sessions for clients worldwide.",
  alternates: { canonical: "/" },
}

export default function Page() {
  return <Home />
}
