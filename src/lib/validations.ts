import { z } from "zod";
import { site } from "@/data/site";

const { subjects, errors } = site.contact;

export const contactSubjects = subjects as [string, ...string[]];

/** Shared between the client form and the /api/contact route handler. Messages come from site.json. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, errors.name).max(80, errors.name),
  email: z.string().trim().email(errors.email).max(120, errors.email),
  subject: z.enum(contactSubjects, { message: errors.subject }),
  message: z.string().trim().min(10, errors.message).max(4000, "Please keep it under 4000 characters"),
  /** Honeypot: real people never see or fill this field. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
