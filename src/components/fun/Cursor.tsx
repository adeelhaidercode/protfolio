"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Mode = "default" | "link" | "view" | "bat" | "hidden";

const INTERACTIVE = "a, button, [role='button'], [role='menuitem'], [role='option'], summary, label, [data-cursor]";

/**
 * Desktop-only custom cursor: a dot plus a lagging ring. The ring grows over links,
 * shows "View" over project cards and turns into a cricket bat over the hidden bat.
 */
export default function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("hidden");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 32, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 420, damping: 32, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches && !reduced);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduced]);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove("has-custom-cursor");
      return;
    }
    root.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as Element | null;
      if (!target || !target.closest) return setMode("default");
      if (target.closest("input, textarea, select, [contenteditable='true']")) return setMode("hidden");
      const special = target.closest<HTMLElement>("[data-cursor]");
      if (special?.dataset.cursor === "view") return setMode("view");
      if (special?.dataset.cursor === "bat") return setMode("bat");
      if (target.closest(INTERACTIVE)) return setMode("link");
      setMode("default");
    };
    const onLeave = () => setMode("hidden");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = mode === "view" ? 80 : mode === "link" ? 52 : mode === "bat" ? 44 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        className="absolute top-0 left-0 grid place-items-center rounded-full"
        style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: mode === "hidden" ? 0 : 1,
          backgroundColor: mode === "view" ? "var(--primary)" : "rgba(0,0,0,0)",
          borderWidth: mode === "view" || mode === "bat" ? 0 : 1.5,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <span className="absolute inset-0 rounded-full border-[1.5px] border-primary" style={{ opacity: mode === "view" || mode === "bat" ? 0 : 0.8 }} />
        <AnimatePresence>
          {mode === "view" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="text-xs font-bold text-on-primary"
            >
              View
            </motion.span>
          )}
          {mode === "bat" && (
            <motion.svg viewBox="0 0 24 24" className="size-9" initial={{ rotate: -40, scale: 0.5 }} animate={{ rotate: 0, scale: 1 }} exit={{ opacity: 0 }}>
              <rect x="10.5" y="2" width="3" height="7" rx="1.2" fill="#6B4226" />
              <path d="M8.5 8.5h7l-.6 12.2a2 2 0 0 1-2 1.8h-1.8a2 2 0 0 1-2-1.8z" fill="#E2B67C" />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 size-2 rounded-full bg-primary"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: mode === "hidden" || mode === "view" || mode === "bat" ? 0 : 1 }}
        transition={{ duration: 0.15 }}
      />
    </div>
  );
}
