"use client";

import { useEffect } from "react";
import { profile } from "@/data/profile";

let greeted = false;

/** 🧑‍💻 A styled hello for devs who open DevTools. */
export function ConsoleGreeting() {
  useEffect(() => {
    if (greeted) return;
    greeted = true;
    console.log(
      "%cHey there, curious dev 👀%c\nWant to work together? %c" + profile.email + "\n%cTip: try ⌘K, or the Konami code ↑↑↓↓←→←→BA",
      "font: 700 20px/1.4 system-ui; color: #6D4AFF;",
      "font: 14px/1.6 system-ui; color: inherit;",
      "font: 600 14px/1.6 ui-monospace, monospace; color: #FF6B6B;",
      "font: 12px/1.6 system-ui; color: #8a8a99;",
    );
  }, []);
  return null;
}
