"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { otherSkills, skillGroups, type Skill, type SkillGroup } from "@/data/skills";
import { site } from "@/data/site";
import { techIcons } from "@/lib/tech-icons";
import { uiIcons } from "@/lib/ui-icons";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, spring } from "@/lib/utils";

type View = "all" | "web" | "mobile";

const views = site.skills.views;

const relevant = (s: Skill, view: View) => view === "all" || s.platform === "both" || s.platform === view;


export function Skills() {
  const [view, setView] = useState<View>("all");

  return (
    <Section id="skills" labelledBy="skills-title" className="bg-surface/40">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="skills-title"
          {...site.sections.skills}
          className="mb-0 md:mb-0"
        />
        <div role="group" aria-label="Highlight skills by platform" className="inline-flex self-start rounded-full border border-border bg-surface p-1 md:self-end">
          {views.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => setView(v.id)}
              className={cn(
                "relative rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                view === v.id ? "text-on-primary" : "text-muted hover:text-text",
              )}
            >
              {view === v.id && <motion.span layoutId="skills-pill" className="absolute inset-0 rounded-full bg-primary" transition={spring} />}
              <span className="relative">{v.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, gi) => (
          <SkillCard key={g.id} group={g} view={view} index={gi} />
        ))}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={spring}
          className="flex flex-col justify-between rounded-[var(--radius-card)] border border-dashed border-border p-6"
        >
          <div>
            <h3 className="text-xl font-semibold">{site.skills.otherTitle}</h3>
            <p className="mt-2 text-sm text-muted">{site.skills.otherBlurb}</p>
          </div>
          {otherSkills.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {otherSkills.map((s) => (
                <li key={s} className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                  {s}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </Section>
  );
}

function SkillCard({ group, view, index }: { group: SkillGroup; view: View; index: number }) {
  const anyRelevant = group.skills.some((s) => relevant(s, view));
  const wide = group.size === "lg";
  const GroupIcon = uiIcons[group.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...spring, delay: index * 0.06 }}
      className={cn(wide && "sm:col-span-2")}
    >
      <motion.div
        initial="rest"
        animate={anyRelevant ? "rest" : "dim"}
        whileHover="hover"
        variants={{
          rest: { y: 0, opacity: 1 },
          dim: { y: 0, opacity: 0.55 },
          hover: { y: -4, opacity: 1 },
        }}
        transition={spring}
        className="group h-full rounded-[var(--radius-card)] border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-primary/50 hover:shadow-glow"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">{group.title}</h3>
            <p className="mt-1.5 text-sm text-muted">{group.blurb}</p>
          </div>
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
            <GroupIcon className="size-5" aria-hidden />
          </span>
        </div>
        {/* Wide cards show skills as tiles, narrow cards as chips. */}
        <ul className={cn("mt-6", wide
              ? cn("grid grid-cols-2 gap-3", group.skills.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3")
              : "flex flex-wrap gap-2")}>
          {group.skills.map((s) => {
            const { Icon, color } = techIcons[s.icon];
            const on = relevant(s, view);
            const iconColor = color === "currentColor" ? "var(--text)" : color;
            return (
              <motion.li
                key={s.name}
                animate={{ opacity: on ? 1 : 0.3 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  // Calm per-item hover: a 2px lift, primary-tinted border, slightly brighter surface.
                  "group/skill border border-border bg-surface-2 font-medium transition-[transform,border-color,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:bg-surface hover:shadow-sm",
                  wide
                    ? "flex flex-col items-start gap-3 rounded-2xl p-4 text-sm"
                    : "inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-2 text-sm",
                )}
              >
                <span
                  className={cn(
                    "grid place-items-center bg-surface transition-[transform,background-color] duration-200 ease-out group-hover/skill:scale-110 group-hover/skill:bg-primary/10",
                    wide ? "size-10 rounded-xl" : "size-6 rounded-full",
                  )}
                >
                  <Icon className={wide ? "size-5" : "size-3.5"} style={{ color: iconColor }} aria-hidden />
                </span>
                <span className="leading-snug">{s.name}</span>
                {s.level && (
                  <span
                    className={cn(
                      "rounded-full border border-border bg-surface px-2 py-0.5 text-[0.7rem] font-semibold text-muted",
                      !wide && "-mr-1.5",
                    )}
                  >
                    {site.skills.levels[s.level]}
                  </span>
                )}
                {!on && <span className="sr-only">(not used for {view})</span>}
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </motion.article>
  );
}
