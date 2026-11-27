"use client";

import { useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Copy,
  FileText,
  Gamepad2,
  Gift,
  Hash,
  Moon,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  Waves,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile, resumes, sections } from "@/data/profile";
import { projects } from "@/data/projects";
import { usePrefs } from "@/components/providers/PrefsProvider";
import { switchTheme } from "@/components/ui/ThemeToggle";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { copyEmail, downloadResume } from "@/lib/actions";
import { fireEgg, randomEgg } from "@/lib/eggs";
import { playSound } from "@/lib/sound";
import { scrollToId, spring } from "@/lib/utils";

const itemClass =
  "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-text data-[selected=true]:bg-primary/12 data-[selected=true]:text-text aria-disabled:opacity-50";

export default function CommandPalette({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const prefs = usePrefs();

  const close = () => onOpenChange(false);
  const run = (fn: () => void) => () => {
    playSound("click");
    close();
    // Let the palette close before running (so focus restore doesn't fight scrolling).
    window.setTimeout(fn, 60);
  };

  const goTo = (id: string) => {
    if (pathname === "/") scrollToId(id);
    else router.push(id === "top" ? "/" : `/#${id}`);
  };

  return (
    <AnimatePresence>
      {open && <PaletteDialog onClose={close}>
        <Command label="Command palette" loop className="flex max-h-[70dvh] flex-col">
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Sparkles className="size-4 text-primary" aria-hidden />
            <Command.Input
              autoFocus
              placeholder="Type a command or search…"
              className="h-14 w-full bg-transparent text-base text-text outline-none placeholder:text-muted"
            />
            <kbd className="rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
          </div>
          <Command.List className="overflow-y-auto overscroll-contain p-2" data-lenis-prevent>
            <Command.Empty className="px-3 py-8 text-center text-sm text-muted">No results. Try “projects” or “theme”.</Command.Empty>

            <Command.Group heading="Go to" className="cmdk-group">
              <Command.Item className={itemClass} onSelect={run(() => goTo("top"))}>
                <Hash className="size-4 text-muted" aria-hidden /> Home
              </Command.Item>
              {sections.map((s) => (
                <Command.Item key={s.id} className={itemClass} onSelect={run(() => goTo(s.id))}>
                  <Hash className="size-4 text-muted" aria-hidden /> {s.label}
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Projects" className="cmdk-group">
              {projects.map((p) => (
                <Command.Item
                  key={p.slug}
                  value={`project ${p.title} ${p.tags.join(" ")}`}
                  className={itemClass}
                  onSelect={run(() => router.push(`/projects/${p.slug}`, { scroll: false }))}
                >
                  <span
                    aria-hidden
                    className="grid size-5 place-items-center rounded-md text-[10px] font-bold text-white"
                    style={{ background: p.accentColor }}
                  >
                    {p.title.charAt(0)}
                  </span>
                  <span className="flex-1">{p.title}</span>
                  <ArrowRight className="size-4 text-muted" aria-hidden />
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Actions" className="cmdk-group">
              <Command.Item
                className={itemClass}
                onSelect={run(() => switchTheme(setTheme, resolvedTheme === "dark" ? "light" : "dark"))}
              >
                {resolvedTheme === "dark" ? <Sun className="size-4 text-muted" aria-hidden /> : <Moon className="size-4 text-muted" aria-hidden />}
                Toggle theme
              </Command.Item>
              {resumes.map((r) => (
                <Command.Item key={r.id} value={`download ${r.label}`} className={itemClass} onSelect={run(() => downloadResume(r))}>
                  <FileText className="size-4 text-muted" aria-hidden /> Download {r.label}
                </Command.Item>
              ))}
              <Command.Item className={itemClass} onSelect={run(() => void copyEmail())}>
                <Copy className="size-4 text-muted" aria-hidden /> Copy email
              </Command.Item>
              {profile.github && (
                <Command.Item className={itemClass} onSelect={run(() => window.open(profile.github, "_blank", "noopener"))}>
                  <SiGithub className="size-4 text-muted" aria-hidden /> Open GitHub
                </Command.Item>
              )}
              {profile.linkedin && (
                <Command.Item className={itemClass} onSelect={run(() => window.open(profile.linkedin, "_blank", "noopener"))}>
                  <FaLinkedin className="size-4 text-muted" aria-hidden /> Open LinkedIn
                </Command.Item>
              )}
              <Command.Item className={itemClass} value="surprise me easter egg random" onSelect={run(() => fireEgg(randomEgg()))}>
                <Gift className="size-4 text-muted" aria-hidden /> Surprise me
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Preferences" className="cmdk-group">
              <Command.Item className={itemClass} value="reduce motion animations accessibility" onSelect={run(prefs.toggleReducedMotion)}>
                <Waves className="size-4 text-muted" aria-hidden />
                {prefs.reducedMotion ? "Turn animations back on" : "Reduce motion"}
              </Command.Item>
              <Command.Item className={itemClass} value="sound effects audio" onSelect={run(prefs.toggleSound)}>
                {prefs.sound ? <VolumeX className="size-4 text-muted" aria-hidden /> : <Volume2 className="size-4 text-muted" aria-hidden />}
                {prefs.sound ? "Turn sound off" : "Turn sound on"}
              </Command.Item>
              <Command.Item className={itemClass} value="retro mode 8-bit konami" onSelect={run(() => fireEgg("retro"))}>
                <Gamepad2 className="size-4 text-muted" aria-hidden />
                {prefs.retro ? "Exit retro mode" : "Retro mode"}
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </PaletteDialog>}
    </AnimatePresence>
  );
}

function PaletteDialog({ onClose, children }: { onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref);
  return (
    <div
      className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh]"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.stopPropagation();
          onClose();
        }
      }}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -12, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={spring}
        className="glass relative w-full max-w-xl overflow-hidden rounded-3xl border border-border shadow-2xl"
      >
        {children}
      </motion.div>
    </div>
  );
}
