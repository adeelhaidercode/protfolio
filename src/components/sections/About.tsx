import Image from "next/image";
import { MapPin } from "lucide-react";
import { funFacts, profile, stats } from "@/data/profile";
import { site } from "@/data/site";
import { Section, Reveal, RevealItem } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Counter } from "@/components/ui/Counter";

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <SectionHeading id="about-title" {...site.sections.about} />

      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="flex justify-center">
          <RevealItem>
            <Avatar />
          </RevealItem>
        </Reveal>

        <Reveal className="space-y-5 text-lg text-muted">
          {profile.about.map((p, i) => (
            <RevealItem key={i}>
              <p className={i === 0 ? "text-xl font-medium text-text" : undefined}>{p}</p>
            </RevealItem>
          ))}
          <RevealItem>
            <ul className="flex flex-wrap gap-2 pt-2" aria-label="Fun facts">
              {funFacts.map((f) => (
                <li
                  key={f.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-text transition hover:-translate-y-0.5 hover:rotate-[-2deg] hover:border-primary"
                >
                  <span aria-hidden>{f.emoji}</span>
                  {f.label}
                </li>
              ))}
            </ul>
          </RevealItem>
        </Reveal>
      </div>

      <Reveal as="ul" className="mt-20 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <RevealItem as="li" key={s.label} className="rounded-[var(--radius-card)] border border-border bg-surface p-6 text-center">
            <Counter value={s.value} suffix={s.suffix} className="font-display text-gradient animate-hue block text-5xl font-bold md:text-6xl" />
            <span className="mt-2 block text-sm font-medium text-muted">{s.label}</span>
          </RevealItem>
        ))}
      </Reveal>
    </Section>
  );
}

function Avatar() {
  return (
    <div className="group relative">
      <div className="relative rotate-[-2deg] rounded-[2rem] border-[10px] border-surface bg-surface shadow-2xl ring-1 ring-border transition-transform duration-500 group-hover:rotate-[1.5deg] group-hover:scale-[1.02]">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={832}
            height={970}
            priority={false}
            className="aspect-[6/7] w-64 rounded-[1.4rem] object-cover object-top sm:w-72"
            sizes="(min-width: 640px) 288px, 256px"
          />
        ) : (
          // Fallback when "photo" in src/content/profile.json is empty.
          <div
            role="img"
            aria-label={`${profile.name} initials avatar`}
            className="bg-gradient-brand relative grid aspect-[6/7] w-64 place-items-center overflow-hidden rounded-[1.4rem] sm:w-72"
          >
            <span className="font-display text-8xl font-bold text-white drop-shadow-lg" aria-hidden>
              {profile.initials}
            </span>
            <span className="absolute -right-6 -bottom-6 size-32 rounded-full bg-white/20" aria-hidden />
            <span className="absolute -top-8 -left-8 size-24 rounded-full bg-white/15" aria-hidden />
          </div>
        )}
      </div>
      {/* Stickers */}
      <span
        aria-hidden
        className="absolute -top-5 -right-4 grid size-16 rotate-12 place-items-center rounded-full bg-accent-2 text-3xl shadow-lg transition-transform duration-500 group-hover:rotate-[-12deg]"
      >
        🏏
      </span>
      <span className="absolute -bottom-4 -left-6 inline-flex rotate-[-6deg] items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-semibold shadow-lg transition-transform duration-500 group-hover:rotate-[4deg]">
        <MapPin className="size-4 text-primary" aria-hidden />
        {profile.location}
      </span>
    </div>
  );
}
