import { ExternalLink, LayoutDashboard } from "lucide-react";
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type LinkKey = keyof Project["links"];

const icons: Record<LinkKey, React.ComponentType<{ className?: string }>> = {
  live: ExternalLink,
  appStore: SiAppstore,
  playStore: SiGoogleplay,
  admin: LayoutDashboard,
};

// Order and labels come from site.json → projects.links.
const defs = (Object.keys(site.projects.links) as LinkKey[]).map((key) => ({ key, ...site.projects.links[key], Icon: icons[key] }));

export function projectLinkList(project: Project) {
  return defs.filter((d) => project.links[d.key]).map((d) => ({ ...d, href: project.links[d.key] as string }));
}

/** Small round icon buttons, used on cards. */
export function ProjectIconLinks({ project, className }: { project: Project; className?: string }) {
  const links = projectLinkList(project);
  if (!links.length) return null;
  return (
    <ul className={cn("flex gap-2", className)}>
      {links.map(({ key, short, href, Icon }) => (
        <li key={key}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title}: ${short} (opens in a new tab)`}
            title={short}
            className="relative z-10 grid size-10 place-items-center rounded-full border border-border bg-surface text-text transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <Icon className="size-4" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Full labelled buttons, used in the modal and on the project page. */
export function ProjectButtonLinks({ project }: { project: Project }) {
  const links = projectLinkList(project);
  if (!links.length) {
    return <p className="text-sm text-muted">{site.projects.privateNote}</p>;
  }
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ key, label, href, Icon }, i) => (
        <li key={key}>
          <a href={href} target="_blank" rel="noreferrer" className={buttonClasses(i === 0 ? "primary" : "secondary", "md")}>
            <Icon className="size-4" aria-hidden />
            <span>{label}</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
