"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Command } from "lucide-react";
import { profile, sections } from "@/data/profile";
import { site } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useCommandPalette } from "@/components/providers/CommandPaletteProvider";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ResumeDropdown } from "@/components/ui/ResumeDropdown";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { fireEgg } from "@/lib/eggs";
import { playSound } from "@/lib/sound";
import { cn, scrollToId, spring } from "@/lib/utils";

const ids = sections.map((s) => s.id);
const NO_IDS: string[] = [];

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const active = useActiveSection(onHome ? ids : NO_IDS);
  const { setOpen: openPalette } = useCommandPalette();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const clicks = useRef<number[]>([]);
  const { scrollY } = useScroll();

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 12);
    if (menuOpen) return;
    // Hide on scroll down, show on scroll up.
    if (y > prev && y > 160) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  const onLogoClick = (e: React.MouseEvent) => {
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 1500), now];
    if (clicks.current.length >= 5) {
      clicks.current = [];
      fireEgg("secret");
    }
    if (onHome) {
      e.preventDefault();
      scrollToId("top");
    }
  };

  const onNavClick = (e: React.MouseEvent, id: string) => {
    setMenuOpen(false);
    playSound("click");
    if (onHome) {
      e.preventDefault();
      scrollToId(id);
      history.replaceState(history.state, "", `#${id}`);
    }
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[70] px-3 pt-3"
        animate={{ y: hidden ? "-120%" : "0%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <nav
          aria-label="Main"
          className={cn(
            "container-page flex h-14 items-center justify-between gap-3 rounded-full border transition-[background-color,border-color,box-shadow] duration-300",
            scrolled ? "glass border-border shadow-lg shadow-black/5" : "border-transparent",
          )}
        >
          <Link
            href="/"
            onClick={onLogoClick}
            aria-label={`${profile.initials} – ${profile.name}, home`}
            className="hover-wiggle font-display grid size-10 shrink-0 place-items-center rounded-2xl bg-text text-sm font-bold text-bg"
          >
            {profile.initials}
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {sections.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id} className="relative">
                  <Link
                    href={`/#${s.id}`}
                    onClick={(e) => onNavClick(e, s.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-on-primary" : "text-muted hover:text-text",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-0 rounded-full bg-primary"
                        transition={spring}
                        aria-hidden
                      />
                    )}
                    <span className="relative">{s.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => openPalette(true)}
              className="hidden h-10 items-center gap-1.5 rounded-full border border-border bg-surface px-3 font-mono text-xs text-muted transition-colors hover:border-primary hover:text-text sm:inline-flex"
              aria-label="Open command palette"
            >
              <Command className="size-3.5" aria-hidden />
              <span aria-hidden>{isMac ? "⌘K" : "Ctrl K"}</span>
            </button>
            <div className="hidden lg:block">
              <ResumeDropdown variant="primary" size="sm" align="right" compact />
            </div>
            <button
              type="button"
              className="grid size-10 place-items-center rounded-full border border-border bg-surface md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <Hamburger open={menuOpen} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            onClose={() => setMenuOpen(false)}
            onNavClick={onNavClick}
            onPalette={() => {
              setMenuOpen(false);
              openPalette(true);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function Hamburger({ open }: { open: boolean }) {
  const t = { type: "spring", stiffness: 300, damping: 22 } as const;
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
      <motion.line x1="4" x2="20" animate={open ? { y1: 6, y2: 18 } : { y1: 7, y2: 7 }} transition={t} />
      <motion.line x1="4" x2="20" y1="12" y2="12" animate={{ opacity: open ? 0 : 1 }} transition={{ duration: 0.15 }} />
      <motion.line x1="4" x2="20" animate={open ? { y1: 18, y2: 6 } : { y1: 17, y2: 17 }} transition={t} />
    </svg>
  );
}

function MobileMenu({
  onClose,
  onNavClick,
  onPalette,
}: {
  onClose: () => void;
  onNavClick: (e: React.MouseEvent, id: string) => void;
  onPalette: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[65] flex flex-col bg-bg/97 px-6 pt-24 pb-10 backdrop-blur-xl md:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.ul
        className="flex flex-1 flex-col gap-2"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
      >
        {sections.map((s, i) => (
          <motion.li
            key={s.id}
            variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: spring } }}
          >
            <Link
              href={`/#${s.id}`}
              onClick={(e) => onNavClick(e, s.id)}
              className="font-display flex items-baseline gap-4 py-2 text-4xl font-bold"
            >
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              {s.label}
            </Link>
          </motion.li>
        ))}
      </motion.ul>
      <div className="flex flex-wrap items-center gap-3">
        <ResumeDropdown variant="primary" />
        <button
          type="button"
          onClick={onPalette}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold"
        >
          <Command className="size-4" aria-hidden /> {site.nav.commandsLabel}
        </button>
      </div>
    </motion.div>
  );
}
