"use client";

import React from "react";
import { ArrowLeft, RefreshCw, ZoomIn } from "lucide-react";
import type { ModalPayload, PaperItem, RepoFetchStatus } from "../../types/portfolio";

export interface CategoryTab {
  id: string;
  label: string;
  count: number;
}

export interface BalconyProps {
  title: string;
  subtitle: string;
  papers: PaperItem[];
  selected: string | null;
  onSelect: (id: string) => void;
  onOpen: (payload: ModalPayload) => void;
  onBack: () => void;
  status: RepoFetchStatus;
  error: string;
  onRetry: () => void;
  categories?: CategoryTab[];
  activeCategory?: string;
  onSelectCategory?: (id: string) => void;
  onRefresh?: () => void;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
}

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

const TILT_ANGLES = [
  "-1.5deg",
  "1.8deg",
  "-1.2deg",
  "2deg",
  "-1.8deg",
  "1.4deg",
  "-2.2deg",
  "1.6deg",
  "-1deg",
  "2.2deg",
];

export function Balcony({
  title,
  subtitle,
  papers,
  selected,
  onSelect,
  onOpen,
  onBack,
  status,
  error,
  onRetry,
  categories,
  activeCategory = "all",
  onSelectCategory,
  onRefresh,
  page = 1,
  totalPages = 1,
  onPageChange,
}: BalconyProps) {
  const handlePaper = (paper: PaperItem) => {
    if (selected === paper.id) {
      onOpen(paper.payload);
    } else {
      onSelect(paper.id);
    }
  };

  return (
    <section className="balcony" aria-label={`${title} balcony`}>
      {/* Return to Hallway Back Button */}
      <button
        className="balcony-back-btn"
        type="button"
        onClick={onBack}
        aria-label="Return to hallway corridor"
      >
        <ArrowLeft size={20} />
        <span>Return to Hallway</span>
      </button>

      {/* Hanging Wooden Sign: PROJECTS or INTERNSHIPS */}
      <div className="balcony-sign-assembly">
        <div className="balcony__sign">
          <p className="balcony-sign-sub">{subtitle}</p>
          <h2 className="balcony-sign-title">{title}</h2>
        </div>
      </div>

      {/* Category Filter Tabs & GitHub Sync Action (Phase 7) */}
      {categories && categories.length > 0 && (
        <div className="balcony-filter-bar">
          <div className="filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-tab ${
                  activeCategory === cat.id ? "filter-tab--active" : ""
                }`}
                onClick={() => onSelectCategory && onSelectCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="filter-count">({cat.count})</span>
              </button>
            ))}
          </div>

          {onRefresh && (
            <button
              type="button"
              className="balcony-refresh-btn"
              onClick={onRefresh}
              title="Fetch fresh data from GitHub"
              aria-label="Synchronize with GitHub"
            >
              <RefreshCw
                size={13}
                className={status === "loading" ? "spin-icon" : ""}
              />
              <span>Sync GitHub</span>
            </button>
          )}
        </div>
      )}

      {/* Status Notifications */}
      {status === "loading" && (
        <div className="balcony-status-badge">
          <RefreshCw size={16} className="spin-icon" />
          <span>Fetching public repositories from GitHub…</span>
        </div>
      )}
      {status === "error" && (
        <div className="balcony-status-badge balcony-status-badge--error">
          <span>{error}</span>
          <button type="button" className="balcony-retry-btn" onClick={onRetry}>
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      )}
      {status === "ready" && papers.length === 0 && (
        <div className="balcony-status-badge">
          No records found in this category. Try selecting another filter.
        </div>
      )}

      {/* Sagging Clothesline Cable & Pinned Papers */}
      {status === "ready" && papers.length > 0 && (
        <div className="balcony-clothesline-container">
          {/* Authentic Spring-Physics SVG Clothesline Wire from Reference Code */}
          <div className="balcony-clothesline-svg-wrap" aria-hidden="true">
            <svg
              className="balcony-svg-clothesline"
              viewBox="0 0 1200 176.8"
              preserveAspectRatio="none"
            >
              <path
                className="svg--clothesline"
                fill="none"
                stroke="#4d4d4d"
                strokeWidth="4"
                strokeMiterlimit="10"
                d="M0.8,1.9c0,0,583.5,238.9,1280,0"
              />
            </svg>
          </div>

          <div className="clothesline">
            {papers.map((paper, index) => {
              const isSelected = selected === paper.id;
              const tilt = TILT_ANGLES[index % TILT_ANGLES.length];

              return (
                <div
                  key={paper.id}
                  className={`paper-peg-assembly ${
                    isSelected ? "is-selected" : ""
                  }`}
                  style={{ "--tilt": tilt } as React.CSSProperties}
                >
                  {/* Two-Pronged Wooden Clothespin Peg */}
                  <div className="paper-clothespin" aria-hidden="true">
                    <span className="pin-prong pin-prong--left" />
                    <span className="pin-spring" />
                    <span className="pin-prong pin-prong--right" />
                  </div>

                  {/* Interactive Hanging Paper Sheet Button */}
                  <button
                    className={`paper ${isSelected ? "paper--selected" : ""}`}
                    aria-pressed={isSelected}
                    type="button"
                    onClick={() => handlePaper(paper)}
                    aria-label={`${paper.title}: ${paper.subtitle}. ${
                      isSelected
                        ? "Click again to inspect full details"
                        : "Click to preview in color"
                    }`}
                  >
                    {/* Paper Thumbnail / Sketch Illustration */}
                    <div className="paper__thumb">
                      {paper.image ? (
                        <img
                          src={asset(paper.image)}
                          alt={paper.title}
                          className={`paper-img ${
                            isSelected ? "paper-img--color" : "paper-img--sketch"
                          }`}
                        />
                      ) : (
                        <div
                          className={`paper-diagram ${
                            isSelected ? "paper-diagram--active" : ""
                          }`}
                        >
                          <div className="diagram-sketch-lines">
                            <span className="line line--1" />
                            <span className="line line--2" />
                            <span className="line line--3" />
                          </div>
                          <strong className="diagram-tag">
                            {paper.subtitle ||
                              (paper.kind === "project"
                                ? "SOURCE CODE"
                                : "FIELD WORK")}
                          </strong>
                        </div>
                      )}

                      {/* Click to Inspect Overlay Cue */}
                      {isSelected && (
                        <div className="paper-inspect-overlay">
                          <ZoomIn size={20} />
                          <span>Click to Inspect</span>
                        </div>
                      )}
                    </div>

                    {/* Paper Label & Title */}
                    <div className="paper-meta">
                      <span className="paper__kind-badge">{paper.kind}</span>
                      <h3 className="paper__heading">{paper.title}</h3>
                      <p className="paper__desc">{paper.description}</p>
                    </div>

                    {/* Paper Footer Hint */}
                    <div className="paper-footer-hint">
                      {isSelected ? (
                        <span className="hint-active">Open Note ↗</span>
                      ) : (
                        <span className="hint-idle">Tap to Preview</span>
                      )}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Wire Pagination Controls (Phase 7) */}
          {totalPages > 1 && (
            <div className="clothesline-pagination">
              <button
                type="button"
                className="wire-page-btn"
                disabled={page <= 1}
                onClick={() => onPageChange && onPageChange(page - 1)}
                aria-label="View previous wire line"
              >
                ← Previous Wire
              </button>
              <span className="wire-page-indicator">
                Wire {page} of {totalPages}
              </span>
              <button
                type="button"
                className="wire-page-btn"
                disabled={page >= totalPages}
                onClick={() => onPageChange && onPageChange(page + 1)}
                aria-label="View next wire line"
              >
                Next Wire →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Bottom Carved Wooden Plaque Note */}
      <div className="balcony__plaque-footer" aria-hidden="true">
        <span>
          {title === "Projects"
            ? "MY PROJECTS — Select a paper to view color preview, click again to inspect details"
            : `${title.toUpperCase()} — Select a paper to preview, click again to inspect details`}
        </span>
      </div>
    </section>
  );
}
