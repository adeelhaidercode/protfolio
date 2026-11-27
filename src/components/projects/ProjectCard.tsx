"use client";

import { forwardRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Star } from "lucide-react";
import { platformLabel, type Project } from "@/data/projects";
import { site } from "@/data/site";
import { TiltCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { ProjectCover } from "./ProjectCover";
import { ProjectIconLinks } from "./ProjectLinks";
import { playSound } from "@/lib/sound";
import { spring } from "@/lib/utils";

export const ProjectCard = forwardRef<HTMLLIElement, { project: Project }>(function ProjectCard({ project }, ref) {
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={spring}
      className="h-full"
    >
      <motion.div layoutId={`project-${project.slug}`} style={{ borderRadius: 24 }} className="h-full">
        <TiltCard
          maxTilt={6}
          className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-glow"
        >
          <ProjectCover project={project} />
          <div className="flex flex-1 flex-col p-6">
            <div className="flex items-center justify-between gap-3">
              <Badge tone="primary">{platformLabel[project.platform]}</Badge>
              {project.featured && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted">
                  <Star className="size-3.5 fill-accent-2 text-accent-2" aria-hidden />
                  {site.projects.featuredLabel}
                </span>
              )}
            </div>
            <h3 className="mt-4 flex items-center gap-2 text-2xl font-semibold">
              {project.title}
              <ArrowUpRight
                className="size-5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                aria-hidden
              />
            </h3>
            <p className="mt-2 text-muted">{project.tagline}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech">
              {project.tags.slice(0, 4).map((t) => (
                <li key={t}>
                  <Chip mono>{t}</Chip>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-3 pt-6">
              <span className="text-sm font-semibold text-primary">{site.projects.cardCta}</span>
              <ProjectIconLinks project={project} />
            </div>
          </div>
          {/* Stretched link: the whole card opens the modal (intercepted route). */}
          <Link
            href={`/projects/${project.slug}`}
            scroll={false}
            data-cursor="view"
            onClick={() => playSound("whoosh")}
            className="absolute inset-0 z-[1] rounded-[inherit]"
            aria-label={`${project.title}: view details`}
          />
        </TiltCard>
      </motion.div>
    </motion.li>
  );
});
