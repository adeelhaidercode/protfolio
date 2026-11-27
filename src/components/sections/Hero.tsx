"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ResumeDropdown } from "@/components/ui/ResumeDropdown";
import { Typewriter } from "@/components/ui/Typewriter";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { playSound } from "@/lib/sound";
import { scrollToId } from "@/lib/utils";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Cursor spotlight on the dot grid (CSS variables, no re-renders).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reduced || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
      style={{ "--mx": "70%", "--my": "40%" } as React.CSSProperties}
    >
      <HeroBackground />

      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="animate-rise" style={{ animationDelay: "0ms" }}>
            <Badge tone="success" pulse={profile.available}>
              {profile.availability}
            </Badge>
          </div>

          <h1 id="hero-title" className="animate-rise-solid mt-6 text-[clamp(3rem,9vw,6rem)] font-bold" style={{ animationDelay: "80ms" }}>
            <span className="sr-only">
              {site.hero.greeting} {profile.firstName}
            </span>
            <span aria-hidden>
              {site.hero.greeting} <JumpyName name={profile.firstName} />
            </span>
          </h1>

          <p className="animate-rise-solid font-display mt-4 text-[clamp(1.4rem,3.2vw,2.1rem)] font-semibold text-text" style={{ animationDelay: "160ms" }}>
            <span className="text-muted">{site.hero.titlePrefix} </span>
            <Typewriter words={profile.titles} className="text-primary" />
          </p>

          <p className="animate-rise-solid mt-6 max-w-xl text-lg text-muted md:text-xl" style={{ animationDelay: "240ms" }}>
            {profile.shortBio}
          </p>

          <div className="animate-rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "320ms" }}>
            <Button
              size="lg"
              magnetic
              onClick={() => {
                playSound("click");
                scrollToId(site.hero.primaryCtaTarget);
              }}
            >
              <span>{site.hero.primaryCta}</span>
              <ArrowDown className="size-4 transition-transform group-hover/btn:translate-y-0.5" aria-hidden />
            </Button>
            <ResumeDropdown size="lg" />
          </div>
        </div>

        <HeroVisual />
      </div>

      <button
        type="button"
        onClick={() => scrollToId("about")}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted md:flex"
        aria-label="Scroll to About section"
      >
        <span className="relative flex h-9 w-6 justify-center rounded-full border-2 border-muted/60 pt-1.5" aria-hidden>
          <span className="animate-scroll-dot size-1.5 rounded-full bg-primary" />
        </span>
        <span aria-hidden>{site.hero.scrollLabel}</span>
      </button>
    </section>
  );
}

/** Gradient name where each letter jumps on hover like a piano key. */
function JumpyName({ name }: { name: string }) {
  return (
    <span className="inline-flex">
      {name.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="text-gradient animate-hue inline-block"
          style={{ animationDelay: `${i * -0.5}s` }}
          whileHover={{ y: -16, transition: { type: "spring", stiffness: 500, damping: 10 } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {/* Aurora blobs (radial gradients, no blur filter, so they stay cheap on mobile) */}
      <div
        className="animate-blob-a absolute -top-[20%] -left-[10%] size-[60vmax] rounded-full opacity-40 dark:opacity-30"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--primary) 55%, transparent) 0%, transparent 62%)" }}
      />
      <div
        className="animate-blob-b absolute top-[10%] -right-[15%] size-[55vmax] rounded-full opacity-35 dark:opacity-25"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--accent-1) 55%, transparent) 0%, transparent 62%)" }}
      />
      <div
        className="animate-blob-a absolute -bottom-[30%] left-[20%] size-[50vmax] rounded-full opacity-35 dark:opacity-20"
        style={{
          background: "radial-gradient(circle, color-mix(in oklab, var(--accent-2) 60%, transparent) 0%, transparent 62%)",
          animationDelay: "-6s",
        }}
      />
      {/* Dot grid + cursor spotlight */}
      <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black_60%,transparent)]" />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(var(--primary) 1.2px, transparent 1.2px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(220px circle at var(--mx) var(--my), black, transparent)",
          WebkitMaskImage: "radial-gradient(220px circle at var(--mx) var(--my), black, transparent)",
        }}
      />
    </div>
  );
}

