"use client";

import { useEffect } from "react";
import { useKonami } from "@/hooks/useKonami";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { toast } from "@/components/ui/Toast";
import { fireEgg, onEgg } from "@/lib/eggs";
import { playSound } from "@/lib/sound";

/**
 * 🎮 Konami code (↑↑↓↓←→←→BA) toggles Retro mode: pixel font, CRT scanlines,
 * 8-bit palette. Press it again or Esc to exit.
 */
export function Konami() {
  const { retro, setRetro } = usePrefs();

  useKonami(() => fireEgg("retro"));

  useEffect(
    () =>
      onEgg((name) => {
        if (name !== "retro") return;
        const next = !document.documentElement.classList.contains("retro");
        setRetro(next);
        playSound(next ? "six" : "pop");
        toast({
          title: next ? "Retro mode ON 🎮" : "Back to the future ✨",
          description: next ? "Press Esc or the Konami code again to exit." : undefined,
          variant: "info",
        });
      }),
    [setRetro],
  );

  useEffect(() => {
    if (!retro) return;
    const onKey = (e: KeyboardEvent) => {
      // Esc closes dialogs first; only exit retro mode when nothing else is open.
      if (e.key === "Escape" && !document.querySelector("[role='dialog']")) setRetro(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [retro, setRetro]);

  return null;
}
