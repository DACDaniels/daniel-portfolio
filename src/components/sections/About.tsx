import Image from "next/image";
import type { ReactNode } from "react";
import { MediaGallery, type MediaItem } from "@/components/ui/MediaGallery";
import { Reveal } from "@/components/ui/Reveal";
import { ShippedStrip } from "@/components/ui/ShippedStrip";

// Redone 2026-12-19 in the card style of the redesign (Daniel: About and
// Recently shipped should match the other sections). Server component: the
// reveals and the stack marquee run in CSS. The Presidential Innovation
// Awards and the Zimbabwe Agricultural Show live in Achievements only
// (DECISIONS.md, 2026-11-01).

const GRAD_MEDIA: MediaItem[] = [
  { kind: "image", src: "/images/graduation/grad-studio.jpg", alt: "Daniel Chadambuka in his graduation gown" },
  { kind: "image", src: "/images/graduation/grad-corridor.jpg", alt: "Graduation portrait, NUST" },
  { kind: "image", src: "/images/graduation/grad-outdoor.jpg", alt: "Graduation day, NUST" },
  { kind: "image", src: "/images/graduation/grad-ceremony.jpg", alt: "At the NUST graduation ceremony, September 2026" },
];

const CURRENTLY = [
  "BSc Honours in Computer Science, NUST, Upper Second Division (2026)",
  "Looking for a full-time software engineering role, remote or in Zimbabwe",
  "Building the FishTech Precision Feeding System and FishTech Feeder",
];

type Milestone = { date: string; title: string; body: string; tone: "accent" | "amber" | "plain" };

const MILESTONES: Milestone[] = [
  {
    date: "Since 2025 · Building",
    title: "FishTech Precision Feeding System",
    body: "Computer-vision feeding system for smallholder pond fish farming in Zimbabwe, on a Raspberry Pi 5 with a Hailo accelerator. Pilot deployment in preparation.",
    tone: "accent",
  },
  {
    date: "2025",
    title: "Steadyhands Catering Platform",
    body: "Ordering platform with Paynow payments for Bata Club, Gweru. Live at steadyhandscatering.com.",
    tone: "plain",
  },
];

const ZIMDEF_GROUPS: { label: string; items: string[] }[] = [
  {
    label: "Infrastructure",
    items: ["VMware virtualisation", "RedHat Linux", "Enterprise servers", "Backups"],
  },
  {
    label: "Network",
    items: ["SOPHOS to Checkpoint firewall migration", "RUCKUS wireless", "CISCO telephony", "RADIUS", "VLANs"],
  },
  {
    label: "Software",
    items: ["SAP Business One", "ManageEngine ServiceDesk Plus", "Microsoft 365 administration"],
  },
];

const STACK_1 = ["Python", "Computer Vision", "OpenCV", "YOLOv8", "PyTorch", "Ultralytics", "AI Engineering", "Edge AI"];
const STACK_2 = ["TypeScript", "React", "Next.js", "Vue 3", "Node.js", "FastAPI", "IoT", "Raspberry Pi", "Hailo", "Linux"];

const MONO = { fontFamily: "var(--font-jetbrains-mono)" } as const;

function Label({ children }: { children: ReactNode }) {
  return (
    <span style={MONO} className="text-[11px] uppercase tracking-[0.16em] text-text-tertiary">
      {children}
    </span>
  );
}

const CARD = "rounded-[16px] border border-border bg-bg-surface";

