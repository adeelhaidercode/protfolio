import profileJson from "@/content/profile.json";
import { ProfileSchema, parseContent } from "./schema";
import { site } from "./site";

export const profile = parseContent(ProfileSchema, profileJson, "profile.json");
export type Profile = typeof profile;

export const stats = profile.stats;
export const funFacts = profile.funFacts;
export const resumes = profile.resumes;
export type ResumeFile = (typeof resumes)[number];

export type SocialLink = { label: string; href: string };
export const socials: SocialLink[] = [
  profile.github ? { label: "GitHub", href: profile.github } : null,
  profile.linkedin ? { label: "LinkedIn", href: profile.linkedin } : null,
].filter((s): s is SocialLink => s !== null);

/** Navigation sections (labels and order come from site.json). */
export const sections = site.nav.sections;
export type SectionId = (typeof sections)[number]["id"];
