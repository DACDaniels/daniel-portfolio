import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const TITLE = "Personal projects";
const DESCRIPTION =
  "Products Daniel Chadambuka is building for real-world impact: the FishTech Precision Feeding System, a computer-vision feeding system for pond fish farming, the FishTech Feeder, a solar automatic feeder, and this portfolio.";
const SHARE_TITLE = `${TITLE} · Daniel Chadambuka`;

// The root layout adds " · Daniel Chadambuka" to the title. Canonical and
// Open Graph are set here so the page is not read as a copy of the home page.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/personal" },
  openGraph: {
    title: SHARE_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
    url: "/personal",
    siteName: "Daniel Chadambuka",
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "var(--bg-primary)",
};

export default function PersonalLayout({ children }: { children: ReactNode }) {
  return children;
}
