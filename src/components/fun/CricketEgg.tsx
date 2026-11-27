"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { toast } from "@/components/ui/Toast";
import { fireCelebration } from "./Confetti";
import { fireEgg } from "@/lib/eggs";
import { playSound } from "@/lib/sound";
import { prefersReducedMotion, readStorage, writeStorage } from "@/lib/utils";

const KEY = "ah:sixes";

/**
 * 🏏 A cricket ball is bowled across the screen. Click it in time for a SIX!
 * Score is kept in localStorage. Loaded on demand by EggsHost.
 * In reduced-motion mode the ball simply appears in the middle for a few seconds.
 */
export default function CricketEgg({ onDone }: { onDone: () => void }) {
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const [hit, setHit] = useState(false);
  const hitRef = useRef(false);
  const finished = useRef(false);
  const top = useMemo(() => 25 + Math.random() * 40, []);

  const finish = (delay = 0) => {
    if (finished.current) return;
    finished.current = true;
    window.setTimeout(onDone, delay);
  };

  const onMiss = () => {
    if (hitRef.current || finished.current) return;
    playSound("error");
    toast({
      title: "Dot ball 😅",
      description: "Too slow! Click the ball as it flies past.",
      variant: "info",
      action: { label: "Bowl again", onClick: () => window.setTimeout(() => fireEgg("cricket"), 300) },
    });
    finish();
  };

  const onHit = () => {
    if (hitRef.current) return;
    hitRef.current = true;
    setHit(true);
    const sixes = (Number(readStorage(KEY)) || 0) + 1;
    writeStorage(KEY, String(sixes));
    playSound("six");
    void fireCelebration();
    toast({ title: "SIX! 🏏", description: `What a shot! Sixes hit so far: ${sixes}`, variant: "success" });
    finish(reduced ? 0 : 900);
  };

  useEffect(() => {
    if (!reduced) return;
    const t = window.setTimeout(onMiss, 4000);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[96] overflow-hidden">
      <motion.button
        type="button"
        onClick={onHit}
        aria-label="Hit the cricket ball for a six!"
        className="pointer-events-auto absolute left-0 grid size-16 -translate-x-1/2 place-items-center"
        style={{ top: `${top}%` }}
        initial={reduced ? { x: "50vw", opacity: 0 } : { x: "105vw", rotate: 0 }}
        animate={
          hit
            ? { x: "115vw", y: "-80vh", rotate: 1080, transition: { duration: 0.8, ease: "easeOut" } }
            : reduced
              ? { x: "50vw", opacity: 1, transition: { duration: 0.2 } }
              : { x: "-10vw", rotate: -720, y: [0, -40, 0, 30, 0], transition: { duration: 2.6, ease: "linear" } }
        }
        onAnimationComplete={() => {
          if (!reduced) onMiss();
        }}
      >
        <svg viewBox="0 0 40 40" className="size-10 drop-shadow-lg" aria-hidden>
          <circle cx="20" cy="20" r="18" fill="#C1272D" />
          <path d="M8 9c6 6 6 16 0 22M32 9c-6 6-6 16 0 22" stroke="#fff" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
          <circle cx="14" cy="13" r="4" fill="#fff" opacity="0.25" />
        </svg>
      </motion.button>
    </div>
  );
}
