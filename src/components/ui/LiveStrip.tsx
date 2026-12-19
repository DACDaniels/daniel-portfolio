"use client";

import Link from "next/link";
import { useIsLive } from "@/components/ui/LiveCheck";
import { LIVE_SYSTEMS } from "@/data/liveSystems";
import type { StatusKey } from "@/lib/siteStatus";

/**
 * The hero's live strip (DECISIONS.md, 2026-12-19 round 2): the six live
 * systems as small links to their project pages. A system's dot lights only
 * on a fresh passing check from /api/status; until then it stays a quiet
 * ring, so the strip never claims "live" without a check.
 */
export function LiveStrip() {
  return (
    <div className="flex flex-col gap-2.5">
      <span
        className="text-[11px] uppercase tracking-[0.16em] text-text-tertiary"
        style={{ fontFamily: "var(--font-jetbrains-mono)" }}
      >
        Running right now
      </span>
      <ul className="flex flex-wrap gap-2">
        {LIVE_SYSTEMS.map((s) => (
          <li key={s.status}>
            <StripItem statusKey={s.status} label={s.short} href={s.caseStudy} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function StripItem({ statusKey, label, href }: { statusKey: StatusKey; label: string; href: string }) {
  const live = useIsLive(statusKey);
  return (
    <Link
      href={href}
      className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-bg-surface/70 px-3 text-[13px] text-text-secondary transition-colors duration-200 hover:border-accent hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span
        aria-hidden
        className={`block h-1.5 w-1.5 rounded-full transition-colors duration-300 ${live ? "live-check-dot bg-accent" : "border border-ink/30"}`}
      />
      {label}
      {live ? <span className="sr-only"> (live)</span> : null}
    </Link>
  );
}
