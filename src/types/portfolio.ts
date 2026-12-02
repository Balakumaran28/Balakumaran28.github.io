/**
 * Portfolio Website Domain Models & Type Definitions
 * Authoritative typing for data schemas, navigation state, modal payloads,
 * and scene coordinate positioning.
 */

import type { ComponentType, ReactNode } from "react";

// =============================================================================
// NAVIGATION & VIEW STATE
// =============================================================================

export type ViewId =
  | "hall-of-fame"
  | "education"
  | "certifications"
  | "projects"
  | "internships"
  | "skills"
  | "ieee"
  | null;

export type PaperKind =
  | "competition"
  | "award"
  | "internship"
  | "project"
  | "education"
  | "certification"
  | "skill"
  | "ieee";

export type RepoFetchStatus = "idle" | "loading" | "error" | "ready";

// =============================================================================
// MODAL & PAYLOAD TYPES
// =============================================================================

export interface ModalAction {
  label: string;
  href: string;
}

export interface ModalPayload {
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  image?: string | null;
  action?: ModalAction;
}

// =============================================================================
// BALCONY & CLOTHESLINE PAPERS
// =============================================================================

export interface PaperItem {
  id: string;
  title: string;
  subtitle: string;
  kind: PaperKind;
  image: string | null;
  description: string;
  payload: ModalPayload;
}

// =============================================================================
// HANGING FRAMES (COMPETITIONS & AWARDS)
// =============================================================================

export interface FrameEntry {
  id: string;
  name: string;
  year?: number | null;
  result: string;
  category: string;
  asset?: string | null;
  description?: string | null;
  organizer?: string | null;
}

// =============================================================================
// DATA SCHEMAS (src/data/*.json)
// =============================================================================

export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

export interface ProfileData {
  id: string;
  fullName: string;
  headline: string;
  summary: string;
  photo: string;
  location: string;
  socialLinks: SocialLink[];
  resume: {
    status: string;
    path: string | null;
    note?: string;
  };
  areasOfInterest: string[];
  publicationStatus?: string;
  sourceReference?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location?: string;
  performance?: Record<string, string>;
  achievements?: string[];
  keyCourses?: string[];
}

export interface EducationData {
  entries: EducationEntry[];
  sortOrder?: string;
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  issueDate?: string;
  classification: string;
  relevantSkills: string[];
  certificateAsset?: string | null;
  verificationUrl?: string | null;
}

export interface CertificationsData {
  entries: CertificationEntry[];
  sortOrder?: string;
}

export interface InternshipEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  mode?: string;
  description: string;
  technologies: string[];
  supportingCertificates: string[];
  responsibilities?: string[];
}

export interface InternshipsData {
  entries: InternshipEntry[];
  sortOrder?: string;
}

export interface CompetitionEntry {
  id: string;
  name: string;
  year?: number | null;
  organizer?: string | null;
  category: string;
  result: string;
  description?: string | null;
  asset?: string | null;
  verificationStatus?: string;
}

export interface CompetitionsData {
  entries: CompetitionEntry[];
  sortOrder?: string;
}

export interface AwardEntry {
  id: string;
  name: string;
  year: number;
  organizer: string;
  achievementDescription: string;
  description?: string;
  supportingEvidence?: string | null;
}

export interface AwardsData {
  entries: AwardEntry[];
  sortOrder?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  description?: string;
  skills: string[];
}

export interface SkillsData {
  categories: SkillCategory[];
  proficiencyModel?: string;
  note?: string;
}

export interface IEEELeadershipHighlight {
  role: string;
  period: string;
  chapter: string;
}

export interface IEEEEvent {
  name: string;
  role: string;
  date?: string;
  year?: number;
  description: string;
  participantCount?: number;
}

export interface IEEEData {
  organization: string;
  leadershipHighlights: IEEELeadershipHighlight[];
  events: IEEEEvent[];
  ieeeDay?: Record<string, unknown>;
  sortOrder?: string;
}

export interface ContactData {
  name: string;
  email: string;
  phone?: string;
  linkedin: string;
  github: string;
  resume: string;
  publicationStatus?: string;
  sourceReference?: string;
}

// =============================================================================
// SCENE COORDINATES & POSITIONING SYSTEM
// =============================================================================

export interface Point2D {
  x: number;
  y: number;
}

export interface Dimensions2D {
  width: number;
  height: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface SceneAnchor {
  top: string;
  left: string;
  width?: string;
  height?: string;
  transform?: string;
}

export interface SceneCanvasConfig {
  naturalWidth: number;
  naturalHeight: number;
  aspectRatio: number;
}

export type FloorIdentifier =
  | "floor-00"
  | "floor-01"
  | "floor-02"
  | "floor-03"
  | "floor-04"
  | "floor-05"
  | "floor-06"
  | "floor-07"
  | "balcony";

export type ViewportBreakpoint =
  | "mobile-sm"   // 360px
  | "mobile-md"   // 390px
  | "mobile-lg"   // 430px
  | "tablet"      // 768px
  | "desktop-sm"  // 1024px
  | "desktop-lg"; // 1440px

