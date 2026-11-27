"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn, spring } from "@/lib/utils";

export type DropdownItem = {
  label: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
  download?: boolean;
  onSelect?: () => void;
};

/**
 * Accessible menu button: Enter/Space/ArrowDown open it, arrow keys move between
 * items, Esc closes and returns focus to the trigger, clicking outside closes it.
 */
export function Dropdown({
  trigger,
  items,
  align = "left",
  triggerClassName,
  label,
}: {
  trigger: React.ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
  triggerClassName?: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    requestAnimationFrame(() => itemRefs.current[0]?.focus());
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onMenuKey = (e: React.KeyboardEvent) => {
    const els = itemRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const i = els.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      els[(i + 1) % els.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      els[(i - 1 + els.length) % els.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      els[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      els[els.length - 1]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      setOpen(false);
      btnRef.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative inline-block">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-label={label}
        className={triggerClassName}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {trigger}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={label}
            onKeyDown={onMenuKey}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={spring}
            className={cn(
              "glass absolute top-full z-50 mt-2 w-64 origin-top rounded-2xl border border-border p-1.5 shadow-xl",
              align === "right" ? "right-0" : "left-0",
            )}
          >
            {items.map((item, i) => (
              <a
                key={item.href}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                role="menuitem"
                href={item.href}
                download={item.download || undefined}
                tabIndex={-1}
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
                className="flex items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm outline-none hover:bg-surface-2 focus-visible:bg-surface-2 focus-visible:outline-none"
              >
                {item.icon && <span className="mt-0.5 text-primary">{item.icon}</span>}
                <span>
                  <span className="block font-semibold text-text">{item.label}</span>
                  {item.description && <span className="block text-xs text-muted">{item.description}</span>}
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
