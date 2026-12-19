// Client work page (/clients, src/app/clients/page.tsx) and the home page
// teaser (src/components/sections/ClientWebsites.tsx). Rule (DECISIONS.md,
// 2026-12-19): only recent client sites that are live now. FishTech
// Consultancy is a client like the others. Steadyhands is left out on purpose. To add a client (next:
// Dynamic Restaurants), add one entry here plus a desktop and a phone
// screenshot in public/images/<client>/ taken read only from the live site
// (or its own code when the proxy blocks the live site). Same copy rules as
// the rest of the site: no em-dashes, no prices, no counts, no figures.

import type { StatusKey } from "@/lib/siteStatus";

export type ClientSite = {
  name: string;
  /** Short mono line under the name: what the business is, and where. */
  kind: string;
  /** One plain sentence, at most about 20 words. */
  summary: string;
  url: string;
  /** Domain shown in the browser frame. */
  domain: string;
  /** 2000 x 1250 JPEG of the home page (1440 px capture). */
  desktop: string;
  /** Phone home page (390 px capture). */
  phone: string;
  /** Background behind the screenshots, in the client's own colour. */
  backdrop: string;
  /** Up to three tags. */
  tags: string[];
  /** Case study on this site, where one exists. */
  caseStudy?: string;
  /** Key in src/lib/siteStatus.ts, where the site is already checked. */
  statusKey?: StatusKey;
};

export const CLIENT_SITES: ClientSite[] = [
  {
    // Facts: CLAUDE.md, Projects to Showcase 6.
    name: "The Endoscopy Suite",
    kind: "Surgical practice · Harare",
    summary:
      "Website for Dr E.G. Muguti's endoscopy and surgery practice, with booking requests confirmed on WhatsApp.",
    url: "https://www.endoscopysuite.co.zw",
    domain: "endoscopysuite.co.zw",
    desktop: "/images/endoscopy-suite/es-home-desktop.jpg",
    phone: "/images/endoscopy-suite/es-home-phone.jpg",
    backdrop:
      "bg-[radial-gradient(120%_90%_at_15%_0%,#16376F_0%,#0B2148_45%,#061430_100%)]",
    tags: ["Next.js", "TypeScript", "Cloudflare Pages"],
    caseStudy: "/projects/endoscopy-suite",
    statusKey: "endoscopy",
  },
  {
    // Facts: CLAUDE.md, Projects to Showcase 7.
    name: "Health & Longevity",
    kind: "Health platform · Harare",
    summary:
      "Platform for Dr Misheck Ruwende: Paynow membership, video consults, paid articles and nurse aides.",
    url: "https://www.healthandlongevity.co.zw",
    domain: "healthandlongevity.co.zw",
    desktop: "/images/health-longevity/hl-home-desktop.jpg",
    phone: "/images/health-longevity/hl-home-phone.jpg",
    backdrop:
      "bg-[radial-gradient(120%_90%_at_15%_0%,#0A5FA3_0%,#014A81_45%,#013761_100%)]",
    tags: ["Astro", "Cloudflare Workers", "Paynow"],
    caseStudy: "/projects/health-and-longevity",
    statusKey: "healthAndLongevity",
  },
  {
    // Facts: github.com/DACDaniels/tichtrux CLAUDE.md (live at
    // www.tichtrux.co.zw since 12 Dec 2026) and the live home page,
    // read 2026-12-19. Screenshots from that repo's own build of main.
    name: "Tichtrux",
    kind: "Structural engineers · Harare",
    summary:
      "Website for a Harare steel and tower engineering firm: their work by service, and WhatsApp on every page.",
    url: "https://www.tichtrux.co.zw",
    domain: "tichtrux.co.zw",
    desktop: "/images/tichtrux/tt-home-desktop.jpg",
    phone: "/images/tichtrux/tt-home-phone.jpg",
    backdrop:
      "bg-[radial-gradient(120%_90%_at_15%_0%,#24245A_0%,#14143A_45%,#0A0A22_100%)]",
    tags: ["Astro", "GSAP", "Cloudflare Pages"],
    caseStudy: "/projects/tichtrux",
    statusKey: "tichtrux",
  },
  {
    // Facts: CLAUDE.md, Projects to Showcase 3.
    name: "FishTech Consultancy",
    kind: "Fish farming services · Zimbabwe",
    summary:
      "Website with live prices from one price list and a pond calculator that sends a quote request to WhatsApp.",
    url: "https://www.fishtech.co.zw",
    domain: "fishtech.co.zw",
    desktop: "/images/fishtech-consultancy/ft-home-desktop.jpg",
    phone: "/images/fishtech-consultancy/ft-home-phone.jpg",
    backdrop:
      "bg-[radial-gradient(120%_90%_at_15%_0%,#0A3654_0%,#052740_45%,#021728_100%)]",
    tags: ["Astro", "TypeScript", "GSAP"],
    caseStudy: "/projects/fishtech-consultancy",
    statusKey: "fishtech",
  },
];
