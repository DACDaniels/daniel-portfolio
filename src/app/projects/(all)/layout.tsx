import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const TITLE = "All projects";
const DESCRIPTION =
  "Every project Daniel Chadambuka has built: client websites and systems, edge AI and hardware, and this portfolio. Filter by client systems, products and hardware, automation and AI, or websites.";
const SHARE_TITLE = `${TITLE} · Daniel Chadambuka`;

// The root layout adds " · Daniel Chadambuka" to the title. Canonical and
// Open Graph are set here so the page is not read as a copy of the home page.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/projects" },
  openGraph: {
    title: SHARE_TITLE,
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
    url: "/projects",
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

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
