import { ArrowUpRight, ChevronDown, CircleCheck, Lock } from "lucide-react";
import Image from "next/image";
import { TechChip, TechList } from "@/components/ui/tech-chip";
import { projectTitle, type FeaturedProject } from "@/data/profile";
import { cn } from "@/lib/utils";
import { DealFlowVisual, ReportVisual } from "./visuals";

function Visual({ project }: { project: FeaturedProject }) {
  const [shot] = project.screenshots;
  if (shot) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={1200}
          height={800}
          sizes="(min-width: 1024px) 560px, 100vw"
          className="h-auto w-full transition-transform duration-700 ease-out-expo hover:scale-[1.03]"
        />
      </div>
    );
  }
  return project.visual === "deal-flow" ? <DealFlowVisual /> : <ReportVisual />;
}

export function FeaturedProjectCard({ project, index }: { project: FeaturedProject; index: number }) {
  const title = projectTitle(project);
  const flip = index % 2 === 1;

  return (
    <article
      data-reveal
      aria-labelledby={`project-${project.slug}`}
      className="beam relative overflow-hidden rounded-[2rem] border border-line bg-bg-elev/60 backdrop-blur-sm"
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-40 size-[28rem] rounded-full blur-[120px]",
          flip ? "-left-40 bg-accent-2/15" : "-right-40 bg-accent/12",
        )}
      />

      <div className="relative grid gap-10 p-6 sm:p-8 md:p-10 lg:grid-cols-2 lg:gap-14">
        <div className={cn("flex flex-col", flip && "lg:order-2")}>
          <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-subtle">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden className="h-px w-6 bg-line-strong" />
            {project.type}
          </p>

          <h3
            id={`project-${project.slug}`}
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-balance text-fg md:text-4xl"
          >
            {title}
          </h3>

          {!project.showClientName ? (
            <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-subtle">
              <Lock aria-hidden className="size-3" />
              Private client project
            </p>
          ) : null}

          <p className="mt-5 text-base leading-relaxed text-pretty text-muted md:text-lg">{project.summary}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Highlights">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-accent/20 bg-accent/[0.07] px-3 py-1 text-xs font-medium text-accent"
              >
                {highlight}
              </li>
            ))}
          </ul>

          <div className="mt-7 rounded-2xl border border-line bg-surface p-4">
            <p className="font-mono text-[11px] tracking-wider text-subtle uppercase">My role</p>
            <p className="mt-1.5 text-sm leading-relaxed text-fg/90">{project.role}</p>
          </div>

          <p className="mt-4 flex gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4 text-sm leading-relaxed text-emerald-100/90">
            <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-400" />
            <span>
              <span className="font-medium text-emerald-300">Outcome. </span>
              {project.outcome}
            </span>
          </p>

          <TechList ids={project.tech} className="mt-6" />

          {project.links.live ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent"
            >
              Visit live site
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : null}
        </div>

        <div className={cn("relative self-center", flip && "lg:order-1")}>
          <Visual project={project} />
        </div>
      </div>

      <details className="group/details relative border-t border-line">
        <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-sm font-medium text-fg transition-colors hover:bg-white/[0.02] sm:px-8 md:px-10">
          <span>
            <span className="details-more">Read the case study</span>
            <span className="details-less">Hide the case study</span>
            <span className="ml-2 text-subtle">
              {project.features.length} features, {project.challenges.length}{" "}
              {project.challenges.length === 1 ? "challenge" : "challenges"}
            </span>
          </span>
          <ChevronDown aria-hidden className="details-chevron size-5 text-muted transition-transform duration-300" />
        </summary>

        <div className="details-body grid gap-10 px-6 pb-10 sm:px-8 md:px-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <h4 className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">What it does</h4>
            <ol className="space-y-3">
              {project.features.map((feature, i) => (
                <li key={feature} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-px font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  {feature}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h4 className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">
              Challenges and how I solved them
            </h4>
            <ul className="space-y-3">
              {project.challenges.map((challenge) => (
                <li key={challenge.problem} className="rounded-2xl border border-line bg-surface p-4">
                  <p className="text-sm text-fg">{challenge.problem}</p>
                  <p className="mt-2 flex gap-2 text-sm leading-relaxed text-muted">
                    <span aria-hidden className="text-accent">↳</span>
                    {challenge.solution}
                  </p>
                </li>
              ))}
            </ul>

            {project.deployment.length ? (
              <>
                <h4 className="mt-8 mb-3 font-mono text-xs tracking-wider text-subtle uppercase">
                  Deployment, done by me
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {project.deployment.map((id) => (
                    <li key={id}>
                      <TechChip id={id} colored />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </details>
    </article>
  );
}
