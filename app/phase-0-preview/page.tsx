"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface ImageModalState {
  src: string;
  alt: string;
  title: string;
  filename: string;
  dimensions: string;
  size: string;
  format: string;
}

export default function Phase0PreviewPage() {
  const [modalImage, setModalImage] = useState<ImageModalState | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Section A: Profile portraits
  const profileImages = [
    {
      title: "1. Original Profile Photograph",
      badge: "Original Camera Master",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
      path: "/assets/profile/balakumaran-profile.jpeg",
      filename: "balakumaran-profile.jpeg",
      format: "JPEG",
      size: "8.88 MB (9,310,162 bytes)",
      dimensions: "2304 × 4096 px",
      notes: "Immutable camera capture preserved untouched in public/assets/profile/."
    },
    {
      title: "2. Generated Graphite Sketch Portrait",
      badge: "Phase 0 Sketch Derivative",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
      path: "/assets/profile/balakumaran-sketch-portrait.webp",
      filename: "balakumaran-sketch-portrait.webp",
      format: "WEBP",
      size: "43.8 KB (44,848 bytes)",
      dimensions: "600 × 800 px",
      notes: "Calibrated tonal cross-hatching, GrabCut person segmentation & paper wash, matching REF-14. (-99.5% size)."
    },
    {
      title: "3. Optimized Color WebP Thumbnail",
      badge: "Phase 0 Color Derivative",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      path: "/assets/profile/balakumaran-profile-thumb.webp",
      filename: "balakumaran-profile-thumb.webp",
      format: "WEBP",
      size: "150.4 KB (153,972 bytes)",
      dimensions: "600 × 800 px",
      notes: "Crisp WebP color master for high-DPI thumbnail and preview contexts. (-98.3% size)."
    }
  ];

  // Section B: 9 Verified Certificate Pairs
  const certificates = [
    {
      name: "Aavishkar 2025 Certificate",
      category: "Competitions",
      original: {
        path: "/assets/competitions/aavishkar-2025-certificate.png",
        filename: "aavishkar-2025-certificate.png",
        format: "PNG",
        size: "563.0 KB (576,480 bytes)",
        dimensions: "1017 × 712 px"
      },
      derivative: {
        path: "/assets/competitions/aavishkar-2025-certificate.webp",
        filename: "aavishkar-2025-certificate.webp",
        format: "WEBP",
        size: "98.4 KB (100,744 bytes)",
        dimensions: "1017 × 712 px"
      },
      reduction: "82.5%"
    },
    {
      name: "Bug Hunt Thiran 2026 (2nd Place)",
      category: "Competitions",
      original: {
        path: "/assets/competitions/bug-hunt-thiran-2026-second-place.png",
        filename: "bug-hunt-thiran-2026-second-place.png",
        format: "PNG",
        size: "592.5 KB (606,723 bytes)",
        dimensions: "1016 × 782 px"
      },
      derivative: {
        path: "/assets/competitions/bug-hunt-thiran-2026-second-place.webp",
        filename: "bug-hunt-thiran-2026-second-place.webp",
        format: "WEBP",
        size: "83.9 KB (85,916 bytes)",
        dimensions: "1016 × 782 px"
      },
      reduction: "85.8%"
    },
    {
      name: "Cryptera 2025 (3rd Place)",
      category: "Competitions",
      original: {
        path: "/assets/competitions/cryptera-2025-third-place.png",
        filename: "cryptera-2025-third-place.png",
        format: "PNG",
        size: "313.9 KB (321,403 bytes)",
        dimensions: "830 × 577 px"
      },
      derivative: {
        path: "/assets/competitions/cryptera-2025-third-place.webp",
        filename: "cryptera-2025-third-place.webp",
        format: "WEBP",
        size: "63.3 KB (64,856 bytes)",
        dimensions: "830 × 577 px"
      },
      reduction: "79.8%"
    },
    {
      name: "Innovesense 2026 Certificate",
      category: "Competitions",
      original: {
        path: "/assets/competitions/innovesense-2026-certificate.png",
        filename: "innovesense-2026-certificate.png",
        format: "PNG",
        size: "276.3 KB (282,978 bytes)",
        dimensions: "1016 × 657 px"
      },
      derivative: {
        path: "/assets/competitions/innovesense-2026-certificate.webp",
        filename: "innovesense-2026-certificate.webp",
        format: "WEBP",
        size: "51.6 KB (52,862 bytes)",
        dimensions: "1016 × 657 px"
      },
      reduction: "81.3%"
    },
    {
      name: "International Hackathon 360 2026 (Winner)",
      category: "Competitions",
      original: {
        path: "/assets/competitions/international-hackathon-360-2026-winner.png",
        filename: "international-hackathon-360-2026-winner.png",
        format: "PNG",
        size: "480.5 KB (492,063 bytes)",
        dimensions: "2000 × 1414 px"
      },
      derivative: {
        path: "/assets/competitions/international-hackathon-360-2026-winner.webp",
        filename: "international-hackathon-360-2026-winner.webp",
        format: "WEBP",
        size: "110.7 KB (113,330 bytes)",
        dimensions: "1600 × 1131 px"
      },
      reduction: "77.0%"
    },
    {
      name: "Infosys Springboard Certificate",
      category: "Internships",
      original: {
        path: "/assets/internships/infosys-springboard-certificate.jpg",
        filename: "infosys-springboard-certificate.jpg",
        format: "JPEG",
        size: "60.6 KB (62,027 bytes)",
        dimensions: "827 × 576 px"
      },
      derivative: {
        path: "/assets/internships/infosys-springboard-certificate.webp",
        filename: "infosys-springboard-certificate.webp",
        format: "WEBP",
        size: "54.2 KB (55,528 bytes)",
        dimensions: "827 × 576 px"
      },
      reduction: "10.5%"
    },
    {
      name: "IntelaiX Internship Certificate",
      category: "Internships",
      original: {
        path: "/assets/internships/intelaiX-internship-certificate.png",
        filename: "intelaiX-internship-certificate.png",
        format: "PNG",
        size: "121.1 KB (124,032 bytes)",
        dimensions: "1146 × 811 px"
      },
      derivative: {
        path: "/assets/internships/intelaiX-internship-certificate.webp",
        filename: "intelaiX-internship-certificate.webp",
        format: "WEBP",
        size: "50.9 KB (52,126 bytes)",
        dimensions: "1146 × 811 px"
      },
      reduction: "58.0%"
    },
    {
      name: "Anandham Excellence Award 2026",
      category: "Awards",
      original: {
        path: "/assets/awards/anandham-excellence-award-2026.jpeg",
        filename: "anandham-excellence-award-2026.jpeg",
        format: "JPEG",
        size: "103.7 KB (106,196 bytes)",
        dimensions: "720 × 1584 px"
      },
      derivative: {
        path: "/assets/awards/anandham-excellence-award-2026.webp",
        filename: "anandham-excellence-award-2026.webp",
        format: "WEBP",
        size: "86.9 KB (88,998 bytes)",
        dimensions: "720 × 1584 px"
      },
      reduction: "16.2%"
    },
    {
      name: "IEEE CS SYP TechX Ambassador",
      category: "IEEE",
      original: {
        path: "/assets/ieee/ieee-cs-syp-techx-ambassador.jpg",
        filename: "ieee-cs-syp-techx-ambassador.jpg",
        format: "JPEG",
        size: "54.1 KB (55,440 bytes)",
        dimensions: "800 × 1000 px"
      },
      derivative: {
        path: "/assets/ieee/ieee-cs-syp-techx-ambassador.webp",
        filename: "ieee-cs-syp-techx-ambassador.webp",
        format: "WEBP",
        size: "42.0 KB (42,966 bytes)",
        dimensions: "800 × 1000 px"
      },
      reduction: "22.5%"
    }
  ];

  // Section C: Background illustrations
  const backgrounds = [
    {
      title: "Landing Room (Floor 00)",
      filename: "landing-room.png",
      path: "/assets/background-demo/landing-room.png",
      dimensions: "1672 × 941 px",
      size: "2.82 MB (2,952,753 bytes)",
      format: "PNG",
      intendedUse: "Floor 00 scene backdrop. Supports About Me paper, sketch portrait frame, reserved mascot space, and scroll arrow.",
      status: "Asset preserved in repository. Future integration in Phase 2."
    },
    {
      title: "Hallway Corridor (Floors 01, 02, 05, 06)",
      filename: "hallway-floor.png",
      path: "/assets/background-demo/hallway-floor.png",
      dimensions: "1672 × 941 px",
      size: "3.47 MB (3,635,624 bytes)",
      format: "PNG",
      intendedUse: "Corridor floor backdrop for two-door and one-door floors with wood grain perspective floorboards and textured walls.",
      status: "Asset preserved in repository. Future integration in Phase 3."
    },
    {
      title: "Balcony Clothesline (Projects & Balcony View)",
      filename: "balcony.png",
      path: "/assets/background-demo/balcony.png",
      dimensions: "1672 × 941 px",
      size: "3.08 MB (3,232,830 bytes)",
      format: "PNG",
      intendedUse: "Balcony panoramic backdrop with stone balustrade, urban cityscape, and skyline for clothesline project navigation.",
      status: "Asset preserved in repository. Future integration in Phase 5."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased pb-24">
      {/* Top Banner & Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                Phase 0 Verified
              </span>
              <span className="text-xs text-slate-500 font-mono">portfolio-site@0.0.0</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-1">
              Phase 0 Visual Review & Asset Inspection Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Isolated review mode for manual inspection before Phase 1 approval. Main homepage remains untouched.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm">
            <a
              href="#section-a"
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition"
            >
              A. Portraits
            </a>
            <a
              href="#section-b"
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition"
            >
              B. Certificates (9)
            </a>
            <a
              href="#section-c"
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition"
            >
              C. Backgrounds (3)
            </a>
            <a
              href="#section-d"
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition"
            >
              D. Git Baseline
            </a>
            <a
              href="#section-e"
              className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition"
            >
              E. Validation
            </a>
            <Link
              href="/"
              className="px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium transition shadow-xs"
              target="_blank"
            >
              View Main Homepage ↗
            </Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-16">
        {/* Intro Note */}
        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
          <div className="flex">
            <div className="ml-3">
              <h3 className="text-sm font-semibold text-amber-800">
                Independent Inspection Mode Notice
              </h3>
              <div className="mt-1 text-sm text-amber-700 space-y-1">
                <p>
                  This preview page inspects the <strong>actual generated assets</strong> produced in Phase 0. No original images have been modified or overwritten.
                </p>
                <p>
                  Click any image thumbnail to inspect full-size pixel details, shading quality, and typographic clarity.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* SECTION A: PROFILE IMAGE COMPARISON */}
        {/* ========================================================================= */}
        <section id="section-a" className="scroll-mt-24 space-y-6">
          <div className="border-b border-slate-200 pb-3 flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Section A</span>
              <h2 className="text-2xl font-bold text-slate-900">Profile Image Comparison</h2>
              <p className="text-sm text-slate-600">
                Direct side-by-side comparison of original camera capture versus Phase 0 calibrated derivatives.
              </p>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-300">
              3 Assets Inspected
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profileImages.map((img, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col"
              >
                <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${img.badgeColor}`}>
                    {img.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{img.format}</span>
                </div>

                <div
                  className="relative bg-slate-100 flex items-center justify-center p-4 cursor-pointer group"
                  onClick={() =>
                    setModalImage({
                      src: img.path,
                      alt: img.title,
                      title: img.title,
                      filename: img.filename,
                      dimensions: img.dimensions,
                      size: img.size,
                      format: img.format
                    })
                  }
                  title="Click to inspect full resolution"
                >
                  <img
                    src={img.path}
                    alt={img.title}
                    className="max-h-96 w-auto object-contain rounded shadow-xs group-hover:scale-[1.02] transition duration-200"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 flex items-center justify-center transition">
                    <span className="opacity-0 group-hover:opacity-100 bg-black/75 text-white text-xs px-3 py-1.5 rounded-full transition shadow">
                      🔍 Click to Inspect Detail
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{img.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{img.notes}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-3 space-y-1.5 text-xs font-mono border border-slate-100">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Filename:</span>
                      <span className="font-semibold text-slate-800 text-right truncate max-w-[180px]">{img.filename}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Dimensions:</span>
                      <span className="font-semibold text-slate-800">{img.dimensions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">File Size:</span>
                      <span className="font-semibold text-slate-800">{img.size}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION B: CERTIFICATE COMPARISON (9 PAIRS) */}
        {/* ========================================================================= */}
        <section id="section-b" className="scroll-mt-24 space-y-6">
          <div className="border-b border-slate-200 pb-3 flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Section B</span>
              <h2 className="text-2xl font-bold text-slate-900">Certificate & Award Comparison</h2>
              <p className="text-sm text-slate-600">
                All 9 approved certificates shown in original format vs. Phase 0 optimized WebP derivatives.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-semibold border border-emerald-300">
                Overall Reduction: -75.0% (2.51 MB → 641.9 KB)
              </span>
            </div>
          </div>

          <div className="space-y-8">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-300">
                      {cert.category}
                    </span>
                    <h3 className="text-base font-bold text-slate-900">
                      {idx + 1}. {cert.name}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Size Saved: -{cert.reduction}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Original */}
                  <div className="flex flex-col border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                    <div className="p-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs font-semibold">
                      <span className="text-slate-700">Original Scan ({cert.original.format})</span>
                      <span className="text-slate-500 font-mono">{cert.original.size}</span>
                    </div>
                    <div
                      className="p-3 flex items-center justify-center bg-slate-200/50 min-h-64 cursor-pointer group relative"
                      onClick={() =>
                        setModalImage({
                          src: cert.original.path,
                          alt: `Original: ${cert.name}`,
                          title: `Original: ${cert.name}`,
                          filename: cert.original.filename,
                          dimensions: cert.original.dimensions,
                          size: cert.original.size,
                          format: cert.original.format
                        })
                      }
                      title="Click to view original full size"
                    >
                      <img
                        src={cert.original.path}
                        alt={`Original ${cert.name}`}
                        className="max-h-72 w-auto object-contain rounded shadow-xs group-hover:scale-[1.01] transition"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 flex items-center justify-center transition">
                        <span className="opacity-0 group-hover:opacity-100 bg-black/75 text-white text-xs px-2.5 py-1 rounded transition">
                          🔍 Click to Enlarge Original
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-white border-t border-slate-200 text-xs font-mono space-y-1">
                      <div className="truncate text-slate-600">File: {cert.original.filename}</div>
                      <div className="text-slate-600">Dims: {cert.original.dimensions}</div>
                    </div>
                  </div>

                  {/* Derivative */}
                  <div className="flex flex-col border border-emerald-300 rounded-lg overflow-hidden bg-emerald-50/20">
                    <div className="p-2.5 bg-emerald-100/70 border-b border-emerald-300 flex items-center justify-between text-xs font-semibold">
                      <span className="text-emerald-900">Optimized WebP Derivative</span>
                      <span className="text-emerald-800 font-mono">{cert.derivative.size}</span>
                    </div>
                    <div
                      className="p-3 flex items-center justify-center bg-slate-100 min-h-64 cursor-pointer group relative"
                      onClick={() =>
                        setModalImage({
                          src: cert.derivative.path,
                          alt: `Derivative: ${cert.name}`,
                          title: `Optimized Derivative: ${cert.name}`,
                          filename: cert.derivative.filename,
                          dimensions: cert.derivative.dimensions,
                          size: cert.derivative.size,
                          format: cert.derivative.format
                        })
                      }
                      title="Click to view derivative full size"
                    >
                      <img
                        src={cert.derivative.path}
                        alt={`Derivative ${cert.name}`}
                        className="max-h-72 w-auto object-contain rounded shadow-xs group-hover:scale-[1.01] transition"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 flex items-center justify-center transition">
                        <span className="opacity-0 group-hover:opacity-100 bg-black/75 text-white text-xs px-2.5 py-1 rounded transition">
                          🔍 Click to Enlarge Derivative
                        </span>
                      </div>
                    </div>
                    <div className="p-3 bg-white border-t border-emerald-200 text-xs font-mono space-y-1">
                      <div className="truncate text-slate-600">File: {cert.derivative.filename}</div>
                      <div className="text-slate-600">Dims: {cert.derivative.dimensions}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION C: BACKGROUND ARTWORK GALLERY */}
        {/* ========================================================================= */}
        <section id="section-c" className="scroll-mt-24 space-y-6">
          <div className="border-b border-slate-200 pb-3 flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Section C</span>
              <h2 className="text-2xl font-bold text-slate-900">Background Artwork Gallery</h2>
              <p className="text-sm text-slate-600">
                The 3 hand-drawn scene illustrations intended for Phase 2, 3, and 5 implementation.
              </p>
            </div>
            <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-semibold border border-amber-300">
              Status: Pre-Integration Assets
            </span>
          </div>

          <div className="space-y-6">
            {backgrounds.map((bg, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{bg.title}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{bg.filename}</p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-600">
                    <span>{bg.dimensions}</span>
                    <span>•</span>
                    <span>{bg.size}</span>
                  </div>
                </div>

                <div
                  className="relative rounded-lg overflow-hidden bg-slate-900/5 border border-slate-300 cursor-pointer group"
                  onClick={() =>
                    setModalImage({
                      src: bg.path,
                      alt: bg.title,
                      title: bg.title,
                      filename: bg.filename,
                      dimensions: bg.dimensions,
                      size: bg.size,
                      format: bg.format
                    })
                  }
                  title="Click to view high-res illustration"
                >
                  <img
                    src={bg.path}
                    alt={bg.title}
                    className="w-full h-auto object-cover group-hover:scale-[1.01] transition duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/15 flex items-center justify-center transition">
                    <span className="opacity-0 group-hover:opacity-100 bg-black/75 text-white text-xs px-3 py-1.5 rounded-full transition shadow">
                      🔍 Inspect 1672 × 941 Canvas
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="font-semibold text-slate-700 block mb-1">Intended Usage:</span>
                    <span className="text-slate-600">{bg.intendedUse}</span>
                  </div>
                  <div className="bg-amber-50/50 p-3 rounded-lg border border-amber-200">
                    <span className="font-semibold text-amber-800 block mb-1">Implementation Note:</span>
                    <span className="text-amber-700">{bg.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION D: GIT BASELINE INFORMATION */}
        {/* ========================================================================= */}
        <section id="section-d" className="scroll-mt-24 space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Section D</span>
            <h2 className="text-2xl font-bold text-slate-900">Git Baseline Information</h2>
            <p className="text-sm text-slate-600">
              Cryptographic audit trail and tracked repository state for Phase 0.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Git Branch</span>
              <div className="text-xl font-bold text-slate-900 font-mono">master</div>
              <p className="text-xs text-slate-500">Target working branch in D:\Portfolio\Balakumaran\portfolio-site</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Working Tree Status</span>
              <div className="text-xl font-bold text-emerald-600 font-mono flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                CLEAN
              </div>
              <p className="text-xs text-slate-500">0 uncommitted files, 0 unstaged modifications.</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tracked File Inventory</span>
              <div className="text-xl font-bold text-slate-900 font-mono">58 Files</div>
              <p className="text-xs text-slate-500">Strictly tracked Next.js app source, data models & assets.</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Baseline Commit</span>
              <div className="text-sm font-bold text-slate-900 font-mono break-all">
                74dfaf86381f52381914056d09894a4ef441b7d6
              </div>
              <p className="text-xs text-slate-500">chore: baseline commit for portfolio-site prior to Phase 0 asset processing</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Derivatives Commit</span>
              <div className="text-sm font-bold text-slate-900 font-mono break-all">
                edb0b103e387da104a37651c68615fe5b2b23c91
              </div>
              <p className="text-xs text-slate-500">feat(assets): add verified portrait and certificate WebP derivatives for Phase 0</p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Phase 0 Report Commit</span>
              <div className="text-sm font-bold text-slate-900 font-mono break-all">
                adae0fa95a12efba6778f773413cb211832049e7
              </div>
              <p className="text-xs text-slate-500">docs: add Phase 0 execution report (PHASE_0_REPORT.md)</p>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION E: VALIDATION RESULTS */}
        {/* ========================================================================= */}
        <section id="section-e" className="scroll-mt-24 space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Section E</span>
            <h2 className="text-2xl font-bold text-slate-900">Technical Validation Results</h2>
            <p className="text-sm text-slate-600">
              Recorded Phase 0 verification suites. (Note: These validate Phase 0 baseline health, not tests of the redesigned portfolio).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Vitest Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Vitest Test Suite</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  PASSED (100%)
                </span>
              </div>
              <div className="p-3 bg-slate-900 text-slate-100 rounded-lg font-mono text-xs space-y-1">
                <p className="text-emerald-400">✓ app/page.test.tsx (1 test) [816ms]</p>
                <p className="text-slate-400">Test Files: 1 passed (1)</p>
                <p className="text-slate-400">Tests: 1 passed (1)</p>
                <p className="text-slate-400">Exit Code: 0</p>
              </div>
              <p className="text-xs text-slate-500">
                Verified that the existing portfolio test executes cleanly with zero regressions.
              </p>
            </div>

            {/* Next.js Build Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Next.js 15 Build</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  BUILD OK (Code 0)
                </span>
              </div>
              <div className="p-3 bg-slate-900 text-slate-100 rounded-lg font-mono text-xs space-y-1">
                <p className="text-emerald-400">✓ Compiled successfully in 4.6s</p>
                <p className="text-slate-400">✓ Generating static pages (7/7)</p>
                <p className="text-slate-400">Shared JS: 102 kB</p>
                <p className="text-slate-400">Exit Code: 0</p>
              </div>
              <p className="text-xs text-slate-500">
                Verified zero TypeScript compilation errors, type mismatches, or missing module imports.
              </p>
            </div>

            {/* Working Tree Card */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">Git Tree Integrity</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  VERIFIED CLEAN
                </span>
              </div>
              <div className="p-3 bg-slate-900 text-slate-100 rounded-lg font-mono text-xs space-y-1">
                <p className="text-emerald-400">On branch master</p>
                <p className="text-slate-400">nothing to commit</p>
                <p className="text-slate-400">working tree clean</p>
                <p className="text-slate-400">Exit Code: 0</p>
              </div>
              <p className="text-xs text-slate-500">
                All source files, derivative WebPs, and reports are safely tracked in Git history.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ========================================================================= */}
      {/* LIGHTBOX MODAL FOR FULL-RESOLUTION INSPECTION */}
      {/* ========================================================================= */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative bg-white rounded-xl max-w-5xl max-h-[92vh] w-full overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h4 className="text-sm font-bold text-slate-900">{modalImage.title}</h4>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  {modalImage.filename} • {modalImage.dimensions} • {modalImage.size}
                </p>
              </div>
              <button
                onClick={() => setModalImage(null)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center font-bold text-sm transition"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Image Viewport */}
            <div className="p-4 overflow-auto flex items-center justify-center bg-slate-950/90 max-h-[75vh]">
              <img
                src={modalImage.src}
                alt={modalImage.alt}
                className="max-h-[70vh] max-w-full object-contain rounded shadow-lg"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
              <span>Press <kbd className="px-1.5 py-0.5 bg-slate-200 border border-slate-300 rounded font-mono">Esc</kbd> or click outside to dismiss</span>
              <a
                href={modalImage.src}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:text-blue-800 font-medium underline"
              >
                Open Raw Asset in New Tab ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
