"use client";

import React from "react";
import { ExternalLink, X } from "lucide-react";
import type { ModalPayload } from "../../types/portfolio";

export interface DetailModalProps {
  content: ModalPayload;
  onClose: () => void;
}

export function DetailModal({ content, onClose }: DetailModalProps) {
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
          <span>project details</span>
          <small>{content.eyebrow}</small>
        </div>

        <h2 id="detail-title">{content.title}</h2>
        <p className="detail-modal__body">{content.description}</p>

        {content.image && (
          <img
            className="detail-modal__media"
            src={content.image}
            alt="Supporting evidence"
          />
        )}

        {content.tags && content.tags.length > 0 && (
          <>
            <div className="detail-modal__section-title">tech stack</div>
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

