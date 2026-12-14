import {
  ArrowUp,
  ArrowUpRight,
  Database,
  Globe,
  LayoutTemplate,
  Lightbulb,
  Server,
  ServerCog,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { SocialIcon } from "@/components/ui/social-icon";
import {
  clockTimeZone,
  exploring,
  featuredProjects,
  navItems,
  profile,
  projectTitle,
  skillGroups,
  socials,
  visibleSocials,
} from "@/data/profile";
import { getToday } from "@/lib/dates";
import { getTech } from "@/lib/tech";
import { LiveClock } from "./live-clock";
import { FooterTerminal, type TerminalInfo } from "./terminal";

const PIPELINE: { icon: LucideIcon; label: string }[] = [
  { icon: Lightbulb, label: "Idea" },
  { icon: Database, label: "Schema" },
  { icon: Server, label: "API" },
  { icon: LayoutTemplate, label: "Interface" },
  { icon: ServerCog, label: "Deploy" },
  { icon: Globe, label: "Live" },
];

function Pipeline() {
  return (
    <div data-inview className="relative mt-10">
      <div aria-hidden className="absolute top-1/2 right-6 left-6 hidden h-px -translate-y-1/2 bg-line sm:block">
        <span className="loop pipe-pulse absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_16px_4px_rgb(96_165_250/0.6)]" />
      </div>
      <ol className="relative grid grid-cols-3 gap-3 sm:flex sm:justify-between">
        {PIPELINE.map(({ icon: Icon, label }, index) => (
          <li key={label} className="flex flex-col items-center gap-2">
            <span
              className="loop pipe-step grid size-12 place-items-center rounded-2xl border border-line bg-bg text-muted"
              style={{ "--i": index } as CSSProperties}
            >
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="font-mono text-[11px] tracking-wider text-subtle uppercase">{label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function terminalInfo(): TerminalInfo {
  const stack = skillGroups
    .filter((g) => ["frontend", "backend", "databases", "devops", "ai"].includes(g.id))
    .map((g) => `${g.title.toLowerCase().padEnd(22)} ${g.items.slice(0, 5).map((i) => i.label ?? getTech(i.tech).label).join(", ")}`);
  stack.push(`${"exploring".padEnd(22)} ${exploring.map((e) => getTech(e.tech).label).join(", ")}`);

  return {
    name: profile.name,
    oneLine: profile.oneLine,
    shortBio: profile.shortBio,
    email: profile.email,
    hire: profile.availability.detail,
    stack,
    projects: featuredProjects.map(
      (p, i) => `${String(i + 1).padStart(2, "0")}  ${projectTitle(p)}: ${p.highlights.join(", ")}`,
    ),
    sections: navItems.map((n) => ({ id: n.id, label: n.label })),
    notes: socials.filter((s) => !s.href && s.note).map((s) => `${s.label}: ${s.note}`),
    timeZone: clockTimeZone,
    timeLabel: profile.location.public ? profile.location.city : profile.location.utcLabel,
  };
}

export async function Footer() {
  const { year } = await getToday();
  const timeLabel = profile.location.public ? profile.location.city.split(",")[0] : profile.location.utcLabel;

  return (
    <footer className="relative mt-8 overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-60 left-1/2 -z-10 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]" />

      <div className="shell py-20 md:py-24">
        <div className="grid items-stretch gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div data-reveal>
            <p className="font-mono text-xs tracking-wider text-accent uppercase">How I ship</p>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-fg md:text-6xl">
              Got an idea?
              <br />
              <span className="text-gradient animate-shimmer">Let&apos;s take it live.</span>
            </h2>
            <p className="mt-5 max-w-md text-muted">
              Schema, API, interface, and the server it runs on. I handle every step in between.
            </p>
            <Pipeline />
            <a
              href={`mailto:${profile.email}`}
              className="group mt-10 inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface py-2 pr-5 pl-2 text-sm font-medium text-fg transition hover:border-accent/50"
            >
              <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-bg transition-transform duration-500 ease-spring group-hover:rotate-45">
                <ArrowUpRight aria-hidden className="size-4" />
              </span>
              Start with an email
            </a>
          </div>

          <div data-reveal="right" style={{ "--delay": "120ms" } as CSSProperties}>
            <FooterTerminal info={terminalInfo()} />
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-accent to-accent-2 font-display font-bold text-bg">
                {profile.initials}
              </span>
              <span className="font-display font-semibold text-fg">{profile.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{profile.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">Navigate</p>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="group inline-flex items-center text-sm text-muted transition hover:text-fg">
                    <span className="mr-0 h-px w-0 bg-accent transition-all duration-300 group-hover:mr-2 group-hover:w-3" aria-hidden />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">Connect</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${profile.email}`} className="text-muted transition hover:text-fg">
                  {profile.email}
                </a>
              </li>
              {visibleSocials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-muted transition hover:text-fg"
                  >
                    <SocialIcon id={social.id} className="size-3.5" />
                    {social.label}
                  </a>
                </li>
              ))}
              {socials
                .filter((s) => !s.href && s.note)
                .map((s) => (
                  <li key={s.id} className="inline-flex items-center gap-2 text-subtle">
                    <SocialIcon id={s.id} className="size-3.5" />
                    {s.label}: {s.note?.toLowerCase()}
                  </li>
                ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">Now</p>
            <ul className="space-y-2.5 text-sm text-muted">
              {profile.availability.open ? (
                <li className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
                  {profile.availability.badge}
                </li>
              ) : null}
              <li>Exploring {exploring.map((e) => getTech(e.tech).label).join(" and ")}</li>
              <li className="font-mono text-xs text-subtle">
                {timeLabel} <LiveClock timeZone={clockTimeZone} />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* IDE style status bar */}
      <div className="border-t border-line bg-bg-elev/80 font-mono text-[11px] text-subtle">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping-slow rounded-full bg-emerald-400" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              ready
            </span>
            <span>Next.js · React · Tailwind CSS · Motion</span>
            <span className="hidden sm:inline">UTF-8</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>
              © {year} {profile.name}
            </span>
            <a href="#top" className="inline-flex items-center gap-1 text-muted transition hover:text-accent">
              <ArrowUp aria-hidden className="size-3" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
