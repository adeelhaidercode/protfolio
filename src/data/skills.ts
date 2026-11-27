import skillsJson from "@/content/skills.json";
import type { SkillsContent } from "./schema";

/** Skills from src/content/skills.json (validated at build time by data/validate.ts). */
const data = skillsJson as unknown as SkillsContent;

export const skillGroups = data.groups;
export const otherSkills = data.other;
export const marqueeRows = data.marquee;
export type SkillGroup = (typeof skillGroups)[number];
export type Skill = SkillGroup["skills"][number];
