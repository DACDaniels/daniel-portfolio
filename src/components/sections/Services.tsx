import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

type Proof = { label: string; href: string };

type Service = {
  title: string;
  line: string;
  /** Examples of the work, never the whole offer (DECISIONS.md, 2026-12-19). */
  seenIn: Proof[];
};

// Broad on purpose: each service names what it covers, and the projects are
// only examples. Never close a list of clients with "and".
const SERVICES: Service[] = [
  {
    title: "Websites and web apps",
    line: "Fast, secure websites and web applications that look sharp on every screen and turn visitors into customers.",
    seenIn: [
      { label: "The Endoscopy Suite", href: "/projects/endoscopy-suite" },
      { label: "Tichtrux", href: "/projects/tichtrux" },
      { label: "FishTech", href: "/projects/fishtech-consultancy" },
    ],
  },
  {
    title: "Platforms and business systems",
    line: "Custom platforms with accounts, payments, bookings and dashboards, built around how your business runs.",
    seenIn: [
      { label: "Health & Longevity", href: "/projects/health-and-longevity" },
      { label: "Steadyhands", href: "/projects/steadyhands" },
    ],
  },
  {
    title: "AI and automation",
    line: "AI assistants, agents and automated workflows that take repetitive work off your team, day and night.",
    seenIn: [{ label: "FishTech Sales Agent", href: "/projects/fishtech-sales-agent" }],
  },
  {
    title: "Computer vision and edge",
    line: "Cameras, sensors and small computers that see, measure and decide on the spot, even offline.",
    seenIn: [
      { label: "FishTech Iris", href: "/projects/fishtech" },
      { label: "FishTech Feeder", href: "/projects/fishtech-feeder" },
    ],
  },
  {
    title: "IT systems and infrastructure",
    line: "Servers, networks, security and support that keep everything else running.",
    seenIn: [{ label: "Enterprise IT at ZIMDEF", href: "/#about" }],
  },
];

const MONO = { fontFamily: "var(--font-jetbrains-mono)" } as const;

export function Services() {
  return (
    <section id="services" className="relative overflow-x-clip py-24 md:py-32">
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-10">
        <Reveal as="header" className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="font-heading text-[clamp(2.25rem,7vw,3.5rem)] font-semibold leading-[1] tracking-[-0.04em] text-text-primary">
            What I build for you.
          </h2>
          <p className="max-w-[380px] text-[17px] leading-[1.55] text-text-secondary md:text-right">
            From a first website to the systems that run a whole operation.
          </p>
        </Reveal>

        <ol className="mt-12 flex flex-col border-b border-border md:mt-14">
          {SERVICES.map((service, i) => (
            <Reveal
              as="li"
              key={service.title}
              delay={i * 60}
              className="group relative grid grid-cols-[40px_minmax(0,1fr)] gap-x-4 gap-y-3 border-t border-border py-8 md:grid-cols-[64px_minmax(0,1.1fr)_minmax(0,1fr)] md:gap-x-8 md:py-10 lg:grid-cols-[72px_minmax(0,1.1fr)_minmax(0,1fr)_270px] lg:items-center"
            >
              {/* Accent rule that draws in on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <span style={MONO} className="pt-1.5 text-[15px] text-accent md:pt-2 lg:pt-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-heading text-[clamp(1.5rem,4.6vw,2.125rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-text-primary">
                {service.title}
              </h3>
              <p className="col-start-2 text-[16px] leading-[1.6] text-text-secondary md:col-start-3 md:row-start-1 md:text-[17px] lg:text-[18px]">
                {service.line}
              </p>
              <div className="col-start-2 flex flex-col gap-1.5 md:col-start-3 lg:col-start-4 lg:row-start-1">
                <span style={MONO} className="text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
                  Seen in
                </span>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-0 text-[15px] text-text-primary md:gap-y-1">
                  {service.seenIn.map((p) => (
                    <span key={p.href} className="inline-flex items-center">
                      <Link
                        href={p.href}
                        className="inline-flex min-h-11 items-center underline decoration-ink/20 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:min-h-0"
                      >
                        {p.label}
                      </Link>
                    </span>
                  ))}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-8">
          <p className="text-[17px] leading-[1.6] text-text-secondary md:text-[18px]">
            Something else in mind? If it runs on software,{" "}
            <Link
              href="#contact"
              className="font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
            >
              let&apos;s talk
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
