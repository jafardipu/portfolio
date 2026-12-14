import { Briefcase, GraduationCap, MapPin, Sparkles, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechList } from "@/components/ui/tech-chip";
import { journey, type JourneyItem } from "@/data/profile";
import { durationSince, formatMonth, getToday } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";
import { TimelineRail } from "./timeline-rail";

const KIND: Record<JourneyItem["kind"], { icon: LucideIcon; label: string }> = {
  work: { icon: Briefcase, label: "Work" },
  education: { icon: GraduationCap, label: "Education" },
  milestone: { icon: Sparkles, label: "Milestone" },
};

function period(item: JourneyItem) {
  if (item.when) return item.when;
  if (!item.start) return "";
  return `${formatMonth(item.start)} to ${item.end ? formatMonth(item.end) : "Present"}`;
}

export async function Experience() {
  const today = await getToday();

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-dots mask-fade-y opacity-40" />
      <div className="shell">
        <SectionHeading
          id="experience-title"
          index="02"
          eyebrow="Experience"
          title="Where I work and how I got here."
          description="Over 2 years of professional work building web apps for real clients. I started coding about 4 years ago."
        />

        <TimelineRail>
          <ol className="space-y-14 md:space-y-20">
            {journey.map((item, index) => {
              const { icon: Icon, label } = KIND[item.kind];
              const flip = index % 2 === 1;
              const duration =
                item.current && item.start?.includes("-") ? durationSince(item.start, today) : "";

              return (
                <li key={`${item.title}-${item.org}`} className="relative grid pl-14 md:grid-cols-2 md:gap-20 md:pl-0">
                  {/* Node */}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1 left-0 z-10 grid size-10 place-items-center rounded-full border bg-bg md:left-1/2 md:-translate-x-1/2",
                      item.current ? "border-accent/60 text-accent" : "border-line-strong text-muted",
                    )}
                  >
                    {item.current ? (
                      <span className="absolute inset-0 animate-ping-slow rounded-full border border-accent/50" />
                    ) : null}
                    <Icon className="size-4" />
                  </span>

                  {/* Date side */}
                  <div
                    data-reveal={flip ? "right" : "left"}
                    className={cn(
                      "mb-3 md:mb-0 md:pt-2",
                      flip ? "md:order-2" : "md:text-right",
                    )}
                  >
                    <p className="font-mono text-xs tracking-wider text-subtle uppercase">{label}</p>
                    <p className="mt-1 font-display text-lg font-medium text-fg">{period(item)}</p>
                    {duration ? <p className="text-sm text-muted">{duration}</p> : null}
                  </div>

                  {/* Card */}
                  <article
                    data-reveal={flip ? "left" : "right"}
                    data-spotlight
                    style={{ "--delay": "100ms" } as CSSProperties}
                    className={cn(
                      "rounded-2xl border border-line bg-bg-elev/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:bg-bg-elev md:p-7",
                      flip && "md:order-1",
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-fg">{item.title}</h3>
                        <p className="mt-1 text-sm text-muted">
                          <span className="text-fg/90">{item.org}</span>
                          {item.location ? (
                            <span className="ml-2 inline-flex items-center gap-1 text-subtle">
                              <MapPin aria-hidden className="size-3.5" />
                              {item.location}
                            </span>
                          ) : null}
                        </p>
                      </div>
                      {item.current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                          <span className="size-1.5 rounded-full bg-accent" aria-hidden />
                          Current role
                        </span>
                      ) : null}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted md:text-[15px]">{item.summary}</p>

                    {item.bullets?.length ? (
                      <ul className="mt-4 space-y-2">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 text-sm text-muted md:text-[15px]">
                            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {item.tech?.length ? <TechList ids={item.tech} className="mt-5" /> : null}
                  </article>
                </li>
              );
            })}
          </ol>
        </TimelineRail>
      </div>
    </section>
  );
}
