import Link from "next/link";
import type { ReactNode } from "react";
import { LiveMark } from "@/components/ui/LiveCheck";
import { Reveal } from "@/components/ui/Reveal";
import { LIVE_SYSTEMS } from "@/data/liveSystems";

const MONO = { fontFamily: "var(--font-jetbrains-mono)" } as const;

// Listed here: public, built by Daniel, serving real people, and in the live
// check (STATUS_TARGETS). The home page shows at most six; the rest are on
// the Client work page (DECISIONS.md, 2026-12-19 round 3).
const HOME_LIMIT = 6;

/**
 * Live right now (DECISIONS.md, 2026-12-19): replaces How I build. The six
 * live systems, each card opening its project page. "Live" shows only on a
 * fresh passing check from /api/status (LiveMark); otherwise the card is
 * the same without it. Under the board, the GitHub shipping graph.
 */
export function LiveNow({ graph }: { graph?: ReactNode }) {
  return (
    <section id="live" className="relative overflow-x-clip py-24 md:py-32">
      {/* Soft light behind the board */}
      <div
        aria-hidden
        className="glow-soft pointer-events-none absolute -right-40 top-10 h-[620px] w-[620px] opacity-[0.10]"
      />
      <div
        aria-hidden
        className="glow-soft pointer-events-none absolute -left-52 bottom-0 h-[520px] w-[520px] opacity-[0.06]"
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <Reveal as="header">
          <h2 className="font-heading text-[clamp(2.25rem,7vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-text-primary">
            Live right now.
          </h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[1.6] text-text-secondary md:text-[18px]">
            Systems I built, serving real customers today.
          </p>
        </Reveal>

        {/* Phone: one card with a short row per system. From 640 px: cards. */}
        <ul className="mt-10 overflow-hidden rounded-[16px] border border-border bg-bg-surface sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent lg:grid-cols-3">
          {LIVE_SYSTEMS.slice(0, HOME_LIMIT).map((s, i) => (
            <Reveal
              as="li"
              key={s.status}
              delay={(i % 3) * 70}
              className="border-t border-border first:border-t-0 sm:border-t-0"
            >
              <Link
                href={s.caseStudy}
                data-cursor="open"
                className="group relative flex h-full items-center gap-3 px-4 py-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent sm:flex-col sm:items-stretch sm:gap-2.5 sm:overflow-hidden sm:rounded-[16px] sm:border sm:border-border sm:bg-bg-surface sm:bg-[radial-gradient(120%_80%_at_100%_0%,rgb(var(--accent-rgb)/0.08)_0%,transparent_60%)] sm:p-6 sm:transition-[border-color,transform] sm:duration-300 sm:hover:-translate-y-0.5 sm:hover:border-border-hover sm:focus-visible:outline-offset-2 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="hidden items-center justify-between gap-3 sm:flex">
                  <LiveMark statusKey={s.status} />
                  <span
                    aria-hidden
                    className="text-text-tertiary transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    →
                  </span>
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:gap-2.5">
                  <span className="font-heading text-[16px] font-semibold leading-[1.25] tracking-[-0.01em] text-text-primary sm:text-[22px] sm:leading-[1.2] sm:tracking-[-0.02em]">
                    {s.name}
                  </span>
                  <span className="text-[13px] leading-[1.45] text-text-secondary sm:text-[15px] sm:leading-[1.55]">
                    {s.what}
                  </span>
                </span>
                <span style={MONO} className="mt-auto hidden pt-3 text-[12px] text-text-tertiary sm:block">
                  {s.where}
                </span>
                <span aria-hidden className="text-text-tertiary sm:hidden">
                  →
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-5">
          <Link
            href="/clients"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            See all client work <span aria-hidden>→</span>
          </Link>
        </Reveal>

        {/* Server-rendered graph; renders nothing if GitHub is unavailable. */}
        {graph ? <div className="mt-16 md:mt-20">{graph}</div> : null}
      </div>
    </section>
  );
}
