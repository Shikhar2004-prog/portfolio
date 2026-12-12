import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.fullName} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0a0a0c", color: "#f4f4f6", backgroundImage: "radial-gradient(circle at 80% 0%, rgba(124,140,255,0.28), transparent 55%)" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#8b9bff", letterSpacing: 4, textTransform: "uppercase" }}>{site.affiliation}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>Building Intelligent Systems.</div>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05, color: "#8b9bff" }}>Advancing AI Research.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a1a1ac" }}>{site.fullName} · OCR · Graph Neural Networks · Multimodal AI</div>
      </div>
    ),
    size
  );
}

export const dynamic = "force-static";
