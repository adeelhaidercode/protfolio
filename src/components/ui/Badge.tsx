import { cn } from "@/lib/utils";

type Tone = "primary" | "success" | "warning" | "neutral";

export function Badge({
  children,
  tone = "neutral",
  pulse,
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  /** Shows a pulsing dot before the label. */
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold",
        tone === "primary" && "border-primary/30 bg-primary/10 text-text",
        tone === "success" && "border-accent-3/40 bg-accent-3/10 text-text",
        tone === "warning" && "border-accent-2/50 bg-accent-2/15 text-text",
        tone === "neutral" && "border-border bg-surface-2 text-text",
        className,
      )}
    >
      {pulse && (
        <span className="relative flex size-2.5" aria-hidden>
          <span
            className={cn(
              "animate-ping-soft absolute inline-flex size-full rounded-full",
              tone === "success" ? "bg-accent-3" : "bg-primary",
            )}
          />
          <span className={cn("relative inline-flex size-2.5 rounded-full", tone === "success" ? "bg-accent-3" : "bg-primary")} />
        </span>
      )}
      {children}
    </span>
  );
}
