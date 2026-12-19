"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { CardStatus, CardTags } from "@/components/ui/ProjectCardParts";
import { CLIENT_SITES, type ClientSite } from "@/data/clientSites";
import { useScrollReveal } from "@/lib/useScrollReveal";

const MONO = "var(--font-jetbrains-mono)";

// Three cards sit in one row of three; any other count (two, four) uses two
// columns, so a fourth client fills a clean two by two grid.
const GRID_COLS =
  CLIENT_SITES.length % 3 === 0 ? "lg:grid-cols-3" : "md:grid-cols-2";

export function ClientWebsites() {
  const reduceMotion = useReducedMotion() ?? false;
  const { ref: revealRef, revealed } = useScrollReveal<HTMLDivElement>();

  const containerVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };

  const itemVariants: Variants = reduceMotion
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.2 } },
      }
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] },
        },
      };

  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="relative w-full overflow-hidden bg-bg-primary py-20 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-24 h-[420px] w-[420px] rounded-full bg-accent opacity-[0.05] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <motion.div
          ref={revealRef}
          variants={containerVariants}
          initial="hidden"
          animate={revealed ? "visible" : "hidden"}
        >
          <motion.div
            variants={itemVariants}
            aria-hidden
            className="mb-3 hidden font-mono text-[11px] uppercase tracking-[0.15em] text-accent md:block"
          >
            {"// clients.tsx"}
          </motion.div>

          <motion.h2
            id="clients-title"
            variants={itemVariants}
            className="font-heading text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white"
          >
            Websites for businesses.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-5 mb-12 max-w-xl text-[15px] leading-[1.7] text-text-secondary md:mb-16 md:max-w-2xl md:text-[16px]"
          >
            Recent sites built for clients in Harare. Every one is live, so
            open it and try it on your phone.
          </motion.p>

          <ul className={`grid grid-cols-1 gap-5 md:gap-6 ${GRID_COLS}`}>
            {CLIENT_SITES.map((site) => (
              <motion.li key={site.url} variants={itemVariants} className="flex">
                <ClientSiteCard site={site} />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function ClientSiteCard({ site }: { site: ClientSite }) {
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-[16px] border border-border bg-bg-surface shadow-[0_24px_60px_-32px_rgba(0,229,192,0.18),0_0_0_1px_rgba(255,255,255,0.02)_inset] transition-[border-color,box-shadow] duration-300 hover:border-border-hover hover:shadow-[0_28px_64px_-28px_rgba(0,229,192,0.3),0_0_0_1px_rgba(255,255,255,0.02)_inset]">
      <div className="relative aspect-[16/11] w-full">
        <SiteShowcase site={site} />
        <CardStatus status="live" statusKey={site.statusKey} />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
        <p
          className="text-accent/90"
          style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em" }}
        >
          {site.kind}
        </p>
        <h3 className="font-heading text-[clamp(1.375rem,2.2vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-text-primary">
          {site.name}
        </h3>
        <p className="text-[15px] leading-[1.7] text-text-secondary">{site.summary}</p>
        <div className="mt-auto flex flex-col gap-4 pt-2">
          <CardTags tags={site.tags} />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#080808" }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold shadow-[0_12px_32px_-10px_rgba(0,229,192,0.5)] transition-[box-shadow,transform] duration-200 hover:shadow-[0_16px_40px_-10px_rgba(0,229,192,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:scale-[0.97]"
            >
              Visit site
              <span className="sr-only">: {site.name} (opens in a new tab)</span>
              <span aria-hidden>↗</span>
            </a>
            {site.caseStudy ? (
              <Link
                href={site.caseStudy}
                className="inline-flex min-h-11 items-center gap-2 text-accent transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:opacity-80"
                style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.02em" }}
              >
                <span className="border-b border-current pb-0.5">
                  Case study
                  <span className="sr-only">: {site.name}</span>
                </span>
                <span aria-hidden>→</span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

/** Desktop home page in a browser frame, the phone view over its corner. */
function SiteShowcase({ site }: { site: ClientSite }) {
  return (
    <div
      aria-hidden
      inert
      className={`relative h-full w-full overflow-hidden ${site.backdrop}`}
    >
      <div className="absolute left-[6%] top-[12%] w-[80%] overflow-hidden rounded-[10px] border border-white/10 bg-[#0B1A30] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.03)_inset]">
        <div className="flex items-center gap-1 border-b border-white/[0.06] px-2.5 py-1.5">
          <span className="block h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="block h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="block h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[8px] leading-none text-white/55">
            {site.domain}
          </span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image
            src={site.desktop}
            alt=""
            fill
            sizes="(max-width: 768px) 80vw, (max-width: 1024px) 40vw, 320px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="absolute right-[5%] top-[34%] w-[24%] rounded-[16px] border border-white/15 bg-[#050A14] p-[3px] shadow-[0_28px_56px_-12px_rgba(0,0,0,0.75),0_8px_24px_-8px_rgba(0,229,192,0.12)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[13px]">
          <Image
            src={site.phone}
            alt=""
            fill
            sizes="(max-width: 768px) 24vw, 110px"
            className="object-cover object-top"
          />
        </div>
      </div>

      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent mix-blend-multiply" />
    </div>
  );
}
