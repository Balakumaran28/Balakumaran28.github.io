"use client";

import React from "react";
import { ArrowDown, ArrowRight, Code2, FileText, Mail, Network } from "lucide-react";
import profile from "../../data/profile.json";
import contact from "../../data/contact.json";
import { Portrait } from "../common/Portrait";

export interface HeroFloorProps {
  onExplore: () => void;
}

export function HeroFloor({ onExplore }: HeroFloorProps) {
  return (
    <section
      className="floor floor--hero"
      id="about-floor"
      aria-label="Landing Room — About Balakumaran S S"
    >
      {/* 3-Column Hero Stage Layout */}
      <div className="hero-stage">
        {/* 1. Left: Reserved Mascot Space */}
        <aside
          className="mascot-reserve"
          aria-label="Reserved mascot space"
          title="Mascot Space reserved for future implementation (Option A)"
        >
          <span className="mascot-reserve__tape mascot-reserve__tape--one" />
          <span className="mascot-reserve__tape mascot-reserve__tape--two" />
          <div className="mascot-reserve__content">
            <strong>
              mascot
              <br />
              space
            </strong>
            <small>(reserved)</small>
          </div>
        </aside>

        {/* 2. Center: Pinned About Me Parchment Card */}
        <div className="hero-copy hero-copy--paper">
          {/* Blue Tape Strips */}
          <span className="paper-tape paper-tape--top-left" />
          <span className="paper-tape paper-tape--bottom-right" />

          {/* Academic Eyebrow / Kicker */}
          <p className="hero-copy__kicker">Computer Science / KPRIET / 2026</p>

          {/* Main Title Heading */}
          <h1>Balakumaran S S</h1>

          {/* Creative Role with Sketch Marks */}
          <p className="hero-copy__role">
            <span className="sketch-mark">⁓</span> creative developer{" "}
            <span className="sketch-mark">⁓</span>
          </p>

          {/* Hand-lettered Section Badge */}
          <span className="paper-rule">about me</span>

          {/* Professional Bio Summary */}
          <p className="hero-copy__summary">
            Building digital experiences with code, AI and security, that solve real-world problems. {profile.summary}
          </p>

          {/* Action Links Section */}
          <span className="paper-rule">action links</span>

          <div className="hero-links" aria-label="Profile links">
            <a
              href={profile.socialLinks[0].url}
              target="_blank"
              rel="noreferrer"
              className="hero-link"
              title="Connect on LinkedIn"
            >
              <Network size={18} /> LinkedIn
            </a>
            <a
              href={profile.socialLinks[1].url}
              target="_blank"
              rel="noreferrer"
              className="hero-link"
              title="Explore GitHub Repositories"
            >
              <Code2 size={18} /> GitHub
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="hero-link"
              title="Send an email"
            >
              <Mail size={18} /> Email
            </a>
            <a
              href="#contact-floor"
              className="hero-link"
              title="Jump to Contact & Resume Floor"
            >
              <FileText size={18} /> Resume
            </a>
          </div>

          {/* Paper CTA Button */}
          <div className="hero-actions">
            <button
              className="wood-cta"
              type="button"
              onClick={onExplore}
              aria-label="Scroll down to explore"
            >
              Scroll down to explore <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* 3. Right: Framed Portrait in Sketchbook Paper */}
        <Portrait
          sketchSrc="/assets/profile/balakumaran-sketch-portrait.webp"
          thumbSrc="/assets/profile/balakumaran-profile-thumb.webp"
          altText="Balakumaran S S — Creative Developer Portrait"
        />
      </div>

      {/* 4. Bottom Center: Carved Wooden Scroll Down Sign (Anchored on Floorboards) */}
      <button
        className="scroll-sign"
        type="button"
        onClick={onExplore}
        aria-label="Scroll down to explore"
      >
        <span>scroll down to explore</span>
        <ArrowDown size={18} className="scroll-sign__arrow" />
      </button>

      {/* 5. Floor Number Etching */}
      <span className="floor__number" aria-hidden="true">
        00
      </span>
    </section>
  );
}