export function About() {
  return (
    <section id="about" className="relative w-full overflow-x-clip py-24 md:py-32">
      <div
        aria-hidden
        className="glow-soft pointer-events-none absolute -top-32 -right-32 h-[540px] w-[540px] opacity-[0.08]"
      />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <Reveal as="header">
          <h2 className="font-heading text-[clamp(2.25rem,7vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-text-primary">
            About me.
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 lg:grid-cols-12">
          {/* Who I am */}
          <Reveal className={`${CARD} flex flex-col gap-6 p-6 md:p-8 lg:col-span-7`}>
            <div className="flex flex-col gap-4 text-[16px] leading-[1.7] text-text-secondary md:text-[17px]">
              <p>
                <span className="text-text-primary">I&apos;m Daniel Anesu Chadambuka</span>, a Computer
                Science graduate from NUST with over two years of shipping software that survives
                contact with the real world. I also know servers, networks, infrastructure, IT
                governance, SAP and organisational network management.
              </p>
              <p>
                I care about real problems people actually feel. And my patriotic side isn&apos;t
                subtle about it: I want Zimbabwean and African
                problems solved, and solved well enough that the gap to first-world countries stops
                being taken for granted.
              </p>
            </div>
            <div className="mt-auto flex flex-col gap-3 border-t border-border pt-5">
              <Label>Currently</Label>
              <ul className="flex flex-col gap-2">
                {CURRENTLY.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.55] text-text-primary">
                    <span aria-hidden className="mt-[0.55em] block h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-ink/20 px-5 text-[14px] font-medium text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Résumé
                <span style={MONO} className="text-[11px] text-text-tertiary">PDF ↗</span>
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
          </Reveal>

          {/* Graduation */}
          <Reveal delay={80} className={`${CARD} on-dark relative min-h-[560px] overflow-hidden sm:min-h-[480px] lg:col-span-5 lg:min-h-[420px]`}>
            <Image
              src="/images/graduation/grad-studio.jpg"
              alt="Daniel Chadambuka in his graduation gown"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover object-top"
            />
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6">
              <span style={MONO} className="text-[11px] uppercase tracking-[0.16em] text-accent">
                Sep 2026
              </span>
              <span className="font-heading text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary">
                Graduated, BSc Honours Computer Science, NUST
              </span>
              <span className="text-[14px] text-text-secondary">Upper Second Division.</span>
              <MediaGallery layout="strip" items={GRAD_MEDIA.slice(1)} className="mt-1 max-w-[300px]" />
            </div>
          </Reveal>

          {/* Milestones */}
          {MILESTONES.map((m, i) => (
            <Reveal key={m.title} delay={i * 70} className={`${CARD} flex flex-col gap-2 p-6 lg:col-span-3`}>
              <span
                style={MONO}
                className={`text-[11px] uppercase tracking-[0.16em] ${m.tone === "accent" ? "text-accent" : "text-text-tertiary"}`}
              >
                {m.date}
              </span>
              <span className="font-heading text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-text-primary">
                {m.title}
              </span>
              <p className="text-[14px] leading-[1.6] text-text-secondary">{m.body}</p>
            </Reveal>
          ))}

          {/* ZIMDEF */}
          <Reveal delay={140} className={`${CARD} flex flex-col gap-4 p-6 lg:col-span-6`}>
            <div className="flex flex-wrap items-center gap-2">
              <span style={MONO} className="text-[11px] uppercase tracking-[0.16em] text-text-tertiary">
                Jul 2024 to Jun 2025
              </span>
              <span
                style={MONO}
                className="rounded-full border border-[var(--amber)]/40 px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] text-[var(--amber)]"
              >
                12 months
              </span>
            </div>
            <span className="font-heading text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-text-primary">
              ZIMDEF · IT Industrial Attachment
            </span>
            <p className="text-[14px] leading-[1.6] text-text-secondary">
              Twelve months inside a live enterprise data centre: servers, networking, ERP,
              authentication, communications and end-user services.
            </p>
            {/* Phone: folded behind "Show details" (the tallest card). From 768 px: open. */}
            <details className="group md:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[14px] font-medium text-accent [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Show details</span>
                <span className="hidden group-open:inline">Hide details</span>
                <span aria-hidden className="transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none">⌄</span>
              </summary>
              <div className="pt-2">
                <ZimdefGroups />
              </div>
            </details>
            <div className="hidden md:block">
              <ZimdefGroups />
            </div>
          </Reveal>

          {/* Recently shipped */}
          <Reveal delay={100} className={`${CARD} lg:col-span-12`}>
            <ShippedStrip />
          </Reveal>
        </div>

        {/* Stack */}
        <Reveal className="mt-12 flex flex-col gap-4">
          <Label>Stack</Label>
          <StackRow items={STACK_1} direction="left" />
          <StackRow items={STACK_2} direction="right" />
        </Reveal>
      </div>
    </section>
  );
}

/** Endless row of stack pills, moved in CSS; under reduced motion it wraps and stands still. */
function StackRow({ items, direction }: { items: string[]; direction: "left" | "right" }) {
  return (
    <div className="stack-row relative overflow-hidden">
      <div className={`stack-track flex w-max gap-3 ${direction === "left" ? "stack-left" : "stack-right"}`}>
        {[...items, ...items].map((label, i) => (
          <span
            key={`${label}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-border bg-bg-surface px-4 py-2 text-[14px] text-text-secondary ${i >= items.length ? "stack-dup" : ""}`}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

function ZimdefGroups() {
  return (
    <div className="flex flex-col gap-3">
      {ZIMDEF_GROUPS.map((g) => (
        <div key={g.label} className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
          <span style={MONO} className="w-[104px] shrink-0 pt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--amber)]">
            {g.label}
          </span>
          <span className="flex flex-wrap gap-1.5">
            {g.items.map((item) => (
              <span key={item} className="rounded-full border border-border bg-bg-elevated px-2.5 py-1 text-[12.5px] text-text-secondary">
                {item}
              </span>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
