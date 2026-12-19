"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CommandPaletteHint, CommandPaletteIconButton } from "@/components/ui/CommandPaletteLauncher";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/cn";
import { HAS_TESTIMONIALS } from "@/data/testimonials";

type NavLink = {
  label: string;
  id: string;
  /** A separate page rather than a section of the home page. */
  page?: string;
  /** Shorter label for the bar below 2xl, where seven links must fit. */
  short?: string;
  /** Left out of the bar below xl, where it duplicates the Contact Me button. */
  barFromXl?: boolean;
  /** Hidden in the bar below 1024 px, where the search icon needs the room (the logo goes home). */
  barFromLg?: boolean;
  /** In the full-screen menu only, never the bar (the bar has no room). */
  menuOnly?: boolean;
};

const LINKS: NavLink[] = [
  { label: "Home", id: "home", barFromLg: true },
  // In the bar, Work opens a small menu: Client work, Personal projects, All projects.
  { label: "Work", id: "projects" },
  { label: "Client work", id: "client-work", page: "/clients", menuOnly: true },
  { label: "Personal projects", id: "personal-projects", page: "/personal", menuOnly: true },
  { label: "All projects", id: "all-projects", page: "/projects", menuOnly: true },
  { label: "Achievements", id: "achievements" },
  { label: "How I build", id: "how-i-build" },
  { label: "About", id: "about" },
  // Only when a testimonial with written permission exists (src/data/testimonials.ts).
  ...(HAS_TESTIMONIALS ? [{ label: "Testimonials", id: "testimonials", menuOnly: true }] : []),
  { label: "Contact", id: "contact", barFromXl: true },
  { label: "Hiring? Start here", short: "Hiring?", id: "hire", page: "/hire" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const bgAlpha = useTransform(scrollY, [0, 80], [0, 0.8]);
  // Two values only: an animated blur radius forced a full redraw of the
  // glass on every scroll frame between 0 and 80 px.
  const blurPx = useTransform(scrollY, (v) => (v > 8 ? 14 : 0));
  const borderAlpha = useTransform(scrollY, [0, 80], [0, 0.06]);
  const eyebrowOpacity = useTransform(scrollY, [220, 320], [0, 1]);
  const eyebrowX = useTransform(scrollY, [220, 320], [-6, 0]);

  const bg = useMotionTemplate`rgba(8, 8, 8, ${bgAlpha})`;
  const backdrop = useMotionTemplate`blur(${blurPx}px) saturate(140%)`;
  const borderBottomColor = useMotionTemplate`rgba(255, 255, 255, ${borderAlpha})`;

  const pathname = usePathname();
  const onHomePage = pathname === "/";
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");

  const linksWithHrefs = useMemo(
    () =>
      LINKS.map((link) => ({
        ...link,
        href: link.page ?? (onHomePage ? `#${link.id}` : `/#${link.id}`),
      })),
    [onHomePage],
  );

  // Filtered links shared before the filters moved (/#work-websites) now
  // open the same filter on /projects.
  useEffect(() => {
    if (onHomePage && window.location.hash.startsWith("#work-")) {
      window.location.replace(`/projects${window.location.hash}`);
    }
  }, [onHomePage]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!onHomePage) return;
    if (typeof window === "undefined") return;

    const ids = LINKS.filter((l) => !l.page).map((l) => l.id);
    const observers: IntersectionObserver[] = [];

    const visibility: Record<string, number> = {};
    const ratios: Record<string, number> = {};

    const handle = () => {
      let bestId = ids[0];
      let bestScore = -Infinity;
      for (const id of ids) {
        const score = (visibility[id] ?? 0) * (ratios[id] ?? 0);
        if (score > bestScore) {
          bestScore = score;
          bestId = id;
        }
      }
      if (bestId) setActiveId(bestId);
    };

    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            visibility[id] = entry.isIntersecting ? 1 : 0;
            ratios[id] = entry.intersectionRatio;
          }
          handle();
        },
        {
          threshold: [0, 0.15, 0.35, 0.55, 0.85],
          rootMargin: "-80px 0px -40% 0px",
        },
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [onHomePage]);

  return (
    <>
      <motion.header
        style={{
          background: bg,
          backdropFilter: backdrop,
          WebkitBackdropFilter: backdrop,
          borderBottom: "1px solid transparent",
          borderBottomColor,
        }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <nav className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 md:px-10">
          <div className="flex items-baseline gap-3">
            <a
              href={onHomePage ? "#home" : "/"}
              className="group relative inline-flex min-h-11 items-center font-heading text-2xl font-bold tracking-tight text-text-primary transition-colors duration-300 hover:text-accent"
            >
              DAC<span className="text-accent">.</span>
            </a>
            {onHomePage ? (
              <motion.span
                aria-hidden
                style={{
                  opacity: eyebrowOpacity,
                  x: eyebrowX,
                }}
                className="hidden text-text-tertiary xl:inline-block"
              >
                <span
                  style={{
                    fontFamily: "var(--font-jetbrains-mono)",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  <span className="text-accent">{"//"}</span> section ·{" "}
                  <span className="text-text-secondary">{activeId}</span>
                </span>
              </motion.span>
            ) : null}
          </div>

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex lg:gap-1">
            {linksWithHrefs.filter((link) => !link.menuOnly).map((link) => {
              const isActive = link.page
                ? pathname === link.page
                : onHomePage && activeId === link.id;
              return (
                link.id === "projects" ? (
                  <WorkMenu
                    key={link.id}
                    active={pathname === "/clients" || pathname === "/personal" || pathname === "/projects" || (onHomePage && activeId === "projects")}
                  />
                ) : (
                <li
                  key={link.id}
                  className={link.barFromXl ? "hidden xl:block" : link.barFromLg ? "hidden lg:block" : undefined}
                >
                  <MagneticButton
                    href={link.href}
                    strength={10}
                    className={cn(
                      "group relative whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium transition-colors duration-300 lg:px-3 lg:text-sm xl:px-4",
                      isActive
                        ? "text-text-primary"
                        : "text-text-secondary hover:text-text-primary",
                    )}
                  >
                    <span className="relative">
                      {link.short ? (
                        <>
                          <span className="2xl:hidden">{link.short}</span>
                          <span className="hidden 2xl:inline">{link.label}</span>
                        </>
                      ) : (
                        link.label
                      )}
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300",
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100",
                        )}
                        style={
                          isActive
                            ? { boxShadow: "0 0 8px rgba(0,229,192,0.6)" }
                            : undefined
                        }
                      />
                    </span>
                  </MagneticButton>
                </li>
                )
              );
            })}
          </ul>

          <div className="flex items-center gap-2 md:gap-3">
          <CommandPaletteIconButton className="lg:hidden" />
          <div className="hidden items-center gap-3 md:flex">
            <CommandPaletteHint className="hidden lg:inline-flex" />
            <MagneticButton
              href={onHomePage ? "#contact" : "/#contact"}
              strength={14}
              className="group relative overflow-hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg-primary shadow-[0_8px_24px_-4px_rgba(0,229,192,0.4)] transition-shadow duration-300 hover:shadow-[0_12px_32px_-4px_rgba(0,229,192,0.6)]"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
              <span className="relative" style={{ color: "#080808" }}>
                Contact Me
              </span>
            </MagneticButton>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-border md:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-5 bg-text-primary transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-1",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-5 bg-text-primary transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-1",
              )}
            />
          </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-bg-primary/95 backdrop-blur-xl md:hidden"
          >
            {linksWithHrefs.map((link, i) => (
              <motion.a
                key={link.id}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i + 0.1, duration: 0.4 }}
                className="font-heading text-4xl font-bold tracking-tight text-text-primary transition-colors hover:text-accent"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={onHomePage ? "#contact" : "/#contact"}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="mt-6 rounded-full bg-accent px-8 py-3 text-sm font-semibold text-bg-primary"
            >
              Contact Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const WORK_ITEMS = [
  { label: "Client work", hint: "Websites and systems for businesses", href: "/clients" },
  { label: "Personal projects", hint: "Things I build for myself", href: "/personal" },
  { label: "All projects", hint: "Everything, with filters", href: "/projects" },
] as const;

/**
 * "Work" in the bar: a small menu with Client work, Personal projects and All projects. Opens
 * on hover, on click and from the keyboard; Escape or leaving closes it.
 * Only opacity and transform change.
 */
function WorkMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative"
      // Hover opens for a mouse only; a tap would open and then toggle shut.
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setOpen(false);
      }}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="work-menu"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-medium transition-colors duration-300 lg:px-3 lg:text-sm xl:px-4",
          active ? "text-text-primary" : "text-text-secondary hover:text-text-primary",
        )}
      >
        <span className="relative">
          Work
          <span
            className={cn(
              "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300",
              active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
            )}
            style={active ? { boxShadow: "0 0 8px rgba(0,229,192,0.6)" } : undefined}
          />
        </span>
        <svg
          aria-hidden
          viewBox="0 0 10 6"
          className={cn("h-1.5 w-2.5 transition-transform duration-200", open ? "rotate-180" : "")}
        >
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* pt-2 bridges the gap, so the pointer can travel into the menu. */}
      <div
        className={cn(
          "absolute left-1/2 top-full -translate-x-1/2 pt-2 transition-[opacity,transform] duration-200 motion-reduce:transition-none",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul
          id="work-menu"
          className="w-[260px] rounded-[16px] border border-border bg-[#0d0d0d]/95 p-1.5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.8),0_8px_24px_-8px_rgba(0,229,192,0.12)] backdrop-blur-md"
        >
          {WORK_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 flex-col justify-center rounded-[12px] px-3.5 py-2.5 transition-colors duration-200 hover:bg-white/[0.05] focus-visible:bg-white/[0.05] focus-visible:outline-none"
              >
                <span className="text-sm font-medium text-text-primary">{item.label}</span>
                <span className="text-[12px] leading-[1.5] text-text-tertiary">{item.hint}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
