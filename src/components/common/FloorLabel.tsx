import React from "react";

export interface FloorLabelProps {
  eyebrow: string;
  title: string;
  copy: string;
  variant?: "default" | "museum";
}

function CrownSvg() {
  return (
    <svg className="hof-crown-svg" viewBox="0 0 64 34" fill="none" aria-hidden="true">
      <path
        d="M8 26L14 10L25 18L32 5L39 18L50 10L56 26H8Z"
        fill="#d9a441"
        stroke="#4b3014"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="10" y="26" width="44" height="5" rx="1.5" fill="#b88128" stroke="#4b3014" strokeWidth="1.8" />
      <circle cx="14" cy="9" r="2.4" fill="#f7d57c" stroke="#4b3014" strokeWidth="1.4" />
      <circle cx="32" cy="4.5" r="2.8" fill="#f7d57c" stroke="#4b3014" strokeWidth="1.4" />
      <circle cx="50" cy="9" r="2.4" fill="#f7d57c" stroke="#4b3014" strokeWidth="1.4" />
    </svg>
  );
}

function LaurelWreathSvg({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg
      className={`hof-laurel-svg ${flipped ? "is-flipped" : ""}`}
      viewBox="0 0 54 68"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M44 60C28 54 16 41 15 24C14.5 16 17 9 23 4"
        stroke="#78521b"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {[
        "M21 7C14 8 10 13 14 18C18 16 21 12 21 7Z",
        "M16 16C9 18 6 24 11 28C15 25 17 21 16 16Z",
        "M15 27C8 30 7 37 12 40C16 36 17 31 15 27Z",
        "M19 38C13 43 13 49 19 50C22 46 21 41 19 38Z",
        "M27 48C23 54 25 59 31 59C32 54 30 50 27 48Z",
        "M23 11C28 11 32 15 28 20C24 18 22 15 23 11Z",
        "M20 22C26 21 30 25 26 30C22 29 19 26 20 22Z",
        "M22 33C28 32 32 35 28 40C24 40 21 37 22 33Z",
        "M29 43C35 42 39 45 35 50C31 50 28 47 29 43Z",
      ].map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill={idx % 2 === 0 ? "#c8973b" : "#9c6d24"}
          stroke="#4b3014"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

export function FloorLabel({ eyebrow, title, copy, variant = "default" }: FloorLabelProps) {
  if (variant === "museum") {
    return (
      <header className="floor__label floor__label--museum">
        <div className="hof-plaque-banner">
          <LaurelWreathSvg />
          <div className="hof-plaque-center">
            <CrownSvg />
            <div className="hof-plaque-board">
              <span className="hof-plaque-eyebrow">{eyebrow}</span>
              <h2>{title}</h2>
            </div>
          </div>
          <LaurelWreathSvg flipped />
        </div>
        <small className="hof-plaque-subtitle">
          <span className="hof-sub-dash" aria-hidden="true" />
          <span>{copy}</span>
          <span className="hof-sub-dash" aria-hidden="true" />
        </small>
      </header>
    );
  }

  return (
    <div className="floor__label">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      <small>{copy}</small>
    </div>
  );
}
