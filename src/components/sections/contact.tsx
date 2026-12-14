import { ArrowUpRight, FileText, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { CopyEmail } from "@/components/ui/copy-email";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/social-icon";
import { profile, socials } from "@/data/profile";

type Row = {
  key: string;
  icon: ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  muted?: boolean;
};

function iconNode(Icon: LucideIcon) {
  return <Icon aria-hidden className="size-4" />;
}

function buildRows(): Row[] {
  const rows: Row[] = [
    { key: "email", icon: iconNode(Mail), label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  ];
  if (profile.phone.public) {
    rows.push({ key: "phone", icon: iconNode(Phone), label: "Phone", value: profile.phone.display, href: profile.phone.href });
  }
  if (profile.location.public) {
    rows.push({ key: "location", icon: iconNode(MapPin), label: "Based in", value: profile.location.city });
  }
  for (const social of socials) {
    if (social.href) {
      rows.push({
        key: social.id,
        icon: <SocialIcon id={social.id} />,
        label: social.label,
        value: social.handle ?? social.href.replace(/^https?:\/\/(www\.)?/, ""),
        href: social.href,
        external: true,
      });
    } else if (social.note) {
      // Shown as plain text, never as a link (see PROFILE.md).
      rows.push({ key: social.id, icon: <SocialIcon id={social.id} />, label: social.label, value: social.note, muted: true });
    }
  }
  if (profile.resumeUrl) {
    rows.push({ key: "resume", icon: iconNode(FileText), label: "Resume", value: "View PDF", href: profile.resumeUrl, external: true });
  }
  return rows;
}

export function Contact() {
  const rows = buildRows();

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 md:py-32">
      <div className="shell">
        <div
          data-reveal="scale"
          data-glow
          className="beam relative overflow-hidden rounded-[2rem] border border-line bg-bg-elev/70"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
            <div className="absolute inset-0 bg-grid mask-radial opacity-50" />
            <div className="absolute -bottom-40 -left-20 size-[30rem] animate-aurora rounded-full bg-accent/15 blur-[120px]" />
            <div className="absolute -top-40 -right-20 size-[26rem] animate-aurora rounded-full bg-accent-2/15 blur-[120px] [animation-delay:-8s]" />
            <div className="absolute inset-0 bg-[radial-gradient(480px_circle_at_var(--mx,50%)_var(--my,50%),rgb(96_165_250/0.07),transparent_60%)]" />
          </div>

          <div className="relative grid gap-12 p-6 sm:p-10 md:p-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <SectionHeading
                id="contact-title"
                index="05"
                eyebrow="Contact"
                title="Let's work together."
                className="mb-6 md:mb-8"
              />
              <div className="max-w-xl space-y-4 text-base leading-relaxed text-muted md:text-lg">
                <p data-reveal>{profile.availability.detail}</p>
                <p data-reveal>{profile.availability.growth}</p>
                <p data-reveal>If you have a role or a project in mind, email is the best way to reach me.</p>
              </div>

              <div data-reveal className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-accent-strong to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_40px_-10px_rgb(37_99_235/0.9)] transition hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_12px_50px_-8px_rgb(37_99_235/1)]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <Mail aria-hidden className="relative size-4" />
                  <span className="relative">Send an email</span>
                </a>
                <CopyEmail email={profile.email} />
              </div>
            </div>

            <ul className="self-end overflow-hidden rounded-2xl border border-line bg-bg/60 backdrop-blur-md">
              {rows.map((row, index) => {
                const content = (
                  <>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent transition-transform duration-500 ease-spring group-hover:scale-110">
                      {row.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-subtle">{row.label}</span>
                      <span className={`block truncate text-sm ${row.muted ? "text-subtle italic" : "text-fg"}`}>
                        {row.value}
                      </span>
                    </span>
                    {row.href ? (
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 text-subtle transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    ) : null}
                  </>
                );
                return (
                  <li key={row.key} className={index > 0 ? "border-t border-line" : undefined}>
                    {row.href ? (
                      <a
                        href={row.href}
                        {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="group flex items-center gap-4 px-5 py-4">{content}</div>
                    )}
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
