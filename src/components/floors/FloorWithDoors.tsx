"use client";

import React from "react";
import type { ViewId } from "../../types/portfolio";
import { FloorLabel } from "../common/FloorLabel";
import { Door } from "../doors/Door";

export interface FloorWithDoorsProps {
  id: string;
  number: string;
  label: string;
  title: string;
  doors: [Exclude<ViewId, null>, string, string][];
  onOpen: (view: Exclude<ViewId, null>) => void;
  copy?: string;
}

export function FloorWithDoors({
  id,
  number,
  label,
  title,
  doors,
  onOpen,
  copy = "Choose a door. Each one opens into a real part of the archive.",
}: FloorWithDoorsProps) {
  return (
    <section
      className="floor floor--corridor"
      id={id}
      aria-label={`${title} Floor`}
    >
      {/* Floor Eyebrow & Title */}
      <FloorLabel
        eyebrow={`${number} / ${label}`}
        title={title}
        copy={copy}
      />

      {/* Door Grid with Directional Motion Arrows */}
      <div className={`door-grid door-grid--${doors.length}`}>
        {doors.map(([key, name, subtitle], index) => {
          const isRight = index % 2 === 1;
          return (
            <div className="door-slot" key={key}>
              {/* Directional Curved Sketch Arrow */}
              <span
                className={`door-arrow door-arrow--${isRight ? "right" : "left"}`}
                aria-hidden="true"
              >
                {isRight ? "↷" : "↶"}
              </span>

              {/* Wooden Door */}
              <Door
                id={key}
                label={name}
                subtitle={subtitle}
                onOpen={onOpen}
              />
            </div>
          );
        })}
      </div>

      {/* Etched Floor Number */}
      <span className="floor__number" aria-hidden="true">
        {number}
      </span>
    </section>
  );
}
