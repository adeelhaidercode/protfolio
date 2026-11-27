"use client";

import dynamic from "next/dynamic";

export const CricketGameLoader = dynamic(() => import("./CricketGame"), {
  ssr: false,
  loading: () => <div className="aspect-[16/8] w-full animate-pulse rounded-[var(--radius-card)] bg-surface-2" />,
});
