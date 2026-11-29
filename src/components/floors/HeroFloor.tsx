"use client";

import React from "react";
import { ArrowRight, Code2, FileText, Mail, Network } from "lucide-react";
import profile from "../../data/profile.json";
import contact from "../../data/contact.json";
import { Portrait } from "../common/Portrait";

export interface HeroFloorProps {
  onExplore: () => void;
}

export function HeroFloor({ onExplore }: HeroFloorProps) {
  return (
    <section className="floor floor--hero" id="about-floor">
      <div className="hero-stage">
        {/* Reserved Mascot Space */}
        <aside className="mascot-reserve" aria-label="Reserved mascot space">
          <span className="mascot-reserve__tape mascot-reserve__tape--one" />
          <span className="mascot-reserve__tape mascot-reserve__tape--two" />
          <strong>
            mascot
            <br />
            space
          </strong>
          <small>(reserved)</small>
        </aside>

        {/* Hero Paper Note */}
        <div className="hero-copy hero-copy--paper">
          <p className="hero-copy__kicker">Computer Science / KPRIET / 2026</p>
          <h1>Balakumaran S S</h1>
          <p className="hero-copy__role">creative developer</p>
          <span className="paper-rule">about me</span>
          <p className="hero-copy__summary">{profile.summary}</p>
          <span className="paper-rule">action links</span>

          <div className="hero-links" aria-label="Profile links">
            <a
              href={profile.socialLinks[0].url}
              target="_blank"
              rel="noreferrer"
            >
              <Network size={18} /> LinkedIn
            </a>
            <a
              href={profile.socialLinks[1].url}
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={18} /> GitHub
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={18} /> Email
            </a>
            <a href="#contact-floor">
              <FileText size={18} /> Resume
            </a>
          </div>

          <div className="hero-actions">
            <button
              className="wood-cta"
              type="button"
              onClick={onExplore}
            >
              Scroll down to explore <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Portrait */}
        <Portrait />
      </div>

      {/* Hanging Wooden Scroll Sign */}
      <button
        className="scroll-sign"
        type="button"
        onClick={onExplore}
      >
        scroll down to explore <ArrowRight size={16} />
      </button>

      <span className="floor__number">00</span>
    </section>
  );
}
