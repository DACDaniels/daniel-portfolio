import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CLIENT_SITES } from "@/data/clientSites";
import { inWords } from "@/lib/numberWords";
import { PERSONAL_COUNT, PROJECT_COUNT } from "@/lib/projectSchema";

const MONO = "var(--font-jetbrains-mono)";

// Home page Work (id projects): three equal doors, Client work, Personal
// projects and All projects (DECISIONS.md, 2026-12-19). The lists live on
// their own pages, so the home page stays the same length at 30 projects.
// Counts come from the data. Server-rendered, CSS only: hover moves
// transform and opacity, nothing runs per frame.

const CLIENT_COUNT_LINE = `${inWords(CLIENT_SITES.length, true)} websites and one system`;
const PERSONAL_COUNT_LINE = `${inWords(PERSONAL_COUNT, true)} projects`;
const ALL_COUNT_LINE = `${inWords(PROJECT_COUNT, true)} projects`;

export function WorkDoors() {
  return (
    <section id="projects" aria-labelledby="work-title" className="relative w-full bg-bg-primary py-20 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-8">
        <p
          aria-hidden
          className="mb-3 hidden text-accent md:block"
          style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}
        >
          {"work"}
        </p>
        <h2
          id="work-title"
          className="font-heading text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em] text-text-primary"
        >
          Selected work.
        </h2>
        <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-text-secondary md:text-[16px]">
          Built for clients, built for myself, and all of it in one place.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:mt-14 lg:grid-cols-3 lg:gap-6">
          <Door
            href="/clients"
            count={CLIENT_COUNT_LINE}
            title="Client work"
            line="Websites and systems for businesses in Zimbabwe, all live."
            visual={<ClientVisual />}
          />
          <Door
            href="/personal"
            count={PERSONAL_COUNT_LINE}
            title="Personal projects"
            line="Things I design and build for myself, from the pond to this site."
            visual={<PersonalVisual />}
          />
          <Door
            href="/projects"
            count={ALL_COUNT_LINE}
            title="All projects"
            line="Everything in one list, with filters by kind of work."
            visual={<AllVisual />}
          />
        </ul>
      </div>
    </section>
  );
}

function Door({
  href,
  count,
  title,
  line,
  visual,
}: {
  href: string;
  count: string;
  title: string;
  line: string;
  visual: ReactNode;
}) {
  return (
    <li className="flex">
      <Link
        href={href}
        data-cursor="open"
        className="group relative flex w-full flex-col overflow-hidden rounded-[16px] border border-border bg-bg-surface shadow-[0_24px_60px_-32px_rgb(var(--accent-rgb)/0.18),0_0_0_1px_rgb(var(--ink-rgb)/0.02)_inset] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-border-hover hover:shadow-[0_32px_72px_-28px_rgb(var(--accent-rgb)/0.32),0_0_0_1px_rgb(var(--ink-rgb)/0.02)_inset] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        <div aria-hidden className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[2/1] lg:aspect-[4/3]">
          {visual}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-6 md:p-7">
          <p className="text-accent/90" style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em" }}>
            {count}
          </p>
          <h3 className="font-heading text-[clamp(1.5rem,2.4vw,1.875rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-text-primary">
            {title}
          </h3>
          <p className="text-[15px] leading-[1.7] text-text-secondary">{line}</p>
          <span
            aria-hidden
            className="mt-auto inline-flex items-center gap-2 pt-3 text-accent"
            style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.02em" }}
          >
            <span className="border-b border-current pb-0.5">Open</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">→</span>
          </span>
        </div>
      </Link>
    </li>
  );
}

/** The client sites' phone views, fanned. */
function ClientVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_80%_0%,rgb(var(--accent-rgb)/0.16)_0%,rgb(var(--accent-rgb)/0.04)_45%,transparent_75%)]">
      <div className="absolute inset-0 flex items-center justify-center gap-2.5 px-5 pb-4">
        {CLIENT_SITES.map((site, i) => (
          <div
            key={site.url}
            className={`w-[22%] max-w-[104px] shrink-0 rounded-[12px] lg:max-w-none border border-ink/15 bg-[#050A14] p-[2px] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out motion-reduce:transition-none ${
              i % 2 === 1
                ? "translate-y-5 group-hover:translate-y-3 motion-reduce:group-hover:translate-y-5"
                : "group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0"
            }`}
          >
            <div className="relative aspect-[390/844] overflow-hidden rounded-[10px]">
              <Image src={site.phone} alt="" fill sizes="(max-width: 1024px) 20vw, 90px" className="object-cover object-top" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Iris at the pond, with the Feeder in a small frame. */
function PersonalVisual() {
  return (
    <div className="absolute inset-0">
      <Image
        src="/images/iris/iris-hero.jpg"
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 400px"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
      <div className="absolute right-[6%] bottom-[8%] w-[34%] -rotate-3 overflow-hidden rounded-[12px] border border-ink/20 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:-rotate-3">
        <div className="relative aspect-[4/5]">
          <Image src="/images/feeder/feeder-pond-sunset.jpg" alt="" fill sizes="140px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}

const MOSAIC = [
  "/images/endoscopy-suite/es-home-desktop.jpg",
  "/images/health-longevity/hl-home-desktop.jpg",
  "/images/iris/iris-pond-rig.jpg",
  "/images/fishtech-sales-agent/ops-overview-desktop.jpg",
  "/images/tichtrux/tt-home-desktop.jpg",
  "/images/fishtech-consultancy/ft-home-desktop.jpg",
];

/** A wall of real screens and photos from across the projects. */
function AllVisual() {
  return (
    <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-1.5 bg-bg-elevated p-1.5">
      {MOSAIC.map((src, i) => (
        <div
          key={src}
          className="relative overflow-hidden rounded-[8px] transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          style={{ opacity: i % 2 === 0 ? 0.9 : 0.7 }}
        >
          <Image src={src} alt="" fill sizes="(max-width: 1024px) 33vw, 140px" className="object-cover object-top" />
        </div>
      ))}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-surface/70 via-transparent to-transparent" />
    </div>
  );
}
