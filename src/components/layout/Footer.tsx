"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Mail, Rocket, Volume2, VolumeX } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile, resumes, sections } from "@/data/profile";
import { site } from "@/data/site";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { useCommandPalette } from "@/components/providers/CommandPaletteProvider";
import { fireEgg } from "@/lib/eggs";
import { playSound } from "@/lib/sound";
import { trackResume } from "@/lib/actions";
import { scrollToId } from "@/lib/utils";

export function Footer() {
  const { sound, toggleSound } = usePrefs();
  const { setOpen } = useCommandPalette();
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const f = site.footer;

  const socials = [
    { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
    profile.github ? { label: "GitHub", href: profile.github, Icon: SiGithub } : null,
    profile.linkedin ? { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedin } : null,
  ].filter(Boolean) as { label: string; href: string; Icon: React.ComponentType<{ className?: string }> }[];

  const linkClass = "text-muted transition-colors hover:text-text";

  return (
    <footer className="relative border-t border-border bg-surface/60">
      <div className="container-page grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
        <div className="max-w-sm">
          <p className="font-display text-2xl font-bold">
            {profile.name}
            <span className="text-primary">.</span>
          </p>
          <p className="mt-3 text-muted">
            {f.line} <ChaiCup />
          </p>
          <ul className="mt-6 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-border bg-surface text-text transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">{f.navigateTitle}</h2>
          <ul className="mt-4 space-y-2.5">
            {sections.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/#${s.id}`}
                  className={linkClass}
                  onClick={(e) => {
                    if (pathname === "/") {
                      e.preventDefault();
                      scrollToId(s.id);
                    }
                  }}
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">{f.connectTitle}</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`mailto:${profile.email}`} className={linkClass}>
                {profile.email}
              </a>
            </li>
            {socials
              .filter((s) => s.href.startsWith("http"))
              .map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className={linkClass}>
                    {s.label}
                  </a>
                </li>
              ))}
            {resumes.map((r) => (
              <li key={r.id}>
                <a href={r.href} download onClick={() => trackResume(r)} className={linkClass}>
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start gap-3 lg:justify-end">
          <button
            type="button"
            onClick={() => {
              toggleSound();
              if (!sound) window.setTimeout(() => playSound("pop"), 30);
            }}
            aria-pressed={sound}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-semibold whitespace-nowrap transition hover:border-primary"
          >
            {sound ? <Volume2 className="size-4" aria-hidden /> : <VolumeX className="size-4" aria-hidden />}
            {sound ? f.soundOn : f.soundOff}
          </button>
          <RocketButton label={f.backToTop} />
        </div>
      </div>

      <div className="container-page">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-sm text-muted sm:flex-row">
          <p>
            © {year} {profile.name}
          </p>
          <p className="flex items-center gap-3">
            <button type="button" onClick={() => setOpen(true)} className="rounded font-mono text-xs hover:text-text">
              {f.hint}
            </button>
            <CricketBat />
          </p>
        </div>
      </div>
    </footer>
  );
}

/** ☕ The chai cup: steam rises on hover. */
function ChaiCup() {
  return (
    <span className="chai inline-flex align-middle" tabIndex={0} role="img" aria-label="cup of chai">
      <svg viewBox="0 0 32 32" className="-mt-1 size-6" aria-hidden>
        <g className="text-muted" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none">
          <path className="steam-line" d="M11 9c-1.5-1.5 1.5-2.5 0-4" />
          <path className="steam-line" d="M15 9c-1.5-1.5 1.5-2.5 0-4" />
          <path className="steam-line" d="M19 9c-1.5-1.5 1.5-2.5 0-4" />
        </g>
        <path d="M6 12h18v7a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" fill="#C8834B" />
        <path d="M6 12h18v2H6z" fill="#E7B37A" />
        <path d="M24 14h1.5a3 3 0 0 1 0 6H24" fill="none" stroke="#C8834B" strokeWidth="2" />
      </svg>
    </span>
  );
}

/** The tiny hidden cricket bat that bowls a ball across the page. */
function CricketBat() {
  return (
    <button
      type="button"
      data-cursor="bat"
      onClick={() => fireEgg("cricket")}
      aria-label="Play a cricket shot (easter egg)"
      className="rounded opacity-40 transition hover:rotate-[-20deg] hover:opacity-100 focus-visible:opacity-100"
    >
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
        <rect x="10.5" y="2" width="3" height="7" rx="1.2" fill="#6B4226" />
        <path d="M8.5 8.5h7l-.6 12.2a2 2 0 0 1-2 1.8h-1.8a2 2 0 0 1-2-1.8z" fill="#E2B67C" />
      </svg>
    </button>
  );
}

/** 🚀 Back-to-top rocket that launches with a smoke trail. */
function RocketButton({ label }: { label: string }) {
  const { reducedMotion } = usePrefs();
  const [launching, setLaunching] = useState(false);

  const launch = () => {
    playSound("whoosh");
    scrollToId("top");
    if (reducedMotion) return;
    setLaunching(true);
    window.setTimeout(() => setLaunching(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={launch}
      aria-label={label}
      className="relative grid size-11 place-items-center rounded-full bg-primary text-on-primary transition hover:shadow-glow"
    >
      <motion.span
        className="grid place-items-center"
        animate={launching ? { y: [0, 4, -900], rotate: [-45, -45, -45] } : { y: 0, rotate: -45 }}
        initial={{ rotate: -45 }}
        transition={launching ? { duration: 1.1, times: [0, 0.15, 1], ease: "easeIn" } : { type: "spring", stiffness: 200, damping: 20 }}
      >
        <Rocket className="size-5" aria-hidden />
      </motion.span>
      <AnimatePresence>
        {launching &&
          [0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute bottom-0 left-1/2 size-3 rounded-full bg-muted/50"
              initial={{ opacity: 0.8, x: "-50%", y: 0, scale: 0.6 }}
              animate={{ opacity: 0, y: 18 + i * 4, x: `${-50 + (i - 2) * 60}%`, scale: 2.2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.05 }}
            />
          ))}
      </AnimatePresence>
    </button>
  );
}
