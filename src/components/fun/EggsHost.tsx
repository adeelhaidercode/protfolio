"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { toast } from "@/components/ui/Toast";
import { onEgg } from "@/lib/eggs";
import { playSound } from "@/lib/sound";
import { fireCelebration, fireConfetti } from "./Confetti";
import { ConsoleGreeting } from "./ConsoleGreeting";
import { Konami } from "./Konami";

const CricketEgg = dynamic(() => import("./CricketEgg"), { ssr: false });
const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

/** Listens for easter-egg events and mounts the heavier eggs only when needed. */
export function EggsHost() {
  const [cricketKey, setCricketKey] = useState<number | null>(null);

  useEffect(
    () =>
      onEgg((name) => {
        switch (name) {
          case "cricket":
            setCricketKey(Date.now());
            break;
          case "confetti":
            playSound("pop");
            void fireConfetti();
            toast({ title: "🎉 Surprise!", description: "Confetti makes everything better.", variant: "success" });
            break;
          case "secret":
            playSound("six");
            void fireCelebration();
            toast({ title: "You found a secret! 🎉", description: "Five clicks on the logo. Nice detective work.", variant: "success" });
            break;
          case "bark":
            playSound("bark");
            toast({ title: "Woof! 🐶", description: "The Pawsure pup says hi.", variant: "info" });
            break;
          // "retro" is handled by <Konami />
        }
      }),
    [],
  );

  return (
    <>
      <ConsoleGreeting />
      <Konami />
      <Cursor />
      {cricketKey !== null && <CricketEgg key={cricketKey} onDone={() => setCricketKey(null)} />}
    </>
  );
}
