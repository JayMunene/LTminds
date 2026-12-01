import type { Metadata } from "next"
import About from "@/views/About"

export const metadata: Metadata = {
  title: { absolute: "About LT Minds | Lisa Tiampati, Psychologist in Nairobi" },
  description: "Meet Lisa Tiampati, Founder and Lead Psychologist at LT Minds in Nairobi. Registered with the Counsellors and Psychologists Board (Kenya). CBT, MBCT and person-centred care.",
  alternates: { canonical: "/about" },
}

export default function Page() {
  return <About />
}