/** Phone + browser mockups (web + mobile), floating, tilting toward the cursor, parallaxing on scroll. */
function HeroVisual() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 800], [0, 120]);
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 16 });

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.bottom < 0) return;
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      ry.set(dx * 22);
      rx.set(-dy * 18);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, rx, ry]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      className="animate-rise relative mx-auto w-full max-w-[520px] [perspective:1200px]"
      style={{ y: reduced ? 0 : parallax, animationDelay: "200ms" }}
    >
      <div className="animate-bob">
        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative aspect-[5/4]">
          <BrowserMockup url={site.hero.visual.browserUrl} className="absolute top-0 left-0 w-[86%]">
            <MiniDashboard />
          </BrowserMockup>
          <div className="absolute right-0 bottom-0 w-[34%]" style={{ transform: "translateZ(60px)" }}>
            <PhoneMockup>
              <MiniApp />
            </PhoneMockup>
          </div>
          {/* Floating stickers */}
          <span className="absolute -top-4 right-[18%] rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-semibold shadow-lg" style={{ transform: "translateZ(80px) rotate(6deg)" }}>
            {site.hero.visual.stickers[0]}
          </span>
          <span className="absolute bottom-[12%] -left-3 rounded-full bg-accent-2 px-3 py-1 text-xs font-bold text-[#16161d] shadow-lg" style={{ transform: "translateZ(90px) rotate(-8deg)" }}>
            {site.hero.visual.stickers[1]}
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}

function MiniDashboard() {
  return (
    <div className="grid aspect-[16/11] grid-cols-[22%_1fr] gap-2 bg-surface p-2.5">
      <div className="flex flex-col gap-1.5 rounded-lg bg-surface-2 p-2">
        <span className="h-3 w-3/4 rounded bg-primary/70" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-2 rounded bg-border" style={{ width: `${80 - i * 12}%` }} />
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          {["var(--primary)", "var(--accent-1)", "var(--accent-3)"].map((c) => (
            <div key={c} className="rounded-lg bg-surface-2 p-2">
              <span className="block h-1.5 w-1/2 rounded bg-border" />
              <span className="mt-1.5 block h-3 w-3/4 rounded" style={{ background: c }} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded-lg bg-surface-2 p-2">
          {[40, 65, 50, 80, 60, 92, 72, 100].map((h, i) => (
            <span key={i} className="bg-gradient-brand flex-1 rounded-t" style={{ height: `${h}%`, opacity: 0.55 + i * 0.05 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MiniApp() {
  return (
    <div className="flex h-full flex-col bg-surface px-2 pt-6 pb-2 text-[7px]">
      <p className="font-display text-[10px] font-bold">{site.hero.visual.appTitle}</p>
      <div className="mt-2 h-4 rounded-full bg-surface-2" />
      <div className="mt-2 grid flex-1 grid-cols-2 gap-1.5">
        {["#F59E0B", "#8B6CFF", "#2EC4B6", "#FF6B6B"].map((c, i) => (
          <div key={c} className="flex flex-col justify-end gap-1 rounded-lg p-1.5" style={{ background: `color-mix(in oklab, ${c} 22%, white)` }}>
            <span className="mx-auto mb-auto mt-1.5 size-5 rounded-full" style={{ background: c, opacity: 0.85 - i * 0.05 }} />
            <span className="h-1 w-3/4 rounded bg-black/15" />
            <span className="h-1 w-1/2 rounded bg-black/10" />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-around rounded-full bg-surface-2 py-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`size-1.5 rounded-full ${i === 0 ? "bg-primary" : "bg-border"}`} />
        ))}
      </div>
    </div>
  );
}
