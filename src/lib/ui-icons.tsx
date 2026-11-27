import {
  Bot,
  Code2,
  Database,
  Gamepad2,
  Globe,
  GraduationCap,
  Languages,
  Palette,
  Plug,
  Server,
  Smartphone,
  Trophy,
  Wrench,
} from "lucide-react";

/**
 * Line icons that content JSON can refer to by name, e.g. "icon": "server".
 * Used for skill cards and fun facts (no emojis, so the UI stays consistent).
 */
const icons = {
  globe: Globe,
  smartphone: Smartphone,
  database: Database,
  palette: Palette,
  plug: Plug,
  wrench: Wrench,
  server: Server,
  bot: Bot,
  code: Code2,
  trophy: Trophy,
  gamepad: Gamepad2,
  languages: Languages,
  graduation: GraduationCap,
} as const;

export type UiIconKey = keyof typeof icons;

export const uiIcons: Record<UiIconKey, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = icons;
