"use client";

import { m, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Draws the timeline line as you scroll. The entries are server rendered children. */
export function TimelineRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <div ref={ref} className="relative">
      <div aria-hidden className="absolute top-3 bottom-3 left-[19px] w-px bg-line md:left-1/2" />
      <m.div
        aria-hidden
        style={{ scaleY }}
        className="absolute top-3 bottom-3 left-[19px] w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-accent/0 md:left-1/2"
      />
      {children}
    </div>
  );
}
