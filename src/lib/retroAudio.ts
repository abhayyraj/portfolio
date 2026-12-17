"use client";

export type RetroTone = "click" | "poweron" | "poweroff";

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;

  const AudioCtx =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioCtx) return null;

  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }

  if (sharedAudioContext.state === "suspended") {
    void sharedAudioContext.resume().catch(() => undefined);
  }

  return sharedAudioContext;
}

function playNote(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  type: OscillatorType,
  peakGain: number
) {
  const startTime = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.01);
}

/**
 * Plays gentle, low-volume Web Audio retro cues without external audio files.
 */
export function playRetroTone(tone: RetroTone): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (tone === "poweron") {
      playNote(ctx, 523.25, 0, 0.06, "triangle", 0.04);
      playNote(ctx, 659.25, 0.055, 0.07, "triangle", 0.04);
      playNote(ctx, 783.99, 0.11, 0.09, "triangle", 0.035);
      return;
    }

    if (tone === "poweroff") {
      playNote(ctx, 440, 0, 0.05, "sine", 0.03);
      playNote(ctx, 329.63, 0.045, 0.06, "sine", 0.025);
      return;
    }

    playNote(ctx, 587.33, 0, 0.035, "triangle", 0.025);
  } catch {
    // Ignore audio context errors on restricted browsers.
  }
}
