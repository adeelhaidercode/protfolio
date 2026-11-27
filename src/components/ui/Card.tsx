"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  /** Enables 3D tilt toward the cursor. */
  tilt?: boolean;
  /** Max tilt in degrees. */
  maxTilt?: number;
  /** Moving glare highlight while tilting. */
  glare?: boolean;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd">;

export function Card({ children, className, tilt, maxTilt = 10, glare = true, ...rest }: CardProps) {
  const base = "relative rounded-[var(--radius-card)] border border-border bg-surface";
  if (!tilt) {
    return (
      <div className={cn(base, className)} {...rest}>
        {children}
      </div>
    );
  }
  return (
    <TiltCard className={cn(base, className)} maxTilt={maxTilt} glare={glare} {...rest}>
      {children}
    </TiltCard>
  );
}

export function TiltCard({
  children,
  className,
  maxTilt = 10,
  glare = true,
  ...rest
}: { children: React.ReactNode; className?: string; maxTilt?: number; glare?: boolean } & Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children" | "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"
>) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [hovering, setHovering] = useState(false);
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.35), transparent 55%)`;

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * maxTilt);
    rx.set(-(py - 0.5) * 2 * maxTilt);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const reset = () => {
    setHovering(false);
    rx.set(0);
    ry.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className={cn("h-full will-change-transform", className)}
        {...rest}
      >
        {children}
        {glare && !reduced && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-soft-light transition-opacity duration-300"
            style={{ background: glareBg, opacity: hovering ? 1 : 0 }}
          />
        )}
      </motion.div>
    </div>
  );
}
