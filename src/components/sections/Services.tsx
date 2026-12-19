import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type Proof = { label: string; href: string };

type Service = {
  title: string;
  line: string;
  /** Examples of the work, never the whole offer (DECISIONS.md, 2026-12-19). */
  seenIn: Proof[];
  visual: ReactNode;
  /** Grid placement from 1024 px (six columns). */
  span: string;
};

// A card grid with real pictures of the work (Daniel, 2026-12-19: the row
// layout read like a table). Broad on purpose: the projects are examples,
// and a list of clients never ends with "and".
const SERVICES: Service[] = [
  {
    title: "Websites and web apps",
    line: "Fast, secure sites that look sharp on every screen and win customers.",
    seenIn: [
      { label: "The Endoscopy Suite", href: "/projects/endoscopy-suite" },
      { label: "Tichtrux", href: "/projects/tichtrux" },
      { label: "FishTech", href: "/projects/fishtech-consultancy" },
    ],
    visual: <WebsitesVisual />,
    span: "lg:col-span-4",
  },
  {
    title: "Platforms and business systems",
    line: "Accounts, payments, bookings and dashboards, built around how you work.",
    seenIn: [
      { label: "Health & Longevity", href: "/projects/health-and-longevity" },
      { label: "Steadyhands", href: "/projects/steadyhands" },
    ],
    visual: <Shot src="/images/health-longevity/hl-admin-today-desktop.jpg" position="object-top" />,
    span: "lg:col-span-2",
  },
  {
    title: "AI and automation",
    line: "Assistants and workflows that take repetitive work off your team.",
    seenIn: [{ label: "FishTech Sales Agent", href: "/projects/fishtech-sales-agent" }],
    visual: <Shot src="/images/fishtech-sales-agent/ops-overview-desktop.jpg" position="object-left-top" />,
    span: "lg:col-span-2",
  },
  {
    title: "Computer vision and edge",
    line: "Cameras and small computers that measure and decide on the spot.",
    seenIn: [
      { label: "FishTech Iris", href: "/projects/fishtech" },
      { label: "FishTech Feeder", href: "/projects/fishtech-feeder" },
    ],
    visual: <Shot src="/images/iris/iris-pond-rig.jpg" position="object-center" />,
    span: "lg:col-span-2",
  },
  {
    title: "IT systems and infrastructure",
    line: "Servers, networks, security and support that keep it all running.",
    seenIn: [{ label: "Enterprise IT at ZIMDEF", href: "/#about" }],
    visual: <InfraVisual />,
    span: "lg:col-span-2",
  },
];

const MONO = { fontFamily: "var(--font-jetbrains-mono)" } as const;

export function Services() {
  return (
    <section id="services" className="relative overflow-x-clip py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <Reveal as="header" className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="font-heading text-[clamp(2.25rem,7vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-text-primary">
            What I build for you.
          </h2>
          <p className="max-w-[360px] text-[16px] leading-[1.55] text-text-secondary md:text-right">
            From a first website to the systems that run a whole operation.
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, i) => (
            <Reveal
              as="li"
              key={service.title}
              delay={(i % 3) * 70}
              className={`${service.span} ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-border bg-bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-border-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                <div
                  className={`on-dark relative overflow-hidden bg-bg-elevated ${i === 0 ? "aspect-[16/9] lg:aspect-auto lg:h-[300px]" : "aspect-[16/10] lg:aspect-auto lg:h-[190px]"}`}
                >
                  {service.visual}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-5 md:p-6">
                  <h3 className="font-heading text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-text-primary md:text-[22px]">
                    {service.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-text-secondary">{service.line}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                    <span style={MONO} className="mr-1 text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
                      Seen in
                    </span>
                    {service.seenIn.map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        className="inline-flex min-h-8 items-center rounded-full border border-border px-3 text-[13px] text-text-primary transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {p.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-4">
          <Link
            href="#contact"
            className="group flex flex-col gap-3 rounded-[16px] border border-dashed border-ink/20 px-6 py-5 transition-colors duration-300 hover:border-accent sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-[17px] text-text-primary">
              Something else in mind?{" "}
              <span className="text-text-secondary">If it runs on software, let&apos;s talk.</span>
            </span>
            <span className="inline-flex items-center gap-2 text-[15px] font-medium text-accent">
              Start a conversation
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Shot({ src, position }: { src: string; position: string }) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"
        className={`object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
      />
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
    </>
  );
}

/** Two real client sites: a desktop screen with a phone in front. */
function WebsitesVisual() {
  return (
    <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_20%_0%,#123a52_0%,#0b1a26_55%,#070d12_100%)]">
      <div className="absolute left-[5%] top-[10%] w-[66%] overflow-hidden rounded-[10px] border border-ink/10 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.7)] transition-transform duration-700 ease-out group-hover:-translate-y-1 motion-reduce:transition-none">
        <div className="relative aspect-[16/10]">
          <Image src="/images/endoscopy-suite/es-home-desktop.jpg" alt="" fill sizes="(max-width: 1024px) 66vw, 520px" className="object-cover object-top" />
        </div>
      </div>
      <div className="absolute right-[6%] top-[14%] w-[22%] overflow-hidden rounded-[14px] border border-ink/15 bg-[#050A14] p-[3px] shadow-[0_28px_56px_-12px_rgb(0_0_0/0.75)] transition-transform duration-700 ease-out group-hover:-translate-y-2 motion-reduce:transition-none">
        <div className="relative aspect-[390/844] overflow-hidden rounded-[11px]">
          <Image src="/images/tichtrux/tt-home-phone.jpg" alt="" fill sizes="180px" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

/** Drawn, not a photo: a small network of servers and links. */
function InfraVisual() {
  const nodes = [
    { x: 50, y: 22 },
    { x: 20, y: 62 },
    { x: 50, y: 62 },
    { x: 80, y: 62 },
  ];
  return (
    <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_0%,#10241f_0%,#0a1412_60%,#070c0b_100%)]">
      <svg viewBox="0 0 100 80" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full" aria-hidden>
        {nodes.slice(1).map((n) => (
          <line key={n.x} x1={50} y1={28} x2={n.x} y2={n.y - 6} stroke="rgb(46 230 184 / 0.35)" strokeWidth={0.4} strokeDasharray="1.2 1.2" />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            <rect x={n.x - 9} y={n.y - 6} width={18} height={12} rx={1.6} fill="#121a18" stroke="rgb(242 244 243 / 0.18)" strokeWidth={0.35} />
            <line x1={n.x - 6} x2={n.x + 3} y1={n.y - 2} y2={n.y - 2} stroke="rgb(242 244 243 / 0.25)" strokeWidth={0.5} />
            <line x1={n.x - 6} x2={n.x + 3} y1={n.y + 1.5} y2={n.y + 1.5} stroke="rgb(242 244 243 / 0.25)" strokeWidth={0.5} />
            <circle cx={n.x + 6} cy={n.y - 2} r={0.9} fill="#2EE6B8" className="infra-blink" style={{ animationDelay: `${i * 0.4}s` }} />
            <circle cx={n.x + 6} cy={n.y + 1.5} r={0.9} fill="rgb(242 244 243 / 0.35)" />
          </g>
        ))}
      </svg>
    </div>
  );
}
