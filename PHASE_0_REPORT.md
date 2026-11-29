# Phase 0 Report: Git Baseline, Asset Safety & Verified Derivative Generation

**Execution Date**: 2026-11-29  
**Target Repository**: `D:\Portfolio\Balakumaran\portfolio-site`  
**Governing Plan**: Master Implementation Plan (Revised) — Phase 0  

---

## 1. Files Inspected

1. **Root & Project Hierarchy**:
   - `D:\Portfolio\Balakumaran` (containing content directories `01_Profile` through `12_Website_Ready`).
   - `D:\Portfolio\Balakumaran\portfolio-site` (containing the Next.js 15 application codebase).
2. **Build Artifacts & Directories**:
   - `portfolio-site/dist/` (containing 23 files generated from an earlier Vite build: `index.html`, `assets/index-DHHPUsiL.js`, duplicate asset copies).
3. **Configuration & Dependencies**:
   - `portfolio-site/.gitignore`
   - `portfolio-site/package.json` & `package-lock.json`
   - `portfolio-site/next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.ts`
4. **Public Source Assets**:
   - `public/assets/profile/balakumaran-profile.jpeg` (8.88 MB original camera JPEG)
   - 9 approved certificates & awards in `public/assets/competitions/`, `internships/`, `awards/`, and `ieee/`.
   - 3 generated background illustrations in `public/assets/background-demo/` (`balcony.png`, `hallway-floor.png`, `landing-room.png`).

---

## 2. Files Created, Modified, and Deleted

### A. Created Files
- `portfolio-site/.gitignore`: Comprehensive ignore file tracking Next.js app sources while excluding `.next/`, `node_modules/`, `dist/`, `.env`, and logs.
- `portfolio-site/public/assets/profile/balakumaran-sketch-portrait.webp` (43.80 KB): Calibrated graphite-sketch derivative portrait matching `REF-14`.
- `portfolio-site/public/assets/profile/balakumaran-profile-thumb.webp` (150.36 KB): High-fidelity optimized WebP color derivative of the original photograph.
- 9 optimized WebP certificate and award derivatives in `public/assets/`:
  - `competitions/aavishkar-2025-certificate.webp` (98.4 KB)
  - `competitions/bug-hunt-thiran-2026-second-place.webp` (83.9 KB)
  - `competitions/cryptera-2025-third-place.webp` (63.3 KB)
  - `competitions/innovesense-2026-certificate.webp` (51.6 KB)
  - `competitions/international-hackathon-360-2026-winner.webp` (110.7 KB)
  - `internships/infosys-springboard-certificate.webp` (54.2 KB)
  - `internships/intelaiX-internship-certificate.webp` (50.9 KB)
  - `awards/anandham-excellence-award-2026.webp` (86.9 KB)
  - `ieee/ieee-cs-syp-techx-ambassador.webp` (42.0 KB)

### B. Modified Files
- `portfolio-site/.gitignore` (updated with Next.js and environment rules).

### C. Deleted Files (With Justification)
- `portfolio-site/dist/`: Confirmed disposable output from a previous Vite compilation pass. It contained obsolete client bundles (`index-DHHPUsiL.js`, `index-Do_pPqKQ.css`) and redundant duplicates of asset images already present in `public/assets/`. It contained zero unique source code or documents. Next.js App Router outputs to `.next/`.

---

## 3. Git Tracked / Excluded Inventory

