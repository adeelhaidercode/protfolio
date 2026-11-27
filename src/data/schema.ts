/**
 * Zod schemas for the JSON content in src/content. Every JSON file is validated when it
 * is loaded, so a typo (missing field, bad URL, unknown icon) fails `npm run build`
 * with a readable error instead of breaking the live site.
 */
import { z } from "zod";
import { techIcons, type TechIconKey } from "@/lib/tech-icons";
import { uiIcons, type UiIconKey } from "@/lib/ui-icons";

const iconKeys = Object.keys(techIcons) as [TechIconKey, ...TechIconKey[]];
export const IconKey = z.enum(iconKeys);
export const UiIconKeySchema = z.enum(Object.keys(uiIcons) as [UiIconKey, ...UiIconKey[]]);

/** A URL, or "" / missing meaning "not available yet" (normalised to undefined). */
const optionalUrl = z
  .union([z.url(), z.literal("")])
  .optional()
  .transform((v) => v || undefined);

export const SectionIdSchema = z.enum(["about", "skills", "experience", "projects", "contact"]);

export const ProfileSchema = z.object({
  name: z.string().min(1),
  firstName: z.string().min(1),
  initials: z.string().min(1).max(3),
  role: z.string(),
  titles: z.array(z.string()).min(1),
  location: z.string(),
  country: z.string().length(2),
  timeZone: z.string(),
  timeZoneLabel: z.string(),
  email: z.email(),
  phone: z.string().optional().transform((v) => v || undefined),
  github: optionalUrl,
  linkedin: optionalUrl,
  availability: z.string(),
  available: z.boolean(),
  languages: z.array(z.string()),
  interests: z.array(z.string()),
  shortBio: z.string(),
  about: z.array(z.string()).min(1),
  photo: z.string().optional().transform((v) => v || undefined),
  knowsAbout: z.array(z.string()),
  stats: z.array(z.object({ value: z.number(), suffix: z.string().default(""), label: z.string() })),
  funFacts: z.array(z.object({ icon: UiIconKeySchema, label: z.string() })),
  /** id of the résumé used by the hero, navbar and command palette. All résumés are listed in the footer. */
  primaryResume: z.string(),
  resumes: z
    .array(z.object({ id: z.string(), label: z.string(), description: z.string(), href: z.string().startsWith("/") }))
    .min(1),
});

export const ExperienceSchema = z.object({
  jobs: z.array(
    z.object({
      company: z.string(),
      title: z.string(),
      start: z.string(),
      end: z.string(),
      current: z.boolean().default(false),
      highlights: z.array(z.string()),
      tech: z.array(z.string()),
    }),
  ),
  education: z.array(z.object({ school: z.string(), degree: z.string(), start: z.string(), end: z.string() })),
});

export const PlatformSchema = z.enum(["web", "mobile", "both"]);

export const SkillsSchema = z.object({
  groups: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      icon: UiIconKeySchema,
      blurb: z.string(),
      size: z.enum(["lg", "md"]),
      skills: z.array(
        z.object({
          name: z.string(),
          icon: IconKey,
          platform: PlatformSchema,
          /** Optional honest skill level, shown as a small tag. Omit for core skills. */
          level: z.enum(["beginner", "intermediate"]).optional(),
        }),
      ),
    }),
  ),
  other: z.array(z.string()),
  marquee: z.array(z.array(IconKey)).length(2),
});

export const ProjectsSchema = z.object({
  filters: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9-]+$/),
        label: z.string(),
        match: z.discriminatedUnion("type", [
          z.object({ type: z.literal("all") }),
          z.object({ type: z.literal("platform"), value: z.enum(["web", "mobile"]) }),
          z.object({ type: z.literal("tag"), value: z.string() }),
        ]),
      }),
    )
    .min(1),
  items: z.array(
    z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/, "slug must be lowercase letters, numbers and dashes"),
      title: z.string(),
      tagline: z.string(),
      platform: PlatformSchema,
      tags: z.array(z.string()),
      role: z.string(),
      highlights: z.array(z.string()),
      stack: z.array(z.string()),
      links: z.object({
        live: optionalUrl,
        appStore: optionalUrl,
        playStore: optionalUrl,
        admin: optionalUrl,
      }),
      cover: z.string().optional().transform((v) => v || undefined),
      accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
      featured: z.boolean(),
    }),
  ),
});

