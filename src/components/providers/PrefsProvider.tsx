"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";
import { readStorage, writeStorage } from "@/lib/utils";
import { MOTION_KEY, SOUND_KEY } from "@/lib/boot-script";

export type MotionOverride = "system" | "reduce" | "full";

type Prefs = {
  /** Final answer: should non-essential motion be removed? */
  reducedMotion: boolean;
  motionOverride: MotionOverride;
  setMotionOverride: (v: MotionOverride) => void;
  toggleReducedMotion: () => void;
  sound: boolean;
  toggleSound: () => void;
  retro: boolean;
  setRetro: (v: boolean) => void;
};

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [systemReduced, setSystemReduced] = useState(false);
  const [motionOverride, setMotionOverrideState] = useState<MotionOverride>("system");
  const [sound, setSound] = useState(false);
  const [retro, setRetro] = useState(false);
  // Avoid overwriting the boot script's value before the stored preference is read.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduced(mq.matches);
    const onChange = () => setSystemReduced(mq.matches);
    mq.addEventListener("change", onChange);

    const stored = readStorage(MOTION_KEY);
    if (stored === "reduce" || stored === "full") setMotionOverrideState(stored);
    setSound(readStorage(SOUND_KEY) === "on");
    setReady(true);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const reducedMotion = motionOverride === "reduce" || (motionOverride === "system" && systemReduced);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.reducedMotion = reducedMotion ? "true" : "false";
  }, [reducedMotion, ready]);

  useEffect(() => {
    document.documentElement.dataset.sound = sound ? "on" : "off";
  }, [sound]);

  useEffect(() => {
    document.documentElement.classList.toggle("retro", retro);
  }, [retro]);

  const setMotionOverride = useCallback((v: MotionOverride) => {
    setMotionOverrideState(v);
    writeStorage(MOTION_KEY, v);
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setMotionOverride(reducedMotion ? "full" : "reduce");
  }, [reducedMotion, setMotionOverride]);

  const toggleSound = useCallback(() => {
    setSound((s) => {
      writeStorage(SOUND_KEY, s ? "off" : "on");
      return !s;
    });
  }, []);

  const value = useMemo<Prefs>(
    () => ({
      reducedMotion,
      motionOverride,
      setMotionOverride,
      toggleReducedMotion,
      sound,
      toggleSound,
      retro,
      setRetro,
    }),
    [reducedMotion, motionOverride, setMotionOverride, toggleReducedMotion, sound, toggleSound, retro],
  );

  return (
    <PrefsContext.Provider value={value}>
      {/* "always" keeps opacity fades but drops transform/layout animation (spec §7.3). */}
      <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>{children}</MotionConfig>
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside <PrefsProvider>");
  return ctx;
}
