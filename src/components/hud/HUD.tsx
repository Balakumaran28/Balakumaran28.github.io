"use client";

import React from "react";
import { Menu, Trophy, Volume2, VolumeX } from "lucide-react";

export interface HUDProps {
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
  soundOn: boolean;
  setSoundOn: (value: boolean) => void;
  onTrophy: () => void;
}

export function HUD({
  menuOpen,
  setMenuOpen,
  soundOn,
  setSoundOn,
  onTrophy,
}: HUDProps) {
  return (
    <header className="hud" aria-label="Portfolio controls">
      <div className="hud__logo">BSS / 2026</div>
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
        <button
          className="hud__button"
          type="button"
          aria-label="Go to achievements"
          onClick={onTrophy}
        >
          <Trophy size={20} />
        </button>
        <button
          className="hud__button"
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={22} />
        </button>
      </div>
      {soundOn && (
        <div className="hud__status">
          Sound is on. Ambient audio is reserved for a later pass.
        </div>
      )}
    </header>
  );
}

