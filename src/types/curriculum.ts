export type AnchorTag =
  | "Timeless Core"
  | "Foundational"
  | "Static Context"
  | "Obsolete";

export type FrontierTag =
  | "Standardizing"
  | "Emerging Frontier"
  | "High Volatility";

export interface ExternalSource {
  label: string;
  url: string;
  domain: string;
  verifiedDate: string; // e.g., "Dec 2026"
}

export interface CurriculumPair {
  id: string;
  degreeId: "cs-it" | "nursing" | "accountancy" | string;
  anchor: {
    subject: string;
    tag: AnchorTag;
    summary: string;
    examAdvice: string;
    source: ExternalSource;
  };
  frontier: {
    topic: string;
    tag: FrontierTag;
    volatilityScore: number; // 1 (low/stabilizing) to 5 (extreme churn)
    lastMajorShift: string; // e.g., "3 months ago"
    summary: string;
    careerAdvice: string;
    source: ExternalSource;
  };
  bridgeSteps: string[]; // Concrete steps linking anchor theory -> frontier application
  /** Set to true when dynamically generated via the P1 Syllabus Upload flow */
  isFromSyllabus?: boolean;
  /** Filename or label of the uploaded/pasted syllabus */
  syllabusLabel?: string;
}

export interface DegreeProgram {
  id: string;
  name: string;
  shortName: string;
  curriculumYear: string; // e.g., "2018 Curriculum"
  tagline: string;
  allowedDomains: string[]; // Strict whitelist for external links / AI grounding
  /** Curated authoritative root sources used by the strict domain validator fallback */
  fallbackSources: ExternalSource[];
  pairs: CurriculumPair[];
}

export interface SyllabusAnalysisResponse {
  pairs: CurriculumPair[];
  mode: "gemini-live" | "sample-fallback";
  modelUsed?: string;
  whitelistRemappedCount: number;
  notice?: string;
}

/* ------------------------------------------------------------------ *
 * Zero-Auth Onboarding & Personalization (stored in localStorage)
 * ------------------------------------------------------------------ */

export type UserRole = "student" | "faculty";

/** early: 1st-2nd year, senior: 3rd-4th year / graduating */
export type StudentStage = "early" | "senior";

export interface UserProfile {
  name?: string; // Optional first name, never required
  role: UserRole;
  studentStage?: StudentStage; // Only when role === "student"
  degreeId: "cs-it" | "nursing" | "accountancy" | string;
  onboardedAt: string; // ISO timestamp
}
