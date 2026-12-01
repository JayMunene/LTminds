import type { Metadata } from "next"
import { Specialties } from "@/views/Specialties"

export const metadata: Metadata = {
  title: { absolute: "Specialties & Therapist Directory | LT Minds Nairobi" },
  description: "Browse specialties and find the right clinician at LT Minds: anxiety, trauma, relationships, burnout and youth support, in person in Nairobi or online.",
  alternates: { canonical: "/specialties" },
}

export default function Page() {
  return <Specialties />
}
