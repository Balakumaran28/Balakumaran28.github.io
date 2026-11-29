"use client";

import React from "react";

export interface MenuPanelProps {
  onNavigate: (id: string) => void;
}

const MENU_LINKS: [string, string][] = [
  ["about-floor", "About Me"],
  ["education-floor", "Education"],
  ["projects-floor", "Projects"],
  ["competitions-floor", "Competitions"],
  ["awards-floor", "Awards"],
  ["skills-floor", "Skills"],
  ["ieee-floor", "IEEE"],
  ["contact-floor", "Contact"],
];

export function MenuPanel({ onNavigate }: MenuPanelProps) {
  return (
    <nav className="menu-panel menu-panel--open" id="portfolio-menu">
      <span className="menu-panel__caption">walk the hallway</span>
      {MENU_LINKS.map(([id, label]) => (
        <button type="button" key={id} onClick={() => onNavigate(id)}>
          {label}
        </button>
      ))}
    </nav>
  );
}

