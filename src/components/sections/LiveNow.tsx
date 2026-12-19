import Link from "next/link";
import type { ReactNode } from "react";
import { LiveMark } from "@/components/ui/LiveCheck";
import { Reveal } from "@/components/ui/Reveal";
import { LIVE_SYSTEMS } from "@/data/liveSystems";

const MONO = { fontFamily: "var(--font-jetbrains-mono)" } as const;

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

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_SYSTEMS.map((s, i) => (
            <Reveal as="li" key={s.status} delay={(i % 3) * 70}>
              <Link
                href={s.caseStudy}
                data-cursor="open"
                className="group relative flex h-full flex-col gap-2.5 overflow-hidden rounded-[16px] border border-border bg-bg-surface bg-[radial-gradient(120%_80%_at_100%_0%,rgb(var(--accent-rgb)/0.08)_0%,transparent_60%)] p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-border-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span className="flex items-center justify-between gap-3">
                  <LiveMark statusKey={s.status} />
                  <span
                    aria-hidden
                    className="text-text-tertiary transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    →
                  </span>
                </span>
                <span className="font-heading text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
                  {s.name}
                </span>
                <span className="text-[15px] leading-[1.55] text-text-secondary">{s.what}</span>
                <span style={MONO} className="mt-auto pt-3 text-[12px] text-text-tertiary">
                  {s.where}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        {/* Server-rendered graph; renders nothing if GitHub is unavailable. */}
        {graph ? <div className="mt-16 md:mt-20">{graph}</div> : null}
      </div>
    </section>
  );
}
