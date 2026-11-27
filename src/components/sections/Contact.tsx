"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, Copy, Mail, MapPin, Phone } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toast } from "@/components/ui/Toast";
import { playSound } from "@/lib/sound";

const c = site.contact;

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        {...site.sections.contact}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <LazyContactForm />
        <ContactInfo />
      </div>
    </Section>
  );
}

const ContactForm = dynamic(() => import("@/components/contact/ContactForm"), {
  ssr: false,
  loading: () => <FormSkeleton />,
});

function FormSkeleton() {
  return <div aria-hidden className="min-h-[34rem] animate-pulse rounded-[var(--radius-card)] border border-border bg-surface" />;
}

/** Mounts the form (and downloads its code) shortly before it scrolls into view. */
function LazyContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Hash links (/#contact) or deep links should load it right away.
    if (window.location.hash === "#contact") return setShow(true);
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setShow(true), {
      rootMargin: "800px 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{show ? <ContactForm /> : <FormSkeleton />}</div>;
}

function ContactInfo() {
  const [copied, setCopied] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      playSound("pop");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast({ title: "Couldn't copy automatically", description: profile.email });
    }
  };

  return (
    <aside className="flex flex-col gap-4" aria-label="Other ways to reach me">
      <div className="rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:p-8">
        <p className="font-mono text-xs font-semibold tracking-wider text-muted uppercase">{c.info.emailLabel}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <a href={`mailto:${profile.email}`} className="font-display min-w-0 truncate text-lg font-semibold hover:text-primary sm:text-xl">
            {profile.email}
          </a>
          <div className="relative">
            <button
              type="button"
              onClick={onCopy}
              className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-surface-2 transition hover:border-primary hover:text-primary"
              aria-label={copied ? c.info.copied : `Copy ${c.info.emailLabel.toLowerCase()} address`}
            >
              {copied ? <Check className="size-4 text-accent-3" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            </button>
            <AnimatePresence>
              {copied && (
                <motion.span
                  role="status"
                  initial={{ opacity: 0, y: 6, x: "-50%" }}
                  animate={{ opacity: 1, y: 0, x: "-50%" }}
                  exit={{ opacity: 0, y: 6, x: "-50%" }}
                  className="absolute -top-10 left-1/2 rounded-full bg-text px-3 py-1 text-xs font-semibold whitespace-nowrap text-bg"
                >
                  {c.info.copied}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ul className="flex flex-col divide-y divide-border rounded-[var(--radius-card)] border border-border bg-surface px-6 sm:px-8">
        <InfoRow icon={<MapPin className="size-4" aria-hidden />} label={c.info.locationLabel}>
          {profile.location}
        </InfoRow>
        <InfoRow icon={<Clock className="size-4" aria-hidden />} label={c.info.timeLabel}>
          <LocalTime />
        </InfoRow>
        {profile.phone && (
          <InfoRow icon={<Phone className="size-4" aria-hidden />} label={c.info.phoneLabel}>
            {showPhone ? (
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                {profile.phone}
              </a>
            ) : (
              <button type="button" onClick={() => setShowPhone(true)} className="font-semibold text-primary underline-offset-4 hover:underline">
                {c.info.showPhone}
              </button>
            )}
          </InfoRow>
        )}
        {profile.github && (
          <InfoRow icon={<SiGithub className="size-4" aria-hidden />} label="GitHub">
            <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-primary">
              {profile.github.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          </InfoRow>
        )}
        {profile.linkedin && (
          <InfoRow icon={<FaLinkedin className="size-4" aria-hidden />} label="LinkedIn">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-primary">
              {profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}
            </a>
          </InfoRow>
        )}
        <InfoRow icon={<Mail className="size-4" aria-hidden />} label={c.info.responseLabel}>
          {c.info.responseTime}
        </InfoRow>
      </ul>
    </aside>
  );
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-4 py-4">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-2 text-primary">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <div className="truncate font-semibold">{children}</div>
      </div>
    </li>
  );
}

/** Live clock in the owner's time zone: "It's 3:42 PM for me". */
function LocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(t);
  }, []);

  if (!now) return <span className="text-muted">{profile.timeZoneLabel}</span>;
  const time = new Intl.DateTimeFormat("en-US", { timeZone: profile.timeZone, hour: "numeric", minute: "2-digit" }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: profile.timeZone, hour: "numeric", hourCycle: "h23" }).format(now));
  const awake = hour >= 9 && hour < 23;
  return (
    <span>
      It&apos;s {time} for me <span className="font-normal text-muted">· {awake ? c.info.awake : c.info.asleep}</span>
    </span>
  );
}
