import React from "react";
import profile from "../../data/profile.json";

export interface PortraitProps {
  imageSrc?: string;
  altText?: string;
}

export function Portrait({
  imageSrc = `/${profile.photo}`,
  altText = "Balakumaran S S in formal attire",
}: PortraitProps) {
  return (
    <div className="portrait-wrap">
      <span className="portrait-note portrait-note--top">open notebook</span>
      <span className="portrait-note portrait-note--bottom">keep making</span>
      <div className="portrait-paper">
        <img src={imageSrc} alt={altText} />
        <div className="portrait-paper__caption">
          <span>Balakumaran S S</span>
          <small>backend / AI / systems</small>
        </div>
      </div>
    </div>
  );
}
