"use client";

import { ChevronDown, Download, FileText } from "lucide-react";
import { resumes } from "@/data/profile";
import { site } from "@/data/site";
import { trackResume } from "@/lib/actions";
import { buttonClasses } from "./Button";
import { Dropdown } from "./Dropdown";

export function ResumeDropdown({
  variant = "secondary",
  size = "md",
  align = "left",
  compact,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  align?: "left" | "right";
  /** Shorter "Résumé" label for the navbar. */
  compact?: boolean;
}) {
  return (
    <Dropdown
      label={site.hero.resumeCta}
      align={align}
      triggerClassName={buttonClasses(variant, size)}
      trigger={
        <>
          <Download className="size-4" aria-hidden />
          <span>{compact ? site.nav.resumeShort : site.hero.resumeCta}</span>
          <ChevronDown className="size-4 opacity-70" aria-hidden />
        </>
      }
      items={resumes.map((r) => ({
        label: r.label,
        description: r.description,
        href: r.href,
        download: true,
        icon: <FileText className="size-4" aria-hidden />,
        onSelect: () => trackResume(r),
      }))}
    />
  );
}
