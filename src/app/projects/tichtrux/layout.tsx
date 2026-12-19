import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { caseStudySchema } from "@/lib/projectSchema";

const TITLE = "Tichtrux";
const DESCRIPTION =
  "Project: the website for Tichtrux, mechanical and structural engineers in Harare. Services with every job named, a wall of their own work, WhatsApp on every page. Astro, TypeScript and GSAP on Cloudflare Pages.";
const SHARE_TITLE = `${TITLE} · Daniel Chadambuka`;

// The root layout adds " · Daniel Chadambuka" to the title, so the title
// here is the page name only. Canonical and Open Graph values are set here,
// or the page inherits the home page's and Google treats it as a copy.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/projects/tichtrux",
  },
  openGraph: {
    title: SHARE_TITLE,
    description: DESCRIPTION,
    type: "article",
    locale: "en_US",
    url: "/projects/tichtrux",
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

export default function TichtruxLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema("tichtrux")),
        }}
      />
      {children}
    </>
  );
}
