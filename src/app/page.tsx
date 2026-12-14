import { Footer } from "@/components/footer/footer";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { journey, profile, site, skillGroups, visibleSocials } from "@/data/profile";
import { getTech } from "@/lib/tech";
import { jsonLd } from "@/lib/utils";

/** Structured data so search engines understand who this page is about. */
function personSchema() {
  const work = journey.find((item) => item.kind === "work" && item.current);
  const school = journey.find((item) => item.kind === "education");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.nickname,
    jobTitle: profile.role,
    description: profile.oneLine,
    url: site.url,
    email: `mailto:${profile.email}`,
    ...(profile.phone.public ? { telephone: profile.phone.display } : {}),
    ...(profile.location.public
      ? { address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" } }
      : {}),
    ...(work ? { worksFor: { "@type": "Organization", name: work.org } } : {}),
    ...(school ? { alumniOf: { "@type": "CollegeOrUniversity", name: school.org } } : {}),
    knowsLanguage: profile.spokenLanguages,
    knowsAbout: [...new Set(skillGroups.flatMap((g) => g.items.map((i) => getTech(i.tech).label)))],
    ...(visibleSocials.length ? { sameAs: visibleSocials.map((s) => s.href) } : {}),
  };
}

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(personSchema()) }} />
    </>
  );
}
