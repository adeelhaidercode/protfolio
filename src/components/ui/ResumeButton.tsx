"use client";

import { Download } from "lucide-react";
import { primaryResume } from "@/data/profile";
import { site } from "@/data/site";
import { trackResume } from "@/lib/actions";
import { buttonClasses } from "./Button";

/**
 * Direct download of the main résumé ("primaryResume" in src/content/profile.json).
 * The other résumé versions are listed in the footer.
 */
export function ResumeButton({
  variant = "secondary",
  size = "md",
  compact,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  /** Shorter "Résumé" label for the navbar. */
  compact?: boolean;
}) {
  return (
    <a
      href={primaryResume.href}
      download
      onClick={() => trackResume(primaryResume)}
      aria-label={`${site.hero.resumeCta} (${primaryResume.label}, PDF)`}
      className={buttonClasses(variant, size)}
    >
      <Download className="size-4" aria-hidden />
      <span>{compact ? site.nav.resumeShort : site.hero.resumeCta}</span>
    </a>
  );
}
