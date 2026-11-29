"use client";

import React from "react";
import type { FrameEntry } from "../../types/portfolio";

export interface FramesProps {
  entries: FrameEntry[];
  onOpen: (entry: FrameEntry) => void;
}

const asset = (path: string) => `/${path.replace(/^\//, "")}`;

export function Frames({ entries, onOpen }: FramesProps) {
  return (
    <div className="frames-line">
      {entries.map((entry) => (
        <button
          className="frame"
          type="button"
          key={entry.id}
          onClick={() => onOpen(entry)}
        >
          {entry.asset ? (
            <img src={asset(entry.asset)} alt={entry.name} />
          ) : (
            <div className="frame__thumb">{entry.category}</div>
          )}
          <span className="frame__label">{entry.name}</span>
          <span className="frame__sub">{entry.result}</span>
        </button>
      ))}
    </div>
  );
}

