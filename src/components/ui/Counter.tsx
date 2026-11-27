"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Counts up from 0 when scrolled into view. The final value is rendered on the server
 * so crawlers and no-JS visitors see the real number.
 */
export function Counter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(value);
  const armed = useRef(false);

  // On mount, reset to 0 only if the counter is still off-screen (so nothing visibly flickers).
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) {
      armed.current = true;
      setDisplay(0);
    }
  }, []);

  useEffect(() => {
    if (!inView || !armed.current) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}
