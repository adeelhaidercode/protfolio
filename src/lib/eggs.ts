/**
 * Tiny event bus for easter eggs, so the command palette's "Surprise me" can trigger
 * eggs that live in other components without coupling them together.
 */
export type EggName = "confetti" | "cricket" | "retro" | "bark" | "secret";

export const EGG_EVENT = "portfolio:egg";

export function fireEgg(name: EggName) {
  window.dispatchEvent(new CustomEvent<EggName>(EGG_EVENT, { detail: name }));
}

export function onEgg(handler: (name: EggName) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<EggName>).detail);
  window.addEventListener(EGG_EVENT, listener);
  return () => window.removeEventListener(EGG_EVENT, listener);
}

export function randomEgg(): EggName {
  const eggs: EggName[] = ["confetti", "cricket", "retro", "bark", "secret"];
  return eggs[Math.floor(Math.random() * eggs.length)];
}
