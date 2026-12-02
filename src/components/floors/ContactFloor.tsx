"use client";

import React from "react";
import { Mail, MapPin, FileText, ExternalLink, ArrowUp } from "lucide-react";
import profile from "../../data/profile.json";
import contact from "../../data/contact.json";

export function ContactFloor() {
  const handleScrollToTop = () => {
    const hero = document.getElementById("hero-floor");
    if (hero) {
      hero.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="floor floor--corridor floor--contact" id="contact-floor">
      {/* Floor Watermark */}
      <span className="floor__number">07</span>

      {/* Tilted Carved Wooden Sign Suspended by Wires */}
      <div className="contact-sign-assembly">
        <div className="contact-sign-wire contact-sign-wire--left">
          <span className="wire-nail" aria-hidden="true" />
        </div>
        <div className="contact-sign-wire contact-sign-wire--right">
          <span className="wire-nail" aria-hidden="true" />
        </div>

        <div className="contact-wood-sign">
          <span className="sign-screw sign-screw--tl" aria-hidden="true" />
          <span className="sign-screw sign-screw--tr" aria-hidden="true" />
          <span className="sign-screw sign-screw--bl" aria-hidden="true" />
          <span className="sign-screw sign-screw--br" aria-hidden="true" />

          <span className="contact-sign-eyebrow">07 / LEAVE A NOTE</span>
          <h2 className="contact-sign-title">CONTACT ME</h2>
        </div>

        <p className="contact-sign-subtitle">
          For collaborations, technical inquiries, research ideas, or simply a conversation.
        </p>
      </div>

      {/* Sagging Wire with Clothespin-Pinned Contact Cards */}
      <div className="contact-cable-container">
        {/* Sagging Cable Wire across the floor */}
        <div className="contact-cable-wire" aria-hidden="true">
          <span className="cable-anchor cable-anchor--left" />
          <span className="cable-anchor cable-anchor--right" />
        </div>

        <div className="contact-cards-grid">
          {/* Card 1: Email */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email || "balakumaranss28@gmail.com")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card contact-card--email contact-card--tilt-1"
            aria-label={`Send email to ${contact.email}`}
          >
            <div className="contact-clothespin" aria-hidden="true">
              <span className="clothespin-spring" />
            </div>
            <div className="contact-card__tape" aria-hidden="true" />
            <div className="contact-card__icon-badge">
              <Mail size={24} />
            </div>
            <div className="contact-card__content">
              <span className="contact-card__category">DIRECT EMAIL</span>
              <h3 className="contact-card__title">Email Note</h3>
              <p className="contact-card__value">{contact.email}</p>
              <span className="contact-card__action">
                Write a note <ExternalLink size={12} />
              </span>
            </div>
          </a>

          {/* Card 2: LinkedIn */}
          <a
            href={contact.linkedin || profile.socialLinks[0].url}
            target="_blank"
            rel="noreferrer"
            className="contact-card contact-card--linkedin contact-card--tilt-2"
            aria-label="Visit Balakumaran S S LinkedIn profile (opens in new tab)"
          >
            <div className="contact-clothespin" aria-hidden="true">
              <span className="clothespin-spring" />
            </div>
            <div className="contact-card__tape" aria-hidden="true" />
            <div className="contact-card__icon-badge contact-card__icon-badge--linkedin">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <div className="contact-card__content">
              <span className="contact-card__category">PROFESSIONAL</span>
              <h3 className="contact-card__title">LinkedIn</h3>
              <p className="contact-card__value">/in/balakumaranss</p>
              <span className="contact-card__action">
                Connect &amp; network <ExternalLink size={12} />
              </span>
            </div>
          </a>

          {/* Card 3: GitHub */}
          <a
            href={contact.github || profile.socialLinks[1].url}
            target="_blank"
            rel="noreferrer"
            className="contact-card contact-card--github contact-card--tilt-3"
            aria-label="Visit Balakumaran28 GitHub repositories (opens in new tab)"
          >
            <div className="contact-clothespin" aria-hidden="true">
              <span className="clothespin-spring" />
            </div>
            <div className="contact-card__tape" aria-hidden="true" />
            <div className="contact-card__icon-badge contact-card__icon-badge--github">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </div>
            <div className="contact-card__content">
              <span className="contact-card__category">OPEN SOURCE</span>
              <h3 className="contact-card__title">GitHub</h3>
              <p className="contact-card__value">@Balakumaran28</p>
              <span className="contact-card__action">
                Explore repos <ExternalLink size={12} />
              </span>
            </div>
          </a>

          {/* Card 4: Location & Institution */}
          <div className="contact-card contact-card--location contact-card--tilt-4">
            <div className="contact-clothespin" aria-hidden="true">
              <span className="clothespin-spring" />
            </div>
            <div className="contact-card__tape" aria-hidden="true" />
            <div className="contact-card__icon-badge">
              <MapPin size={24} />
            </div>
            <div className="contact-card__content">
              <span className="contact-card__category">HEADQUARTERS</span>
              <h3 className="contact-card__title">Location</h3>
              <p className="contact-card__value">Coimbatore, India</p>
              <span className="contact-card__action contact-card__action--static">
                KPR Institute of Engg &amp; Tech
              </span>
            </div>
          </div>

          {/* Card 5: Resume / CV Request */}
          <a
            href={contact.resume || "https://drive.google.com/file/d/1RHY17NqrRzB0OEfmBUaQen9CJtPJ7EMo/view?usp=sharing"}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card contact-card--resume contact-card--tilt-5"
            aria-label="Open Resume/CV on Google Drive"
          >
            <div className="contact-clothespin" aria-hidden="true">
              <span className="clothespin-spring" />
            </div>
            <div className="contact-card__tape" aria-hidden="true" />
            <div className="contact-card__icon-badge">
              <FileText size={24} />
            </div>
            <div className="contact-card__content">
              <span className="contact-card__category">CREDENTIALS</span>
              <h3 className="contact-card__title">Resume / CV</h3>
              <p className="contact-card__value">Balakumaran S S</p>
              <span className="contact-card__action">
                Request via email <ExternalLink size={12} />
              </span>
            </div>
          </a>
        </div>
      </div>

      {/* Carved Wooden Footer Plaque */}
      <footer className="footer-plaque-container">
        <div className="wooden-footer-plaque">
          <span className="plaque-screw plaque-screw--tl" aria-hidden="true" />
          <span className="plaque-screw plaque-screw--tr" aria-hidden="true" />
          <span className="plaque-screw plaque-screw--bl" aria-hidden="true" />
          <span className="plaque-screw plaque-screw--br" aria-hidden="true" />

          <div className="plaque-content">
            <div className="plaque-brand">
              <span className="plaque-title">BALAKUMARAN S S</span>
              <span className="plaque-year">— 2026 —</span>
              <span className="plaque-subtitle">GRAPHITE SKETCHBOOK PORTFOLIO</span>
            </div>
            <p className="plaque-desc">
              Crafted with Next.js, TypeScript &amp; authentic hand-drawn architectural illustrations.
            </p>
            <div className="plaque-meta">
              <span>KPR Institute of Engineering and Technology</span>
              <span className="plaque-dot">•</span>
              <span>B.E. Computer Science and Engineering (2022–2026)</span>
            </div>
          </div>
        </div>

        {/* Tactile Return to Top Button */}
        <button
          type="button"
          className="return-to-top-btn"
          onClick={handleScrollToTop}
          aria-label="Return to landing room at top of sketchbook"
        >
          <ArrowUp size={16} className="return-arrow-icon" aria-hidden="true" />
          <span className="return-text">RETURN TO TOP</span>
        </button>
      </footer>
    </section>
  );
}
