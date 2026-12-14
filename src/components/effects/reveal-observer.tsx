"use client";

import { useEffect } from "react";

/**
 * One observer for the whole page.
 * - [data-reveal]: fades in once when it scrolls into view.
 * - [data-inview]: gets .is-in while on screen, so looping CSS animations
 *   only run when someone can see them.
 */
export function RevealObserver() {
  useEffect(() => {
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );

    const inView = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-in", entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );

    const scan = (root: ParentNode) => {
      root.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => reveal.observe(el));
      root.querySelectorAll("[data-inview]").forEach((el) => inView.observe(el));
    };
    scan(document);

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            if (node.matches("[data-reveal]:not(.is-in)")) reveal.observe(node);
            if (node.matches("[data-inview]")) inView.observe(node);
            scan(node);
          }
        });
      }
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      reveal.disconnect();
      inView.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
