"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";

export interface HUDProps {
  soundOn: boolean;
  setSoundOn: (value: boolean) => void;
}

export function HUD({ soundOn, setSoundOn }: HUDProps) {
  return (
    <header className="hud" aria-label="Portfolio controls">
      <div aria-hidden="true" />
      <div className="hud__actions">
        <button
          className="hud__button"
          type="button"
          aria-label={soundOn ? "Mute sound" : "Sound muted"}
          aria-pressed={soundOn}
          onClick={() => setSoundOn(!soundOn)}
        >
          {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
      </div>
      {soundOn && (
        <div className="hud__status">
          Sound is on. Positive ambient music &amp; sketchbook audio enabled.
        </div>
      )}
    </header>
  );
}

