import projectsJson from "@/content/projects.json";
import { ProjectsSchema, parseContent } from "./schema";
import { site } from "./site";

const data = parseContent(ProjectsSchema, projectsJson, "projects.json");

export const projects = data.items;
export const projectFilters = data.filters;
export type Project = (typeof projects)[number];
export type Platform = Project["platform"];
export type ProjectFilter = (typeof projectFilters)[number];

const slugs = new Set<string>();
for (const p of projects) {
  if (slugs.has(p.slug)) throw new Error(`Duplicate project slug in src/content/projects.json: "${p.slug}"`);
  slugs.add(p.slug);
}

export function matchesFilter(project: Project, filterId: string): boolean {
  const filter = projectFilters.find((f) => f.id === filterId);
  if (!filter) return true;
  const m = filter.match;
  switch (m.type) {
    case "all":
      return true;
    case "platform":
      return project.platform === m.value || project.platform === "both";
    case "tag":
      return project.tags.some((t) => t.toLowerCase() === m.value.toLowerCase());
  }
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const platformLabel = site.projects.platforms;
