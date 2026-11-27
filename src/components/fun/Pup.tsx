"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { fireEgg, onEgg } from "@/lib/eggs";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/** The pup's face. `lookX/lookY` move the pupils (−1…1). */
export function PupFace({
  pupilX,
  pupilY,
  className,
  tongue,
}: {
  pupilX?: ReturnType<typeof useSpring> | number;
  pupilY?: ReturnType<typeof useSpring> | number;
  className?: string;
  tongue?: boolean;
}) {
  return (
    <svg viewBox="0 0 120 110" className={className} aria-hidden>
      {/* ears */}
      <path d="M22 30 C6 34 2 64 14 76 C22 70 28 52 34 40 Z" fill="#8A5A2B" />
      <path d="M98 30 C114 34 118 64 106 76 C98 70 92 52 86 40 Z" fill="#8A5A2B" />
      {/* head */}
      <ellipse cx="60" cy="58" rx="40" ry="38" fill="#F2B866" />
      <ellipse cx="60" cy="74" rx="24" ry="18" fill="#FBE3BC" />
      {/* patch */}
      <path d="M74 30 C90 32 96 46 92 56 C84 52 76 44 74 30 Z" fill="#E09A3E" />
      {/* eyes */}
      <circle cx="44" cy="52" r="8" fill="#fff" />
      <circle cx="76" cy="52" r="8" fill="#fff" />
      <motion.circle cx="44" cy="52" r="4.2" fill="#1d1d27" style={{ x: pupilX ?? 0, y: pupilY ?? 0 }} />
      <motion.circle cx="76" cy="52" r="4.2" fill="#1d1d27" style={{ x: pupilX ?? 0, y: pupilY ?? 0 }} />
      {/* nose + mouth */}
      <ellipse cx="60" cy="68" rx="7" ry="5" fill="#1d1d27" />
      <path d="M60 73 v5 M60 78 c-4 4 -9 3 -11 0 M60 78 c4 4 9 3 11 0" stroke="#1d1d27" strokeWidth="2" fill="none" strokeLinecap="round" />
      {tongue && <path d="M56 82 h8 v6 a4 4 0 0 1 -8 0 z" fill="#FF7A8A" />}
      {/* cheeks */}
      <circle cx="34" cy="68" r="4" fill="#FF9F9F" opacity="0.5" />
      <circle cx="86" cy="68" r="4" fill="#FF9F9F" opacity="0.5" />
    </svg>
  );
}

/**
 * 🐶 Peeks up from the bottom of the Projects section; its eyes follow the cursor.
 * Click it and it spins and barks.
 */
export function Pup({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.1 });
  const px = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 });
  const py = useSpring(useMotionValue(0), { stiffness: 300, damping: 20 });
  const [spins, setSpins] = useState(0);
  const [peeking, setPeeking] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = window.setTimeout(() => setPeeking(true), 400);
    return () => window.clearTimeout(t);
  }, [inView]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.45);
      const a = Math.atan2(dy, dx);
      const d = Math.min(1, Math.hypot(dx, dy) / 200);
      px.set(Math.cos(a) * 3.2 * d);
      py.set(Math.sin(a) * 3.2 * d);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, px, py]);

  useEffect(() => onEgg((name) => name === "bark" && setSpins((s) => s + 1)), []);

  return (
    <div ref={ref} className={cn("pointer-events-none absolute bottom-0 h-28 w-32 overflow-hidden", className)}>
      <motion.button
        type="button"
        onClick={() => fireEgg("bark")}
        aria-label="Pet the Pawsure pup"
        className="pointer-events-auto absolute inset-x-0 bottom-0 mx-auto block w-28 origin-bottom"
        initial={{ y: "75%" }}
        animate={{ y: peeking || reduced ? "18%" : "75%", rotate: spins * 360 }}
        whileHover={{ y: "8%" }}
        transition={{ type: "spring", stiffness: 220, damping: 14 }}
      >
        <PupFace pupilX={px} pupilY={py} tongue={spins > 0} className="w-full drop-shadow-md" />
      </motion.button>
    </div>
  );
}
