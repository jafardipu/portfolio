import { FileCode2, LayoutDashboard, Layers, Server, type LucideIcon } from "lucide-react";
import { FeaturedProjectCard } from "@/components/projects/featured-project";
import { OtherWorkGrid } from "@/components/projects/other-work-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechList } from "@/components/ui/tech-chip";
import {
  featuredProjects,
  otherWork,
  workCategories,
  type OtherWork,
  type WorkCategory,
} from "@/data/profile";

const CATEGORY: Record<WorkCategory, { icon: LucideIcon; label: string }> = {
  frontend: { icon: LayoutDashboard, label: "Frontend" },
  backend: { icon: Server, label: "Backend" },
  fullstack: { icon: Layers, label: "Full stack" },
  docs: { icon: FileCode2, label: "Docs" },
};

function WorkCard({ work }: { work: OtherWork }) {
  const { icon: Icon, label } = CATEGORY[work.category];
  return (
    <article
      data-spotlight
      className="group flex h-full flex-col rounded-2xl border border-line bg-bg-elev/60 p-5 transition-colors duration-300 hover:bg-bg-elev"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="grid size-9 place-items-center rounded-xl border border-line bg-surface text-accent transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
          <Icon aria-hidden className="size-4" />
        </span>
        <span className="font-mono text-[11px] tracking-wider text-subtle uppercase">{label}</span>
      </div>
      <h4 className="font-display text-lg font-semibold text-fg">{work.title}</h4>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{work.description}</p>
      <TechList ids={work.tech} className="mt-5" />
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          index="04"
          eyebrow="Projects"
          title="Selected work."
          description="Client projects are private. I share what they do and how I built them, not client data or code."
        />

        <div className="space-y-8 md:space-y-10">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div data-reveal>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">Other work</h3>
              <p className="mt-2 text-muted">Smaller pieces from client work and practice. No client names.</p>
            </div>
          </div>
          <div data-reveal>
            <OtherWorkGrid
              categories={workCategories}
              items={otherWork.map((work) => ({
                key: work.title,
                category: work.category,
                node: <WorkCard work={work} />,
              }))}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
