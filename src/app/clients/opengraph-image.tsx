import { OG_SIZE, caseStudyOgImage } from "@/lib/caseStudyOgImage";
import { CLIENT_SITES } from "@/data/clientSites";

export const runtime = "nodejs";
export const alt = "Work for businesses · Daniel Chadambuka";
export const size = OG_SIZE;
export const contentType = "image/png";

const NAMES = [...CLIENT_SITES.map((c) => c.name), "FishTech Sales Agent & Ops"];

export default async function OpengraphImage() {
  return caseStudyOgImage({
    eyebrow: "// client work",
    badge: "Live",
    titleLines: ["Work for", "businesses."],
    blurb: "Websites and a WhatsApp sales system, built for businesses in Zimbabwe and live today.",
    footNote: "dev.danielchadambuka.com/clients",
    panelBackground: "linear-gradient(160deg, #0d1f1c 0%, #0b1513 55%, #080808 100%)",
    panel: (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
        {NAMES.map((name) => (
          <div
            key={name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "13px 18px",
              borderRadius: "16px",
              border: "1px solid rgba(0,229,192,0.3)",
              background: "rgba(0,229,192,0.06)",
              fontSize: "19px",
              fontWeight: 600,
              color: "#ffffff",
            }}
          >
            <span style={{ display: "flex", width: "8px", height: "8px", borderRadius: "999px", background: "#00E5C0" }} />
            {name}
          </div>
        ))}
      </div>
    ),
  });
}