const label = z.object({ label: z.string(), short: z.string() });
const heading = z.object({ eyebrow: z.string(), title: z.string(), description: z.string().optional() });

export const SiteSchema = z.object({
  url: z.url(),
  meta: z.object({ keywords: z.array(z.string()), ogTagline: z.string() }),
  nav: z.object({
    sections: z.array(z.object({ id: SectionIdSchema, label: z.string() })),
    resumeShort: z.string(),
    commandsLabel: z.string(),
    skipLink: z.string(),
  }),
  hero: z.object({
    greeting: z.string(),
    titlePrefix: z.string(),
    primaryCta: z.string(),
    primaryCtaTarget: SectionIdSchema,
    resumeCta: z.string(),
    scrollLabel: z.string(),
    visual: z.object({ browserUrl: z.string(), appTitle: z.string(), stickers: z.array(z.string()).length(2) }),
  }),
  sections: z.object({
    about: heading,
    skills: heading,
    experience: heading,
    projects: heading,
    contact: heading,
  }),
  skills: z.object({
    views: z.array(z.object({ id: z.enum(["all", "web", "mobile"]), label: z.string() })),
    otherTitle: z.string(),
    otherBlurb: z.string(),
    levels: z.object({ beginner: z.string(), intermediate: z.string() }),
  }),
  experience: z.object({ currentBadge: z.string(), educationLabel: z.string() }),
  projects: z.object({
    searchLabel: z.string(),
    searchPlaceholder: z.string(),
    sortLabel: z.string(),
    sortOptions: z.array(z.object({ id: z.enum(["featured", "az"]), label: z.string() })),
    featuredLabel: z.string(),
    cardCta: z.string(),
    emptyTitle: z.string(),
    emptyCta: z.string(),
    roleLabel: z.string(),
    platformLabel: z.string(),
    highlightsTitle: z.string(),
    stackTitle: z.string(),
    backLabel: z.string(),
    nextLabel: z.string(),
    privateNote: z.string(),
    platforms: z.object({ web: z.string(), mobile: z.string(), both: z.string() }),
    links: z.object({ live: label, appStore: label, playStore: label, admin: label }),
  }),
  contact: z.object({
    subjects: z.array(z.string()).min(1),
    fields: z.object({
      name: z.object({ label: z.string(), placeholder: z.string() }),
      email: z.object({ label: z.string(), placeholder: z.string() }),
      subject: z.object({ label: z.string() }),
      message: z.object({ label: z.string(), placeholder: z.string() }),
    }),
    errors: z.object({ name: z.string(), email: z.string(), subject: z.string(), message: z.string() }),
    submit: z.object({ idle: z.string(), loading: z.string(), success: z.string() }),
    note: z.string(),
    fallbackNote: z.string(),
    toasts: z.object({
      success: z.object({ title: z.string(), description: z.string() }),
      fallback: z.object({ title: z.string(), description: z.string() }),
      error: z.object({ title: z.string(), description: z.string() }),
      rateLimited: z.string(),
    }),
    info: z.object({
      emailLabel: z.string(),
      locationLabel: z.string(),
      timeLabel: z.string(),
      phoneLabel: z.string(),
      showPhone: z.string(),
      responseLabel: z.string(),
      responseTime: z.string(),
      copied: z.string(),
      awake: z.string(),
      asleep: z.string(),
    }),
  }),
  footer: z.object({
    line: z.string(),
    hint: z.string(),
    navigateTitle: z.string(),
    connectTitle: z.string(),
    backToTop: z.string(),
    soundOn: z.string(),
    soundOff: z.string(),
  }),
  notFound: z.object({ eyebrow: z.string(), title: z.string(), description: z.string(), cta: z.string() }),
});

export type SiteContent = z.input<typeof SiteSchema>;
export type ProfileContent = z.input<typeof ProfileSchema>;
export type ExperienceContent = z.input<typeof ExperienceSchema>;
export type SkillsContent = z.input<typeof SkillsSchema>;
export type ProjectsContent = z.input<typeof ProjectsSchema>;

/** Parses JSON content and throws a readable error naming the file and the bad fields. */
export function parseContent<T extends z.ZodType>(schema: T, data: unknown, file: string): z.output<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid content in src/content/${file}:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
