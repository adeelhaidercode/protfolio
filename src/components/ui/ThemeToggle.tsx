"use client";

import { useEffect, useId, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { cn, prefersReducedMotion } from "@/lib/utils";
import { playSound } from "@/lib/sound";

/**
 * Switches light ↔ dark with a circular reveal from the button (View Transitions API),
 * falling back to a colour cross-fade. Exported so the command palette can reuse it.
 */
export function switchTheme(
  setTheme: (t: string) => void,
  next: "light" | "dark",
  origin?: { x: number; y: number },
) {
  const root = document.documentElement;
  const apply = () => {
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    setTheme(next);
  };
  const reduced = prefersReducedMotion();
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };

  if (reduced) {
    apply();
    return;
  }
  if (!doc.startViewTransition) {
    root.classList.add("theme-fade");
    apply();
    window.setTimeout(() => root.classList.remove("theme-fade"), 400);
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = doc.startViewTransition(() => {
    flushSync(apply);
  });
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 600, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const maskId = `moon-${useId().replace(/:/g, "")}`;
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  const onClick = () => {
    const r = btnRef.current?.getBoundingClientRect();
    playSound("click");
    switchTheme(setTheme, isDark ? "light" : "dark", r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined);
  };

  const t = { type: "spring", stiffness: 260, damping: 20 } as const;

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onClick}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} theme` : "Toggle theme"}
      className={cn(
        "grid size-10 place-items-center rounded-full border border-border bg-surface text-text transition-colors hover:border-primary",
        className,
      )}
    >
      <motion.svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        aria-hidden
        animate={{ rotate: isDark ? 40 : 90 }}
        transition={t}
      >
        <mask id={maskId}>
          <rect x="0" y="0" width="24" height="24" fill="white" />
          <motion.circle r="9" fill="black" animate={{ cx: isDark ? 17 : 30, cy: isDark ? 7 : 0 }} transition={t} />
        </mask>
        <motion.circle
          cx="12"
          cy="12"
          fill="currentColor"
          stroke="none"
          mask={`url(#${maskId})`}
          animate={{ r: isDark ? 9 : 5 }}
          transition={t}
        />
        <motion.g animate={{ opacity: isDark ? 0 : 1, scale: isDark ? 0.4 : 1 }} style={{ originX: "12px", originY: "12px" }} transition={t}>
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="4.2" y1="4.2" x2="5.6" y2="5.6" />
          <line x1="18.4" y1="18.4" x2="19.8" y2="19.8" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.2" y1="19.8" x2="5.6" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="19.8" y2="4.2" />
        </motion.g>
      </motion.svg>
    </button>
  );
}
