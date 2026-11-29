"use client";

import React, { useState } from "react";

export interface PortraitProps {
  imageSrc?: string;
  sketchSrc?: string;
  thumbSrc?: string;
  altText?: string;
}

export function Portrait({
  sketchSrc = "/assets/profile/balakumaran-sketch-portrait.webp",
  thumbSrc = "/assets/profile/balakumaran-profile-thumb.webp",
  altText = "Balakumaran S S graphite sketch portrait",
}: PortraitProps) {
  const [showColor, setShowColor] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <div className="portrait-wrap">
        <span className="portrait-note portrait-note--top">open notebook</span>
        <span className="portrait-note portrait-note--bottom">keep making</span>

        <div
          className="portrait-paper cursor-pointer group"
          onClick={() => setIsZoomed(true)}
          title="Click to inspect portrait in detail"
        >
          {/* Top Blue Tape */}
          <span className="portrait-paper__tape" />

          {/* Portrait Image (Default: Calibrated Graphite Sketch) */}
          <div className="portrait-paper__frame">
            <img
              src={showColor ? thumbSrc : sketchSrc}
              alt={altText}
              className="portrait-paper__img transition-all duration-300"
            />
          </div>

          {/* Toggle Button for Sketch vs Color Preview */}
          <div className="portrait-paper__actions">
            <button
              type="button"
              className="portrait-toggle-btn"
              onClick={(e) => {
                e.stopPropagation();
                setShowColor(!showColor);
              }}
              title={showColor ? "Switch to Graphite Sketch" : "Switch to Color Thumbnail"}
            >
              {showColor ? "✏️ View Sketch" : "🎨 View Color"}
            </button>
          </div>

          {/* Caption */}
          <div className="portrait-paper__caption">
            <span>Balakumaran S S</span>
            <small>backend / AI / systems</small>
          </div>
        </div>
      </div>

      {/* Lightbox inspection modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <div
            className="relative bg-white rounded-xl max-w-xl w-full p-6 shadow-2xl flex flex-col items-center border-4 border-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex justify-between items-center mb-4 pb-2 border-b-2 border-slate-900">
              <span className="font-bold text-lg" style={{ fontFamily: "var(--heading)" }}>
                {showColor ? "Color Thumbnail Derivative" : "Graphite Sketch Derivative (REF-14)"}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="w-8 h-8 rounded-full border-2 border-slate-900 font-bold hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <img
              src={showColor ? thumbSrc : sketchSrc}
              alt={altText}
              className="max-h-[65vh] w-auto rounded border-2 border-slate-900 shadow-md"
            />

            <div className="mt-4 flex gap-3 text-sm">
              <button
                type="button"
                onClick={() => setShowColor(!showColor)}
                className="px-4 py-2 border-2 border-slate-900 bg-amber-100 hover:bg-amber-200 font-bold rounded shadow-xs"
                style={{ fontFamily: "var(--heading)" }}
              >
                {showColor ? "Switch to Graphite Sketch" : "Switch to Color Photo"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
