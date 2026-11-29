"use client";

import React from "react";
import type { ViewId } from "../../types/portfolio";

export interface DoorProps {
  id: Exclude<ViewId, null>;
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  onOpen: (view: Exclude<ViewId, null>) => void;
}

export function Door({ id, label, subtitle, icon, onOpen }: DoorProps) {
  const mark =
    id === "projects"
      ? "</>"
      : id === "internships"
      ? "API"
      : id === "education"
      ? "learn"
      : id === "certifications"
      ? "verified"
      : id === "core"
      ? "code"
      : id === "ai"
      ? "AI"
      : "IEEE";

  return (
    <button
      className={`door door--${id}`}
      type="button"
      onClick={() => onOpen(id)}
      aria-label={`Open ${label}`}
    >
      <span className="door__sign">{label}</span>
      <span className="door__badge">{icon}</span>
      <span className="door__sticker door__sticker--one">{mark}</span>
      <span className="door__sticker door__sticker--two">
        {id === "projects" ? "repo" : id === "internships" ? "work" : "note"}
      </span>
      <span className="door__paper-note">
        {id === "ieee" ? "society / events" : "open archive"}
      </span>
      <span className="door__knob" />
      <span className="door__caption">{subtitle}</span>
    </button>
  );
}
