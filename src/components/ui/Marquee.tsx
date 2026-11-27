import { cn } from "@/lib/utils";

/**
 * Infinite horizontal scroller. Children are rendered twice so the loop is seamless;
 * the copy is hidden from assistive tech. Pauses on hover/focus; stops in reduced-motion mode
 * (handled in globals.css).
 */
export function Marquee({
  children,
  direction = "left",
  duration = 40,
  className,
  label,
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
  duration?: number;
  className?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "marquee group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]",
        className,
      )}
      aria-label={label}
      role={label ? "region" : undefined}
    >
      <div
        className="marquee-track flex w-max shrink-0"
        data-direction={direction}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className="flex shrink-0 items-center gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
