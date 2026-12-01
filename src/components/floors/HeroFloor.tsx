"use client";

import React, { useState } from "react";
import { ArrowDown, X } from "lucide-react";
import profile from "../../data/profile.json";

export interface HeroFloorProps {
  onExplore: () => void;
}

export function HeroFloor({ onExplore }: HeroFloorProps) {
  const [photoOpen, setPhotoOpen] = useState(false);
  const photoSrc = "/assets/profile/balakumaran-profile-thumb.webp";

  return (
    <section
      className="floor floor--hero floor--hero-gallery"
      id="about-floor"
      aria-label="Landing Room — About Balakumaran S S"
    >
      <div className="hero-room-stage">
        {/* LEFT SIDE: Framed "ABOUT ME SUMMARY" hanging on the sunlit plaster wall */}
        <div className="hero-frame-col">
          <div className="hero-wall-frame-assembly">
            {/* Wall Nail Pin & Triangular Hanging Wire (/\) */}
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
                <circle
                  cx="130"
                  cy="8"
                  r="4.5"
                  fill="#4a433b"
                  stroke="#1f1a14"
                  strokeWidth="1.5"
                />
                <circle cx="128.5" cy="6.5" r="1.4" fill="#ffffff" opacity="0.55" />
              </svg>
            </div>

            {/* Wooden Frame Moulding */}
            <article className="hero-wood-frame" aria-label="About Me Summary">
              <div className="hero-frame-matting">
                <div className="hero-poster-card">
                  {/* Fine ornamental double border with concave corner brackets */}
                  <svg
                    className="hero-poster-border-svg"
                    viewBox="0 0 300 380"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 8 H284 Q284 16 292 16 V364 Q284 364 284 372 H16 Q16 364 8 364 V16 Q16 16 16 8 Z"
                      fill="none"
                      stroke="#6d6458"
                      strokeWidth="1"
                      opacity="0.7"
                    />
                    <path
                      d="M20 12 H280 Q280 20 288 20 V360 Q280 360 280 368 H20 Q20 360 12 360 V20 Q20 20 20 12 Z"
                      fill="none"
                      stroke="#8a7f70"
                      strokeWidth="0.7"
                      opacity="0.55"
                    />
                  </svg>

                  <h2 className="hero-poster__title">
                    ABOUT ME
                    <br />
                    SUMMARY
                  </h2>

                  {/* Top Ornamental Divider */}
                  <svg
                    className="hero-poster__flourish"
                    viewBox="0 0 180 18"
                    aria-hidden="true"
                  >
                    <line x1="6" y1="9" x2="66" y2="9" stroke="#786e61" strokeWidth="1" />
                    <path
                      d="M72 9 C76 4, 82 4, 86 9 C88 12, 92 12, 94 9 C98 4, 104 4, 108 9"
                      fill="none"
                      stroke="#595147"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <circle cx="90" cy="9" r="1.8" fill="#595147" />
                    <line x1="114" y1="9" x2="174" y2="9" stroke="#786e61" strokeWidth="1" />
                  </svg>

                  <p className="hero-poster__summary">{profile.summary}</p>

                  {/* Bottom Ornamental Divider */}
                  <svg
                    className="hero-poster__flourish"
                    viewBox="0 0 180 18"
                    aria-hidden="true"
                  >
                    <line x1="6" y1="9" x2="66" y2="9" stroke="#786e61" strokeWidth="1" />
                    <path
                      d="M72 9 C76 14, 82 14, 86 9 C88 6, 92 6, 94 9 C98 14, 104 14, 108 9"
                      fill="none"
                      stroke="#595147"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <circle cx="90" cy="9" r="1.8" fill="#595147" />
                    <line x1="114" y1="9" x2="174" y2="9" stroke="#786e61" strokeWidth="1" />
                  </svg>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* RIGHT SIDE: Lanyard & Hanging Photo ID Card (Photo + Name Alone) */}
        <div className="hero-lanyard-col">
          <div className="hero-lanyard-assembly">
            {/* Illustrated Lanyard Strap, Secondary Loop & Metal Swivel Clasp */}
            <svg
              className="hero-lanyard-svg"
              viewBox="0 0 150 235"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Back hanging U-loop of lanyard ribbon */}
              <path
                d="M105 0 C108 75, 138 158, 119 186 C107 203, 89 180, 83 148"
                stroke="#2c2925"
                strokeWidth="13"
                strokeLinecap="round"
              />
              <path
                d="M105 0 C108 75, 138 158, 119 186 C107 203, 89 180, 83 148"
                stroke="#9d978f"
                strokeWidth="9.5"
                strokeLinecap="round"
              />
              <path
                d="M108 2 C111 75, 141 158, 122 186"
                stroke="#c7c2ba"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.7"
              />

              {/* Main Lanyard Strap dropping from top edge (centered at x=75) */}
              <path
                d="M67 0 L67 142 L83 142 L83 0 Z"
                fill="#b5afa6"
                stroke="#2c2925"
                strokeWidth="2"
              />
              <line x1="71" y1="0" x2="71" y2="141" stroke="#857f77" strokeWidth="1" />
              <line x1="79" y1="0" x2="79" y2="141" stroke="#dcd6ce" strokeWidth="1.2" />

              {/* Metallic Strap Slider / Crimp */}
              <rect
                x="64"
                y="128"
                width="22"
                height="16"
                rx="2"
                fill="#c9c4bc"
                stroke="#2c2925"
                strokeWidth="2"
              />
              <line x1="67" y1="132" x2="83" y2="132" stroke="#ffffff" strokeWidth="1.4" opacity="0.7" />
              <line x1="67" y1="139" x2="83" y2="139" stroke="#7b756d" strokeWidth="1.2" />

              {/* D-Ring Loop */}
              <path
                d="M68 144 H82 C83 154, 80 161, 75 161 C70 161, 67 154, 68 144 Z"
                fill="#b4aea6"
                stroke="#2c2925"
                strokeWidth="2"
              />
              <path
                d="M71 147 H79 C79 153, 77.5 156.5, 75 156.5 C72.5 156.5, 71 153, 71 147 Z"
                fill="#e8e2d6"
                stroke="#2c2925"
                strokeWidth="1.2"
              />

              {/* Swivel Collar */}
              <rect
                x="70"
                y="160"
                width="10"
                height="9"
                rx="3"
                fill="#d2cdc5"
                stroke="#2c2925"
                strokeWidth="1.8"
              />

              {/* Lobster Claw Clasp Hook passing dead-center into Badge Slot */}
              <path
                d="M75 168 C82 170, 85 178, 83 189 C82 200, 84 210, 81 219 C78 225, 71 225, 68 219 C65 213, 67 204, 72 201 C69 206, 70 215, 74 217 C77 218, 79 211, 78 200 C77 190, 72 183, 69 177 C67 173, 70 168, 75 168 Z"
                fill="#c9c4bc"
                stroke="#2c2925"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
              {/* Thumb Trigger Lever */}
              <path
                d="M69 179 L62 186 L66 189 L71 183 Z"
                fill="#a6a098"
                stroke="#2c2925"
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
              {/* Top Clear PVC Strip with Punch Holes & Center Slot */}
              <div className="hero-id-holder__header" aria-hidden="true">
                <span className="hero-id-holder__hole" />
                <span className="hero-id-holder__slot" />
                <span className="hero-id-holder__hole" />
              </div>

              {/* Inner Printed ID Card — Photo & Name Alone */}
              <div className="hero-id-card">
                <div className="hero-id-card__photo-box">
                  <img
                    src={photoSrc}
                    alt={profile.fullName}
                    className="hero-id-card__photo"
                  />
                </div>
                <h1 className="hero-id-card__name">{profile.fullName}</h1>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Center: Carved Wooden Scroll Down Sign on Floorboards */}
      <button
        className="scroll-sign hero-scroll-sign"
        type="button"
        onClick={onExplore}
        aria-label="Scroll down to explore"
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
