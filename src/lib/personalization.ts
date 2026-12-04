import type {
  AnchorTag,
  CurriculumPair,
  DegreeProgram,
  FrontierTag,
  StudentStage,
  UserProfile,
} from "@/types/curriculum";

/**
 * Zero-auth personalization derived entirely from the localStorage UserProfile.
 * Personas:
 * - early-student  (1st-2nd year)
 * - senior-student (3rd-4th year / graduating)
 * - faculty
 */
export type Persona = "early-student" | "senior-student" | "faculty";

export const STUDENT_STAGE_LABELS: Record<StudentStage, string> = {
  early: "1st–2nd Year",
  senior: "3rd–4th Year / Graduating",
};

const EARLY_ANCHOR_RANK: Record<AnchorTag, number> = {
  "Timeless Core": 0,
  Foundational: 1,
  "Static Context": 2,
  Obsolete: 3,
};

const SENIOR_FRONTIER_RANK: Record<FrontierTag, number> = {
  Standardizing: 0,
  "High Volatility": 1,
  "Emerging Frontier": 2,
};

export interface Personalization {
  persona: Persona | null;
  /** Compact header greeting, e.g. "Tailored for 4th-Year BS CS/IT" */
  greetingTitle: string;
  /** One-line explanation of what the view is emphasizing */
  greetingDetail: string;
  /** Top-nav chip label, e.g. "4th Yr · BS CS/IT" */
  pillLabel: string;
  anchorEmphasis: AnchorTag[];
  frontierEmphasis: FrontierTag[];
  /** Faculty copy swap: "Exam Strategy" -> "Syllabus Patch Note" */
  examHeading: string;
  examSubheading: string;
  /** Row footer hint describing what lives inside Compare & Bridge */
  rowHint: string;
  /** Surface Career Strategy before Exam Strategy inside the drawer */
  careerFirst: boolean;
  /** Reveal the one-click "Copy 2026 Addendum" action */
  showAddendumCopy: boolean;
}

export function getPersona(profile: UserProfile): Persona {
  if (profile.role === "faculty") return "faculty";
  return profile.studentStage === "early" ? "early-student" : "senior-student";
}

export function getPersonalization(
  profile: UserProfile | null,
  degree: DegreeProgram
): Personalization {
  if (!profile) {
    return {
      persona: null,
      greetingTitle: "",
      greetingDetail: "",
      pillLabel: "Set up profile",
      anchorEmphasis: [],
      frontierEmphasis: [],
      examHeading: "Exam Strategy (Anchor)",
      examSubheading: "How to pass your university course & board rubrics",
      rowHint: "Exam vs. Career strategy inside",
      careerFirst: false,
      showAddendumCopy: false,
    };
  }

  const persona = getPersona(profile);
  const greetingName = profile.name ? `Hi ${profile.name} · ` : "";

  if (persona === "faculty") {
    return {
      persona,
      greetingTitle: `${greetingName}Faculty View — ${degree.shortName}`,
      greetingDetail:
        "Exam strategy is now a Syllabus Patch Note, and every row includes a one-click 2026 Addendum for your lecture materials.",
      pillLabel: `Faculty · ${degree.shortName}`,
      anchorEmphasis: ["Foundational", "Timeless Core"],
      frontierEmphasis: ["Standardizing", "Emerging Frontier", "High Volatility"],
      examHeading: "Syllabus Patch Note (Anchor)",
      examSubheading:
        "What changed for the course you teach — copy the addendum into your deck",
      rowHint: "Syllabus patch note + 2026 addendum inside",
      careerFirst: false,
      showAddendumCopy: true,
    };
  }

  if (persona === "early-student") {
    return {
      persona,
      greetingTitle: `${greetingName}Tailored for 1st–2nd Year ${degree.shortName}`,
      greetingDetail:
        "Prioritizing Timeless Core & Foundational anchors first. Don't skip fundamentals for volatile 2026 buzzwords.",
      pillLabel: `1st–2nd Yr · ${degree.shortName}`,
      anchorEmphasis: ["Timeless Core", "Foundational"],
      frontierEmphasis: [],
      examHeading: "Exam Strategy (Anchor)",
      examSubheading:
        "How to pass your university course & board rubrics",
      rowHint: "Exam vs. Career strategy inside",
      careerFirst: false,
      showAddendumCopy: false,
    };
  }

  return {
    persona: "senior-student",
    greetingTitle: `${greetingName}Tailored for 3rd–4th Year ${degree.shortName}`,
    greetingDetail:
      "Surfacing Standardizing & High Volatility 2026 frontier topics first, with Career Strategy highlighted in Compare & Bridge.",
    pillLabel: `3rd–4th Yr · ${degree.shortName}`,
    anchorEmphasis: ["Timeless Core", "Foundational"],
    frontierEmphasis: ["Standardizing", "High Volatility"],
    examHeading: "Exam Strategy (Anchor)",
    examSubheading: "How to pass your university course & board rubrics",
    rowHint: "Exam vs. Career strategy inside",
    careerFirst: true,
    showAddendumCopy: false,
  };
}

/** Lower rank = surfaced earlier for the current persona. */
export function getFocusRank(
  pair: CurriculumPair,
  personalization: Personalization
): number {
  if (personalization.persona === "early-student") {
    return EARLY_ANCHOR_RANK[pair.anchor.tag] ?? 9;
  }
  if (personalization.persona === "senior-student") {
    return SENIOR_FRONTIER_RANK[pair.frontier.tag] ?? 9;
  }
  return 0;
}

/**
 * Dynamic default sort: pins freshly mapped syllabus pairs on top, then orders
 * the curated rows so the persona's emphasized tags appear first.
 */
export function orderPairsForProfile(
  pairs: CurriculumPair[],
  personalization: Personalization
): CurriculumPair[] {
  return pairs
    .map((pair, index) => ({ pair, index }))
    .sort((a, b) => {
      const pin =
        Number(Boolean(b.pair.isFromSyllabus)) -
        Number(Boolean(a.pair.isFromSyllabus));
      if (pin !== 0) return pin;

      const rank =
        getFocusRank(a.pair, personalization) -
        getFocusRank(b.pair, personalization);
      return rank !== 0 ? rank : a.index - b.index;
    })
    .map((entry) => entry.pair);
}
