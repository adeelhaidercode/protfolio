import profileJson from "@/content/profile.json";
import type { ProfileContent } from "./schema";
import { site } from "./site";

/** Profile from src/content/profile.json (validated at build time by data/validate.ts). */
export const profile = profileJson as unknown as ProfileContent;
export type Profile = ProfileContent;

export const stats = profile.stats;
export const funFacts = profile.funFacts;
export const resumes = profile.resumes;
export type ResumeFile = (typeof resumes)[number];
/** The main résumé (hero, navbar, command palette). The footer lists every résumé. */
export const primaryResume: ResumeFile = resumes.find((r) => r.id === profile.primaryResume) ?? resumes[0];

export type SocialLink = { label: string; href: string };
export const socials: SocialLink[] = [
  profile.github ? { label: "GitHub", href: profile.github } : null,
  profile.linkedin ? { label: "LinkedIn", href: profile.linkedin } : null,
].filter((s): s is SocialLink => s !== null);

/** Navigation sections (labels and order come from site.json). */
export const sections = site.nav.sections;
export type SectionId = (typeof sections)[number]["id"];
