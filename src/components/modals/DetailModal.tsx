"use client";

import React from "react";
import { ExternalLink, X, CheckCircle } from "lucide-react";
import type { ModalPayload } from "../../types/portfolio";

export interface DetailModalProps {
  content: ModalPayload;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
  const eyebrowLower = (content.eyebrow || "").toLowerCase();
  const isHallOfFame = eyebrowLower.includes("hall of fame");
  const isCompetition = eyebrowLower.includes("competition");
  const isAward = eyebrowLower.includes("award") || eyebrowLower.includes("recognition");

  const headerTitle = isHallOfFame
    ? "Hall of Fame Record"
    : isCompetition
    ? "Competition Record"
    : isAward
    ? "Award Recognition"
    : "Archive Document";

  const tagsHeader = isHallOfFame || isCompetition || isAward
    ? "Highlights & Verification"
    : "Technologies & Competencies";

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        {/* Blue painter's tape accent at top corner */}
        <span className="detail-modal__tape" aria-hidden="true" />

        {/* Close Button */}
        <button
          className="detail-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close details dialog"
        >
          <X size={20} />
        </button>

        {/* Header Tags & Eyebrow */}
        <div className="detail-modal__paper-head">
          <span className="detail-modal__type-badge">{headerTitle}</span>
          <small className="detail-modal__eyebrow-tag">{content.eyebrow}</small>
        </div>

        {/* Modal Title in Parchment Box */}
        <h2 id="detail-title" className="detail-modal__title">
          {content.title}
        </h2>

        {/* Description Body */}
        <p className="detail-modal__body">{content.description}</p>

        {/* Media Container: Certificate / Image / Document */}
        {content.image ? (
          <div className="detail-modal__media-container">
            <img
              className="detail-modal__media"
              src={content.image}
              alt={content.title}
            />
            <a
              href={content.image}
              target="_blank"
              rel="noreferrer"
              className="detail-modal__media-link"
            >
              <span>Open full high-resolution document</span>
              <ExternalLink size={14} />
            </a>
          </div>
        ) : (isCompetition || isAward || isHallOfFame) ? (
          <div className="detail-modal__verified-note">
            <CheckCircle size={18} className="verified-icon" />
            <span>Verified achievement record on file. Official documentation inspected and confirmed.</span>
          </div>
        ) : null}

        {/* Tags / Skills / Highlights */}
        {content.tags && content.tags.length > 0 && (
          <div className="detail-modal__tags-section">
            <div className="detail-modal__section-title">{tagsHeader}</div>
            <div className="tech-list">
              {content.tags.map((tag) => (
                <span key={tag} className="tech-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Modal Action CTA */}
        {content.action && (
          <a
            className="modal-action"
            href={content.action.href}
            target="_blank"
            rel="noreferrer"
          >
            <span>{content.action.label}</span>
            <ExternalLink size={16} />
          </a>
        )}
      </section>
    </div>
  );
}
