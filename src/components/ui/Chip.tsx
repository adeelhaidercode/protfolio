import { cn } from "@/lib/utils";

export function Chip({
  children,
  className,
  mono,
}: {
  children: React.ReactNode;
  className?: string;
  mono?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 py-1 text-xs font-medium text-text",
        mono && "font-mono tracking-tight",
        className,
      )}
    >
      {children}
    </span>
  );
}
