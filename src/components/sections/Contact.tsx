"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Check, Clock, Copy, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { contactSchema, contactSubjects, type ContactInput } from "@/lib/validations";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { buttonClasses } from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import { fireCelebration } from "@/components/fun/Confetti";
import { copyEmail } from "@/lib/actions";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error" | "fallback";

const c = site.contact;

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <SectionHeading
        id="contact-title"
        {...site.sections.contact}
      />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <ContactInfo />
      </div>
    </Section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, submitCount },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: contactSubjects[0], message: "", company: "" },
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { fallback?: boolean; error?: string };

      if (res.ok) {
        setStatus("success");
        playSound("whoosh");
        void fireCelebration();
        toast({ ...c.toasts.success, variant: "success" });
        reset();
        window.setTimeout(() => setStatus("idle"), 3500);
        return;
      }
      if (json.fallback) {
        setStatus("fallback");
        toast({
          title: c.toasts.fallback.title,
          description: `${c.toasts.fallback.description} ${profile.email}`,
          variant: "info",
          action: { label: "Copy email", onClick: () => void copyEmail() },
        });
        return;
      }
      throw new Error(res.status === 429 ? c.toasts.rateLimited : json.error || c.toasts.error.description);
    } catch (err) {
      setStatus("error");
      playSound("error");
      toast({
        title: c.toasts.error.title,
        description: err instanceof Error ? err.message : c.toasts.error.description,
        variant: "error",
        action: { label: "Retry", onClick: () => void handleSubmit(onSubmit)() },
      });
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-[var(--radius-card)] border border-border bg-surface p-6 sm:p-8"
      aria-describedby="contact-form-note"
    >
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Field id="name" label={c.fields.name.label} error={errors.name?.message} shakeKey={submitCount}>
          <Input id="name" autoComplete="name" placeholder={c.fields.name.placeholder} invalid={!!errors.name} aria-describedby="name-error" {...register("name")} />
        </Field>
        <Field id="email" label={c.fields.email.label} error={errors.email?.message} shakeKey={submitCount}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={c.fields.email.placeholder}
            invalid={!!errors.email}
            aria-describedby="email-error"
            {...register("email")}
          />
        </Field>
      </div>
      <Field id="subject" label={c.fields.subject.label} error={errors.subject?.message} shakeKey={submitCount}>
        <Select id="subject" invalid={!!errors.subject} aria-describedby="subject-error" {...register("subject")}>
          {contactSubjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </Field>
      <Field id="message" label={c.fields.message.label} error={errors.message?.message} shakeKey={submitCount}>
        <Textarea
          id="message"
          rows={6}
          placeholder={c.fields.message.placeholder}
          invalid={!!errors.message}
          aria-describedby="message-error"
          {...register("message")}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech, bots love to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="mt-2 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-sm text-muted">
          {status === "fallback" ? (
            <>
              {c.fallbackNote}{" "}
              <a className="font-semibold text-primary underline underline-offset-4" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </>
          ) : (
            c.note
          )}
        </p>
        <SubmitButton status={status} />
      </div>
    </form>
  );
}

function SubmitButton({ status }: { status: Status }) {
  const loading = status === "loading";
  const success = status === "success";
  return (
    <button type="submit" disabled={loading} className={cn(buttonClasses("primary", "lg"), "min-w-48")} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.span key="loading" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoaderCircle className="size-4 animate-spin" aria-hidden />
            {c.submit.loading}
            <motion.span animate={{ rotate: [-12, 12, -12] }} transition={{ repeat: Infinity, duration: 0.6 }}>
              <Send className="size-4" aria-hidden />
            </motion.span>
          </motion.span>
        ) : success ? (
          <motion.span key="success" className="flex items-center gap-2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Check className="size-4" aria-hidden /> {c.submit.success}
          </motion.span>
        ) : (
          <motion.span key="idle" className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {c.submit.idle}
            <Send className="size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" aria-hidden />
          </motion.span>
        )}
      </AnimatePresence>
      {/* 📨 Paper plane flies off screen on success */}
      <AnimatePresence>
        {success && (
          <motion.span
            aria-hidden
            className="pointer-events-none fixed z-[200]"
            initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
            animate={{ opacity: [1, 1, 0], x: [0, 120, 900], y: [0, -60, -700], rotate: [0, -15, -30], scale: [1, 1.4, 0.6] }}
            transition={{ duration: 1.4, ease: "easeIn" }}
          >
            <Send className="size-8 text-primary" />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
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
