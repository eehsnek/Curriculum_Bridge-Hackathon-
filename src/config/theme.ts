import type {
  AnchorTag,
  ApplicationStage,
  FrontierTag,
} from "@/types/curriculum";

/**
 * Centralized Unified Blue Split-Screen UI Design & Semantic Token Registry
 * for Curriculum Bridge (Anchor vs. Frontier + Metro Cebu Student Personalization).
 *
 * Palette System:
 * - Outer Canvas: Royal Blue (#335EEA -> #2563EB)
 * - Elevated Workspace Container: Crisp White (#FFFFFF) rounded-3xl + soft slate border (#E2E8F0)
 * - Primary Typography: Deep Slate (#0F172A)
 * - Active Blue Accents: #2563EB, Hover #1E40AF, Soft Blue Badges #EFF6FF
 */

export interface TagToken {
  label: string;
  description: string;
  badgeClass: string;
  dotClass: string;
  activeFilterClass: string;
}

export const ANCHOR_TAGS: AnchorTag[] = [
  "Timeless Core",
  "Foundational",
  "Static Context",
  "Obsolete",
];

export const FRONTIER_TAGS: FrontierTag[] = [
  "Standardizing",
  "Emerging Frontier",
  "High Volatility",
];

export const APPLICATION_STAGES: ApplicationStage[] = [
  "Interested",
  "Endorsed",
  "Interviewing",
  "Accepted",
];

export const ANCHOR_TAG_TOKENS: Record<AnchorTag, TagToken> = {
  "Timeless Core": {
    label: "Timeless Core",
    description: "Permanent mental models that outlast every framework cycle.",
    badgeClass:
      "bg-emerald-50 text-emerald-800 border-emerald-200/90 ring-emerald-600/10",
    dotClass: "bg-emerald-500",
    activeFilterClass:
      "bg-emerald-700 text-white border-emerald-700 shadow-xs",
  },
  Foundational: {
    label: "Foundational",
    description: "Durable theory worth mastering before modern abstractions.",
    badgeClass:
      "bg-[#EFF6FF] text-[#1E40AF] border-blue-200/90 ring-blue-600/10",
    dotClass: "bg-[#2563EB]",
    activeFilterClass: "bg-[#2563EB] text-white border-[#2563EB] shadow-xs",
  },
  "Static Context": {
    label: "Static Context",
    description: "Useful institutional history or baseline, low direct job ROI.",
    badgeClass:
      "bg-slate-100 text-slate-700 border-slate-200/90 ring-slate-500/10",
    dotClass: "bg-slate-400",
    activeFilterClass: "bg-slate-800 text-white border-slate-800 shadow-xs",
  },
  Obsolete: {
    label: "Obsolete",
    description:
      "Legacy syllabus artifact. Pass the exam, do not build a career on it.",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200/90 ring-rose-600/10",
    dotClass: "bg-rose-400",
    activeFilterClass: "bg-rose-700 text-white border-rose-700 shadow-xs",
  },
};

export const FRONTIER_TAG_TOKENS: Record<FrontierTag, TagToken> = {
  Standardizing: {
    label: "Standardizing",
    description: "Converging into 2026 industry baselines and official guidelines.",
    badgeClass:
      "bg-indigo-50 text-indigo-800 border-indigo-200/90 ring-indigo-600/10",
    dotClass: "bg-indigo-500",
    activeFilterClass: "bg-indigo-700 text-white border-indigo-700 shadow-xs",
  },
  "Emerging Frontier": {
    label: "Emerging Frontier",
    description: "Rapidly gaining adoption; specs and workflows still evolve.",
    badgeClass:
      "bg-amber-50 text-amber-800 border-amber-200/90 ring-amber-600/10",
    dotClass: "bg-amber-500",
    activeFilterClass: "bg-amber-600 text-white border-amber-600 shadow-xs",
  },
  "High Volatility": {
    label: "High Volatility",
    description:
      "High leverage today, extreme tool churn. Learn principles, not hype.",
    badgeClass:
      "bg-orange-50 text-orange-800 border-orange-200/90 ring-orange-600/10",
    dotClass: "bg-orange-500",
    activeFilterClass: "bg-orange-600 text-white border-orange-600 shadow-xs",
  },
};

export const STAGE_TOKENS: Record<
  ApplicationStage,
  { badgeClass: string; dotClass: string }
> = {
  Interested: {
    badgeClass: "bg-[#EFF6FF] text-[#1E40AF] border-blue-200",
    dotClass: "bg-[#2563EB]",
  },
  Endorsed: {
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    dotClass: "bg-indigo-500",
  },
  Interviewing: {
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    dotClass: "bg-amber-500",
  },
  Accepted: {
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    dotClass: "bg-emerald-500",
  },
};

export function getVolatilityMeta(score: number): {
  label: string;
  barFillClass: string;
  textClass: string;
} {
  const clamped = Math.max(1, Math.min(5, Math.round(score)));
  if (clamped <= 2) {
    return {
      label: clamped === 1 ? "Stabilizing" : "Moderate Shift",
      barFillClass: "bg-[#2563EB]",
      textClass: "text-[#1E40AF]",
    };
  }
  if (clamped === 3) {
    return {
      label: "Active Evolution",
      barFillClass: "bg-amber-500",
      textClass: "text-amber-800",
    };
  }
  return {
    label: clamped === 4 ? "Fast Churn" : "Extreme Churn",
    barFillClass: "bg-orange-600",
    textClass: "text-orange-800",
  };
}

export const SURFACE_TOKENS = {
  /** Royal blue outer frame shared by Login Landing Page and Main Workspace */
  outerBlueCanvas:
    "min-h-screen bg-gradient-to-br from-[#335EEA] via-[#2B59E8] to-[#1D4ED8] text-[#0F172A]",
  /** Elevated white split-screen shell container */
  workspaceShell:
    "mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-white/25 bg-white shadow-[0_24px_70px_-15px_rgba(15,23,42,0.35)]",
  anchorCard:
    "bg-white border-[#E2E8F0] hover:border-blue-300/90 transition-all duration-200",
  frontierCard:
    "bg-white border-[#E2E8F0] hover:border-[#2563EB]/60 transition-all duration-200",
  anchorBanner: "bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]",
  frontierBanner: "bg-[#EFF6FF]/75 border-blue-200/90 text-[#0F172A]",
  primaryButton:
    "bg-[#2563EB] text-white hover:bg-[#1E40AF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 transition-colors",
  darkButton:
    "bg-[#0F172A] text-white hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 transition-colors",
  softBlueBadge:
    "bg-[#EFF6FF] text-[#1E40AF] border border-blue-200/80",
};
