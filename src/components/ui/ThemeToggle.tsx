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
 * Sun and moon switch (DECISIONS.md, 2026-12-19), drawn as on the approved
 * design canvas. Dark is the default; the choice is saved in localStorage
 * and set before first paint by the script in layout.tsx. In dark the knob
 * sits right, a dark stone with a mint crescent and two stars; in light it
 * slides left and becomes a warm sun. Transform and opacity only.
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
        "theme-track group relative h-10 w-[76px] shrink-0 rounded-full border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
    >
      {/* The other mode's sign, faint on the track */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={cn("theme-fade absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2", isLight ? "opacity-0" : "opacity-100")}
        fill="none"
        stroke="#5E6764"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={cn("theme-fade absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2", isLight ? "opacity-100" : "opacity-0")}
        fill="#A39C8C"
      >
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
      </svg>

      {/* Knob: a night moon with two stars, or a warm sun */}
      <span
        aria-hidden
        className={cn(
          "theme-knob absolute left-1 top-1 flex h-[30px] w-[30px] items-center justify-center rounded-full border",
          isLight ? "translate-x-0" : "translate-x-9",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className={cn("theme-fade theme-spin absolute h-4 w-4", isLight ? "opacity-100" : "opacity-0")}
          fill="none"
          stroke="#8A5A08"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="3.6" />
          <path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          className={cn("theme-fade absolute h-[15px] w-[15px]", isLight ? "opacity-0" : "opacity-100")}
          fill="#2EE6B8"
        >
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
          <circle cx="17.5" cy="5.5" r="0.9" />
          <circle cx="20.5" cy="9" r="0.6" />
        </svg>
      </span>
    </button>
  );
}
