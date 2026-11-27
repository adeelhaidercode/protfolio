import { Check, Star } from "lucide-react";
import { platformLabel, type Project } from "@/data/projects";
import { site } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { ProjectCover } from "./ProjectCover";
import { ProjectButtonLinks } from "./ProjectLinks";

/** Full project write-up, shared by the modal and the standalone /projects/[slug] page. */
export function ProjectDetails({
  project,
  headingLevel = "h2",
  titleId,
}: {
  project: Project;
  headingLevel?: "h1" | "h2";
  titleId: string;
}) {
  const Heading = headingLevel;
  return (
    <article>
      <ProjectCover project={project} size="hero" priority />
      <div className="p-6 pt-14 sm:p-10 sm:pt-16">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="primary">{platformLabel[project.platform]}</Badge>
          {project.featured && (
            <Badge tone="warning">
              <Star className="size-3 fill-current" aria-hidden />
              {site.projects.featuredLabel}
            </Badge>
          )}
        </div>
        <Heading id={titleId} className="mt-4 text-[clamp(2rem,5vw,3rem)] font-bold">
          {project.title}
        </Heading>
        <p className="mt-3 text-lg text-muted sm:text-xl">{project.tagline}</p>

        <dl className="mt-8 grid gap-6 border-y border-border py-6 sm:grid-cols-2">
          <div>
            <dt className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">{site.projects.roleLabel}</dt>
            <dd className="mt-1.5 font-medium">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">{site.projects.platformLabel}</dt>
            <dd className="mt-1.5 font-medium">{platformLabel[project.platform]}</dd>
          </div>
        </dl>

        <h3 className="mt-8 text-xl font-semibold">{site.projects.highlightsTitle}</h3>
        <ul className="mt-4 space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-muted">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/12 text-primary">
                <Check className="size-3" aria-hidden />
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-xl font-semibold">{site.projects.stackTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s}>
              <Chip mono>{s}</Chip>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <ProjectButtonLinks project={project} />
        </div>
      </div>
    </article>
  );
}
