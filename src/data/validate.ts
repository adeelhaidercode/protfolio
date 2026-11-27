/**
 * Build-time content check. Imported only by the root layout (a server component), so it
 * runs during `npm run build` / on the server and Zod never ships to the browser for this.
 * Any mistake in src/content/*.json fails the build with a readable message.
 */
import siteJson from "@/content/site.json";
import profileJson from "@/content/profile.json";
import experienceJson from "@/content/experience.json";
import skillsJson from "@/content/skills.json";
import projectsJson from "@/content/projects.json";
import { ExperienceSchema, ProfileSchema, ProjectsSchema, SiteSchema, SkillsSchema, parseContent } from "./schema";

let validated = false;

export function validateContent() {
  if (validated) return;
  parseContent(SiteSchema, siteJson, "site.json");
  const profile = parseContent(ProfileSchema, profileJson, "profile.json");
  if (!profile.resumes.some((r) => r.id === profile.primaryResume)) {
    throw new Error(`src/content/profile.json: "primaryResume" ("${profile.primaryResume}") does not match any résumé id.`);
  }
  parseContent(ExperienceSchema, experienceJson, "experience.json");
  parseContent(SkillsSchema, skillsJson, "skills.json");
  const projects = parseContent(ProjectsSchema, projectsJson, "projects.json");

  const slugs = new Set<string>();
  for (const p of projects.items) {
    if (slugs.has(p.slug)) throw new Error(`Duplicate project slug in src/content/projects.json: "${p.slug}"`);
    slugs.add(p.slug);
  }
  const filterIds = new Set<string>();
  for (const f of projects.filters) {
    if (filterIds.has(f.id)) throw new Error(`Duplicate filter id in src/content/projects.json: "${f.id}"`);
    filterIds.add(f.id);
  }
  validated = true;
}
