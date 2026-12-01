import type { NextConfig } from "next"

// Only used by the Figma Make preview; ignored elsewhere.
const makePreviewHost = (() => {
  try {
    return process.env.FIGMA_PUBLIC_URL ? new URL(process.env.FIGMA_PUBLIC_URL).hostname : undefined
  } catch {
    return undefined
  }
})()

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  allowedDevOrigins: makePreviewHost ? [makePreviewHost] : [],
}

export default nextConfig
