"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

/**
 * Types and deletes each word in turn. Screen readers get the full list once
 * (via the sr-only span) instead of hearing every keystroke.
 */
export function Typewriter({ words, className }: { words: readonly string[]; className?: string }) {
  const reduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      const t = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 3000);
      return () => clearInterval(t);
    }
    const word = words[wordIndex];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === word) delay = 1700;
    if (deleting && text === "") delay = 250;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, wordIndex, words, reduced]);

  const shown = reduced ? words[wordIndex] : text;

  return (
    <span className={cn("inline-flex items-baseline", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden>{shown || " "}</span>
      <span aria-hidden className="ml-0.5 inline-block w-[3px] self-stretch bg-primary motion-safe:animate-pulse" />
    </span>
  );
}
