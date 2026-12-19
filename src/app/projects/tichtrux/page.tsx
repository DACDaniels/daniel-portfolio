"use client";

import { ProjectPage } from "@/components/ui/ProjectPage";
import { SiteShowcase } from "@/components/ui/ClientSiteCard";
import { CLIENT_SITES } from "@/data/clientSites";

const TICHTRUX = CLIENT_SITES.find((c) => c.name === "Tichtrux")!;

// Sources: github.com/DACDaniels/tichtrux (CLAUDE.md and src/content/site.ts),
// read only on 19 December 2026; live at www.tichtrux.co.zw since 12 December
// 2026. Screens come from that repository's own build of main, because this
// build machine cannot reach the live site. Short page, like Steadyhands.
export default function TichtruxPage() {
  return (
    <ProjectPage
      status="live"
      eyebrow="// project · client work"
      statusNote="tichtrux.co.zw"
      title="Tichtrux"
      lead="Website for Tichtrux, mechanical and structural engineers in Harare. They make steel in their workshop and put it up on site: structures, telecom towers, fencing and frames."
      facts={[
        { k: "Client", v: "Tichtrux, Harare" },
        { k: "Type", v: "Business website" },
        { k: "Status", v: "Live" },
      ]}
      links={[{ label: "View Live", href: "https://www.tichtrux.co.zw" }]}
      hero={<SiteShowcase site={TICHTRUX} large />}
      heroCaption="Screens from the site's own build of main."
      whatItIs={
        <p>
          An engineering firm wins work by showing what it has built. The site leads with that: what Tichtrux does, a
          wall of real photos of their own jobs, and a quick way to send drawings or a description on WhatsApp. It has
          five pages: Home, Services, Our work, About and Contact.
        </p>
      }
      whatItDoes={[
        {
          title: "Four services, every job named",
          body: "Structural engineering, telecommunications, steel fabrication and project support, each with the jobs done under it.",
        },
        {
          title: "Their own work, large",
          body: "Our work is a wall of real photos from their sites and workshop. Tap one to see it larger.",
        },
        {
          title: "WhatsApp on every page",
          body: "A round WhatsApp button on every page, placed so it never covers words or links.",
        },
        {
          title: "Raise the tower",
          body: "On the home page a tower draws itself once, about two and a half seconds, then stays still.",
        },
      ]}
      stack={[
        { label: "Front end", items: ["Astro", "TypeScript", "GSAP"] },
        { label: "Checks", items: ["Vitest", "Playwright", "Lighthouse"] },
        { label: "Hosting", items: ["Cloudflare Pages"] },
      ]}
      screens={{
        note: "From the site's own build of main, matching the live site. Tap a screen to open it.",
        items: [
          { kind: "image", wide: true, src: "/images/tichtrux/tt-home-desktop.jpg", alt: "Tichtrux home page on a laptop" },
          { kind: "image", src: "/images/tichtrux/tt-home-phone.jpg", focus: "top", alt: "Tichtrux home page on a phone" },
          { kind: "image", src: "/images/tichtrux/tt-services-phone.jpg", focus: "top", alt: "Tichtrux services page on a phone, starting with structural engineering" },
          { kind: "image", src: "/images/tichtrux/tt-work-phone.jpg", focus: "top", alt: "Tichtrux Our work page on a phone: photos of their own steelwork" },
          { kind: "image", src: "/images/tichtrux/tt-about-phone.jpg", focus: "top", alt: "Tichtrux About page on a phone, with the team on site" },
        ],
      }}
      cta={{
        eyebrow: "// similar problem? let's talk",
        title: "Need a site that shows your work and brings in enquiries?",
        body: "Real photos, clear services and WhatsApp one tap away. The same approach fits builders, engineers and workshops.",
      }}
    />
  );
}
