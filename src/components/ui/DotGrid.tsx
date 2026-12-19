"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type DotGridProps = {
  className?: string;
  dotColor?: string;
  spacing?: number;
  dotSize?: number;
  parallaxStrength?: number;
};

// Dot grid with a gentle shift towards the mouse. One transform write per
// frame at most, and only while the mouse moves; the CSS transition does the
// easing on the compositor (it was a spring running in JavaScript every frame).
// Off on touch screens and under reduced motion.
export function DotGrid({
  className,
  dotColor = "rgb(var(--accent-rgb)/0.18)",
  spacing = 40,
  dotSize = 1.5,
  parallaxStrength = 16,
}: DotGridProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;
    // Its own layer only where it moves (mouse screens).
    el.style.willChange = "transform";

    let raf = 0;
    let nx = 0;
    let ny = 0;
    const onMove = (e: PointerEvent) => {
      nx = (e.clientX / window.innerWidth - 0.5) * 2 * parallaxStrength;
      ny = (e.clientY / window.innerHeight - 0.5) * 2 * parallaxStrength;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          el.style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
        });
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [parallaxStrength]);

  // The grid moves under a still overlay that fades it into the page
  // colour. A CSS mask (on the grid or on a wrapper) was redrawn on every
  // mouse move; a plain overlay is only stacked.
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        ref={ref}
        style={{
          backgroundImage: `radial-gradient(circle at center, ${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
          backgroundSize: `${spacing}px ${spacing}px`,
        }}
        className="absolute -inset-20 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,var(--bg-primary)_75%)]" />
    </div>
  );
}
