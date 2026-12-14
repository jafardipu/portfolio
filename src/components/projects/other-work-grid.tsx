"use client";

import { AnimatePresence, m } from "motion/react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Item = { key: string; category: string; node: ReactNode };
type Category = { id: string; label: string };

/** Filter tabs and an animated grid. The cards are rendered on the server and passed in. */
export function OtherWorkGrid({ items, categories }: { items: Item[]; categories: readonly Category[] }) {
  const [filter, setFilter] = useState("all");

  const tabs = [
    { id: "all", label: "All", count: items.length },
    ...categories
      .map((c) => ({ ...c, count: items.filter((i) => i.category === c.id).length }))
      .filter((c) => c.count > 0),
  ];
  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter other work" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = tab.id === filter;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "relative rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                active ? "border-transparent text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
              )}
            >
              {active ? (
                <m.span
                  layoutId="work-filter"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-accent to-sky-300"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.55 }}
                />
              ) : null}
              <span className="relative flex items-center gap-2">
                {tab.label}
                <span className={cn("font-mono text-[11px]", active ? "text-bg/70" : "text-subtle")}>
                  {tab.count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <m.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item) => (
            <m.li
              key={item.key}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              {item.node}
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </div>
  );
}
