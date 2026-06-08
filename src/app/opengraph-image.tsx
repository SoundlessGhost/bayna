import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share image (text-based for reliable rendering).
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 800, color: "#f5640a", letterSpacing: -2 }}>
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 16, fontSize: 36, color: "#1b1b1f" }}>
          {siteConfig.tagline}
        </div>
        <div
          style={{
            marginTop: 30,
            padding: "12px 26px",
            borderRadius: 999,
            background: "#f5640a",
            color: "#ffffff",
            fontSize: 26,
          }}
        >
          Cash on Delivery · Bangladesh
        </div>
      </div>
    ),
    { ...size },
  );
}
