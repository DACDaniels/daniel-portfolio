import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_SIZE, caseStudyOgImage } from "@/lib/caseStudyOgImage";

export const runtime = "nodejs";
export const alt = "Personal projects · Daniel Chadambuka";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/images/iris/iris-hero.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return caseStudyOgImage({
    eyebrow: "// personal projects",
    badge: "Daniel Chadambuka",
    titleLines: ["Personal", "projects."],
    blurb: "Products I am building for real-world impact: the FishTech Precision Feeding System, the FishTech Feeder and this portfolio.",
    footNote: "dev.danielchadambuka.com/personal",
    panelBackground: "#0d0d0d",
    panel: (
      <img src={src} alt="" width={264} height={460} style={{ objectFit: "cover", borderRadius: "20px", width: "264px", height: "460px" }} />
    ),
  });
}
