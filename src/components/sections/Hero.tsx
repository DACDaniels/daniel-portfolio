import type { CSSProperties } from "react";
import Image from "next/image";
import { DotGrid } from "@/components/ui/DotGrid";
import { FloatingBadge } from "@/components/ui/FloatingBadge";
import Link from "next/link";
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
  tag: 0,
  photo: 120,
  title: 520,
  underline: 700,
  bio: 640,
  cta: 760,
  stats: 900,
  badges: 900,
} as const;

const delay = (ms: number, extra?: Record<string, string | number>) =>
  ({ "--d": `${ms}ms`, ...extra }) as CSSProperties;

// The statement headline (DECISIONS.md, 2026-12-19). Each line's words
// rise from behind its lower edge; the name now sits in the top bar.
const HEADLINE = [
  { text: "I build software", start: 60 },
  { text: "that runs in the", start: 160 },
  { text: "real world.", start: 260, accent: true },
] as const;

function HeadLine({ text, start, accent }: { text: string; start: number; accent?: boolean }) {
  return (
    <span className={`hero-line${accent ? " text-accent" : ""}`} aria-hidden="true">
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          {i > 0 ? " " : null}
          <span className="hero-letter" style={delay(start, { "--i": i * 3 })}>
            {word}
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
            <div
              style={delay(D.tag)}
              className="hero-in mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-bg-surface/60 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.2em] text-text-secondary backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
              </span>
              SOFTWARE ENGINEER · HARARE
            </div>

            <h1 className="font-heading text-[clamp(2.375rem,10.5vw,3.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-text-primary md:text-[clamp(2.25rem,5vw,3.25rem)] lg:text-[clamp(3rem,5.6vw,5.75rem)]">
              <span className="sr-only">I build software that runs in the real world.</span>
              {HEADLINE.map((line) => (
                <HeadLine key={line.text} {...line} />
              ))}
            </h1>

            <div
              style={delay(D.title, { "--rise": "8px" })}
              className="hero-in mt-6 flex w-fit flex-col"
            >
              {/* Stacked below xl, where the left badges leave too little room; one line with pipes from xl. */}
              <span className="flex flex-col gap-1 font-heading text-base font-medium text-text-primary md:text-lg xl:flex-row xl:items-baseline xl:gap-0 xl:whitespace-nowrap xl:text-[clamp(1rem,1.2vw,1.125rem)]">
                {TITLE_PARTS.map((part, i) => (
                  <span key={part} className="flex items-baseline">
                    {i > 0 && (
                      <span
                        aria-hidden="true"
                        className="hidden px-[0.6em] font-normal text-text-tertiary xl:inline"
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

            <p
              style={delay(D.bio, { "--rise": "8px" })}
              className="hero-in mt-7 max-w-xl text-base leading-[1.7] text-text-secondary md:text-lg"
            >
              Websites and systems for businesses, and computer vision at the
              pond, built in Harare, Zimbabwe.
            </p>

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

              <Link
                href="#contact"
                className="group inline-flex min-h-[48px] items-center gap-1.5 rounded-full px-3 text-sm font-medium text-text-secondary transition-colors duration-300 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary active:opacity-80"
              >
                <span className="border-b border-current pb-0.5">
                  Let&apos;s talk
                </span>
              </Link>
            </div>
          </div>

          <div
            style={delay(D.photo, { "--rise": "20px" })}
            className="hero-in relative mx-auto w-full max-w-[420px] shrink-0 md:mx-0 md:ml-auto md:w-[340px] lg:w-[400px] xl:w-[460px]"
          >
            <div
              aria-hidden
              className="glow-soft pointer-events-none absolute -inset-28 z-0 opacity-40"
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

            <div className="relative z-20 aspect-[4/5] overflow-hidden rounded-[24px] border border-border bg-bg-surface shadow-[0_28px_70px_-16px_rgb(var(--accent-rgb)/0.25),0_0_0_1px_rgb(var(--ink-rgb)/0.04)]">
              <Image
                src="/images/daniel-hero.jpg"
                alt="Daniel Chadambuka"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 340px, 460px"
                className="object-cover object-center"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 110%, rgb(var(--accent-rgb)/0.22) 0%, rgb(var(--accent-rgb)/0) 60%)",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgb(var(--bg-rgb)/0.45) 100%)",
                }}
              />
            </div>

            <FloatingBadge
              label="Python"
              position={{ x: "-30%", y: "6%" }}
              delay={D.badges}
              duration={6}
            />
            <FloatingBadge
              label="Next.js"
              position={{ x: "86%", y: "16%" }}
              delay={D.badges + 150}
              duration={7}
            />
            <FloatingBadge
              label="OpenCV"
              position={{ x: "-32%", y: "52%" }}
              delay={D.badges + 300}
              duration={5.5}
            />
            <FloatingBadge
              label="FastAPI"
              position={{ x: "84%", y: "62%" }}
              delay={D.badges + 450}
              duration={6.5}
            />
            <FloatingBadge
              label="Pi"
              position={{ x: "-26%", y: "88%" }}
              delay={D.badges + 600}
              duration={7.2}
            />
          </div>
        </div>
      </div>

      <div
        style={delay(D.stats, { "--rise": "16px" })}
        className="hero-in relative z-10 mt-8 border-t border-border bg-bg-primary/40 backdrop-blur-sm md:absolute md:inset-x-0 md:bottom-0 md:mt-0"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 divide-x divide-border px-5 md:grid-cols-4 md:px-10">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1 px-4 py-7 md:px-6 md:py-8"
            >
              <span className="font-heading text-3xl font-bold tracking-[-0.03em] text-accent md:text-4xl lg:text-5xl">
                {stat.kind === "number" ? (
                  <NumberTicker
                    value={stat.value}
                    suffix={stat.suffix}
                    triggerOnMount
                  />
                ) : (
                  <span className="block whitespace-nowrap text-[1.5rem] leading-tight md:text-[1.875rem] lg:text-[2rem]">
                    {stat.primary}
                  </span>
                )}
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-tertiary md:text-[11px]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
