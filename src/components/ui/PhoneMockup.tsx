import { cn } from "@/lib/utils";

/** A CSS-only phone frame. Children fill the screen. */
export function PhoneMockup({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19] rounded-[2.2rem] border-[6px] border-[#1d1d27] bg-[#1d1d27] shadow-2xl ring-1 ring-black/10",
        className,
      )}
    >
      <div className="absolute top-1.5 left-1/2 z-10 h-4 w-1/3 -translate-x-1/2 rounded-full bg-[#1d1d27]" aria-hidden />
      <div className="relative size-full overflow-hidden rounded-[1.7rem] bg-surface">{children}</div>
    </div>
  );
}
