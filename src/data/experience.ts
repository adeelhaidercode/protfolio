import experienceJson from "@/content/experience.json";
import type { ExperienceContent } from "./schema";

/** Work history from src/content/experience.json (validated at build time by data/validate.ts). */
const data = experienceJson as unknown as ExperienceContent;

export const experience = data.jobs;
export const education = data.education;
export type Experience = (typeof experience)[number];
export type Education = (typeof education)[number];
