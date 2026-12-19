import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

type FloatingBadgeProps = {
  label: string;
  position: { x: string; y: string };
  /** Start delay in milliseconds. */
  delay?: number;
  /** Seconds per float cycle. */
  duration?: number;
  className?: string;
};

// Floats in CSS (hero-float in globals.css), on the compositor. No frosted
// glass behind it: a backdrop blur on a moving badge is redrawn every frame.
export function FloatingBadge({
  label,
  position,
  delay = 0,
  duration = 6,
  className,
}: FloatingBadgeProps) {
  return (
    <div
      className={cn(
        "hero-float absolute z-30 hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-bg-elevated/95 px-3.5 py-1.5 text-xs font-medium tracking-wide text-text-secondary lg:flex",
        "shadow-[0_8px_24px_-4px_rgb(var(--accent-rgb)/0.15)]",
        className,
      )}
      style={
        {
          left: position.x,
          top: position.y,
          "--d": `${delay}ms`,
          "--float": `${duration}s`,
        } as CSSProperties
      }
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
      {label}
    </div>
  );
}
