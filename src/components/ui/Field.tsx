"use client";

import { forwardRef, useEffect, useState } from "react";
import { motion, useAnimate } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn, prefersReducedMotion } from "@/lib/utils";

const control =
  "w-full rounded-[var(--radius-input)] border bg-surface-2 px-4 text-text placeholder:text-muted/80 transition-colors focus:border-primary focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-primary/20";

/** Label + control + inline error. Shakes when a new error appears. */
export function Field({
  id,
  label,
  error,
  shakeKey,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  /** Change this (e.g. submit count) to replay the shake for an existing error. */
  shakeKey?: number;
  children: React.ReactNode;
  className?: string;
}) {
  const [scope, animate] = useAnimate();
  const [lastShake, setLastShake] = useState<string | undefined>();

  useEffect(() => {
    const sig = error ? `${error}-${shakeKey}` : undefined;
    if (sig && sig !== lastShake && !prefersReducedMotion() && scope.current) {
      void animate(scope.current, { x: [0, -10, 10, -6, 6, -2, 0] }, { duration: 0.45 });
    }
    setLastShake(sig);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [error, shakeKey]);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <motion.div ref={scope}>{children}</motion.div>
      <p id={`${id}-error`} className={cn("min-h-5 text-sm font-medium text-[#c0303f] dark:text-accent-1", !error && "invisible")} role={error ? "alert" : undefined}>
        {error ?? " "}
      </p>
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ className, invalid, ...rest }, ref) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(control, "h-12", invalid ? "border-accent-1" : "border-border", className)}
      {...rest}
    />
  );
});

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, invalid, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cn(control, "min-h-36 resize-y py-3", invalid ? "border-accent-1" : "border-border", className)}
      {...rest}
    />
  );
});

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean };

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { className, invalid, children, ...rest },
  ref,
) {
  return (
    <div className="relative">
      <select
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(control, "h-12 appearance-none pr-10", invalid ? "border-accent-1" : "border-border", className)}
        {...rest}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  );
});
