const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")).replace(/\/$/, "")
/** Search engines stay locked out until NEXT_PUBLIC_ALLOW_INDEXING=true (the brief asks to keep the site hidden until approved). */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true"
export const ROUTES = ["/", "/about", "/specialties", "/clinicians", "/resources", "/book", "/privacy", "/terms", "/disclaimer", "/confidentiality"]
