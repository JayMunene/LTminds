import type { NextConfig } from "next"

// Only used by the Figma Make preview; ignored elsewhere.
const makePreviewHost = (() => {
  try {
    return process.env.FIGMA_PUBLIC_URL ? new URL(process.env.FIGMA_PUBLIC_URL).hostname : undefined
  } catch {
    return undefined
  }
})()

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://gkdhmwqbbljdomhxdjit.supabase.co https://i.ytimg.com",
  "font-src 'self' data:",
  "connect-src 'self' https://gkdhmwqbbljdomhxdjit.supabase.co wss://gkdhmwqbbljdomhxdjit.supabase.co",
  "frame-src https://www.google.com https://www.youtube-nocookie.com https://player.vimeo.com",
  "media-src 'self' blob: https:",
  "upgrade-insecure-requests",
].join("; ")

const nextConfig: NextConfig = {
  output: "standalone",
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
      ],
    }];
  },
  images: {
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  allowedDevOrigins: makePreviewHost ? [makePreviewHost] : [],
}

export default nextConfig
