"use client";

import React from "react";
import { Trophy, X, Award, CheckCircle, ExternalLink } from "lucide-react";

export interface TrophyModalProps {
  onClose: () => void;
  onJumpToAwards: () => void;
}

export function TrophyModal({ onClose, onJumpToAwards }: TrophyModalProps) {
  const achievements = [
    {
      id: "ground",
      icon: "🏛️",
      title: "Ground Floor Navigator",
      desc: "Discovered Balakumaran's sketch portrait, bio card & engineering credentials.",
      unlocked: true,
    },
    {
      id: "doors",
      icon: "🚪",
      title: "Corridor Passage",
      desc: "Explored academic, certification, and IEEE chapter rooms across hallway floors.",
      unlocked: true,
    },
    {
      id: "hof",
      icon: "🏆",
      title: "Hall of Fame Scout",
      desc: "Inspected tournament victories, hackathon championships, and seed grants.",
      unlocked: true,
    },
    {
      id: "repos",
      icon: "📂",
      title: "Open Source Sleuth",
      desc: "Browsed live GitHub repositories on the illustrated balcony clothesline.",
      unlocked: true,
    },
  ];

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="detail-modal trophy-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="trophy-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <span className="detail-modal__tape" aria-hidden="true" />

        <button
          className="detail-modal__close"
          type="button"
          onClick={onClose}
          aria-label="Close achievements dialog"
        >
          <X size={20} />
        </button>

        <div className="trophy-modal__head">
          <div className="trophy-icon-wrapper" aria-hidden="true">
            <Trophy size={42} className="trophy-gold-icon" />
          </div>
          <span className="trophy-modal__eyebrow">PORTFOLIO ACHIEVEMENTS</span>
          <h2 id="trophy-title" className="trophy-modal__title">
            SKETCHBOOK DISCOVERIES
          </h2>
          <p className="trophy-modal__subtitle">
            Exploration milestones unlocked across Balakumaran S S&apos;s architectural portfolio.
          </p>
        </div>

        <div className="trophy-grid">
          {achievements.map((item) => (
            <div key={item.id} className="trophy-card">
              <span className="trophy-card__icon" aria-hidden="true">
                {item.icon}
              </span>
              <div className="trophy-card__content">
                <div className="trophy-card__title-row">
                  <h3 className="trophy-card__title">{item.title}</h3>
                  <span className="trophy-card__badge">
                    <CheckCircle size={14} /> UNLOCKED
                  </span>
                </div>
                <p className="trophy-card__desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="trophy-modal__footer">
          <button
            type="button"
            className="modal-action trophy-jump-btn"
            onClick={onJumpToAwards}
          >
            <span>Visit Hall of Fame Gallery</span>
            <ExternalLink size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
