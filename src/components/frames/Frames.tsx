"use client";

import React from "react";
import type { FrameEntry } from "../../types/portfolio";
import { FramePlaceholder } from "./FramePlaceholder";
import { ZoomIn } from "lucide-react";

export interface FramesProps {
  entries: FrameEntry[];
  onOpen: (entry: FrameEntry) => void;
}

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

const getWebpAsset = (path: string) => {
  return asset(path.replace(/\.(png|jpe?g)$/i, ".webp"));
};

const TILT_ANGLES = [
  "-1.6deg",
  "1.4deg",
  "-1.2deg",
  "1.8deg",
  "-1.5deg",
  "1.2deg",
  "-1.8deg",
  "1.5deg",
];

export function Frames({ entries, onOpen }: FramesProps) {
  return (
    <div className="gallery-wall-layout">
      <div className="gallery-frames-grid">
        {entries.map((entry, index) => {
          const tilt = TILT_ANGLES[index % TILT_ANGLES.length];

          return (
            <div
              key={entry.id}
              className="gallery-frame-assembly"
              style={{ "--tilt": tilt } as React.CSSProperties}
            >
              {/* Wall Nail Pin & Triangular Hanging Wire (/\ Hanger) */}
              <div className="gallery-hanger" aria-hidden="true">
                <svg
                  className="gallery-wire-svg"
                  viewBox="0 0 140 44"
                  preserveAspectRatio="none"
                >
                  {/* Left Wire Cord */}
                  <line
                    x1="70"
                    y1="6"
                    x2="14"
                    y2="42"
                    stroke="#222222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Right Wire Cord */}
                  <line
                    x1="70"
                    y1="6"
                    x2="126"
                    y2="42"
                    stroke="#222222"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {/* Wall Nail Head */}
                  <circle
                    cx="70"
                    cy="6"
                    r="4.5"
                    fill="#333333"
                    stroke="#111111"
                    strokeWidth="1.5"
                  />
                  <circle cx="68.5" cy="4.5" r="1.5" fill="#FFFFFF" opacity="0.6" />
                </svg>
              </div>

              {/* Wooden Picture Frame Interactive Button */}
              <button
                className="gallery-frame-card"
                type="button"
                onClick={() => onOpen(entry)}
                aria-label={`Inspect ${entry.name}: ${entry.result}`}
              >
                {/* Outer Wooden Moulding */}
                <div className="frame-wood-outer">
                  {/* Inner Paper Matting (Passe-Partout) */}
                  <div className="frame-matting">
                    {/* Viewport for Certificate / Artwork */}
                    <div className="frame-viewport">
                      {entry.asset ? (
                        <picture>
                          <source
                            srcSet={getWebpAsset(entry.asset)}
                            type="image/webp"
                          />
                          <img
                            src={asset(entry.asset)}
                            alt={entry.name}
                            className="frame__img"
                            loading="lazy"
                          />
                        </picture>
                      ) : (
                        <FramePlaceholder
                          id={entry.id}
                          name={entry.name}
                          result={entry.result}
                          category={entry.category}
                        />
                      )}

                      {/* Hover Inspect Cue */}
                      <div className="frame-inspect-overlay" aria-hidden="true">
                        <ZoomIn size={22} className="inspect-icon" />
                        <span>Inspect</span>
                      </div>
                    </div>

                    {/* Result Ribbon Sub-Badge */}
                    <div className="frame-result-badge">
                      <span>{entry.result}</span>
                    </div>
                  </div>
                </div>

                {/* Hand-Lettered Plaque Below Frame */}
                <div className="frame-caption">
                  <strong className="frame__label">{entry.name}</strong>
                  <span className="frame__sub">
                    {entry.year ? `${entry.year} • ` : ""}
                    {entry.organizer ?? entry.category}
                  </span>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
