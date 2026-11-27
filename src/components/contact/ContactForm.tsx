"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { contactSchema, contactSubjects, type ContactInput } from "@/lib/validations";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { buttonClasses } from "@/components/ui/Button";
import { toast } from "@/components/ui/Toast";
import { fireCelebration } from "@/components/fun/Confetti";
import { copyEmail } from "@/lib/actions";
import { playSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error" | "fallback";

const c = site.contact;

/**
 * Contact form: React Hook Form + the same Zod schema the /api/contact route uses.
 * Loaded lazily (see Contact.tsx) so form/validation code is not in the initial bundle.
 */
export default function ContactForm() {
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
      <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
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
