"use client";

import React from "react";
import type { FrameEntry } from "../../types/portfolio";
import { FramePlaceholder } from "./FramePlaceholder";
import { ZoomIn } from "lucide-react";

export interface FramesProps {
  entries: FrameEntry[];
  onOpen: (entry: FrameEntry) => void;
  title?: string;
  wireCount?: number;
}

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

const getWebpAsset = (path: string) => {
  return asset(path.replace(/\.(png|jpe?g)$/i, ".webp"));
};

const TILT_ANGLES = [
  "-2deg",
  "1.8deg",
  "-1.4deg",
  "2.2deg",
  "-2deg",
  "1.5deg",
  "-2.4deg",
  "1.7deg",
  "-1.2deg",
  "2deg",
];

export function Frames({ entries, onOpen, wireCount }: FramesProps) {
  // If there are more than 5 entries (e.g. 10 competitions), split across 2 wire tiers for balanced gallery composition
  const shouldSplitTiers = entries.length > 5;
  const tiers = shouldSplitTiers
    ? [entries.slice(0, Math.ceil(entries.length / 2)), entries.slice(Math.ceil(entries.length / 2))]
    : [entries];

  let globalIndex = 0;

  return (
    <div className={`frames-gallery ${entries.length === 1 ? "frames-gallery--single" : ""}`}>
      {tiers.map((tierEntries, tierIndex) => (
        <div key={`tier-${tierIndex}`} className="frames-tier">
          {/* Horizontal suspension clothesline wire across the wall */}
          <div className="frames-wire-cable" aria-hidden="true">
            <span className="frames-wire-sag" />
          </div>

          <div className="frames-row">
            {tierEntries.map((entry) => {
              const tilt = TILT_ANGLES[globalIndex % TILT_ANGLES.length];
              const currentIndex = globalIndex++;

              return (
                <div
                  key={entry.id}
                  className="frame-suspension-assembly"
                  style={{ "--tilt": tilt } as React.CSSProperties}
                >
                  {/* Wooden Clothespin / Peg on Wire */}
                  <div className="frame-peg" aria-hidden="true" />

                  {/* Dual Graphite Suspension Cords */}
                  <div className="frame-cords" aria-hidden="true">
                    <span className="frame-cord frame-cord--left" />
                    <span className="frame-cord frame-cord--right" />
                  </div>

                  {/* Tactile Wooden Frame Button */}
                  <button
                    className="frame"
                    type="button"
                    onClick={() => onOpen(entry)}
                    aria-label={`Inspect ${entry.name}: ${entry.result}`}
                  >
                    {/* Outer Wooden Moulding & Inner Passe-Partout */}
                    <div className="frame-wood-outer">
                      <div className="frame-matting">
                        <div className="frame-viewport">
                          {entry.asset ? (
                            <picture>
                              <source srcSet={getWebpAsset(entry.asset)} type="image/webp" />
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

                        {/* Result Sub-Badge Ribbon */}
                        <div className="frame-result-badge">
                          <span>{entry.result}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Hand-Lettered Plaque */}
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
      ))}
    </div>
  );
}
