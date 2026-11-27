import siteJson from "@/content/site.json";
import type { SiteContent } from "./schema";

/** Site copy from src/content/site.json (validated at build time by data/validate.ts). */
export const site = siteJson as unknown as SiteContent;
export type Site = SiteContent;
