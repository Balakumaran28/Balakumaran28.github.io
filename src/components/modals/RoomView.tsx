"use client";

import React from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ModalPayload, ViewId } from "../../types/portfolio";
import education from "../../data/education.json";
import certifications from "../../data/certifications.json";
import skills from "../../data/skills.json";
import ieee from "../../data/ieee.json";

export interface RoomViewProps {
  view: Exclude<ViewId, null>;
  onBack: () => void;
  onOpen: (payload: ModalPayload) => void;
}

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

export function RoomView({ view, onBack, onOpen }: RoomViewProps) {
  const heading =
    view === "core"
      ? "Core & languages"
      : view === "ai"
      ? "AI/ML, security & tools"
      : view === "ieee"
      ? "IEEE Education Society"
      : view[0].toUpperCase() + view.slice(1);

  const floorEyebrow =
    view === "education" || view === "certifications"
      ? "FLOOR 01 / ARCHIVE"
      : view === "core" || view === "ai"
      ? "FLOOR 05 / WORKSHOP"
      : "FLOOR 06 / CHAPTER ROOM";

  let entries: {
    title: string;
    meta: string;
    description: string;
    tags?: string[];
    asset?: string | null;
    url?: string | null;
  }[] = [];

  if (view === "education") {
    entries = education.entries.map((entry) => ({
      title: entry.degree,
      meta: entry.institution,
      description: entry.performance
        ? Object.values(entry.performance).join(" / ")
        : "",
      tags: entry.achievements,
      asset: null,
      url: null,
    }));
  }

  if (view === "certifications") {
    entries = certifications.entries.map((entry) => ({
      title: entry.name,
      meta: entry.issuer ?? "Issuer not listed",
      description: entry.classification,
      tags: entry.relevantSkills,
      asset: entry.certificateAsset,
      url: entry.verificationUrl,
    }));
  }

  if (view === "core") {
    entries = skills.categories
      .filter((category) =>
        [
          "programming-languages",
          "java-backend",
          "backend-technologies",
          "core-cs",
        ].includes(category.id)
      )
      .map((category) => ({
        title: category.name,
        meta: "SKILLS CATEGORY",
        description: category.skills.join(" · "),
        tags: category.skills,
      }));
  }

  if (view === "ai") {
    entries = skills.categories
      .filter((category) =>
        [
          "frontend",
          "ai-ml",
          "databases",
          "cybersecurity-networking",
          "tools-platforms",
        ].includes(category.id)
      )
      .map((category) => ({
        title: category.name,
        meta: "SKILLS CATEGORY",
        description: category.skills.join(" · "),
        tags: category.skills,
      }));
  }

  if (view === "ieee") {
    entries = ieee.events.map((event) => ({
      title: event.name,
      meta:
        event.date ??
        event.year?.toString() ??
        "DATE UNRESOLVED",
      description: event.description,
      tags: [
        event.role,
        event.participantCount
          ? `${event.participantCount} participants`
          : "leadership",
      ],
    }));
  }

  return (
    <section className="room-overlay" aria-label={`${heading} detail`}>
      {/* Return to Hallway Button (Top-Left, matching Balcony style) */}
      <button
        className="room-back-btn"
        type="button"
        onClick={onBack}
        aria-label="Return to hallway corridor"
      >
        <ArrowLeft size={20} />
        <span>Return to Hallway</span>
      </button>

      {/* Main Parchment Folder Sheet */}
      <div className="room-sheet">
        {/* Blue painter's tape accent at top center */}
        <span className="room-sheet__tape" aria-hidden="true" />

        {/* Room Header Area */}
        <div className="room-sheet__head">
          <p className="room-sheet__eyebrow">{floorEyebrow}</p>
          <h2 className="room-sheet__title">{heading}</h2>
        </div>

        {/* Entries Grid */}
        <div className="room-grid">
          {entries.map((entry, index) => (
            <article className="room-entry" key={`${entry.title}-${index}`}>
              <div className="room-entry__header">
                <span className="room-entry__meta">{entry.meta}</span>
              </div>
              <h3 className="room-entry__title">{entry.title}</h3>
              <p className="room-entry__desc">{entry.description}</p>
              {entry.tags && entry.tags.length > 0 && (
                <div className="room-entry__tags">
                  {entry.tags.slice(0, 6).map((tag) => (
                    <span key={tag} className="room-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {(entry.asset || entry.url) && (
                <button
                  className="room-entry__action"
                  type="button"
                  onClick={() =>
                    onOpen({
                      title: entry.title,
                      eyebrow: entry.meta,
                      description: entry.description,
                      tags: entry.tags ?? [],
                      image: entry.asset ? asset(entry.asset) : null,
                      action: entry.url
                        ? {
                            label: "Verify credential online",
                            href: entry.url,
                          }
                        : entry.asset
                        ? {
                            label: "Open full certificate",
                            href: asset(entry.asset),
                          }
                        : undefined,
                    })
                  }
                >
                  <span>{entry.asset ? "View Evidence Document" : "Verify Credential"}</span>
                  <ArrowUpRight size={15} />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
