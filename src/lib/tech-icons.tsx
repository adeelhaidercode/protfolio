import type { ComponentType, SVGProps } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiRedux,
  SiFastapi,
  SiFirebase,
  SiTailwindcss,
  SiBootstrap,
  SiMui,
  SiStripe,
  SiGithub,
  SiFigma,
  SiAppstore,
  SiGoogleplay,
  SiVercel,
  SiNodedotjs,
  SiPython,
  SiClaude,
  SiCursor,
} from "react-icons/si";
import {
  BrainCircuit,
  BellRing,
  MessagesSquare,
  MonitorSmartphone,
  AppWindow,
  Braces,
  Network,
  PanelsTopLeft,
  Paintbrush,
  WandSparkles,
} from "lucide-react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; title?: string }>;

export type TechIcon = {
  label: string;
  Icon: IconComponent;
  /** Brand colour. "currentColor" for monochrome logos so they work in both themes. */
  color: string;
};

const icons = {
  react: { label: "React", Icon: SiReact, color: "#22b8d8" },
  reactnative: { label: "React Native", Icon: SiReact, color: "#61DAFB" },
  nextjs: { label: "Next.js", Icon: SiNextdotjs, color: "currentColor" },
  typescript: { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  javascript: { label: "JavaScript", Icon: SiJavascript, color: "#E8C400" },
  html: { label: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  css: { label: "CSS3", Icon: SiCss, color: "#663399" },
  redux: { label: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
  fastapi: { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
  firebase: { label: "Firebase", Icon: SiFirebase, color: "#FFA000" },
  tailwind: { label: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  bootstrap: { label: "Bootstrap", Icon: SiBootstrap, color: "#7952B3" },
  mui: { label: "MUI", Icon: SiMui, color: "#007FFF" },
  stripe: { label: "Stripe", Icon: SiStripe, color: "#635BFF" },
  // Simple Icons no longer ships the OpenAI logo, so a neutral AI glyph stands in.
  openai: { label: "OpenAI / GPT-4", Icon: BrainCircuit, color: "#10A37F" },
  github: { label: "Git & GitHub", Icon: SiGithub, color: "currentColor" },
  figma: { label: "Figma", Icon: SiFigma, color: "#F24E1E" },
  appstore: { label: "App Store", Icon: SiAppstore, color: "#0D96F6" },
  googleplay: { label: "Google Play", Icon: SiGoogleplay, color: "#34A853" },
  vercel: { label: "Vercel", Icon: SiVercel, color: "currentColor" },
  nodejs: { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  python: { label: "Python", Icon: SiPython, color: "#3776AB" },
  claude: { label: "Claude Code", Icon: SiClaude, color: "#D97757" },
  cursor: { label: "Cursor", Icon: SiCursor, color: "currentColor" },
  stylesheet: { label: "StyleSheet", Icon: Paintbrush, color: "#61DAFB" },
  layout: { label: "Layouts", Icon: PanelsTopLeft, color: "#8B6CFF" },
  api: { label: "REST APIs", Icon: Network, color: "#2EC4B6" },
  responsive: { label: "Responsive", Icon: MonitorSmartphone, color: "#FF6B6B" },
  browser: { label: "Cross-browser", Icon: AppWindow, color: "#F59E0B" },
  bell: { label: "Push notifications", Icon: BellRing, color: "#F59E0B" },
  chat: { label: "Real-time chat", Icon: MessagesSquare, color: "#2EC4B6" },
  sparkles: { label: "AI-to-code", Icon: WandSparkles, color: "#EC4899" },
  code: { label: "Code", Icon: Braces, color: "currentColor" },
} satisfies Record<string, TechIcon>;

export type TechIconKey = keyof typeof icons;

export const techIcons: Record<TechIconKey, TechIcon> = icons;
