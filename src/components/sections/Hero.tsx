import type { CSSProperties } from "react";
import Image from "next/image";
import { DotGrid } from "@/components/ui/DotGrid";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { PROJECT_COUNT } from "@/lib/projectSchema";
import { LIVE_SYSTEM_COUNT } from "@/lib/siteStatus";

type Stat =
  | { kind: "number"; value: number; suffix: string; label: string }
  | { kind: "text"; primary: string; label: string };

// Projects and Live Systems are counted from the data (projectSchema.ts,
// siteStatus.ts), so adding a project or a live site updates them.
const STATS: Stat[] = [
  { kind: "number", value: PROJECT_COUNT, suffix: "", label: "Projects" },
  { kind: "number", value: 2, suffix: "+", label: "Years" },
  { kind: "number", value: LIVE_SYSTEM_COUNT, suffix: "", label: "Live Systems" },
  { kind: "text", primary: "BSc Hons", label: "Computer Science, NUST 2026" },
];

const TITLE_PARTS = [
  "Software Engineer",
  "IT Solutions Specialist",
  "Technology Innovator",
] as const;

// The entry plays in CSS from the first paint (globals.css, "Hero entry"),
// so nothing waits for JavaScript. Delays in milliseconds.
const D = {
  photo: 120,
  title: 420,
  underline: 600,
  cta: 600,
  stats: 900,
} as const;

const delay = (ms: number, extra?: Record<string, string | number>) =>
  ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;

// Daniel's name is the headline, then his title line and two buttons, nothing
// else (Hero A, his choice, DECISIONS.md 2026-12-19 round 3).
// Each line rises from behind its lower edge, in CSS from the first paint.
const HEADLINE = [
  { text: "Daniel", start: 60 },
  { text: "Chadambuka", start: 160, dot: true },
] as const;

function HeadLine({ text, start, dot }: { text: string; start: number; dot?: boolean }) {
  return (
    <span className="hero-line" aria-hidden="true">
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          {i > 0 ? " " : null}
          <span className="hero-letter hero-sheen" style={delay(start, { "--i": i * 3 })}>
            {word}
            {dot ? <span className="hero-dot text-accent">.</span> : null}
          </span>
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden pt-24 md:pb-[140px]"
    >
      <DotGrid />

      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[720px] w-[720px] glow-soft opacity-[0.12]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 h-[620px] w-[620px] glow-soft opacity-[0.08]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 items-center px-5 md:px-8 lg:px-10">
        <div className="flex w-full flex-col items-stretch gap-12 md:flex-row md:items-center md:gap-10 lg:gap-12">
          <div className="flex min-w-0 flex-1 flex-col md:pr-6 lg:pr-8">
            <h1 className="hero-name font-heading text-[clamp(2.75rem,12.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-text-primary md:text-[clamp(2.5rem,6vw,3.75rem)] lg:text-[clamp(3.25rem,6.6vw,6.25rem)]">
              <span className="sr-only">Daniel Chadambuka</span>
              {HEADLINE.map((line) => (
                <HeadLine key={line.text} {...line} />
              ))}
            </h1>

            <div
              style={delay(D.title, { "--rise": "8px" })}
              className="hero-in mt-7 flex w-fit flex-col"
            >
              {/* Stacked on phones and tablets; one line with pipes from lg. */}
              <span className="flex flex-col gap-1 font-heading text-base font-medium text-text-primary md:text-lg lg:flex-row lg:items-baseline lg:gap-0 lg:whitespace-nowrap lg:text-[clamp(1rem,1.3vw,1.25rem)]">
                {TITLE_PARTS.map((part, i) => (
                  <span key={part} className="flex items-baseline">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden px-[0.6em] font-normal text-text-tertiary lg:inline"
                      >
                        |
                      </span>
                    )}
                    {part}
                  </span>
                ))}
              </span>
              <span
                aria-hidden="true"
                style={delay(D.underline)}
                className="hero-underline mt-1 block h-[2px] w-full bg-accent shadow-[0_0_12px_rgb(var(--accent-rgb)/0.6)]"
              />
            </div>


            <div
              style={delay(D.cta, { "--rise": "8px" })}
              className="hero-in mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="/clients"
                strength={18}
                className="group relative min-h-[48px] overflow-hidden rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-bg-primary shadow-[0_12px_32px_-8px_rgb(var(--accent-rgb)/0.5)] transition-shadow duration-300 hover:shadow-[0_16px_40px_-8px_rgb(var(--accent-rgb)/0.75)]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ink/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                <span
                  className="relative inline-flex items-center gap-2"
                  style={{ color: "var(--bg-primary)" }}
                >
                  See client work
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    <path
                      d="M2 7h10m0 0L8 3m4 4L8 11"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </MagneticButton>

              <MagneticButton
                href="/hire"
                strength={18}
                className="group min-h-[48px] rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-text-primary transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                Hiring? Start here
              </MagneticButton>
            </div>
          </div>

          <div
            style={delay(D.photo, { "--rise": "20px" })}
            className="hero-in relative mx-auto w-full max-w-[420px] shrink-0 md:mx-0 md:ml-auto md:w-[340px] lg:w-[400px] xl:w-[460px]"
          >
            <div
              aria-hidden
              className="glow-soft pointer-events-none absolute -inset-24 z-0 opacity-20"
            />

            {/* Turning light around the photo: a still ring-shaped mask over a
                conic gradient that rotates inside it (transform only). */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-[2px] z-10 overflow-hidden rounded-[26px]"
              style={{
                padding: "2px",
                WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor",
                mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                maskComposite: "exclude",
              }}
            >
              <div
                className="hero-spin absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgb(var(--accent-rgb)/0.9) 0deg, rgb(var(--accent-rgb)/0) 90deg, rgb(var(--accent-rgb)/0) 240deg, rgb(var(--accent-rgb)/0.7) 330deg, rgb(var(--accent-rgb)/0.9) 360deg)",
                }}
              />
            </div>

            <div className="relative z-20 aspect-[4/5] overflow-hidden rounded-[24px] border border-border bg-bg-surface shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35),0_0_0_1px_rgb(var(--ink-rgb)/0.04)]">
              <Image
                src="/images/daniel-hero.jpg"
                alt="Daniel Chadambuka"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 640px"
                quality={90}
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        style={delay(D.stats, { "--rise": "16px" })}
        className="hero-in relative z-10 mt-8 border-t border-border bg-bg-primary/40 backdrop-blur-sm md:absolute md:inset-x-0 md:bottom-0 md:mt-0"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-4 divide-x divide-border px-2 md:px-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-col gap-1 px-2 py-4 md:px-6 md:py-8"
            >
              <span className="font-heading text-[22px] font-bold tracking-[-0.03em] text-accent md:text-4xl lg:text-5xl">
                {stat.kind === "number" ? (
                  <NumberTicker
                    value={stat.value}
                    suffix={stat.suffix}
                    triggerOnMount
                  />
                ) : (
                  <span className="block whitespace-nowrap text-[15px] leading-[1.45] md:text-[1.875rem] md:leading-tight lg:text-[2rem]">
                    {stat.primary}
                  </span>
                )}
              </span>
              <span className="text-[9px] font-medium uppercase leading-[1.4] tracking-[0.12em] text-text-tertiary md:text-[11px] md:tracking-[0.2em]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
