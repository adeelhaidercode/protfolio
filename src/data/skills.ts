import skillsJson from "@/content/skills.json";
import { SkillsSchema, parseContent } from "./schema";

const data = parseContent(SkillsSchema, skillsJson, "skills.json");

export const skillGroups = data.groups;
export const otherSkills = data.other;
export const marqueeRows = data.marquee;
export type SkillGroup = (typeof skillGroups)[number];
export type Skill = SkillGroup["skills"][number];
