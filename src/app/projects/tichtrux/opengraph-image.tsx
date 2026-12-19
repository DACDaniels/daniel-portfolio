import { OG_SIZE, OgPhone, caseStudyOgImage } from "@/lib/caseStudyOgImage";

export const runtime = "nodejs";
export const alt = "Tichtrux · Project";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return caseStudyOgImage({
    eyebrow: "// project",
    badge: "Live",
    titleLines: ["Tichtrux."],
    blurb:
      "Website for mechanical and structural engineers in Harare: services with every job named, a wall of their own work, WhatsApp on every page.",
    footNote: "tichtrux.co.zw",
    panelBackground: "linear-gradient(145deg, #24245A 0%, #14143A 55%, #0A0A22 100%)",
    panel: (
      <OgPhone>
        <div style={{ display: "flex", height: "110px", borderRadius: "14px", background: "rgba(255,255,255,0.14)" }} />
        <div style={{ display: "flex", gap: "8px" }}>
          <div style={{ display: "flex", flex: 1, height: "56px", borderRadius: "8px", background: "rgba(255,255,255,0.12)" }} />
          <div style={{ display: "flex", flex: 1, height: "56px", borderRadius: "8px", background: "rgba(255,255,255,0.12)" }} />
        </div>
        <div style={{ display: "flex", height: "48px", borderRadius: "24px", background: "#FFD400" }} />
      </OgPhone>
    ),
  });
}
