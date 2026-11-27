"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Eyebrow + title. The title's letters rise in with a slight bounce when it scrolls
 * into view. The animated letters are hidden from screen readers, which get the
 * plain title instead.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const words = title.split(" ");
  let letterIndex = 0;

  return (
    <div className={cn("mb-12 md:mb-16", align === "center" && "text-center", className)}>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-semibold tracking-wider text-primary uppercase">
        <span className="size-1.5 rounded-full bg-primary" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="text-[clamp(2.5rem,6vw,3.5rem)] font-bold">
        <span className="sr-only">{title}</span>
        <motion.span
          aria-hidden
          className="inline"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          transition={{ staggerChildren: 0.025 }}
        >
          {words.map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {word.split("").map((ch) => {
                const i = letterIndex++;
                return (
                  <motion.span
                    key={i}
                    className="inline-block"
                    variants={{
                      hidden: { opacity: 0, y: "0.5em" },
                      show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 420, damping: 18 } },
                    }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
              {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </motion.span>
      </h2>
      {description && (
        <div className={cn("mt-5 max-w-2xl text-lg text-muted", align === "center" && "mx-auto")}>{description}</div>
      )}
    </div>
  );
}
