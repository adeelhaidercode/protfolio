import { Hero } from "@/components/sections/Hero";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { profile, socials } from "@/data/profile";
import { experience, education } from "@/data/experience";
import { SITE_URL } from "@/lib/utils";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.shortBio,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: profile.country, addressLocality: profile.location.split(",")[0] },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  worksFor: { "@type": "Organization", name: experience.find((e) => e.current)?.company },
  knowsLanguage: profile.languages,
  knowsAbout: profile.knowsAbout,
  sameAs: socials.map((s) => s.href),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Hero />
      <TechMarquee />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}
