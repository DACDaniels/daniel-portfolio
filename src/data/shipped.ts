// "Recently shipped" card in About. Newest first; shows the first five.
// Rule (DECISIONS.md, 2026-12-19 round 3): only systems that went live or
// changed in a big way. Never portfolio updates. Each date is checked against its
// source; the source is noted beside the entry. Same copy rules as the site.

export type ShippedEntry = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** One plain line. No counts, prices or dollar figures. */
  text: string;
  href?: string;
};

export const SHIPPED: ShippedEntry[] = [
  {
    // github.com/DACDaniels/tichtrux CLAUDE.md: live at www.tichtrux.co.zw since 12 Dec 2026.
    date: "2026-12-12",
    text: "Tichtrux live: website for mechanical and structural engineers in Harare.",
    href: "/projects/tichtrux",
  },
  {
    // blueacre-ops docs/DECISIONS.md, 2026-10-30.
    date: "2026-10-30",
    text: "FishTech Sales Agent rebuilt: every reply checked before a customer sees it.",
    href: "/projects/fishtech-sales-agent",
  },
  {
    // ruwende-platform DECISIONS.md, D-298 and D-306 (go-live 2026-10-17).
    date: "2026-10-17",
    text: "Health & Longevity live: memberships, consults and lessons for a Harare doctor.",
    href: "/projects/health-and-longevity",
  },
  {
    // blueacre-ops CLAUDE.md, "2026-10-09: fishtech.co.zw rebuilt and live".
    date: "2026-10-09",
    text: "fishtech.co.zw rebuilt and live, with a pond calculator and one price list.",
    href: "https://www.fishtech.co.zw",
  },
  {
    // endoscopy-suite DECISIONS.md, D35 (9 Oct 2026).
    date: "2026-10-09",
    text: "The Endoscopy Suite live: a surgical practice in Belvedere, Harare.",
    href: "https://www.endoscopysuite.co.zw",
  },
];

export const SHIPPED_SHOWN = 5;
