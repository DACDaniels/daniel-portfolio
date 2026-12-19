import type { StatusKey } from "@/lib/siteStatus";

export type LiveSystem = {
  name: string;
  /** One plain line on what it is. */
  what: string;
  /** Where a visitor sees it: the live site, or the case study when the system is private. */
  href: string;
  external: boolean;
  /** The project page on this site. */
  caseStudy: string;
  /** Shown on the Live right now board, e.g. the address. */
  where: string;
  /** Short name for the hero's live strip. */
  short: string;
};

// Keyed by the live-status targets (src/lib/siteStatus.ts), so a new live
// system does not type-check until it is listed here too. Used by /hire
// and the home page's Live right now board.
export const LIVE_BY_KEY: Record<StatusKey, LiveSystem> = {
  healthAndLongevity: { name: "Health & Longevity", what: "Health platform for a Harare doctor", href: "https://www.healthandlongevity.co.zw", external: true, caseStudy: "/projects/health-and-longevity", where: "healthandlongevity.co.zw", short: "Health & Longevity" },
  endoscopy: { name: "The Endoscopy Suite", what: "Website for a surgical practice", href: "https://www.endoscopysuite.co.zw", external: true, caseStudy: "/projects/endoscopy-suite", where: "endoscopysuite.co.zw", short: "The Endoscopy Suite" },
  ops: { name: "FishTech Sales Agent & Ops", what: "AI sales assistant with an operations dashboard", href: "/projects/fishtech-sales-agent", external: false, caseStudy: "/projects/fishtech-sales-agent", where: "WhatsApp + ops dashboard", short: "FishTech Sales Agent" },
  fishtech: { name: "fishtech.co.zw", what: "Fish farming services website with a pond calculator", href: "https://www.fishtech.co.zw", external: true, caseStudy: "/projects/fishtech-consultancy", where: "fishtech.co.zw", short: "fishtech.co.zw" },
  tichtrux: { name: "Tichtrux", what: "Website for structural engineers", href: "https://www.tichtrux.co.zw", external: true, caseStudy: "/projects/tichtrux", where: "tichtrux.co.zw", short: "Tichtrux" },
  steadyhands: { name: "Steadyhands Catering", what: "Ordering with Paynow payments", href: "https://steadyhandscatering.com", external: true, caseStudy: "/projects/steadyhands", where: "steadyhandscatering.com", short: "Steadyhands" },
};

export const LIVE_SYSTEMS = (Object.keys(LIVE_BY_KEY) as StatusKey[]).map((status) => ({
  ...LIVE_BY_KEY[status],
  status,
}));
