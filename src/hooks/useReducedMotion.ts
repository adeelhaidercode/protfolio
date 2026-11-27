"use client";

import { usePrefs } from "@/components/providers/PrefsProvider";

/**
 * Whether non-essential motion should be removed. Combines the OS
 * `prefers-reduced-motion` setting with the command-palette override.
 */
export function useReducedMotion() {
  return usePrefs().reducedMotion;
}
