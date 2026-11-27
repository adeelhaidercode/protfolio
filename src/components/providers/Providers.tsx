"use client";

import { ThemeProvider } from "next-themes";
import { PrefsProvider } from "./PrefsProvider";
import { SmoothScroll } from "./SmoothScroll";
import { CommandPaletteProvider } from "./CommandPaletteProvider";
import { ToastProvider } from "@/components/ui/Toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <PrefsProvider>
        <ToastProvider>
          <SmoothScroll>
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
          </SmoothScroll>
        </ToastProvider>
      </PrefsProvider>
    </ThemeProvider>
  );
}
