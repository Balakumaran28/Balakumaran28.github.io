"use client";

import React from "react";

export type PlaceholderKind =
  | "campus-innovation"
  | "ieee-xtreme-20"
  | "ieee-xtreme-19"
  | "smart-india-hackathon"
  | "ai-healthx"
  | "default";

export function getPlaceholderKind(id: string): PlaceholderKind {
  if (id.includes("campus-innovation")) return "campus-innovation";
  if (id.includes("ieee-xtreme-20")) return "ieee-xtreme-20";
  if (id.includes("ieee-xtreme-19")) return "ieee-xtreme-19";
  if (id.includes("smart-india-hackathon")) return "smart-india-hackathon";
  if (id.includes("ai-healthx")) return "ai-healthx";
  return "default";
}

interface FramePlaceholderProps {
  id: string;
  name: string;
  result: string;
  category: string;
}

export function FramePlaceholder({ id, name, result, category }: FramePlaceholderProps) {
  const kind = getPlaceholderKind(id);

  switch (kind) {
    case "campus-innovation":
      return (
        <div className="sketch-placeholder sketch-placeholder--gold">
          <svg viewBox="0 0 120 120" className="placeholder-svg" aria-hidden="true">
            {/* Hand-drawn Trophy */}
            <path
              d="M38 30 H82 V58 C82 72 68 84 60 84 C52 84 38 72 38 58 Z"
              fill="#F9E8B2"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Trophy Handles */}
            <path
              d="M38 36 C24 36 20 54 38 60"
              fill="none"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M82 36 C96 36 100 54 82 60"
              fill="none"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Trophy Stem & Base */}
            <path
              d="M60 84 V98 M44 98 H76 M40 106 H80"
              fill="none"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Spark / Lightbulb inside */}
            <circle cx="60" cy="50" r="12" fill="#FFE58F" stroke="#222222" strokeWidth="1.8" />
            <path d="M56 47 L60 41 L64 47 L60 55 Z" fill="#E28743" />
            {/* Spark rays */}
            <line x1="60" y1="20" x2="60" y2="26" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
            <line x1="42" y1="24" x2="47" y2="28" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
            <line x1="78" y1="24" x2="73" y2="28" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="placeholder-badge-text">
            <strong>WINNER & LEAD</strong>
            <span>10K Seed Grant</span>
          </div>
        </div>
      );

    case "ieee-xtreme-20":
      return (
        <div className="sketch-placeholder sketch-placeholder--ieee">
          <svg viewBox="0 0 120 120" className="placeholder-svg" aria-hidden="true">
            {/* IEEE Diamond */}
            <polygon
              points="60,18 96,60 60,102 24,60"
              fill="#E1F0FA"
              stroke="#006699"
              strokeWidth="2.5"
            />
            {/* Globe Lat/Long lines */}
            <circle cx="60" cy="60" r="24" fill="none" stroke="#006699" strokeWidth="1.8" strokeDasharray="3 2" />
            <ellipse cx="60" cy="60" rx="12" ry="24" fill="none" stroke="#006699" strokeWidth="1.5" />
            <line x1="36" y1="60" x2="84" y2="60" stroke="#006699" strokeWidth="1.5" />
            {/* Laurel sprigs */}
            <path d="M28 85 C32 94 45 104 60 106" fill="none" stroke="#222222" strokeWidth="2" />
            <path d="M92 85 C88 94 75 104 60 106" fill="none" stroke="#222222" strokeWidth="2" />
          </svg>
          <div className="placeholder-badge-text placeholder-badge-text--ieee">
            <strong>GLOBAL RANK 372</strong>
            <span>Among 8,683 Teams</span>
          </div>
        </div>
      );

    case "ieee-xtreme-19":
      return (
        <div className="sketch-placeholder sketch-placeholder--ieee-subtle">
          <svg viewBox="0 0 120 120" className="placeholder-svg" aria-hidden="true">
            {/* IEEE Diamond */}
            <polygon
              points="60,22 92,60 60,98 28,60"
              fill="#F4F9FD"
              stroke="#006699"
              strokeWidth="2.2"
            />
            {/* Code Braces */}
            <path
              d="M50 46 C45 46 44 54 41 57 C44 60 45 68 50 68"
              fill="none"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M70 46 C75 46 76 54 79 57 C76 60 75 68 70 68"
              fill="none"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line x1="56" y1="66" x2="64" y2="48" stroke="#006699" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="placeholder-badge-text placeholder-badge-text--ieee">
            <strong>IEEE XTREME 19.0</strong>
            <span>Programming Competitor</span>
          </div>
        </div>
      );

    case "smart-india-hackathon":
      return (
        <div className="sketch-placeholder sketch-placeholder--orange">
          <svg viewBox="0 0 120 120" className="placeholder-svg" aria-hidden="true">
            {/* Laptop Base */}
            <path
              d="M32 38 H88 V76 H32 Z"
              fill="#FAF5EE"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Screen border */}
            <rect x="38" y="44" width="44" height="26" fill="#FFFDF8" stroke="#222222" strokeWidth="1.5" />
            {/* Terminal prompt inside screen */}
            <path d="M42 52 L47 57 L42 62" fill="none" stroke="#D35400" strokeWidth="2" strokeLinecap="round" />
            <line x1="50" y1="62" x2="58" y2="62" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
            {/* Laptop keyboard body */}
            <path
              d="M20 78 L26 88 H94 L100 78 Z"
              fill="#EADBC8"
              stroke="#222222"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="48" y1="83" x2="72" y2="83" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="placeholder-badge-text">
            <strong>SMART INDIA HACKATHON</strong>
            <span>College Finalist</span>
          </div>
        </div>
      );

    case "ai-healthx":
      return (
        <div className="sketch-placeholder sketch-placeholder--teal">
          <svg viewBox="0 0 120 120" className="placeholder-svg" aria-hidden="true">
            {/* Neural Brain / Shield */}
            <path
              d="M60 22 C78 22 92 36 92 56 C92 78 60 98 60 98 C60 98 28 78 28 56 C28 36 42 22 60 22 Z"
              fill="#EBF8F7"
              stroke="#0A6C74"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Neural Nodes */}
            <circle cx="60" cy="42" r="5" fill="#0A6C74" />
            <circle cx="46" cy="58" r="4.5" fill="#0A6C74" />
            <circle cx="74" cy="58" r="4.5" fill="#0A6C74" />
            <circle cx="60" cy="74" r="5" fill="#0A6C74" />
            {/* Node Connections */}
            <line x1="60" y1="42" x2="46" y2="58" stroke="#0A6C74" strokeWidth="1.8" />
            <line x1="60" y1="42" x2="74" y2="58" stroke="#0A6C74" strokeWidth="1.8" />
            <line x1="46" y1="58" x2="60" y2="74" stroke="#0A6C74" strokeWidth="1.8" />
            <line x1="74" y1="58" x2="60" y2="74" stroke="#0A6C74" strokeWidth="1.8" />
            <line x1="46" y1="58" x2="74" y2="58" stroke="#0A6C74" strokeWidth="1.2" strokeDasharray="2 2" />
          </svg>
          <div className="placeholder-badge-text placeholder-badge-text--teal">
            <strong>AI HEALTHX</strong>
            <span>Hackathon Finalist</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="sketch-placeholder sketch-placeholder--neutral">
          <svg viewBox="0 0 120 120" className="placeholder-svg" aria-hidden="true">
            <rect x="30" y="25" width="60" height="70" rx="3" fill="#FAF5EE" stroke="#222222" strokeWidth="2.5" />
            <line x1="40" y1="40" x2="80" y2="40" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="52" x2="80" y2="52" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="64" x2="68" y2="64" stroke="#222222" strokeWidth="2" strokeLinecap="round" />
            <circle cx="72" cy="76" r="10" fill="#F2D37E" stroke="#222222" strokeWidth="2" />
          </svg>
          <div className="placeholder-badge-text">
            <strong>{name}</strong>
            <span>{category}</span>
          </div>
        </div>
      );
  }
}
