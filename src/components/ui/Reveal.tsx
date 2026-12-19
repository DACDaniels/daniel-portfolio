"use client";

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useScrollReveal } from "@/lib/useScrollReveal";

/**
 * Fade and rise once when scrolled into view, done in CSS (globals.css,
 * ".reveal"), so the section around it can stay a server component.
 * Shows at once under reduced motion, and after a timeout if the observer
 * never fires.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "header";
}) {
  const { ref, revealed } = useScrollReveal<HTMLElement>({ amount: 0.15 });
  return (
    <Tag
      ref={ref as never}
      data-shown={revealed ? "" : undefined}
      className={cn("reveal", className)}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
