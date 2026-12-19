import Link from "next/link";
import type { ComponentType } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Proof = { label: string; href: string };

type Service = {
  title: string;
  line: string;
  /** Examples of the work, never the whole offer (DECISIONS.md, 2026-12-19). */
  seenIn: Proof[];
  Drawing: ComponentType;
};

// Drawn pictures, no screenshots: the screenshots live in Selected work and
// would only repeat here (Daniel, 2026-12-19 round 3). Equal cards, three
// across from 1024 px, with "Something else in mind?" as the sixth. On a
// phone each service is a short row with a small picture.
// Broad on purpose: the projects are examples, never the whole offer.
const SERVICES: Service[] = [
  {
    title: "Websites and web apps",
    line: "Fast sites and apps that look sharp on every screen and win customers.",
    seenIn: [
      { label: "The Endoscopy Suite", href: "/projects/endoscopy-suite" },
      { label: "Tichtrux", href: "/projects/tichtrux" },
      { label: "FishTech", href: "/projects/fishtech-consultancy" },
    ],
    Drawing: WebDrawing,
  },
  {
    title: "Platforms and business systems",
    line: "Accounts, payments, bookings and dashboards, built around how you work.",
    seenIn: [
      { label: "Health & Longevity", href: "/projects/health-and-longevity" },
      { label: "Steadyhands", href: "/projects/steadyhands" },
    ],
    Drawing: PlatformDrawing,
  },
  {
    title: "AI and automation",
    line: "Assistants and workflows that take repetitive work off your team.",
    seenIn: [{ label: "FishTech Sales Agent", href: "/projects/fishtech-sales-agent" }],
    Drawing: AiDrawing,
  },
  {
    title: "Computer vision and edge",
    line: "Cameras and small computers that measure and decide on the spot.",
    seenIn: [
      { label: "FishTech Iris", href: "/projects/fishtech" },
      { label: "FishTech Feeder", href: "/projects/fishtech-feeder" },
    ],
    Drawing: VisionDrawing,
  },
  {
    title: "IT systems and infrastructure",
    line: "Servers, networks, security and support that keep it all running.",
    seenIn: [{ label: "Enterprise IT at ZIMDEF", href: "/#about" }],
    Drawing: InfraDrawing,
  },
];

// Drawing colours: theme variables only, so the pictures follow the theme
// (dark panels in dark mode, paper panels in light mode; round 3).
const C = {
  i: "rgb(var(--ink-rgb) / 0.3)",
  i2: "rgb(var(--ink-rgb) / 0.5)",
  a: "var(--accent)",
  p: "var(--bg-surface)",
  p2: "var(--bg-elevated)",
  bg: "var(--bg-primary)",
  acc06: "rgb(var(--accent-rgb) / 0.06)",
  acc16: "rgb(var(--accent-rgb) / 0.16)",
  acc28: "rgb(var(--accent-rgb) / 0.28)",
  acc35: "rgb(var(--accent-rgb) / 0.35)",
} as const;

const PANEL =
  "bg-bg-elevated bg-[radial-gradient(100%_100%_at_50%_0%,rgb(var(--accent-rgb)/0.12)_0%,transparent_75%)]";

