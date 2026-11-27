import experienceJson from "@/content/experience.json";
import { ExperienceSchema, parseContent } from "./schema";

const data = parseContent(ExperienceSchema, experienceJson, "experience.json");

export const experience = data.jobs;
export const education = data.education;
export type Experience = (typeof experience)[number];
export type Education = (typeof education)[number];
