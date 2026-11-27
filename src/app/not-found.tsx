import type { Metadata } from "next";
import Link from "next/link";
import { House } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";
import { CricketGameLoader } from "@/components/fun/CricketGameLoader";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[100svh] flex-col items-center justify-center pt-28 pb-20 text-center">
      <p className="font-mono text-sm font-semibold tracking-wider text-primary uppercase">{site.notFound.eyebrow}</p>
      <h1 className="mt-3 text-[clamp(2.5rem,7vw,4.5rem)] font-bold">
        {site.notFound.title}
      </h1>
      <p className="mt-4 max-w-lg text-lg text-muted">
        {site.notFound.description}
      </p>
      <div className="mt-10 w-full max-w-3xl">
        <CricketGameLoader />
      </div>
      <Link href="/" className={buttonClasses("primary", "lg", "mt-10")}>
        <House className="size-4" aria-hidden />
        <span>{site.notFound.cta}</span>
      </Link>
    </div>
  );
}
