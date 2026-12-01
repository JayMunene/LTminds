import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2f4a3a" }}>
        <svg width="130" height="130" viewBox="0 0 40 40" fill="none" stroke="#d9b77e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 36V21M20 21c-7 0-12-4-12-12 8 0 12 4 12 12zM20 25c5 0 9-3 9-9-6 0-9 3-9 9z" />
        </svg>
      </div>
    ),
    size,
  )
}
