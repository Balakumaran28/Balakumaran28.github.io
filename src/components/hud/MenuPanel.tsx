"use client";

import React from "react";
import type { ViewId } from "../../types/portfolio";

export interface MenuPanelProps {
  onNavigate: (id: string) => void;
  onOpenView?: (view: Exclude<ViewId, null>) => void;
}

const FLOOR_LINKS: [string, string][] = [
  ["about-floor", "Landing Room"],
  ["competitions-floor", "01 / Hall of Fame"],
  ["awards-floor", "02 / Hall of Fame"],
];

const BALCONY_LINKS: [Exclude<ViewId, null>, string][] = [
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["projects", "Projects"],
  ["internships", "Internships"],
  ["skills", "Skills"],
  ["ieee", "IEEE"],
];

export function MenuPanel({ onNavigate, onOpenView }: MenuPanelProps) {
  return (
    <nav className="menu-panel menu-panel--open" id="portfolio-menu">
      <span className="menu-panel__caption">walk the hallway</span>
      {FLOOR_LINKS.map(([id, label]) => (
        <button type="button" key={id} onClick={() => onNavigate(id)}>
          {label}
        </button>
      ))}
      {onOpenView && (
        <>
          <span className="menu-panel__caption" style={{ marginTop: "8px" }}>
            open balcony
          </span>
          {BALCONY_LINKS.map(([viewId, label]) => (
            <button type="button" key={viewId} onClick={() => onOpenView(viewId)}>
              {label}
            </button>
          ))}
        </>
      )}
    </nav>
  );
}
