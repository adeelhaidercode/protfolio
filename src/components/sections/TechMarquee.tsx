import { marqueeRows } from "@/data/skills";
import { techIcons, type TechIconKey } from "@/lib/tech-icons";
import { Marquee } from "@/components/ui/Marquee";

function Logo({ k }: { k: TechIconKey }) {
  const { label, Icon, color } = techIcons[k];
  return (
    <span
      className="group/logo inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold text-muted transition-colors hover:border-primary hover:text-text"
      style={{ "--brand": color === "currentColor" ? "var(--text)" : color } as React.CSSProperties}
    >
      <Icon className="size-5 grayscale transition-[filter,color] duration-300 group-hover/logo:text-[color:var(--brand)] group-hover/logo:grayscale-0" aria-hidden />
      {label}
    </span>
  );
}

export function TechMarquee() {
  return (
    <section aria-label="Technologies I work with" className="relative border-y border-border bg-surface/50 py-8">
      <div className="flex flex-col gap-4">
        <Marquee duration={45}>
          {marqueeRows[0].map((k) => (
            <Logo key={k} k={k} />
          ))}
        </Marquee>
        <Marquee duration={50} direction="right">
          {marqueeRows[1].map((k) => (
            <Logo key={k} k={k} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
