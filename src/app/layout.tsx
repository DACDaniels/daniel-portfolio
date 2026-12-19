import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ExtensionErrorSuppressor from "@/components/ExtensionErrorSuppressor";
import { CommandPaletteLauncher } from "@/components/ui/CommandPaletteLauncher";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

// Self-hosted from @fontsource packages (latin subset only), so the build
// never fetches from Google Fonts. Variable files cover the weights in use:
// Geist 400 to 700 (headings and body since the 2026-12-19 redesign),
// JetBrains Mono 400 and 500.
const geist = localFont({
  variable: "--font-geist",
  src: "../../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
});

const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono",
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "400 500",
  style: "normal",
  display: "swap",
});

// A saved choice wins; with none, follow the device's own setting.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||(!t&&matchMedia("(prefers-color-scheme: light)").matches))document.documentElement.dataset.theme="light"}catch(e){}`;

const SITE_URL = "https://dev.danielchadambuka.com";
const JOB_TITLE =
  "Software Engineer | IT Solutions Specialist | Technology Innovator";

export const viewport: Viewport = {
  // Matches --bg-primary in dark; the theme switch updates it in light.
  themeColor: "#0A0B0B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: `Daniel Chadambuka · ${JOB_TITLE}`,
    template: "%s · Daniel Chadambuka",
  },
  description: `${JOB_TITLE}. Building real-world systems: full-stack, computer vision, embedded, and AI. Based in Harare, Zimbabwe.`,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Daniel Chadambuka", url: SITE_URL }],
  creator: "Daniel Chadambuka",
  publisher: "Daniel Chadambuka",
  category: "technology",
  keywords: [
    "Daniel Chadambuka",
    "Software Engineer",
    "Full-stack Developer",
    "Computer Vision Engineer",
    "Edge Systems Engineer",
    "Next.js Developer",
    "Python Developer",
    "Raspberry Pi",
    "Hailo NPU",
    "YOLO",
    "Zimbabwe Developer",
    "Harare Software Engineer",
    "African Tech",
    "NUST Zimbabwe",
  ],
  openGraph: {
    title: `Daniel Chadambuka · ${JOB_TITLE}`,
    description: `${JOB_TITLE}. Building real-world systems: full-stack, computer vision, embedded, and AI.`,
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Daniel Chadambuka",
  },
  twitter: {
    card: "summary_large_image",
    title: `Daniel Chadambuka · ${JOB_TITLE}`,
    description: `${JOB_TITLE}. Building real-world systems: full-stack, computer vision, embedded, and AI.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  applicationName: "Daniel Chadambuka",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Daniel Chadambuka",
  alternateName: "Daniel Anesu Chadambuka",
  givenName: "Daniel",
  additionalName: "Anesu",
  familyName: "Chadambuka",
  // The same three parts as JOB_TITLE, as a list so search engines read
  // each title on its own.
  jobTitle: [
    "Software Engineer",
    "IT Solutions Specialist",
    "Technology Innovator",
  ],
  description:
    "Software Engineer and IT Solutions Specialist based in Harare, Zimbabwe. Computer Science graduate from NUST with over two years of shipping software: full-stack web, computer vision, edge devices, and enterprise IT infrastructure.",
  url: SITE_URL,
  image: `${SITE_URL}/images/daniel-hero.jpg`,
  email: "mailto:chadambukadaniel@gmail.com",
  nationality: {
    "@type": "Country",
    name: "Zimbabwe",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Harare",
    addressCountry: "Zimbabwe",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "National University of Science and Technology, Zimbabwe",
    sameAs: "https://www.nust.ac.zw/",
  },
  knowsAbout: [
    "Full-Stack Web Development",
    "Computer Vision",
    "Edge Computing",
    "Embedded Systems",
    "Raspberry Pi",
    "Hailo NPU",
    "YOLO",
    "Next.js",
    "TypeScript",
    "Python",
    "AI Engineering",
    "IoT",
    "Enterprise Infrastructure",
  ],
  sameAs: [
    "https://github.com/DACDaniels",
    "https://www.linkedin.com/in/daniel-chadambuka-792b74277/",
    "https://www.instagram.com/dac.daniels/",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Daniel Chadambuka",
  description:
    "Portfolio of Daniel Chadambuka, Software Engineer based in Harare, Zimbabwe.",
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#person` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geist.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Theme before first paint, so there is no flash. Dark unless the
            visitor chose light with the switch (saved in localStorage). */}
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_SCRIPT,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        {/* JavaScript off: case-study sections skip their scroll reveal and show. */}
        <noscript>
          <style>{"[data-case-reveal],.reveal{opacity:1!important;transform:none!important;filter:none!important}"}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>
        <ExtensionErrorSuppressor />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <ScrollProgress />
        <CommandPaletteLauncher />
        {children}
      </body>
    </html>
  );
}
