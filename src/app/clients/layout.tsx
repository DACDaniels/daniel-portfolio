import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const TITLE = "Work for businesses";
const DESCRIPTION =
  "Websites and systems Daniel Chadambuka built for businesses in Zimbabwe, all live: The Endoscopy Suite, Health & Longevity, Tichtrux, FishTech Consultancy, and the FishTech Sales Agent & Ops.";
const SHARE_TITLE = `${TITLE} · Daniel Chadambuka`;

// The root layout adds " · Daniel Chadambuka" to the title. Canonical and
// Open Graph are set here so the page is not read as a copy of the home page.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/clients" },
  openGraph: {
    title: SHARE_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
    url: "/clients",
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

export default function ClientsLayout({ children }: { children: ReactNode }) {
  return children;
}
