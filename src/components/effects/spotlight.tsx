"use client";

import { useEffect } from "react";

/**
 * One pointer listener for every card. Sets --mx and --my on the hovered
 * [data-spotlight] or [data-glow] element and its matching ancestors.
 */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      const { clientX, clientY } = last;
      let el = (last.target as Element | null)?.closest?.("[data-spotlight],[data-glow]") as
        | HTMLElement
        | null;
      while (el) {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${clientX - rect.left}px`);
        el.style.setProperty("--my", `${clientY - rect.top}px`);
        el = el.parentElement?.closest("[data-spotlight],[data-glow]") as HTMLElement | null;
      }
    };

    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
