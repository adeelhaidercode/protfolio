"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { fireConfetti } from "./Confetti";
import { playSound } from "@/lib/sound";
import { readStorage, writeStorage } from "@/lib/utils";

type Phase = "ready" | "bowling" | "hit" | "out";

const BEST_KEY = "ah:cricket-best";
const BAT_X = 0.14; // sweet spot, as a fraction of pitch width
const START_X = 0.96;

/**
 * Mini cricket game for the 404 page. A ball is bowled toward the bat;
 * press Space / tap to swing. Timing decides 6, 4 or 1 run; miss and you're out.
 */
export default function CricketGame() {
  const pitchRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const ballX = useRef(START_X);
  const swung = useRef(false);
  const phaseRef = useRef<Phase>("ready");
  const [phase, setPhase] = useState<Phase>("ready");
  const [runs, setRuns] = useState(0);
  const [best, setBest] = useState(0);
  const [balls, setBalls] = useState(0);
  const [callout, setCallout] = useState<string | null>(null);
  const [swingKey, setSwingKey] = useState(0);

  useEffect(() => setBest(Number(readStorage(BEST_KEY)) || 0), []);

  const setP = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const place = (x: number, y = 0) => {
    const pitch = pitchRef.current;
    const ball = ballRef.current;
    if (!pitch || !ball) return;
    ball.style.transform = `translate(${x * pitch.clientWidth}px, ${y}px)`;
  };

  const bowl = useCallback((currentBalls: number) => {
    cancelAnimationFrame(raf.current);
    swung.current = false;
    ballX.current = START_X;
    place(START_X);
    setCallout(null);
    setP("bowling");
    // Gets a little faster every ball.
    const duration = Math.max(750, 1500 - currentBalls * 60);
    const start = performance.now();
    const tick = (t: number) => {
      const p = (t - start) / duration;
      ballX.current = START_X - p * (START_X - 0.02);
      // Small bounce halfway down the pitch.
      const bounce = Math.sin(Math.min(1, p) * Math.PI) * -26;
      place(ballX.current, bounce);
      if (phaseRef.current !== "bowling") return;
      if (ballX.current <= 0.05) {
        out();
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const out = () => {
    cancelAnimationFrame(raf.current);
    setP("out");
    setCallout("OUT! Bowled 🏏");
    playSound("error");
    setRuns((r) => {
      setBest((b) => {
        const nb = Math.max(b, r);
        writeStorage(BEST_KEY, String(nb));
        return nb;
      });
      return r;
    });
  };

  const swing = useCallback(() => {
    const p = phaseRef.current;
    if (p === "ready" || p === "out") {
      setRuns(0);
      setBalls(0);
      bowl(0);
      return;
    }
    if (p !== "bowling" || swung.current) return;
    swung.current = true;
    setSwingKey((k) => k + 1);
    const d = Math.abs(ballX.current - BAT_X);
    if (d > 0.09) return; // swung at air; the ball keeps coming
    cancelAnimationFrame(raf.current);
    const scored = d < 0.025 ? 6 : d < 0.055 ? 4 : 1;
    setP("hit");
    setCallout(scored === 6 ? "SIX! 🚀" : scored === 4 ? "FOUR! 🔥" : "Single 🏃");
    playSound(scored === 6 ? "six" : "pop");
    if (scored === 6) void fireConfetti({ particleCount: 60, origin: { x: 0.5, y: 0.5 } });
    setRuns((r) => r + scored);
    // Ball flies off.
    const ball = ballRef.current;
    const pitch = pitchRef.current;
    if (ball && pitch) {
      ball.animate(
        [
          { transform: ball.style.transform },
          { transform: `translate(${pitch.clientWidth * 1.1}px, ${scored === 6 ? -260 : scored === 4 ? -40 : -10}px)` },
        ],
        { duration: 700, easing: "ease-out", fill: "forwards" },
      ).onfinish = (e) => (e.target as Animation).cancel();
    }
    setBalls((b) => {
      const nb = b + 1;
      window.setTimeout(() => {
        if (phaseRef.current === "hit") bowl(nb);
      }, 900);
      return nb;
    });
  }, [bowl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === " ") {
        const t = e.target as HTMLElement;
        if (t.tagName === "BUTTON" && t !== pitchRef.current) return; // let buttons work normally
        e.preventDefault();
        swing();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf.current);
    };
  }, [swing]);

  useEffect(() => place(START_X), []);

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-surface p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between font-mono text-sm">
        <span>
          Runs: <strong className="text-primary">{runs}</strong>
        </span>
        <span className="text-muted">Balls: {balls}</span>
        <span>
          Best: <strong>{best}</strong>
        </span>
      </div>
      <div
        ref={pitchRef}
        role="button"
        tabIndex={0}
        aria-label={phase === "bowling" ? "Swing the bat" : "Start bowling"}
        onPointerDown={(e) => {
          e.preventDefault();
          swing();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") swing();
        }}
        className="relative aspect-[16/8] w-full touch-manipulation overflow-hidden rounded-2xl select-none"
        style={{ background: "linear-gradient(to bottom, #8fd3ff 0%, #c9ecff 45%, #5bb85b 45%, #3f9a40 100%)" }}
      >
        {/* Pitch strip */}
        <div aria-hidden className="absolute right-[2%] bottom-[18%] left-[2%] h-[14%] rounded bg-[#d9c08a]" />
        {/* Stumps */}
        <div aria-hidden className="absolute bottom-[24%] left-[5%] flex gap-[3px]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="block h-14 w-1 rounded-sm bg-[#f5e6c8] sm:h-20" />
          ))}
        </div>
        {/* Bat */}
        <motion.div
          key={swingKey}
          aria-hidden
          className="absolute bottom-[26%] origin-bottom"
          style={{ left: `${BAT_X * 100 - 2}%` }}
          initial={{ rotate: -55 }}
          animate={{ rotate: swingKey ? [-55, 70, -55] : -55 }}
          transition={{ duration: 0.35, times: [0, 0.4, 1] }}
        >
          <svg viewBox="0 0 20 80" className="h-20 w-5 sm:h-28 sm:w-7">
            <rect x="8" y="0" width="4" height="22" rx="2" fill="#6B4226" />
            <path d="M4 20h12l-1 54a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="#E2B67C" stroke="#b88a4f" />
          </svg>
        </motion.div>
        {/* Ball */}
        <div ref={ballRef} aria-hidden className="absolute bottom-[26%] left-0 size-5 will-change-transform sm:size-6">
          <span className="block size-full rounded-full bg-[#C1272D] shadow-md ring-1 ring-white/40" />
        </div>

        <AnimatePresence>
          {callout && (
            <motion.p
              key={callout + balls}
              initial={{ opacity: 0, scale: 0.6, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-display absolute inset-x-0 top-[12%] text-center text-3xl font-bold text-[#16161d] drop-shadow sm:text-5xl"
            >
              {callout}
            </motion.p>
          )}
        </AnimatePresence>
        {(phase === "ready" || phase === "out") && (
          <p className="absolute inset-x-0 bottom-[4%] text-center text-sm font-semibold text-white drop-shadow sm:text-base">
            {phase === "ready" ? "Press Space or tap to bowl" : `You scored ${runs}. Press Space or tap to play again`}
          </p>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {callout ?? ""}
      </p>
    </div>
  );
}
