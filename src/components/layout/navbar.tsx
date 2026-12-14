"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

type NavItem = { id: string; label: string };

type Props = {
  items: readonly NavItem[];
  initials: string;
  name: string;
  email: string;
};

function subscribeScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

export function Navbar({ items, initials, name, email }: Props) {
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 16,
    () => false,
  );
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Highlight the section that sits in the middle of the screen.
  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const top = document.getElementById("top");
    const topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(null);
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    if (top) topObserver.observe(top);

    return () => {
      observer.disconnect();
      topObserver.disconnect();
    };
  }, [items]);

  // Mobile menu: lock scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "shell transition-[padding] duration-500 ease-out-expo",
          scrolled ? "pt-3" : "pt-5",
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl border px-3 py-2.5 transition-all duration-500 ease-out-expo sm:px-4",
            scrolled
              ? "border-line bg-bg/70 shadow-[0_8px_40px_-12px_rgb(0_0_0/0.6)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link
            href="/#top"
            className="group flex items-center gap-3 rounded-xl pr-2"
            aria-label={`${name}, back to top`}
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-accent to-accent-2 font-display text-sm font-bold text-bg transition-transform duration-500 ease-spring group-hover:rotate-[8deg] group-hover:scale-105">
              {initials}
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight whitespace-nowrap text-fg sm:block md:hidden lg:block">
              {name}
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block rounded-full px-3 py-2 text-sm transition-colors duration-300 lg:px-4",
                      isActive ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {isActive ? (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full border border-line bg-surface-2"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${email}`}
              className="group hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium whitespace-nowrap text-bg transition hover:bg-accent sm:inline-flex"
            >
              Email me
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-fg md:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 -z-10 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="shell flex h-full flex-col justify-center gap-2 pb-10">
              {items.map((item, index) => (
                <m.a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.05 + index * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight text-fg"
                >
                  <span className="font-mono text-sm text-accent">0{index + 1}</span>
                  {item.label}
                </m.a>
              ))}
              <m.a
                href={`mailto:${email}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-fg px-5 py-3 font-medium text-bg"
              >
                {email}
                <ArrowUpRight aria-hidden className="size-4" />
              </m.a>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
