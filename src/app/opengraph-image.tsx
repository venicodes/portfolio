import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 80% 20%, #3b2a7a 0%, #101629 45%, #080B16 100%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#22D3EE" }}>PORTFOLIO</div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 24 }}>{siteConfig.name}</div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            marginTop: 16,
            backgroundImage: "linear-gradient(90deg, #8B5CF6, #3B82F6, #22D3EE)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {siteConfig.title}
        </div>
        <div style={{ display: "flex", fontSize: 26, marginTop: 40, color: "#94A3B8" }}>
          PHP · React · Node.js · AI applications
        </div>
      </div>
    ),
    size,
  );
}
