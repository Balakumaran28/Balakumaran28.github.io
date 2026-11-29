"use client";

import React from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";
import type { ModalPayload, PaperItem, RepoFetchStatus } from "../../types/portfolio";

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
}

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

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
}: BalconyProps) {
  const handlePaper = (paper: PaperItem) => {
    if (selected === paper.id) onOpen(paper.payload);
    else onSelect(paper.id);
  };

  return (
    <section className="balcony" aria-label={`${title} balcony`}>
      <button
        className="back-button"
        type="button"
        onClick={onBack}
        aria-label="Return to hallway"
      >
        <ArrowLeft size={22} />
      </button>

      {/* Cloud & Skyline Elements */}
      <div className="cloud cloud--one" />
      <div className="cloud cloud--two" />
      <div className="cloud cloud--three" />
      <div className="skyline" />
      <div className="balcony-rail" />

      {/* Balcony Header */}
      <div className="balcony__title">
        <p>{subtitle}</p>
        <h2>{title}</h2>
      </div>

      {/* Status Indicators */}
      {status === "loading" && (
        <div className="balcony__note">checking the GitHub shelves…</div>
      )}
      {status === "error" && (
        <div className="balcony__note">
          {error}{" "}
          <button type="button" className="under-link" onClick={onRetry}>
            <RefreshCw size={14} /> retry
          </button>
        </div>
      )}
      {status === "ready" && papers.length === 0 && (
        <div className="balcony__note">No public papers found yet.</div>
      )}

      {/* Clothesline of Papers */}
      {status === "ready" && papers.length > 0 && (
        <div className="clothesline">
          {papers.map((paper, index) => (
            <button
              className={`paper ${
                selected === paper.id ? "paper--selected" : ""
              }`}
              aria-pressed={selected === paper.id}
              style={{ "--tilt": `${index % 2 ? 2 : -1}deg` } as React.CSSProperties}
              type="button"
              key={paper.id}
              onClick={() => handlePaper(paper)}
            >
              <div className="paper__thumb">
                {paper.image ? (
                  <img src={asset(paper.image)} alt={paper.title} />
                ) : (
                  <span className="paper__placeholder">
                    <i />
                    <i />
                    <i />
                    <b>
                      {paper.kind === "project" ? "code sketch" : "archive note"}
                    </b>
                  </span>
                )}
              </div>
              <span className="paper__label">{paper.kind}</span>
              <h3>{paper.title}</h3>
              <span className="paper__hint">
                {selected === paper.id ? "click again to open" : "tap to preview"}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Footer Instruction Note */}
      <div className="balcony__note">
        {status === "ready" && papers.length > 0
          ? "select a paper, then open its note"
          : "the balcony is still being pinned"}
      </div>
    </section>
  );
}

