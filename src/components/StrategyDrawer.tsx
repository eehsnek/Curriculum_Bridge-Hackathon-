"use client";

import { useEffect } from "react";
import {
  BadgeCheck,
  Briefcase,
  Compass,
  ExternalLink,
  GraduationCap,
  X,
} from "lucide-react";
import { ANCHOR_TAG_TOKENS, FRONTIER_TAG_TOKENS } from "@/config/theme";
import { CopyAddendumButton } from "@/components/CopyAddendumButton";
import { VolatilityMeter } from "@/components/VolatilityMeter";
import { buildFacultyAddendum } from "@/lib/addendum";
import type { Personalization } from "@/lib/personalization";
import type { CurriculumPair, DegreeProgram } from "@/types/curriculum";

interface StrategyDrawerProps {
  pair: CurriculumPair | null;
  degree: DegreeProgram;
  personalization: Personalization;
  onClose: () => void;
}

export function StrategyDrawer({
  pair,
  degree,
  personalization,
  onClose,
}: StrategyDrawerProps) {
  useEffect(() => {
    if (!pair) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [pair, onClose]);

  if (!pair) return null;

  const anchorToken = ANCHOR_TAG_TOKENS[pair.anchor.tag];
  const frontierToken = FRONTIER_TAG_TOKENS[pair.frontier.tag];

  const examSection = (
    <section
      key="exam"
      className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
    >
      <div className="flex items-center gap-2 text-slate-900">
        <GraduationCap className="h-4 w-4 text-slate-700" />
        <h3 className="text-sm font-bold">{personalization.examHeading}</h3>
      </div>
      <p className="mt-1 text-[11px] font-medium text-slate-500">
        {personalization.examSubheading}
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
        {pair.anchor.examAdvice}
      </p>
      {personalization.showAddendumCopy && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3">
          <CopyAddendumButton text={buildFacultyAddendum(pair, degree)} />
          <span className="text-[11px] text-slate-500">
            Paste into your lecture slides or LMS announcement.
          </span>
        </div>
      )}
    </section>
  );

  const careerSection = (
    <section
      key="career"
      className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4"
    >
      <div className="flex items-center gap-2 text-stone-900">
        <Briefcase className="h-4 w-4 text-amber-700" />
        <h3 className="text-sm font-bold">Career Strategy (2026 Frontier)</h3>
      </div>
      <p className="mt-1 text-[11px] font-medium text-amber-800/80">
        How to adopt 2026 skills without getting burned by hype
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
        {pair.frontier.careerAdvice}
      </p>
    </section>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="strategy-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-5 py-4 sm:px-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
              Compare &amp; Bridge Strategy
            </p>
            <h2
              id="strategy-drawer-title"
              className="mt-1 text-lg font-bold leading-snug text-stone-900"
            >
              {pair.anchor.subject}{" "}
              <span className="font-normal text-stone-400">→</span>{" "}
              {pair.frontier.topic}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${anchorToken.badgeClass}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${anchorToken.dotClass}`} />
                Anchor: {anchorToken.label}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${frontierToken.badgeClass}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${frontierToken.dotClass}`}
                />
                Frontier: {frontierToken.label}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close strategy drawer"
            className="rounded-lg border border-stone-200 p-1.5 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Scroll Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Volatility Overview */}
          <VolatilityMeter
            score={pair.frontier.volatilityScore}
            lastMajorShift={pair.frontier.lastMajorShift}
          />

          {/* Exam / Patch Note (Left) vs Career Strategy (Right) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {personalization.careerFirst ? (
              <>
                {careerSection}
                {examSection}
              </>
            ) : (
              <>
                {examSection}
                {careerSection}
              </>
            )}
          </div>

          {/* The Bridge: Concrete Steps */}
          <section className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-stone-900">
                The Bridge: Classroom Theory → 2026 Practice
              </h3>
            </div>
            <ol className="mt-3.5 space-y-3">
              {pair.bridgeSteps.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-900 font-mono text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-relaxed text-stone-700">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Verified Primary Source Portal */}
          <section className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Verified Primary Sources
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
                <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                Whitelisted Portal
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={pair.anchor.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-lg border border-stone-200 bg-white p-3 transition-colors hover:border-slate-400"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Anchor Reference
                </span>
                <span className="mt-1 text-sm font-semibold text-stone-900">
                  {pair.anchor.source.label}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-slate-600">
                  <ExternalLink className="h-3 w-3 shrink-0" />
                  {pair.anchor.source.domain} · {pair.anchor.source.verifiedDate}
                </span>
              </a>

              <a
                href={pair.frontier.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-lg border border-indigo-200 bg-white p-3 transition-colors hover:border-indigo-400"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                  2026 Frontier Standard
                </span>
                <span className="mt-1 text-sm font-semibold text-stone-900">
                  {pair.frontier.source.label}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-indigo-700">
                  <ExternalLink className="h-3 w-3 shrink-0" />
                  {pair.frontier.source.domain} ·{" "}
                  {pair.frontier.source.verifiedDate}
                </span>
              </a>
            </div>
          </section>
        </div>

        {/* Drawer Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 bg-stone-50 px-5 py-3.5 sm:px-6">
          <p className="text-xs text-stone-500">
            Press{" "}
            <kbd className="rounded border border-stone-300 bg-white px-1.5 py-0.5 font-mono text-[10px]">
              Esc
            </kbd>{" "}
            to close
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
