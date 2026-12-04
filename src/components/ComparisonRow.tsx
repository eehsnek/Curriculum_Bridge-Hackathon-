"use client";

import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import {
  ANCHOR_TAG_TOKENS,
  FRONTIER_TAG_TOKENS,
  SURFACE_TOKENS,
} from "@/config/theme";
import { VolatilityMeter } from "@/components/VolatilityMeter";
import { CopyAddendumButton } from "@/components/CopyAddendumButton";
import { buildFacultyAddendum } from "@/lib/addendum";
import type { Personalization } from "@/lib/personalization";
import type { CurriculumPair, DegreeProgram } from "@/types/curriculum";

interface ComparisonRowProps {
  pair: CurriculumPair;
  onCompare: (pair: CurriculumPair) => void;
  degree: DegreeProgram;
  personalization: Personalization;
}

export function ComparisonRow({
  pair,
  onCompare,
  degree,
  personalization,
}: ComparisonRowProps) {
  const anchorToken = ANCHOR_TAG_TOKENS[pair.anchor.tag];
  const frontierToken = FRONTIER_TAG_TOKENS[pair.frontier.tag];

  return (
    <article className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/65 p-3 shadow-2xs transition-all duration-200 hover:border-blue-200 hover:bg-white hover:shadow-[0_12px_32px_-16px_rgba(37,99,235,0.22)] sm:p-4">
      {/* Optional Syllabus Origin Strip */}
      {pair.isFromSyllabus && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-[#EFF6FF] px-3 py-1.5 text-xs text-[#1E40AF]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
            From Syllabus
            {pair.syllabusLabel ? ` · ${pair.syllabusLabel}` : ""}
          </span>
          <span className="font-mono text-[11px] text-[#2563EB]">
            Domain-Whitelisted Mapping
          </span>
        </div>
      )}

      {/* Split-Screen Anchor (Left) vs Frontier (Right) */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-4">
        {/* LEFT CARD: Standard Curriculum (Anchor) */}
        <div
          className={`flex flex-col justify-between rounded-xl border p-4 ${SURFACE_TOKENS.anchorCard}`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                Anchor · Curriculum
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${anchorToken.badgeClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${anchorToken.dotClass}`}
                />
                {anchorToken.label}
              </span>
            </div>

            <h3 className="mt-2.5 text-base font-bold leading-snug text-[#0F172A] sm:text-lg">
              {pair.anchor.subject}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {pair.anchor.summary}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <a
              href={pair.anchor.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-full items-center gap-1.5 text-xs font-medium text-slate-700 underline-offset-4 hover:text-[#1E40AF] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{pair.anchor.source.label}</span>
              <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                {pair.anchor.source.domain}
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT CARD: 2026 Industry Frontier */}
        <div
          className={`flex flex-col justify-between rounded-xl border p-4 ${SURFACE_TOKENS.frontierCard}`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] font-semibold tracking-wider text-[#2563EB] uppercase">
                Frontier · 2026 Standard
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${frontierToken.badgeClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${frontierToken.dotClass}`}
                />
                {frontierToken.label}
              </span>
            </div>

            <h3 className="mt-2.5 text-base font-bold leading-snug text-[#0F172A] sm:text-lg">
              {pair.frontier.topic}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {pair.frontier.summary}
            </p>

            <div className="mt-3">
              <VolatilityMeter
                score={pair.frontier.volatilityScore}
                lastMajorShift={pair.frontier.lastMajorShift}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <a
              href={pair.frontier.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex max-w-[72%] items-center gap-1.5 text-xs font-medium text-[#1E40AF] underline-offset-4 hover:text-[#2563EB] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
              <span className="truncate">{pair.frontier.source.label}</span>
              <span className="shrink-0 rounded bg-[#EFF6FF] px-1.5 py-0.5 font-mono text-[10px] text-[#1E40AF]">
                {pair.frontier.source.domain}
              </span>
            </a>

            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
              <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
              Verified: {pair.frontier.source.verifiedDate}
            </span>
          </div>
        </div>
      </div>

      {/* Row Action Footer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
        <p className="text-xs text-slate-500">
          {pair.bridgeSteps.length} actionable bridge steps ·{" "}
          {personalization.rowHint}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {personalization.showAddendumCopy && (
            <CopyAddendumButton text={buildFacultyAddendum(pair, degree)} />
          )}

          <button
            type="button"
            onClick={() => onCompare(pair)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF]"
          >
            <span>Compare &amp; Bridge</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
