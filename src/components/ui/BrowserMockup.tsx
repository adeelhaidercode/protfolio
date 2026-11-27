import { cn } from "@/lib/utils";

/** A CSS-only browser window. Children fill the viewport area. */
export function BrowserMockup({
  children,
  url,
  className,
}: {
  children: React.ReactNode;
  url?: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl", className)}>
      <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-3 py-2" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#FF5F57]" />
        <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="size-2.5 rounded-full bg-[#28C840]" />
        {url && (
          <span className="ml-2 truncate rounded-md bg-surface px-2 py-0.5 font-mono text-[10px] text-muted">{url}</span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
