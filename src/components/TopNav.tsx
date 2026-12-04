"use client";

import { ArrowLeftRight, ShieldCheck, Upload } from "lucide-react";
import type { DegreeProgram } from "@/types/curriculum";

interface TopNavProps {
  degrees: DegreeProgram[];
  activeDegree: DegreeProgram;
  onSelectDegree: (degreeId: string) => void;
  onOpenUpload: () => void;
}

export function TopNav({
  degrees,
  activeDegree,
  onSelectDegree,
  onOpenUpload,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Brand Identity */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-white shadow-xs">
              <ArrowLeftRight className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight text-stone-900 sm:text-lg">
                  Curriculum Bridge
                </h1>
                <span className="hidden rounded-full border border-stone-200 bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-600 sm:inline-block">
                  Anchor vs. Frontier
                </span>
              </div>
              <p className="text-xs text-stone-500">
                {activeDegree.curriculumYear} mapped to verified 2026 standards
              </p>
            </div>
          </div>

          {/* Mobile Upload CTA */}
          <button
            type="button"
            onClick={onOpenUpload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-stone-800 lg:hidden"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Syllabus</span>
          </button>
        </div>

        {/* Degree Switcher + Desktop Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <nav
            aria-label="Degree program switcher"
            className="inline-flex w-full items-center rounded-xl border border-stone-200 bg-stone-100/90 p-1 sm:w-auto"
          >
            {degrees.map((degree) => {
              const isActive = degree.id === activeDegree.id;
              return (
                <button
                  key={degree.id}
                  type="button"
                  onClick={() => onSelectDegree(degree.id)}
                  aria-pressed={isActive}
                  className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:flex-none sm:text-sm ${
                    isActive
                      ? "bg-white text-stone-900 shadow-xs ring-1 ring-stone-900/5"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {degree.shortName}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-1.5 text-xs font-medium text-emerald-800"
              title={`Whitelisted domains: ${activeDegree.allowedDomains.join(", ")}`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
              <span>{activeDegree.allowedDomains.length} Verified Domains</span>
            </span>

            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-stone-800"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Upload Syllabus PDF</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