function Picture({ Drawing, className }: { Drawing: ComponentType; className: string }) {
  return (
    <div aria-hidden className={`${PANEL} ${className}`}>
      <svg viewBox="0 0 120 80" className="h-full w-full">
        <Drawing />
      </svg>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-x-clip py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <Reveal as="header" className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="max-w-[16ch] font-heading text-[clamp(2.25rem,7vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-text-primary">
            I build software that runs in the{" "}
            <span className="text-accent">real world.</span>
          </h2>
          <p className="max-w-[360px] text-[16px] leading-[1.55] text-text-secondary md:text-right">
            From a first website to the systems that run a whole operation.
          </p>
        </Reveal>

        <ul className="mt-8 grid grid-cols-1 md:mt-12 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-5">
          {SERVICES.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 3) * 70}>
              {/* Phone: a short row. From 768 px: a card with the picture on top. */}
              <article className="group flex h-full items-start gap-4 border-t border-border py-5 md:flex-col md:items-stretch md:gap-0 md:overflow-hidden md:rounded-[16px] md:border md:bg-bg-surface md:py-0 md:transition-[border-color,transform] md:duration-300 md:hover:-translate-y-0.5 md:hover:border-border-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <Picture
                  Drawing={service.Drawing}
                  className="h-16 w-[84px] shrink-0 rounded-[12px] p-1.5 md:h-[180px] md:w-full md:rounded-none md:px-8 md:py-6"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:gap-2 md:p-6">
                  <h3 className="font-heading text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] text-text-primary md:text-[20px]">
                    {service.title}
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-text-secondary md:text-[15px] md:leading-[1.55]">
                    {service.line}
                  </p>
                  <p className="mt-auto hidden pt-3 text-[13px] text-text-tertiary md:block">
                    Seen in{" "}
                    {service.seenIn.map((p, j) => (
                      <span key={p.href}>
                        {j > 0 ? " · " : null}
                        <Link
                          href={p.href}
                          className="text-text-secondary underline decoration-ink/20 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          {p.label}
                        </Link>
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal as="li" delay={140} className="mt-3 md:mt-0">
            <Link
              href="#contact"
              className="group flex h-full flex-col justify-end gap-2 rounded-[16px] border border-dashed border-accent/40 p-5 transition-colors duration-300 hover:border-accent md:min-h-[300px] md:p-7"
            >
              <span className="font-heading text-[18px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[26px] md:tracking-[-0.03em]">
                Something else in mind?
              </span>
              <span className="text-[15px] text-text-secondary md:text-[16px]">
                If it runs on software, let&apos;s talk.
              </span>
              <span className="mt-1 inline-flex items-center gap-2 text-[15px] font-medium text-accent md:mt-2">
                Start a conversation
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </Link>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}

function WebDrawing() {
  return (
    <>
      <rect x="10" y="12" width="78" height="52" rx="4" fill={C.p} stroke={C.i} strokeWidth="0.8"/><line x1="10" y1="21" x2="88" y2="21" stroke={C.i} strokeWidth="0.8"/><circle cx="15" cy="16.5" r="1.3" fill={C.i2}/><circle cx="19.5" cy="16.5" r="1.3" fill={C.i2}/><rect x="17" y="28" width="34" height="4" rx="1" fill={C.i2}/><rect x="17" y="36" width="24" height="2.4" rx="1" fill={C.i}/><rect x="17" y="41" width="28" height="2.4" rx="1" fill={C.i}/><rect x="17" y="49" width="16" height="6" rx="3" fill={C.a}/><rect x="56" y="28" width="24" height="26" rx="2" fill={C.p2} stroke={C.i} strokeWidth="0.6"/><rect x="80" y="30" width="26" height="42" rx="5" fill={C.p2} stroke={C.i2} strokeWidth="0.9"/><rect x="84" y="38" width="14" height="2.6" rx="1" fill={C.i2}/><rect x="84" y="43" width="18" height="2" rx="1" fill={C.i}/><rect x="84" y="62" width="10" height="5" rx="2.5" fill={C.a} className="infra-blink"/>
    </>
  );
}

function PlatformDrawing() {
  return (
    <>
      <rect x="12" y="10" width="96" height="60" rx="4" fill={C.p} stroke={C.i} strokeWidth="0.8"/><rect x="12" y="10" width="20" height="60" rx="4" fill={C.p2}/><rect x="17" y="18" width="10" height="2" rx="1" fill={C.a}/><rect x="17" y="24" width="10" height="2" rx="1" fill={C.i}/><rect x="17" y="30" width="10" height="2" rx="1" fill={C.i}/><rect x="38" y="16" width="30" height="16" rx="2" fill={C.p2} stroke={C.i} strokeWidth="0.6"/><rect x="42" y="20" width="10" height="2" rx="1" fill={C.i2}/><rect x="42" y="25" width="18" height="3.4" rx="1" fill={C.a}/><rect x="72" y="16" width="30" height="16" rx="2" fill={C.p2} stroke={C.i} strokeWidth="0.6"/><rect x="76" y="20" width="10" height="2" rx="1" fill={C.i2}/><rect x="76" y="25" width="14" height="3.4" rx="1" fill={C.i2}/><g fill={C.i2}><rect x="40" y="52" width="5" height="12"/><rect x="48" y="46" width="5" height="18"/><rect x="56" y="55" width="5" height="9"/><rect x="64" y="42" width="5" height="22"/></g><rect x="72" y="38" width="5" height="26" fill={C.a} className="infra-blink"/><rect x="82" y="40" width="20" height="2" rx="1" fill={C.i}/><rect x="82" y="46" width="16" height="2" rx="1" fill={C.i}/><rect x="82" y="52" width="18" height="2" rx="1" fill={C.i}/>
    </>
  );
}

function AiDrawing() {
  return (
    <>
      <rect x="10" y="14" width="44" height="14" rx="7" fill={C.p2} stroke={C.i} strokeWidth="0.7"/><rect x="16" y="19.5" width="28" height="2.6" rx="1.3" fill={C.i2}/><rect x="26" y="34" width="44" height="14" rx="7" fill={C.acc16} stroke={C.a} strokeWidth="0.7"/><rect x="32" y="39.5" width="30" height="2.6" rx="1.3" fill={C.a}/><rect x="10" y="54" width="34" height="14" rx="7" fill={C.p2} stroke={C.i} strokeWidth="0.7"/><rect x="16" y="59.5" width="18" height="2.6" rx="1.3" fill={C.i2}/><path d="M70 41 H82" stroke={C.a} strokeWidth="0.7" strokeDasharray="1.4 1.4"/><circle cx="96" cy="26" r="7" fill={C.p} stroke={C.i2} strokeWidth="0.8"/><circle cx="96" cy="56" r="7" fill={C.p} stroke={C.i2} strokeWidth="0.8"/><circle cx="88" cy="41" r="7" fill={C.p} stroke={C.a} strokeWidth="0.9"/><path d="M88 37.5 l1 2.5 2.5 1 -2.5 1 -1 2.5 -1 -2.5 -2.5 -1 2.5 -1z" fill={C.a} className="infra-blink"/><path d="M92 36 L94 32 M92 46 L94 50" stroke={C.i2} strokeWidth="0.7"/><rect x="93" y="24" width="6" height="1.6" rx=".8" fill={C.i2}/><rect x="93" y="54.5" width="6" height="1.6" rx=".8" fill={C.i2}/>
    </>
  );
}

function VisionDrawing() {
  return (
    <>
      <rect x="52" y="4" width="16" height="9" rx="2" fill={C.p2} stroke={C.i2} strokeWidth="0.8"/><circle cx="60" cy="8.5" r="2.4" fill={C.a} className="infra-blink"/><path d="M60 13 L22 60 M60 13 L98 60" stroke={C.acc28} strokeWidth="0.6"/><path d="M8 50 Q20 46 32 50 T56 50 T80 50 T104 50 T116 50 V76 H8Z" fill={C.acc06} stroke={C.i} strokeWidth="0.7"/><path d="M38 60 q10 -7 22 0 q-10 7 -22 0z M60 60 l5 -4 v8z" fill={C.i2}/><rect x="34" y="53" width="34" height="14" fill="none" stroke={C.a} strokeWidth="0.8" strokeDasharray="2 1.4"/><rect x="34" y="48" width="20" height="5" fill={C.a}/><rect x="36" y="49.5" width="16" height="2" rx="1" fill={C.bg}/><path d="M80 66 q6 -4 12 0 q-6 4 -12 0z" fill={C.i}/>
    </>
  );
}

function InfraDrawing() {
  return (
    <>
      <g stroke={C.acc35} strokeWidth="0.5" strokeDasharray="1.2 1.2"><line x1="60" y1="24" x2="24" y2="50"/><line x1="60" y1="24" x2="60" y2="50"/><line x1="60" y1="24" x2="96" y2="50"/></g><g><rect x="48" y="10" width="24" height="16" rx="2" fill={C.p} stroke={C.i} strokeWidth="0.5"/><line x1="52" x2="64" y1="15" y2="15" stroke={C.i} strokeWidth="0.7"/><line x1="52" x2="64" y1="20" y2="20" stroke={C.i} strokeWidth="0.7"/><circle cx="68" cy="15" r="1.2" fill={C.a} className="infra-blink" style={{ animationDelay: "0.0s" }}/><circle cx="68" cy="20" r="1.2" fill={C.i2}/></g><g><rect x="12" y="50" width="24" height="16" rx="2" fill={C.p} stroke={C.i} strokeWidth="0.5"/><line x1="16" x2="28" y1="55" y2="55" stroke={C.i} strokeWidth="0.7"/><line x1="16" x2="28" y1="60" y2="60" stroke={C.i} strokeWidth="0.7"/><circle cx="32" cy="55" r="1.2" fill={C.a} className="infra-blink" style={{ animationDelay: "0.4s" }}/><circle cx="32" cy="60" r="1.2" fill={C.i2}/></g><g><rect x="48" y="50" width="24" height="16" rx="2" fill={C.p} stroke={C.i} strokeWidth="0.5"/><line x1="52" x2="64" y1="55" y2="55" stroke={C.i} strokeWidth="0.7"/><line x1="52" x2="64" y1="60" y2="60" stroke={C.i} strokeWidth="0.7"/><circle cx="68" cy="55" r="1.2" fill={C.a} className="infra-blink" style={{ animationDelay: "0.8s" }}/><circle cx="68" cy="60" r="1.2" fill={C.i2}/></g><g><rect x="84" y="50" width="24" height="16" rx="2" fill={C.p} stroke={C.i} strokeWidth="0.5"/><line x1="88" x2="100" y1="55" y2="55" stroke={C.i} strokeWidth="0.7"/><line x1="88" x2="100" y1="60" y2="60" stroke={C.i} strokeWidth="0.7"/><circle cx="104" cy="55" r="1.2" fill={C.a} className="infra-blink" style={{ animationDelay: "1.2000000000000002s" }}/><circle cx="104" cy="60" r="1.2" fill={C.i2}/></g>
    </>
  );
}
