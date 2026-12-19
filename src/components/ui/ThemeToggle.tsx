"use client";

import { useEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Theme = "dark" | "light";

const THEME_COLOR: Record<Theme, string> = { dark: "#0A0B0B", light: "#F5F2EB" };

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

/**
 * Theme switch: one round button with a half-filled circle (DECISIONS.md,
 * 2026-12-19 round 3; it replaced the sun and moon switch, whose orange
 * sun read as an AI app). The filled half turns over when you switch. A
 * saved choice wins; on a first visit the script in layout.tsx follows
 * the device's own setting. Transform only.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // The <html> attribute is the source of truth (set before paint).
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);

  useEffect(() => {
    if (readTheme() === "light") applyTheme("light");
  }, []);

  const isLight = theme === "light";

  function toggle() {
    const next: Theme = isLight ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label="Light mode"
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggle}
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-text-primary transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:opacity-80",
        className,
      )}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="theme-half h-[22px] w-[22px]">
        <circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3.75a8.25 8.25 0 0 1 0 16.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
