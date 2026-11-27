"use client";

import { prefersReducedMotion } from "@/lib/utils";

type ConfettiOptions = {
  origin?: { x: number; y: number };
  particleCount?: number;
  spread?: number;
};

const COLORS = ["#6D4AFF", "#FF6B6B", "#FFC94D", "#2EC4B6", "#EC4899"];

/** Fires confetti, loading canvas-confetti on demand. No-op in reduced-motion mode. */
export async function fireConfetti(opts: ConfettiOptions = {}) {
  if (typeof window === "undefined" || prefersReducedMotion()) return;
  const { default: confetti } = await import("canvas-confetti");
  const base = {
    colors: COLORS,
    disableForReducedMotion: true,
    zIndex: 9998,
    ticks: 220,
  };
  confetti({
    ...base,
    particleCount: opts.particleCount ?? 90,
    spread: opts.spread ?? 75,
    startVelocity: 42,
    origin: opts.origin ?? { x: 0.5, y: 0.6 },
  });
}

/** A bigger two-sided burst for special moments. */
export async function fireCelebration() {
  await Promise.all([
    fireConfetti({ origin: { x: 0.15, y: 0.7 }, particleCount: 70, spread: 60 }),
    fireConfetti({ origin: { x: 0.85, y: 0.7 }, particleCount: 70, spread: 60 }),
  ]);
}
