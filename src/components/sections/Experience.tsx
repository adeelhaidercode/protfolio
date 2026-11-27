"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/experience";
import { site } from "@/data/site";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, spring } from "@/lib/utils";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  const items = [
    ...experience.map((e) => ({ kind: "job" as const, data: e })),
    ...education.map((e) => ({ kind: "edu" as const, data: e })),
  ];

  return (
    <Section id="experience" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        {...site.sections.experience}
      />

      <ol ref={ref} className="relative">
        {/* Track + self-drawing line */}
        <span aria-hidden className="absolute top-2 bottom-2 left-[19px] w-[2px] rounded-full bg-border md:left-1/2 md:-translate-x-1/2" />
        <motion.span
          aria-hidden
          className="bg-gradient-brand absolute top-2 bottom-2 left-[19px] w-[2px] origin-top rounded-full md:left-1/2 md:-translate-x-1/2"
          style={{ scaleY: reduced ? 1 : scaleY }}
        />

        {items.map((item, i) => {
          const left = i % 2 === 0;
          return (
            <li key={i} className="relative mb-12 pl-14 last:mb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              {/* Marker */}
              <span
                aria-hidden
                className={cn(
                  "absolute top-6 left-0 z-10 grid size-10 place-items-center rounded-full border-4 border-bg bg-surface text-primary shadow-md md:left-1/2 md:-translate-x-1/2",
                )}
              >
                {item.kind === "job" ? <Briefcase className="size-4" /> : <GraduationCap className="size-4" />}
              </span>

              <motion.div
                initial={{ opacity: 0 }}
                // Desktop: slide in from alternating sides. Mobile: rise from the bottom.
                whileInView={{
                  opacity: 1,
                  x: desktop ? [left ? -60 : 60, 0] : 0,
                  y: desktop ? 0 : [40, 0],
                }}
                viewport={{ once: true, amount: 0.25 }}
                transition={spring}
                className={left ? "md:col-start-1" : "md:col-start-2"}
              >
                {item.kind === "job" ? (
                  <article className="rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-shadow hover:shadow-glow md:p-8">
                    <header className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-2xl font-semibold">{item.data.company}</h3>
                        <p className="mt-1 font-medium text-primary">{item.data.title}</p>
                      </div>
                      {item.data.current && (
                        <Badge tone="success" pulse>
                          {site.experience.currentBadge}
                        </Badge>
                      )}
                    </header>
                    <p className="mt-2 font-mono text-sm text-muted">
                      <time>{item.data.start}</time> – <time>{item.data.end}</time>
                    </p>
                    <ul className="mt-5 space-y-2.5 text-[0.95rem] text-muted">
                      {item.data.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                      {item.data.tech.map((t) => (
                        <li key={t}>
                          <Chip mono>{t}</Chip>
                        </li>
                      ))}
                    </ul>
                  </article>
                ) : (
                  <article className="rounded-[var(--radius-card)] border border-border bg-surface p-6 md:p-8">
                    <p className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">{site.experience.educationLabel}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{item.data.degree}</h3>
                    <p className="mt-1 font-medium text-text">{item.data.school}</p>
                    <p className="mt-2 font-mono text-sm text-muted">
                      {item.data.start} – {item.data.end}
                    </p>
                  </article>
                )}
              </motion.div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
