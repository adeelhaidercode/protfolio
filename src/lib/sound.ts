/**
 * Tiny synthesized UI sounds (no audio files). Off by default; the user turns them on
 * from the footer or the command palette. Reads the html[data-sound] flag set by PrefsProvider.
 */
export type SoundName = "click" | "whoosh" | "pop" | "bark" | "six" | "error";

let ctx: AudioContext | null = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(
  c: AudioContext,
  { freq, to, dur, type = "sine", gain = 0.08, delay = 0 }: { freq: number; to?: number; dur: number; type?: OscillatorType; gain?: number; delay?: number },
) {
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(c.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playSound(name: SoundName) {
  if (typeof document === "undefined" || document.documentElement.dataset.sound !== "on") return;
  const c = getCtx();
  if (!c) return;
  switch (name) {
    case "click":
      tone(c, { freq: 660, dur: 0.05, type: "triangle", gain: 0.05 });
      break;
    case "pop":
      tone(c, { freq: 420, to: 880, dur: 0.09, type: "sine", gain: 0.07 });
      break;
    case "whoosh":
      tone(c, { freq: 900, to: 120, dur: 0.35, type: "sawtooth", gain: 0.025 });
      break;
    case "bark":
      tone(c, { freq: 520, to: 260, dur: 0.12, type: "square", gain: 0.05 });
      tone(c, { freq: 560, to: 280, dur: 0.12, type: "square", gain: 0.05, delay: 0.18 });
      break;
    case "six":
      [523, 659, 784, 1046].forEach((f, i) => tone(c, { freq: f, dur: 0.14, type: "triangle", gain: 0.06, delay: i * 0.09 }));
      break;
    case "error":
      tone(c, { freq: 220, to: 160, dur: 0.22, type: "square", gain: 0.04 });
      break;
  }
}
