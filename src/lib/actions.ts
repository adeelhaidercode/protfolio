"use client";

import { track } from "@vercel/analytics";
import { profile, type ResumeFile } from "@/data/profile";
import { toast } from "@/components/ui/Toast";
import { playSound } from "@/lib/sound";

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    playSound("pop");
    toast({ title: "Email copied!", description: profile.email, variant: "success" });
    return true;
  } catch {
    toast({ title: "Couldn't copy automatically", description: profile.email, variant: "info" });
    return false;
  }
}

export function trackResume(resume: ResumeFile) {
  try {
    track("resume_download", { version: resume.id });
  } catch {
    /* analytics is optional */
  }
}

export function downloadResume(resume: ResumeFile) {
  trackResume(resume);
  const a = document.createElement("a");
  a.href = resume.href;
  a.download = resume.href.split("/").pop() ?? "resume.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
