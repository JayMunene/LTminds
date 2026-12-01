import type { Metadata } from "next"
import { Clinicians } from "@/views/Specialties"

export const metadata: Metadata = {
  title: { absolute: "Our Clinicians | LT Minds Nairobi" },
  description: "Meet the licensed clinicians at LT Minds and book a free 15-minute intro call, in person in Nairobi or via Google Meet.",
  alternates: { canonical: "/clinicians" },
}

export default function Page() {
  return <Clinicians />
}
