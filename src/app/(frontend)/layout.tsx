import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site"
import "./styles.css"

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" })
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" })

const title = "LT Minds | Psychology & Mental Wellness"
const description = "Evidence-based, compassionate psychological care, coaching, training and speaking in Nairobi and online."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  robots: ALLOW_INDEXING ? { index: true, follow: true } : { index: false, follow: false },
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "LT Minds", locale: "en_KE" },
  twitter: { card: "summary_large_image", title, description },
}

export const viewport: Viewport = { themeColor: "#2f4a3a", viewportFit: "cover" }

const localBusiness = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  name: "LT Minds",
  legalName: "Leading in Transforming Minds Limited",
  description,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  telephone: "+254739441550",
  email: "lisa@ltminds.com",
  slogan: "Renewing Your Mind, Transforming Your Life.",
  address: { "@type": "PostalAddress", streetAddress: "9 Park Square Mall, Ridgeways, off Kiambu Road, First Floor, Office F8", addressLocality: "Nairobi", addressCountry: "KE" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }],
  areaServed: ["Nairobi", "Kenya", "Online worldwide"],
  founder: { "@type": "Person", name: "Lisa Tiampati", jobTitle: "Founder & Lead Psychologist" },
  sameAs: ["https://instagram.com/lisathepsychologist", "https://tiktok.com/@lisathepsychologist", "https://facebook.com/people/Lisa-the-Psychologist/61571708071124/", "https://linkedin.com/in/lisa-tiampati-86280a23a"],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      </body>
    </html>
  )
}
