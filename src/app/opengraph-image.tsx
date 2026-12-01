import { ImageResponse } from "next/og"

export const alt = "LT Minds | Renewing Your Mind, Transforming Your Life"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#2f4a3a", color: "#f7f3ec", padding: 72 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, letterSpacing: 10, color: "#d9b77e" }}>LT MINDS</div>
          <div style={{ marginTop: 6, fontSize: 18, letterSpacing: 6, color: "#f7f3ecb3" }}>LEADING IN TRANSFORMING MINDS</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 86, lineHeight: 1.05, fontFamily: "Georgia, serif" }}>
          <div>Renewing Your Mind,</div>
          <div style={{ color: "#d9b77e", fontStyle: "italic" }}>Transforming Your Life.</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#f7f3ecb3" }}>Psychologist in Nairobi · Therapy · Coaching · Online worldwide</div>
      </div>
    ),
    size,
  )
}
