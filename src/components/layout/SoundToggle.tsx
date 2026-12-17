"use client";

import { useEffect, useState } from "react";
import { playRetroTone } from "@/lib/retroAudio";

export function SoundToggle() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const handleInteractiveClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-sound-toggle='true']")) return;
      if (target.closest("a, button, [role='tab']")) {
        playRetroTone("click");
      }
    };

    document.addEventListener("click", handleInteractiveClick);
    return () => document.removeEventListener("click", handleInteractiveClick);
  }, [enabled]);

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    playRetroTone(next ? "poweron" : "poweroff");
  };

  return (
    <button
      type="button"
      data-sound-toggle="true"
      onClick={handleToggle}
      aria-pressed={enabled}
      title={enabled ? "Mute 8-bit UI sound effects" : "Enable gentle 8-bit UI sound effects"}
      className={`inline-flex items-center gap-1.5 border-2 px-2.5 py-1.5 font-arcade text-[10px] tracking-wide transition-colors sm:text-[11px] ${
        enabled
          ? "border-mint-pop bg-mint-pop/15 text-mint-pop"
          : "border-ink bg-surface text-lavender hover:border-alabaster/70 hover:text-alabaster"
      }`}
    >
      <span aria-hidden="true">{enabled ? "♪" : "✕"}</span>
      <span>{enabled ? "SFX ON" : "SFX OFF"}</span>
    </button>
  );
}
