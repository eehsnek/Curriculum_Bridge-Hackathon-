import type { AnchorTag, FrontierTag } from "@/types/curriculum";

/**
 * Centralized UI Design & Semantic Token Registry for Curriculum Bridge.
 *
 * UI Owner Guide:
 * Edit badge colors, card accents, volatility meter tones, and surface styles
 * here to restyle the entire platform consistently without hunting across components.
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
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200/90 ring-blue-600/10",
    dotClass: "bg-blue-500",
    activeFilterClass: "bg-blue-700 text-white border-blue-700 shadow-xs",
  },
  "Static Context": {
    label: "Static Context",
    description: "Useful institutional history or baseline, low direct job ROI.",
    badgeClass:
      "bg-slate-100 text-slate-700 border-slate-200/90 ring-slate-500/10",
    dotClass: "bg-slate-400",
    activeFilterClass: "bg-slate-700 text-white border-slate-700 shadow-xs",
  },
  Obsolete: {
    label: "Obsolete",
    description: "Legacy syllabus artifact. Pass the exam, do not build a career on it.",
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
    description: "High leverage today, extreme tool churn. Learn principles, not hype.",
    badgeClass:
      "bg-orange-50 text-orange-800 border-orange-200/90 ring-orange-600/10",
    dotClass: "bg-orange-500",
    activeFilterClass: "bg-orange-600 text-white border-orange-600 shadow-xs",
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
      barFillClass: "bg-cyan-600",
      textClass: "text-cyan-800",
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
  pageBg: "bg-stone-50 text-stone-900",
  anchorCard:
    "bg-white border-stone-200/90 hover:border-slate-300 transition-colors",
  frontierCard:
    "bg-white border-stone-200/90 hover:border-indigo-300/80 transition-colors",
  anchorBanner: "bg-slate-50 border-slate-200/90 text-slate-900",
  frontierBanner: "bg-amber-50/60 border-amber-200/80 text-stone-900",
};
