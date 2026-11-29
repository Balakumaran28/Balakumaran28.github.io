"use client";

import React from "react";
import { ExternalLink, X, Award, CheckCircle } from "lucide-react";
import type { ModalPayload } from "../../types/portfolio";

export interface DetailModalProps {
  content: ModalPayload;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
  const isHallOfFame = content.eyebrow.toLowerCase().includes("hall of fame");
  const isCompetition = content.eyebrow.toLowerCase().includes("competition");
  const isAward = content.eyebrow.toLowerCase().includes("award") || content.eyebrow.toLowerCase().includes("recognition");

  const headerTitle = isHallOfFame
    ? "hall of fame record"
    : isCompetition
    ? "competition record"
    : isAward
    ? "award recognition"
    : "project details";

  const tagsHeader = isHallOfFame || isCompetition || isAward
    ? "highlights & verification"
    : "tech stack";

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="detail-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close details"
        >
          <X size={20} />
        </button>

        <div className="detail-modal__paper-head">
          <span>{headerTitle}</span>
          <small>{content.eyebrow}</small>
        </div>

        <h2 id="detail-title">{content.title}</h2>
        <p className="detail-modal__body">{content.description}</p>

        {content.image ? (
          <div className="detail-modal__media-container">
            <img
              className="detail-modal__media"
              src={content.image}
              alt="Supporting evidence"
            />
            <a
              href={content.image}
              target="_blank"
              rel="noreferrer"
              className="detail-modal__media-link"
            >
              Open full document <ExternalLink size={14} />
            </a>
          </div>
        ) : (isCompetition || isAward) ? (
          <div className="detail-modal__verified-note">
            <CheckCircle size={18} className="verified-icon" />
            <span>Verified competition record on file. No external certificate image required.</span>
          </div>
        ) : null}

        {content.tags && content.tags.length > 0 && (
          <>
            <div className="detail-modal__section-title">{tagsHeader}</div>
            <div className="tech-list">
              {content.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </>
        )}

        {content.action && (
          <a
            className="modal-action"
            href={content.action.href}
            target="_blank"
            rel="noreferrer"
          >
            {content.action.label} <ExternalLink size={16} />
          </a>
        )}
      </section>
    </div>
  );
}
