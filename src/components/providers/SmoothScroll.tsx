"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function ExposeLenis() {
  const lenis = useLenis();
  useEffect(() => {
    const w = window as unknown as { __lenis?: unknown };
    w.__lenis = lenis;
    return () => {
      w.__lenis = undefined;
    };
  }, [lenis]);
  return null;
}

/** Lenis smooth scrolling, switched off entirely in reduced-motion mode. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <>{children}</>;
  return (
    <ReactLenis root options={{ lerp: 0.12, anchors: { offset: -72 }, autoRaf: true }}>
      <ExposeLenis />
      {children}
    </ReactLenis>
  );
}
