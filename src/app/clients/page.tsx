import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ClientSiteCard } from "@/components/ui/ClientSiteCard";
import { ClosingCTA } from "@/components/ui/CaseStudyKit";
import { CardStatus, CardTags } from "@/components/ui/ProjectCardParts";
import { SalesAgentChatReplay } from "@/components/ui/SalesAgentChatReplay";
import { CLIENT_SITES } from "@/data/clientSites";

// /clients, "Work for businesses" (DECISIONS.md, 2026-12-19). Two groups:
// websites (src/data/clientSites.ts) and systems (the FishTech Sales Agent
// & Ops). Steadyhands is never on this page. Every client is a client: no
// owner or founder wording for FishTech. Entry motion is the CSS hire-rise
// (transform and opacity), so the page needs no scroll script.

const MONO = "var(--font-jetbrains-mono)";

export default function ClientsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-hidden bg-bg-primary">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(60%_70%_at_85%_0%,rgb(var(--accent-rgb)/0.09)_0%,rgb(var(--accent-rgb)/0.02)_45%,transparent_75%)]"
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-28 pb-8 md:px-8 md:pt-36">
          <Link
            href="/#projects"
            className="hire-rise inline-flex min-h-11 items-center gap-1 text-text-secondary transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
            style={{ fontFamily: MONO, fontSize: "12px", lineHeight: 1.4 }}
          >
            ← Back to work
          </Link>

          <header className="hire-rise mt-6 md:mt-10" style={{ animationDelay: "60ms" }}>
            <p
              aria-hidden
              className="mb-4 hidden text-accent md:block"
              style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}
            >
              {"client work"}
            </p>
            <h1 className="font-heading text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1] tracking-[-0.035em] text-text-primary">
              Work for businesses.
            </h1>
            <p className="mt-6 max-w-[58ch] text-[16px] leading-[1.7] text-text-secondary md:text-[18px]">
              Websites and a WhatsApp sales system, built for businesses in
              Zimbabwe. Every one is live, so open it and try it on your phone.
            </p>
          </header>
        </div>

        <Group id="websites" title="Websites for businesses" delay={140}>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {CLIENT_SITES.map((site) => (
              <li key={site.url} className="flex">
                <ClientSiteCard site={site} />
              </li>
            ))}
          </ul>
        </Group>

        <Group id="systems" title="Systems for businesses" delay={220}>
          <SalesAgentSystemCard />
        </Group>

        <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-6 pb-24 md:px-8 md:pb-32">
          <ClosingCTA
            eyebrow="your business next?"
            title="Need a website or a system that works on a phone?"
            body="Tell me what your customers do today and where it gets stuck, and we can work out what to build."
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

function Group({
  id,
  title,
  delay,
  children,
}: {
  id: string;
  title: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="hire-rise relative mx-auto w-full max-w-[1200px] scroll-mt-24 px-6 py-10 md:px-8 md:py-14"
      style={{ animationDelay: `${delay}ms` }}
    >
      <h2
        id={`${id}-title`}
        className="mb-6 flex items-center gap-3 font-heading text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.025em] text-text-primary md:mb-8"
      >
        <span aria-hidden className="block h-px w-8 bg-accent" />
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * The FishTech Sales Agent & Ops: the sample chat plays itself in a phone
 * beside the real Ops page (invented data, labelled Sample data).
 */
function SalesAgentSystemCard() {
  return (
    <article className="group relative grid grid-cols-1 overflow-hidden rounded-[16px] border border-border bg-bg-surface shadow-[0_24px_60px_-32px_rgb(var(--accent-rgb)/0.18),0_0_0_1px_rgb(var(--ink-rgb)/0.02)_inset] transition-[border-color,box-shadow] duration-300 hover:border-border-hover lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      <div className="flex flex-col justify-center gap-3 p-6 md:p-8 lg:p-10">
        <p className="text-accent/90" style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em" }}>
          WhatsApp and web · Zimbabwe
        </p>
        <h3 className="font-heading text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-primary">
          FishTech Sales Agent &amp; Ops
        </h3>
        <p className="font-heading text-[17px] font-medium leading-[1.4] tracking-[-0.01em] text-text-primary/90">
          AI sales assistant with an operations dashboard.
        </p>
        <p className="text-[15px] leading-[1.7] text-text-secondary">
          It answers fish farming questions on WhatsApp in English, Shona or a
          mix, prices from one price list and sends the quotation as a message
          and a PDF. Code checks every reply before it is sent, and large or
          unusual quotations wait for approval. The dashboard holds every chat,
          client, quotation and price.
        </p>
        <div className="flex flex-col gap-4 pt-3">
          <CardTags tags={["Python", "FastAPI", "WhatsApp Cloud API"]} />
          <div>
            <Link
              href="/projects/fishtech-sales-agent"
              style={{ color: "var(--bg-primary)" }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold shadow-[0_12px_32px_-10px_rgb(var(--accent-rgb)/0.5)] transition-[box-shadow,transform] duration-200 hover:shadow-[0_16px_40px_-10px_rgb(var(--accent-rgb)/0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-surface active:scale-[0.97]"
            >
              Case study
              <span className="sr-only">: FishTech Sales Agent &amp; Ops</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="on-dark relative bg-[radial-gradient(120%_90%_at_15%_0%,#0B4A6B_0%,#04263F_50%,#021626_100%)] px-5 pt-14 pb-6 md:px-8 md:pt-16">
        <CardStatus status="live" statusKey="ops" />
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
          <div aria-hidden className="hidden w-full min-w-0 flex-1 overflow-hidden rounded-[10px] border border-ink/10 bg-[#04263F] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65)] md:block">
            <div className="flex items-center gap-1 border-b border-ink/[0.06] px-2.5 py-1.5">
              <span className="block h-1.5 w-1.5 rounded-full bg-ink/20" />
              <span className="block h-1.5 w-1.5 rounded-full bg-ink/20" />
              <span className="block h-1.5 w-1.5 rounded-full bg-ink/20" />
              <span className="ml-2 truncate rounded-full bg-ink/[0.06] px-2 py-0.5 font-mono text-[8px] leading-none text-ink/55">
                ops.fishtech.co.zw
              </span>
            </div>
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/fishtech-sales-agent/ops-overview-desktop.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 50vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <SalesAgentChatReplay className="w-full max-w-[260px] shrink-0 md:w-[220px] lg:w-[240px]" />
        </div>
      </div>
    </article>
  );
}
