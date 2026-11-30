"use client";

import React from "react";
import {
  Award,
  BadgeCheck,
  Braces,
  BriefcaseBusiness,
  Code2,
  FolderKanban,
  GraduationCap,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { ViewId } from "../../types/portfolio";

export interface DoorProps {
  id: Exclude<ViewId, null>;
  label: string;
  subtitle: string;
  icon?: React.ReactNode;
  onOpen: (view: Exclude<ViewId, null>) => void;
}

export function Door({ id, label, subtitle, icon, onOpen }: DoorProps) {
  // Primary badge icon based on door view
  const renderDoorIcon = () => {
    if (icon) return icon;
    switch (id) {
      case "education":
        return <GraduationCap size={44} className="door-icon" />;
      case "certifications":
        return <Award size={44} className="door-icon" />;
      case "projects":
        return <Code2 size={44} className="door-icon" />;
      case "internships":
        return <BriefcaseBusiness size={44} className="door-icon" />;
      case "core":
        return <Braces size={44} className="door-icon" />;
      case "ai":
        return <ShieldCheck size={44} className="door-icon" />;
      case "ieee":
        return <Network size={44} className="door-icon" />;
      default:
        return <Award size={44} className="door-icon" />;
    }
  };

  // Sticker hints and decorative badges matching REF-03 / REF-07 / REF-11
  const getDoorStickers = () => {
    switch (id) {
      case "education":
        return (
          <>
            <span className="door__sticker door__sticker--edu-books">📚</span>
            <span className="door__paper-note door__paper-note--pinned">
              <i className="door-tape door-tape--blue" />
              learn & grow
            </span>
          </>
        );
      case "certifications":
        return (
          <>
            <span className="door__sticker door__sticker--cert-ribbon">⭐</span>
            <span className="door__paper-note door__paper-note--pinned">
              <i className="door-tape door-tape--blue" />
              skills verified
            </span>
          </>
        );
      case "projects":
        return (
          <>
            <span className="door__sticker door__sticker--code-pill">&lt;/&gt;</span>
            <span className="door__sticker door__sticker--tech-one">React</span>
            <span className="door__paper-note door__paper-note--pinned">
              <i className="door-tape door-tape--blue" />
              public repo
            </span>
          </>
        );
      case "internships":
        return (
          <>
            <span className="door__sticker door__sticker--briefcase">💼</span>
            <span className="door__paper-note door__paper-note--pinned">
              <i className="door-tape door-tape--blue" />
              industry work
            </span>
          </>
        );
      case "core":
        return (
          <>
            <span className="door__sticker door__sticker--core">Java · Python</span>
            <span className="door__paper-note door__paper-note--pinned">
              <i className="door-tape door-tape--blue" />
              fundamentals
            </span>
          </>
        );
      case "ai":
        return (
          <>
            <span className="door__sticker door__sticker--ai">AI · ML · Cyber</span>
            <span className="door__paper-note door__paper-note--pinned">
              <i className="door-tape door-tape--blue" />
              applied systems
            </span>
          </>
        );
      case "ieee":
        return (
          <>
            <span className="door__sticker door__sticker--ieee-diamond">◆ IEEE</span>
            <span className="door__paper-note door__paper-note--pinned door__paper-note--ieee">
              <i className="door-tape door-tape--blue" />
              KPRIET chapter
            </span>
          </>
        );
    }
  };

  return (
    <div className="door-wrapper">
      {/* Hanging Hand-Lettered Wooden Sign with Suspension Cords */}
      <div className="door-sign-assembly">
        <span className="door-sign-wire door-sign-wire--left" />
        <span className="door-sign-wire door-sign-wire--right" />
        <div className="door__sign">
          <span>{label}</span>
        </div>
      </div>

      {/* Main Panelled Wooden Door */}
      <button
        className={`door door--${id}`}
        data-door-id={id}
        type="button"
        onClick={() => onOpen(id)}
        aria-label={`Open ${label} door`}
        title={`Click to enter ${label} room`}
      >
        {/* Upper Inset Panel with Recessed Wood Bevel */}
        <div className="door-panel door-panel--upper">
          <div className="door__badge">
            {renderDoorIcon()}
          </div>
        </div>

        {/* Lower Inset Panel with Recessed Wood Bevel */}
        <div className="door-panel door-panel--lower">
          {getDoorStickers()}
        </div>

        {/* Tactile Brass Door Knob */}
        <span className="door__knob" title="Door knob" />

        {/* Door Subtitle Caption */}
        <span className="door__caption">{subtitle}</span>
      </button>
    </div>
  );
}
