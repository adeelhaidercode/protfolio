"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";
import { useLenis } from "lenis/react";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cn, spring } from "@/lib/utils";

/**
 * Accessible dialog: focus is trapped while open and restored on close, Esc and
 * backdrop clicks close it, and page scroll is locked. Pass `layoutId` to make the
 * panel expand from an element with the same layoutId (shared-layout animation).
 */
export function Modal({
  onClose,
  labelledBy,
  layoutId,
  children,
  className,
}: {
  onClose: () => void;
  labelledBy: string;
  layoutId?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  useFocusTrap(panelRef);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      html.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [lenis]);

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        layoutId={layoutId}
        initial={layoutId ? undefined : { opacity: 0, y: 40, scale: 0.97 }}
        animate={layoutId ? undefined : { opacity: 1, y: 0, scale: 1 }}
        exit={layoutId ? undefined : { opacity: 0, y: 30, scale: 0.97 }}
        transition={spring}
        style={{ borderRadius: 24 }}
        className={cn(
          "glass relative z-10 flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden border border-border shadow-2xl outline-none",
          className,
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 z-20 grid size-10 place-items-center rounded-full border border-border bg-surface text-text transition-transform hover:rotate-90"
        >
          <X className="size-5" aria-hidden />
        </button>
        <div className="overflow-y-auto overscroll-contain" data-lenis-prevent>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
