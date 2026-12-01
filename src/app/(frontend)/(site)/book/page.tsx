import type { Metadata } from "next"
import { Suspense } from "react"
import Book from "@/views/Book"

export const metadata: Metadata = {
  title: { absolute: "Book a Consultation | LT Minds Nairobi" },
  description: "Book a therapy or coaching consultation with LT Minds in Nairobi or online via Google Meet. Sessions run 50 to 60 minutes, Tuesday to Friday.",
  alternates: { canonical: "/book" },
}

export default function Page() {
  return (
    <Suspense>
      <Book />
    </Suspense>
  )
}
