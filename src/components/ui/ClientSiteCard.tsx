import Image from "next/image";
import Link from "next/link";
import { CardStatus, CardTags } from "@/components/ui/ProjectCardParts";
import type { ClientSite } from "@/data/clientSites";

const MONO = "var(--font-jetbrains-mono)";

/**
 * One client website: browser and phone screenshots, LIVE badge (with the
 * live check where the site is in siteStatus.ts), kind and place, one
 * sentence, tags, Visit site (new tab) and Case study. Used on /clients.
 * SiteShowcase alone is the Projects card visual for sites with no
 * showcase of their own (Tichtrux).
 */
export function ClientSiteCard({ site }: { site: ClientSite }) {
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-[16px] border border-border bg-bg-surface shadow-[0_24px_60px_-32px_rgb(var(--accent-rgb)/0.18),0_0_0_1px_rgb(var(--ink-rgb)/0.02)_inset] transition-[border-color,box-shadow] duration-300 hover:border-border-hover hover:shadow-[0_28px_64px_-28px_rgb(var(--accent-rgb)/0.3),0_0_0_1px_rgb(var(--ink-rgb)/0.02)_inset]">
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
              style={{ color: "var(--bg-primary)" }}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold shadow-[0_12px_32px_-10px_rgb(var(--accent-rgb)/0.5)] transition-[box-shadow,transform] duration-200 hover:shadow-[0_16px_40px_-10px_rgb(var(--accent-rgb)/0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:scale-[0.97]"
            >
              Visit site
              <span className="sr-only">: {site.name} (opens in a new tab)</span>
              <span aria-hidden>↗</span>
            </a>
            {site.caseStudy ? (
              <Link
                href={site.caseStudy}
                className="inline-flex min-h-11 items-center gap-2 text-accent transition-colors duration-200 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:opacity-80"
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
export function SiteShowcase({
  site,
  large = false,
}: {
  site: ClientSite;
  /** On a Projects card the picture is about twice as wide as on /clients. */
  large?: boolean;
}) {
  return (
    <div
      aria-hidden
      inert
      className={`on-dark relative h-full w-full overflow-hidden ${site.backdrop}`}
    >
      <div className="on-dark absolute left-[6%] top-[12%] w-[80%] overflow-hidden rounded-[10px] border border-ink/10 bg-[#0B1A30] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.65),0_0_0_1px_rgb(var(--ink-rgb)/0.03)_inset]">
        <div className="flex items-center gap-1 border-b border-ink/[0.06] px-2.5 py-1.5">
          <span className="block h-1.5 w-1.5 rounded-full bg-ink/20" />
          <span className="block h-1.5 w-1.5 rounded-full bg-ink/20" />
          <span className="block h-1.5 w-1.5 rounded-full bg-ink/20" />
          <span className="ml-2 truncate rounded-full bg-ink/[0.06] px-2 py-0.5 font-mono text-[8px] leading-none text-ink/55">
            {site.domain}
          </span>
        </div>
        <div className="relative aspect-[16/10]">
          <Image
            src={site.desktop}
            alt=""
            fill
            sizes={large ? "(max-width: 1024px) 80vw, 560px" : "(max-width: 768px) 80vw, (max-width: 1024px) 40vw, 320px"}
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="on-dark absolute right-[5%] top-[34%] w-[24%] rounded-[16px] border border-ink/15 bg-[#050A14] p-[3px] shadow-[0_28px_56px_-12px_rgba(0,0,0,0.75),0_8px_24px_-8px_rgb(var(--accent-rgb)/0.12)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[13px]">
          <Image
            src={site.phone}
            alt=""
            fill
            sizes={large ? "(max-width: 1024px) 24vw, 170px" : "(max-width: 768px) 24vw, 110px"}
            className="object-cover object-top"
          />
        </div>
      </div>

      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent mix-blend-multiply" />
    </div>
  );
}
