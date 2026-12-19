import Image from "next/image";
import Link from "next/link";
import { CLIENT_SITES } from "@/data/clientSites";

const MONO = "var(--font-jetbrains-mono)";

// Short teaser under Work on the home page. The full list lives on /clients
// (DECISIONS.md, 2026-12-19). One link, the whole panel: a stretched
// "See client work" covers it, so there is one tab stop. Plain CSS only,
// no scroll animation: transform and opacity on hover, nothing per frame.
export function ClientWebsites() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="relative w-full bg-bg-primary pb-12 md:pb-16"
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-8">
        <div className="group relative grid grid-cols-1 overflow-hidden rounded-[16px] border border-border bg-bg-surface shadow-[0_24px_60px_-32px_rgba(0,229,192,0.18),0_0_0_1px_rgba(255,255,255,0.02)_inset] transition-[border-color,box-shadow] duration-300 hover:border-border-hover hover:shadow-[0_28px_64px_-28px_rgba(0,229,192,0.3),0_0_0_1px_rgba(255,255,255,0.02)_inset] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="flex flex-col justify-center gap-4 p-7 md:p-10 lg:p-12">
            <p
              aria-hidden
              className="hidden text-accent md:block"
              style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase" }}
            >
              {"// client work"}
            </p>
            <h2
              id="clients-title"
              className="font-heading text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.04] tracking-[-0.035em] text-text-primary"
            >
              Work for businesses.
            </h2>
            <p className="max-w-[44ch] text-[15px] leading-[1.7] text-text-secondary md:text-[16px]">
              Websites and a WhatsApp sales system, built for businesses in
              Zimbabwe and live today.
            </p>
            <div className="pt-2">
              <Link
                href="/clients"
                style={{ color: "#080808" }}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold shadow-[0_12px_32px_-10px_rgba(0,229,192,0.5)] transition-[box-shadow,transform] duration-200 after:absolute after:inset-0 after:content-[''] hover:shadow-[0_16px_40px_-10px_rgba(0,229,192,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-surface active:scale-[0.97]"
              >
                See client work
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Phone views of each client site, fanned. Decorative: the
              names are on /clients. */}
          <div
            aria-hidden
            className="pointer-events-none relative h-[200px] overflow-hidden bg-[radial-gradient(120%_100%_at_80%_0%,rgba(0,229,192,0.14)_0%,rgba(0,229,192,0.04)_40%,transparent_70%)] sm:h-[290px] md:h-auto md:min-h-[340px]"
          >
            <div className="absolute inset-x-0 top-6 flex justify-center gap-3 px-6 sm:gap-4 md:top-10">
              {CLIENT_SITES.map((site, i) => (
                <div
                  key={site.url}
                  className={`w-[23%] max-w-[132px] shrink-0 rounded-[14px] border border-white/15 bg-[#050A14] p-[3px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.75),0_8px_24px_-8px_rgba(0,229,192,0.12)] transition-transform duration-500 ease-out motion-reduce:transition-none ${
                    i % 2 === 1
                      ? "translate-y-6 group-hover:translate-y-4 motion-reduce:group-hover:translate-y-6"
                      : "group-hover:-translate-y-2 motion-reduce:group-hover:translate-y-0"
                  }`}
                >
                  <div className="relative aspect-[390/844] overflow-hidden rounded-[11px]">
                    <Image
                      src={site.phone}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 22vw, 132px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
