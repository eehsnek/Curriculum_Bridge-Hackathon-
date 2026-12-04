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

/* -------------------------------------------------------------------------- */
/* Student Personalization & Metro Cebu University-Industry Pathways (Sugbo)  */
/* -------------------------------------------------------------------------- */

export type ApplicationStage =
  | "Interested"
  | "Endorsed"
  | "Interviewing"
  | "Accepted";

export interface StudentProfile {
  name: string;
  email: string;
  universityId: string;
  degreeId: string;
  yearLevel: 1 | 2 | 3 | 4;
  isDemo?: boolean;
}

export interface CebuCampus {
  id: string;
  shortName: string;
  name: string;
  district: string;
  lat: number;
  lng: number;
  /** Normalized SVG map coordinates (0-1000 x 0-760) for crisp vector cartography */
  mapX: number;
  mapY: number;
}

export interface CebuPartnership {
  id: string;
  title: string;
  universityId: string;
  universityShortName: string;
  department: string;
  partnerCompany: string;
  trackType: "OJT Track" | "Capstone Pipeline" | "Clinical Rotation" | "Audit Immersion";
  degreeIds: string[];
  district: "Cebu IT Park" | "Cebu Business Park" | "Lahug" | "Talamban" | "Mandaue" | "Fuente Osmeña";
  officeHub: string;
  officeLat: number;
  officeLng: number;
  mapX: number;
  mapY: number;
  minYearLevel: 2 | 3 | 4;
  requiredUnits: number;
  durationHours: number;
  allowanceIndicator: string;
  nextCohort: string;
  moaStatus: "Active MOA · Verified 2026" | "Renewal In Progress" | "Pilot Track 2026";
  techStack: string[];
  summary: string;
  prerequisites: string[];
  accentTag: string;
  coordinator: {
    facultyName: string;
    facultyRole: string;
    facultyEmail: string;
    recruiterName: string;
    recruiterRole: string;
    recruiterEmail: string;
  };
  isUserSubmitted?: boolean;
}

/* -------------------------------------------------------------------------- */
/* Zero-Auth Onboarding & Personalization (feature 4.5)                       */
/* -------------------------------------------------------------------------- */

export type UserRole = "student" | "faculty";

/** Early = 1st-2nd year fundamentals; senior = 3rd-4th year / graduating. */
export type StudentStage = "early" | "senior";

export interface UserProfile {
  /** Optional first name, only used for the header greeting. */
  name?: string;
  role: UserRole;
  /** Present only for students; faculty always see the department view. */
  studentStage?: StudentStage;
  /** Degree program id, e.g. "cs-it" | "nursing" | "accountancy". */
  degreeId: string;
  onboardedAt: string;
}