### Tracked Files (Committed to Git)
- **Source Code**: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `app/page.test.tsx`, `app/background-demo/*`, `lib/github.ts`.
- **Data Models**: All 9 verified JSON files in `src/data/*.json`.
- **Assets**: All vector icons (`favicon.svg`, `icons.svg`), original photos/backgrounds, and newly generated WebP derivative portraits and certificates in `public/assets/`.
- **Configuration**: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.oxlintrc.json`, `.gitignore`.
- **Project Documentation**: `README.md`, `BUILD_REPORT.md`, `PHASE_1_REPORT.md`, `AGENTS.md`.

### Excluded Files (`.gitignore`)
- `node_modules/`: External npm dependencies.
- `.next/`: Next.js development and production build cache.
- `dist/`, `dist-ssr/`: Disposable bundler outputs.
- `logs/`, `*.log`: Runtime and package logs.
- `.env`, `.env*.local`: Environment files and potential future secrets.
- Source directories `01_Profile` through `12_Website_Ready` outside `portfolio-site`: Preserved as immutable source material.

---

## 4. Git Commits & Status

- **Baseline Commit Hash**: `74dfaf8` (`74dfaf86381f52381914056d09894a4ef441b7d6`)
  - Message: `chore: baseline commit for portfolio-site prior to Phase 0 asset processing`
  - Tracked: 46 files, 7,524 insertions.
- **Phase 0 Derivatives Commit Hash**: `edb0b10` (`edb0b103e387da104a37651c68615fe5b2b23c91`)
  - Message: `feat(assets): add verified portrait and certificate WebP derivatives for Phase 0`
  - Tracked: 11 newly generated derivative WebP files.
- **Working Tree**: Completely clean (`git status` reports nothing to commit, working tree clean).

---

## 5. Asset Optimization & Size Comparison

| Asset | Format | Original Size | Derivative Size | Reduction |
|---|---|---|---|---|
| **Balakumaran Profile Photo** | WebP | 9,310,162 bytes (8.88 MB) | **153,968 bytes (150.36 KB)** | **-98.3%** |
| **Balakumaran Graphite Sketch** | WebP | 9,310,162 bytes (8.88 MB) | **44,851 bytes (43.80 KB)** | **-99.5%** |
| `aavishkar-2025-certificate` | WebP | 576,480 bytes (563.0 KB) | **100,761 bytes (98.4 KB)** | **-82.5%** |
| `bug-hunt-thiran-2026-second-place` | WebP | 606,723 bytes (592.5 KB) | **85,913 bytes (83.9 KB)** | **-85.8%** |
| `cryptera-2025-third-place` | WebP | 321,403 bytes (313.9 KB) | **64,819 bytes (63.3 KB)** | **-79.8%** |
| `innovesense-2026-certificate` | WebP | 282,978 bytes (276.3 KB) | **52,838 bytes (51.6 KB)** | **-81.3%** |
| `international-hackathon-360-2026-winner` | WebP | 492,063 bytes (480.5 KB) | **113,356 bytes (110.7 KB)** | **-77.0%** |
| `infosys-springboard-certificate` | WebP | 62,027 bytes (60.6 KB) | **55,500 bytes (54.2 KB)** | **-10.5%** |
| `intelaiX-internship-certificate` | WebP | 124,032 bytes (121.1 KB) | **52,121 bytes (50.9 KB)** | **-58.0%** |
| `anandham-excellence-award-2026` | WebP | 106,196 bytes (103.7 KB) | **88,988 bytes (86.9 KB)** | **-16.2%** |
| `ieee-cs-syp-techx-ambassador` | WebP | 55,440 bytes (54.1 KB) | **43,008 bytes (42.0 KB)** | **-22.5%** |
| **Total Certificate Assets** | — | **2.51 MB** | **641.9 KB** | **-75.0%** |

---

## 6. Visual Quality & Acceptance Inspection

### A. Graphite Sketch Portrait vs. REF-14
- **Original Photo Characteristics**: The original photograph (`Profile Photo.jpeg`) was shot in front of a heavily textured, granitic pebble wall. Naive edge detection resulted in severe noise across the background.
- **Refined Treatment**: The subject was cleanly segmented using GrabCut and bilateral filtering. Rich tonal charcoal cross-hatching was applied across the suit folds and hair, while the background was replaced with a clean sketchbook white paper wash (`#FAFAFC` / `#DBD8DC`).
- **Visual Parity**: Recognisable facial contours, jawline, hair, and formal attire are strictly preserved, matching the hand-drawn pencil portrait aesthetic of `REF-14`.

### B. Certificate Legibility
- Certificate derivatives were capped at 1600px width and compressed at 86% WebP quality.
- High-frequency text (student name "Balakumaranan S S", dates "28th February 2026", domain "Domain 1: Open Challenge Solutions", college logos, signatures, and stamps) remain 100% sharp and legible.

---

## 7. Validation Commands & Results

1. `npx vitest run`:
   - Result: **PASSED (Code 0)** (1 test file, 1 passed test in 953ms).
2. `npx next build`:
   - Result: **PASSED (Code 0)** (All 7 static routes compiled and prerendered in 4.1s; zero build errors).
3. `git status`:
   - Result: **CLEAN (On branch master, nothing to commit, working tree clean)**.
4. Source Directory Verification:
   - Folders `01_Profile` through `12_Website_Ready` were verified untouched.

---

## 8. Known Issues & Unresolved Items

- None for Phase 0. All objectives for version control, asset safety, and verified derivative creation have been completed with zero regressions.

---

## 9. Next Steps

Phase 0 is complete. **Phase 1 is locked** until you inspect this report and provide explicit approval.
