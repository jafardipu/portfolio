import {
  Brain,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Telescope,
  Wrench,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechChip, TechIcon } from "@/components/ui/tech-chip";
import { exploring, marqueeTech, skillGroups } from "@/data/profile";
import { getTech, type TechId } from "@/lib/tech";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<string, LucideIcon> = {
  frontend: LayoutTemplate,
  backend: Server,
  databases: Database,
  devops: Rocket,
  ai: Brain,
  languages: Code2,
  tools: Wrench,
};

const GROUP_LAYOUT: Record<string, string> = {
  frontend: "lg:col-span-2 lg:row-span-2",
  devops: "lg:col-span-2",
  languages: "lg:col-span-2",
};

function MarqueeRow({ ids, reverse, duration }: { ids: TechId[]; reverse?: boolean; duration: string }) {
  const loop = [...ids, ...ids];
  return (
    <div className="group relative flex overflow-hidden mask-fade-x">
      <ul
        className={cn(
          "flex w-max shrink-0 group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        {loop.map((id, index) => (
          <li key={`${id}-${index}`} aria-hidden={index >= ids.length || undefined} className="pr-3">
            <span className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-3 text-sm whitespace-nowrap text-muted">
              <TechIcon id={id} className="size-5 text-fg/80" />
              {getTech(id).label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-accent-2/10 blur-[140px]"
      />
      <div className="shell">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow="Skills"
          title="The tools I use to build and ship."
          description="Grouped the way I use them on a project, from the interface down to the server."
        />
      </div>

      <div data-reveal className="mb-16 space-y-3" aria-label="Technologies I work with">
        <MarqueeRow ids={marqueeTech[0] ?? []} duration="48s" />
        <MarqueeRow ids={marqueeTech[1] ?? []} duration="52s" reverse />
      </div>

      <div className="shell">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            const large = group.id === "frontend";
            return (
              <article
                key={group.id}
                data-reveal
                data-spotlight
                style={{ "--delay": `${(index % 3) * 80}ms` } as CSSProperties}
                className={cn(
                  "group flex flex-col rounded-3xl border border-line bg-bg-elev/60 p-6 transition-colors duration-300 hover:bg-bg-elev md:p-7",
                  GROUP_LAYOUT[group.id],
                )}
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-2xl border border-line bg-surface text-accent transition-transform duration-500 ease-spring group-hover:scale-110 group-hover:rotate-6">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-fg">{group.title}</h3>
                      <p className="text-sm text-subtle">{group.blurb}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-subtle">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className={cn("flex flex-wrap gap-2", large && "lg:mt-auto lg:gap-2.5")}>
                  {group.items.map((item) => (
                    <li key={item.tech}>
                      <TechChip id={item.tech} label={item.label} size={large ? "md" : "sm"} />
                    </li>
                  ))}
                </ul>

                {large ? (
                  <div aria-hidden className="relative mt-8 hidden flex-1 items-center justify-center lg:flex">
                    <div className="relative size-48">
                      <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-line-strong" />
                      <div className="absolute inset-8 animate-spin-slow rounded-full border border-line [animation-direction:reverse]" />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="grid size-16 place-items-center rounded-2xl border border-line bg-bg shadow-[0_0_40px_-6px_rgb(96_165_250/0.5)]">
                          <TechIcon id="nextjs" className="size-8 text-fg" />
                        </span>
                      </div>
                      <div className="absolute inset-0 animate-spin-slow">
                        {(["react", "typescript", "tailwind", "redux"] as TechId[]).map((id, i) => (
                          <span
                            key={id}
                            className="absolute top-1/2 left-1/2 size-10"
                            style={{
                              transform: `translate(-50%, -50%) rotate(${i * 90 + 45}deg) translateY(-96px) rotate(-${i * 90 + 45}deg)`,
                            }}
                          >
                            <span className="grid size-full animate-spin-slow place-items-center rounded-xl border border-line bg-bg-elev [animation-direction:reverse]">
                              <TechIcon id={id} className="size-5 text-muted" />
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>

        <div
          data-reveal
          className="mt-4 flex flex-col gap-4 rounded-3xl border border-dashed border-line-strong p-6 sm:flex-row sm:items-center sm:justify-between md:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl border border-line bg-surface text-accent-3">
              <Telescope aria-hidden className="size-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-fg">Currently exploring</h3>
              <p className="text-sm text-subtle">Interests I&apos;m learning, not skills I claim yet.</p>
            </div>
          </div>
          <ul className="flex flex-wrap gap-2">
            {exploring.map((item) => (
              <li key={item.tech}>
                <TechChip id={item.tech} label={item.label} size="md" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
