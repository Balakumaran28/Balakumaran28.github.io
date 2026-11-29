"use client";

import React from "react";
import {
  Award,
  BadgeCheck,
  Braces,
  BriefcaseBusiness,
  FolderKanban,
  GraduationCap,
  Network,
  ShieldCheck,
} from "lucide-react";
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
}

const ICON_MAP: Record<Exclude<ViewId, null>, React.ComponentType<{ size?: number }>> = {
  education: GraduationCap,
  certifications: BadgeCheck,
  projects: FolderKanban,
  internships: BriefcaseBusiness,
  core: Braces,
  ai: ShieldCheck,
  ieee: Network,
};

export function FloorWithDoors({
  id,
  number,
  label,
  title,
  doors,
  onOpen,
}: FloorWithDoorsProps) {
  return (
    <section className="floor" id={id}>
      <FloorLabel
        eyebrow={`${number} / ${label}`}
        title={title}
        copy="Choose a door. Each one opens into a real part of the archive."
      />
      <div className="door-grid">
        {doors.map(([key, name, subtitle], index) => {
          const IconComp = ICON_MAP[key] ?? Award;
          return (
            <div className="door-slot" key={key}>
              <span
                className={`door-arrow door-arrow--${
                  index ? "right" : "left"
                }`}
              >
                ↝
              </span>
              <Door
                id={key}
                label={name}
                subtitle={subtitle}
                icon={<IconComp size={44} />}
                onOpen={onOpen}
              />
            </div>
          );
        })}
      </div>
      <span className="floor__number">{number}</span>
    </section>
  );
}
