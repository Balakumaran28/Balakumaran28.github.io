"use client";

import React, { useState } from "react";
import { ArrowDown, ExternalLink, X } from "lucide-react";
import profile from "../../data/profile.json";
import contact from "../../data/contact.json";
import type { ViewId } from "../../types/portfolio";
import {
  CertificationSketchIcon,
  EducationSketchIcon,
  EmailSketchIcon,
  GitHubSketchIcon,
  IeeeSketchIcon,
  InternshipsSketchIcon,
  LinkedInSketchIcon,
  ProjectsSketchIcon,
  ResumeSketchIcon,
  SkillsSketchIcon,
} from "../common/LandingIcons";

export interface HeroFloorProps {
  onExplore: () => void;
  onOpenView: (view: Exclude<ViewId, null>) => void;
}

interface BalconyPortalItem {
  id: Exclude<ViewId, null>;
  label: string;
  renderIcon: () => React.ReactNode;
}

const BALCONY_PORTALS: BalconyPortalItem[] = [
  { id: "education", label: "EDUCATION", renderIcon: () => <EducationSketchIcon /> },
  { id: "certifications", label: "CERTIFICATION", renderIcon: () => <CertificationSketchIcon /> },
  { id: "projects", label: "PROJECTS", renderIcon: () => <ProjectsSketchIcon /> },
  { id: "internships", label: "INTERNSHIPS", renderIcon: () => <InternshipsSketchIcon /> },
  { id: "skills", label: "SKILLS", renderIcon: () => <SkillsSketchIcon /> },
  { id: "ieee", label: "IEEE", renderIcon: () => <IeeeSketchIcon /> },
];

function FrameHanger() {
  return (
    <div className="hero-frame-hanger" aria-hidden="true">
      <svg
        className="hero-frame-wire-svg"
        viewBox="0 0 260 52"
        preserveAspectRatio="none"
      >
        <line
          x1="130"
          y1="8"
          x2="24"
          y2="50"
          stroke="#3b342c"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="130"
          y1="8"
          x2="236"
          y2="50"
          stroke="#3b342c"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="130" cy="8" r="4.5" fill="#4a433b" stroke="#1f1a14" strokeWidth="1.5" />
        <circle cx="128.5" cy="6.5" r="1.4" fill="#ffffff" opacity="0.55" />
      </svg>
    </div>
  );
}

