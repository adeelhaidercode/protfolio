import Image from "next/image";
import type { Project } from "@/data/projects";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { cn } from "@/lib/utils";

function hostOf(url?: string) {
  if (!url) return undefined;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

/** Screen content: the real screenshot if provided, otherwise a tasteful generated placeholder. */
function Screen({ project, compact, priority }: { project: Project; compact?: boolean; priority?: boolean }) {
  if (project.cover) {
    return (
      <Image
        src={project.cover}
        alt={`Screenshot of ${project.title}`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 400px, 90vw"
        className="object-cover object-top"
      />
    );
  }
  const accent = project.accentColor;
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center gap-2 overflow-hidden text-center text-white"
      style={{
        background: `radial-gradient(120% 90% at 20% 0%, color-mix(in oklab, ${accent} 65%, white) 0%, ${accent} 45%, color-mix(in oklab, ${accent} 55%, #0b0b12) 100%)`,
      }}
    >
      <span
        aria-hidden
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)", backgroundSize: "16px 16px" }}
      />
      <span
        aria-hidden
        className={cn(
          "font-display relative grid place-items-center rounded-2xl border border-white/30 bg-white/15 font-bold shadow-lg backdrop-blur-sm",
          compact ? "size-11 text-xl" : "size-16 text-3xl",
        )}
      >
        {project.title.charAt(0)}
      </span>
      <span className={cn("font-display relative px-3 font-bold tracking-tight drop-shadow", compact ? "text-sm" : "text-xl")}>
        {project.title}
      </span>
    </div>
  );
}

/**
 * Mobile projects show the cover in a phone; web projects in a browser window;
 * "both" shows a browser with a phone in front.
 */
export function ProjectCover({ project, size = "card", priority }: { project: Project; size?: "card" | "hero"; priority?: boolean }) {
  const url = hostOf(project.links.live ?? project.links.admin);
  const bg = `color-mix(in oklab, ${project.accentColor} 14%, var(--surface-2))`;

  if (project.platform === "mobile") {
    return (
      <div className={cn("relative flex justify-center overflow-hidden px-6 pt-8", size === "card" ? "h-64" : "h-80 sm:h-96")} style={{ background: bg }}>
        <PhoneMockup className={cn("w-36 translate-y-4", size === "hero" && "w-44 sm:w-52")}>
          <Screen project={project} compact priority={priority} />
        </PhoneMockup>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden px-6 pt-8", size === "card" ? "h-64" : "h-80 sm:h-96")} style={{ background: bg }}>
      <BrowserMockup url={url} className="relative mx-auto max-w-xl translate-y-2">
        <div className="relative aspect-[16/10]">
          <Screen project={project} priority={priority} />
        </div>
      </BrowserMockup>
      {project.platform === "both" && (
        <PhoneMockup className={cn("absolute right-4 bottom-[-3rem] w-24 sm:right-8", size === "hero" && "w-32 sm:w-40")}>
          <Screen project={project} compact priority={priority} />
        </PhoneMockup>
      )}
    </div>
  );
}
