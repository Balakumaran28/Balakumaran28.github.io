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

  let entries: {
    title: string;
    meta: string;
    description: string;
    tags?: string[];
    asset?: string | null;
  }[] = [];

  if (view === "education") {
    entries = education.entries.map((entry) => ({
      title: entry.degree,
      meta: entry.institution,
      description: entry.performance
        ? Object.values(entry.performance).join(" / ")
        : "",
      tags: entry.achievements,
    }));
  }

  if (view === "certifications") {
    entries = certifications.entries.map((entry) => ({
      title: entry.name,
      meta: entry.issuer ?? "Issuer not listed",
      description: entry.classification,
      tags: entry.relevantSkills,
      asset: entry.certificateAsset,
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
        meta: "skills",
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
        meta: "skills",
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
        "date unresolved",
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
      <button
        className="back-button room-close"
        type="button"
        onClick={onBack}
        aria-label="Return to hallway"
      >
        <ArrowLeft size={22} />
      </button>
      <div className="room-sheet">
        <p className="detail-modal__eyebrow">a room in the hallway</p>
        <h2>{heading}</h2>
        <div className="room-grid">
          {entries.map((entry, index) => (
            <article className="room-entry" key={`${entry.title}-${index}`}>
              <span className="room-entry__meta">{entry.meta}</span>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              {entry.tags && (
                <ul>
                  {entry.tags.slice(0, 5).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
              {entry.asset && (
                <button
                  className="under-link"
                  type="button"
                  onClick={() =>
                    onOpen({
                      title: entry.title,
                      eyebrow: entry.meta,
                      description: entry.description,
                      tags: entry.tags ?? [],
                      image: entry.asset ? asset(entry.asset) : null,
                    })
                  }
                >
                  view evidence <ArrowUpRight size={14} />
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