function PosterBorderSvg({ height = 420 }: { height?: number }) {
  const bottom = height - 8;
  const innerBottom = height - 12;
  return (
    <svg
      className="hero-poster-border-svg"
      viewBox={`0 0 300 ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={`M16 8 H284 Q284 16 292 16 V${bottom - 8} Q284 ${bottom - 8} 284 ${bottom} H16 Q16 ${bottom - 8} 8 ${bottom - 8} V16 Q16 16 16 8 Z`}
        fill="none"
        stroke="#b88d47"
        strokeWidth="1.25"
        opacity="0.85"
      />
      <path
        d={`M20 12 H280 Q280 20 288 20 V${innerBottom - 8} Q280 ${innerBottom - 8} 280 ${innerBottom} H20 Q20 ${innerBottom - 8} 12 ${innerBottom - 8} V20 Q20 20 20 12 Z`}
        fill="none"
        stroke="#cfa865"
        strokeWidth="0.75"
        opacity="0.65"
      />
    </svg>
  );
}

function PosterFlourish({ flipped = false }: { flipped?: boolean }) {
  return (
    <svg className="hero-poster__flourish" viewBox="0 0 180 18" aria-hidden="true">
      <line x1="6" y1="9" x2="66" y2="9" stroke="#be944f" strokeWidth="1.1" />
      <path
        d={
          flipped
            ? "M72 9 C76 14, 82 14, 86 9 C88 6, 92 6, 94 9 C98 14, 104 14, 108 9"
            : "M72 9 C76 4, 82 4, 86 9 C88 12, 92 12, 94 9 C98 4, 104 4, 108 9"
        }
        fill="none"
        stroke="#9a7030"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path d="M90 5.5L93.5 9L90 12.5L86.5 9Z" fill="#a87c38" />
      <line x1="114" y1="9" x2="174" y2="9" stroke="#be944f" strokeWidth="1.1" />
    </svg>
  );
}

function BarcodeMark() {
  const bars = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 2, 1, 3, 1, 2, 1, 1, 2, 3, 1, 2, 1, 2];
  let x = 0;
  return (
    <svg className="hero-id-card__barcode" viewBox="0 0 88 18" aria-hidden="true">
      {bars.map((w, idx) => {
        const rectX = x;
        x += w + (idx % 3 === 0 ? 2.2 : 1.5);
        return (
          <rect
            key={idx}
            x={rectX}
            y={1}
            width={w}
            height={16}
            fill="#2b241e"
            rx="0.3"
          />
        );
      })}
    </svg>
  );
}

export function HeroFloor({ onExplore, onOpenView }: HeroFloorProps) {
  const [photoOpen, setPhotoOpen] = useState(false);
  const photoSrc = "/assets/profile/balakumaran-profile-thumb.webp";

  return (
    <section
      className="floor floor--hero floor--hero-gallery"
      id="about-floor"
      aria-label="Landing Room — About Balakumaran S S"
    >
      <div className="hero-room-stage hero-room-stage--trio">
        {/* LEFT COLUMN: Hanging Lanyard & Photo ID Card (Photo + Name Alone) */}
        <div className="hero-lanyard-col">
          <div className="hero-lanyard-assembly">
            {/* Illustrated Lanyard Strap, Secondary Loop & Metal Swivel Clasp */}
            <svg
              className="hero-lanyard-svg"
              viewBox="0 0 150 265"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Back hanging U-loop of brown leather lanyard strap */}
              <path
                d="M105 0 C108 90, 138 188, 119 216 C107 233, 89 210, 83 178"
                stroke="#361e11"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                d="M105 0 C108 90, 138 188, 119 216 C107 233, 89 210, 83 178"
                stroke="#6b4229"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              <path
                d="M108 2 C111 90, 141 188, 122 216"
                stroke="#916143"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.78"
              />

              {/* Main Leather Lanyard Strap dropping from top edge (centered at x=75) */}
              <path
                d="M66 0 L66 172 L84 172 L84 0 Z"
                fill="#754930"
                stroke="#361e11"
                strokeWidth="2"
              />
              <line x1="70" y1="0" x2="70" y2="171" stroke="#4d2c19" strokeWidth="1.2" strokeDasharray="4 3" />
              <line x1="80" y1="0" x2="80" y2="171" stroke="#9e6d4e" strokeWidth="1.2" strokeDasharray="4 3" />

              {/* Brushed Brass Strap Slider / Crimp */}
              <rect
                x="63"
                y="157"
                width="24"
                height="16"
                rx="2.5"
                fill="#b8935c"
                stroke="#3a2815"
                strokeWidth="2"
              />
              <line x1="66" y1="161" x2="84" y2="161" stroke="#f0dba8" strokeWidth="1.4" opacity="0.78" />
              <line x1="66" y1="168.5" x2="84" y2="168.5" stroke="#75552c" strokeWidth="1.2" />

              {/* Brass D-Ring Loop */}
              <path
                d="M67.5 173 H82.5 C83.5 184, 80.5 191, 75 191 C69.5 191, 66.5 184, 67.5 173 Z"
                fill="#b48f57"
                stroke="#3a2815"
                strokeWidth="2"
              />
              <path
                d="M71 176.5 H79 C79 182.5, 77.5 186.5, 75 186.5 C72.5 186.5, 71 182.5, 71 176.5 Z"
                fill="#f2e6d0"
                stroke="#3a2815"
                strokeWidth="1.2"
              />

              {/* Brass Swivel Collar */}
              <rect
                x="70"
                y="189"
                width="10"
                height="9"
                rx="3"
                fill="#c29c64"
                stroke="#3a2815"
                strokeWidth="1.8"
              />

              {/* Brushed Brass Lobster Claw Clasp Hook passing dead-center into Badge Slot */}
              <path
                d="M75 197 C82 199, 85 207, 83 218 C82 229, 84 239, 81 248 C78 254, 71 254, 68 248 C65 242, 67 233, 72 230 C69 235, 70 244, 74 246 C77 247, 79 240, 78 229 C77 219, 72 212, 69 206 C67 202, 70 197, 75 197 Z"
                fill="#ba945c"
                stroke="#3a2815"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Thumb Trigger Lever */}
              <path
                d="M69 208 L62 215 L66 218 L71 212 Z"
                fill="#96723f"
                stroke="#3a2815"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>

            {/* Clear Plastic ID Badge Holder */}
            <button
              type="button"
              className="hero-id-holder"
              onClick={() => setPhotoOpen(true)}
              aria-label={`Inspect ID card photo of ${profile.fullName}`}
              title="Click to inspect ID photo"
            >
              <div className="hero-id-holder__header" aria-hidden="true">
                <span className="hero-id-holder__hole" />
                <span className="hero-id-holder__slot" />
                <span className="hero-id-holder__hole" />
              </div>

              {/* Inner Printed ID Card — Photo, Name, Role & Barcode */}
              <div className="hero-id-card">
                <div className="hero-id-card__photo-box">
                  <img
                    src={photoSrc}
                    alt={profile.fullName}
                    className="hero-id-card__photo"
                  />
                </div>
                <div className="hero-id-card__identity">
                  <h1 className="hero-id-card__name">{profile.fullName}</h1>
                  <p className="hero-id-card__role">Computer Science Undergraduate</p>
                </div>
                <div className="hero-id-card__barcode-row" aria-hidden="true">
                  <BarcodeMark />
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* CENTER COLUMN: Wooden Frame with "ABOUT ME SUMMARY" & 6 Embedded Balcony Links */}
        <div className="hero-about-col">
          <div className="hero-wall-frame-assembly">
            <FrameHanger />

            <article className="hero-wood-frame hero-wood-frame--about" aria-label="About Me Summary and Sections">
              <div className="hero-frame-matting">
                <div className="hero-poster-card hero-poster-card--about">
                  <PosterBorderSvg height={460} />

                  <h2 className="hero-poster__title">
                    ABOUT ME
                    <br />
                    <span className="hero-poster__title-accent">SUMMARY</span>
                  </h2>

                  <PosterFlourish />

                  <p className="hero-poster__summary">{profile.summary}</p>

                  {/* 6 Illustrated Balcony Navigation Portals */}
                  <nav className="hero-portals-grid" aria-label="Portfolio sections">
                    {BALCONY_PORTALS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="hero-portal-btn"
                        data-portal-id={item.id}
                        onClick={() => onOpenView(item.id)}
                        aria-label={`Open ${item.label} balcony`}
                      >
                        <span className="hero-portal-btn__icon">
                          {item.renderIcon()}
                        </span>
                        <span className="hero-portal-btn__label">{item.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* RIGHT COLUMN: Wooden Frame with "CONTACT LINKS" */}
        <div className="hero-contact-col">
          <div className="hero-wall-frame-assembly">
            <FrameHanger />

            <article className="hero-wood-frame hero-wood-frame--contact" aria-label="Contact Links">
              <div className="hero-frame-matting">
                <div className="hero-poster-card hero-poster-card--contact">
                  <PosterBorderSvg height={420} />

                  <h2 className="hero-poster__title">
                    CONTACT
                    <br />
                    <span className="hero-poster__title-accent">LINKS</span>
                  </h2>

                  <PosterFlourish />

                  <div className="hero-contact-links-list">
                    <a
                      href={contact.linkedin || profile.socialLinks[0].url}
                      target="_blank"
                      rel="noreferrer"
                      className="hero-contact-link-row"
                      aria-label="Open LinkedIn profile"
                    >
                      <LinkedInSketchIcon />
                      <span className="hero-contact-link-row__label">LINKEDIN</span>
                      <ExternalLink size={15} className="hero-contact-link-row__ext" aria-hidden="true" />
                    </a>

                    <a
                      href={contact.github || profile.socialLinks[1].url}
                      target="_blank"
                      rel="noreferrer"
                      className="hero-contact-link-row"
                      aria-label="Open GitHub profile"
                    >
                      <GitHubSketchIcon />
                      <span className="hero-contact-link-row__label">GITHUB</span>
                      <ExternalLink size={15} className="hero-contact-link-row__ext" aria-hidden="true" />
                    </a>

                    <a
                      href={`mailto:${contact.email}?subject=Balakumaran%20SS%20-%20Resume%20Request`}
                      className="hero-contact-link-row"
                      aria-label="Request Resume Link via Email"
                    >
                      <ResumeSketchIcon />
                      <span className="hero-contact-link-row__label">RESUME LINK</span>
                      <ExternalLink size={15} className="hero-contact-link-row__ext" aria-hidden="true" />
                    </a>

                    <a
                      href={`mailto:${contact.email}`}
                      className="hero-contact-link-row"
                      aria-label={`Email ${contact.email}`}
                    >
                      <EmailSketchIcon />
                      <span className="hero-contact-link-row__label">EMAIL</span>
                      <ExternalLink size={15} className="hero-contact-link-row__ext" aria-hidden="true" />
                    </a>
                  </div>

                  <PosterFlourish flipped />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Bottom Center: Carved Wooden Scroll Down Sign on Floorboards */}
      <button
        className="scroll-sign hero-scroll-sign"
        type="button"
        onClick={onExplore}
        aria-label="Scroll down to explore Hall of Fame"
      >
        <span>scroll down to explore</span>
        <ArrowDown size={18} className="scroll-sign__arrow" />
      </button>

      {/* Lightbox Modal when clicking the ID Card Photo */}
      {photoOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setPhotoOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Portrait of ${profile.fullName}`}
        >
          <div className="detail-modal hero-photo-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="detail-modal__close"
              onClick={() => setPhotoOpen(false)}
              aria-label="Close portrait preview"
            >
              <X size={20} />
            </button>
            <p className="detail-modal__eyebrow">Identity Badge</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", marginBottom: "18px" }}>
              {profile.fullName}
            </h2>
            <div className="detail-modal__media-container">
              <img
                src={photoSrc}
                alt={profile.fullName}
                className="hero-photo-modal__img"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
