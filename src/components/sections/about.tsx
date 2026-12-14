import {
  Bot,
  Gauge,
  GraduationCap,
  Languages,
  Lightbulb,
  MapPin,
  MessageSquare,
  Rocket,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { journey, profile, strengths, type StrengthIcon } from "@/data/profile";

const ICONS: Record<StrengthIcon, LucideIcon> = {
  rocket: Rocket,
  lightbulb: Lightbulb,
  gauge: Gauge,
  message: MessageSquare,
  users: Users,
  bot: Bot,
};

function ProfileCard() {
  const education = journey.find((item) => item.kind === "education");
  const facts = [
    profile.location.public
      ? { icon: MapPin, label: "Based in", value: profile.location.city }
      : null,
    { icon: Languages, label: "Languages", value: profile.spokenLanguages.join(" and ") },
    education
      ? { icon: GraduationCap, label: "Education", value: `B.Sc. in CSE, ${education.org}` }
      : null,
    { icon: Target, label: "Next step", value: "Senior engineering and team leadership" },
  ].filter((fact) => fact !== null);

  return (
    <div data-reveal="left" className="lg:sticky lg:top-28">
      <div
        data-spotlight
        className="overflow-hidden rounded-3xl border border-line bg-bg-elev/60"
      >
        <div className="relative h-56 overflow-hidden border-b border-line">
          <div className="absolute inset-0 bg-dots opacity-60" aria-hidden />
          <div
            aria-hidden
            className="absolute -top-20 left-1/2 size-72 -translate-x-1/2 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,var(--color-accent),var(--color-accent-2),#38bdf8,var(--color-accent))] opacity-25 blur-3xl"
          />
          <div className="absolute inset-0 grid place-items-center">
            {profile.photo ? (
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={144}
                height={144}
                className="size-36 rounded-3xl object-cover ring-1 ring-white/15"
              />
            ) : (
              // TODO: replaced automatically once profile.photo is set in src/data/profile.ts
              <div
                role="img"
                aria-label={`${profile.name} monogram`}
                className="grid size-36 place-items-center rounded-3xl border border-white/10 bg-bg/70 font-display text-6xl font-bold tracking-tight backdrop-blur-md"
              >
                <span className="text-gradient animate-shimmer">{profile.initials}</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-6">
          <p className="font-display text-xl font-semibold text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.oneLine}</p>

          {profile.availability.open ? (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-1 text-xs text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
              {profile.availability.badge}
            </p>
          ) : null}

          <dl className="mt-6 space-y-4 border-t border-line pt-6">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <div className="text-sm">
                  <dt className="text-subtle">{label}</dt>
                  <dd className="text-fg">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          id="about-title"
          index="01"
          eyebrow="About"
          title="From the first idea to a live product."
          description={profile.oneLine}
        />

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <ProfileCard />

          <div>
            <div className="space-y-6 text-base leading-relaxed text-pretty text-muted md:text-lg">
              {profile.longBio.map((paragraph, index) => (
                <p
                  key={index}
                  data-reveal
                  style={{ "--delay": `${index * 60}ms` } as CSSProperties}
                  className={index === 0 ? "text-fg" : undefined}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <h3 data-reveal className="mt-16 mb-6 font-mono text-xs tracking-wider text-subtle uppercase">
              How I work
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2">
              {strengths.map((item, index) => {
                const Icon = ICONS[item.icon];
                return (
                  <li
                    key={item.title}
                    data-reveal
                    data-spotlight
                    style={{ "--delay": `${(index % 2) * 90}ms` } as CSSProperties}
                    className="group rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:bg-surface-2"
                  >
                    <span className="mb-4 grid size-10 place-items-center rounded-xl border border-line bg-bg-elev text-accent transition-transform duration-500 ease-spring group-hover:-rotate-6 group-hover:scale-110">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <p className="font-display font-semibold text-fg">{item.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
