import React from "react";

export interface FloorLabelProps {
  eyebrow: string;
  title: string;
  copy: string;
}

export function FloorLabel({ eyebrow, title, copy }: FloorLabelProps) {
  return (
    <div className="floor__label">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      <small>{copy}</small>
    </div>
  );
}

