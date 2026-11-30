"use client";

import React from "react";

export interface ClothespinProps {
  className?: string;
  style?: React.CSSProperties;
}

export function Clothespin({ className = "", style }: ClothespinProps) {
  return (
    <svg
      className={`clothespin-peg-svg ${className}`}
      style={style}
      viewBox="0 0 28 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Natural wood texture gradient */}
        <linearGradient id="woodFront" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#DFC098" />
          <stop offset="35%" stopColor="#E9CEAC" />
          <stop offset="70%" stopColor="#DFC098" />
          <stop offset="100%" stopColor="#CEAA7E" />
        </linearGradient>

        {/* 3D bevel depth gradient */}
        <linearGradient id="woodSide" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A87742" />
          <stop offset="100%" stopColor="#7E5425" />
        </linearGradient>

        {/* Steel spring metallic gradient */}
        <linearGradient id="steelSpring" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A6B0BE" />
          <stop offset="50%" stopColor="#6C7584" />
          <stop offset="100%" stopColor="#3C4350" />
        </linearGradient>
      </defs>

      {/* 3D Shadow / Bevel Underlay */}
      <path d="M4 6L5.5 22L4 32L5 64L7.5 65.5L7.5 5L4 6Z" fill="url(#woodSide)" />
      <path d="M22.5 5L22.5 65.5L25 64L23.5 32L24.5 22L22.5 5Z" fill="url(#woodSide)" />

      {/* Left Wooden Leg (Handle at top, Clamping Jaw at bottom) */}
      <path
        d="M5 5.5C5 4.6 5.6 4 6.5 4H10C10.8 4 11.4 4.5 11.6 5.3L12.6 21C12.8 22.2 12.1 23.3 11 23.8C10 24.3 9.8 26.5 11 27.2C12 27.8 12.6 28.8 12.6 30V32C12.6 33.2 11.2 34.3 9.5 36C7.5 38 7.5 40 9.5 42C11.2 43.7 12.6 44.8 12.6 46V63.5C12.6 64.3 12 65 11.2 65.2L7 64C6.4 63.8 6 63.3 6 62.6V5.5Z"
        fill="url(#woodFront)"
        stroke="#2A1B0E"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Right Wooden Leg (Handle at top, Clamping Jaw at bottom) */}
      <path
        d="M23 5.5C23 4.6 22.4 4 21.5 4H18C17.2 4 16.6 4.5 16.4 5.3L15.4 21C15.2 22.2 15.9 23.3 17 23.8C18 24.3 18.2 26.5 17 27.2C16 27.8 15.4 28.8 15.4 30V32C15.4 33.2 16.8 34.3 18.5 36C20.5 38 20.5 40 18.5 42C16.8 43.7 15.4 44.8 15.4 46V63.5C15.4 64.3 16 65 16.8 65.2L21 64C21.6 63.8 22 63.3 22 62.6V5.5Z"
        fill="url(#woodFront)"
        stroke="#2A1B0E"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />

      {/* Wood Grain Sketches */}
      <line x1="8.5" y1="8" x2="8.5" y2="18" stroke="#BA8957" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />
      <line x1="19.5" y1="8" x2="19.5" y2="18" stroke="#BA8957" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />
      <line x1="9" y1="48" x2="9" y2="59" stroke="#BA8957" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />
      <line x1="19" y1="48" x2="19" y2="59" stroke="#BA8957" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />

      {/* Center Wire Gripping Notch Hole (Where clothesline wire passes) */}
      <ellipse cx="14" cy="38" rx="3.6" ry="4.2" fill="#2E2B27" opacity="0.8" />

      {/* Steel Spring Torsion Wire & Coil Mechanism (From Reference Photo) */}
      {/* Horizontal retaining loop across back */}
      <path d="M6 26H22" stroke="#3D4450" strokeWidth="1.8" strokeLinecap="round" />

      {/* Diagonal upper tension arm into left notch */}
      <path d="M12.5 25L7.5 22.5" stroke="url(#steelSpring)" strokeWidth="2" strokeLinecap="round" />
      <path d="M12.5 25L7.5 22.5" stroke="#1D222A" strokeWidth="0.7" strokeLinecap="round" />

      {/* Diagonal lower tension arm into right notch */}
      <path d="M15.5 27L20.5 29.5" stroke="url(#steelSpring)" strokeWidth="2" strokeLinecap="round" />
      <path d="M15.5 27L20.5 29.5" stroke="#1D222A" strokeWidth="0.7" strokeLinecap="round" />

      {/* Iconic Center Steel Spring Coil */}
      <circle cx="14" cy="26" r="4.3" fill="url(#steelSpring)" stroke="#1D222A" strokeWidth="1.3" />
      <circle cx="14" cy="26" r="2.8" fill="#8892A0" />
      <circle cx="14" cy="26" r="1.5" fill="#DFC098" stroke="#2A1B0E" strokeWidth="0.8" />

      {/* Metallic specular shine on steel coil */}
      <path
        d="M12.2 24.2C12.7 23.3 13.5 22.7 14.7 22.7"
        stroke="#FFFFFF"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
