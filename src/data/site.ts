import siteJson from "@/content/site.json";
import { SiteSchema, parseContent } from "./schema";

export const site = parseContent(SiteSchema, siteJson, "site.json");
export type Site = typeof site;
