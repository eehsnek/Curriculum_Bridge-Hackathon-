"use client";

import { RotateCcw, Search, ShieldCheck, X } from "lucide-react";
import {
  ANCHOR_TAGS,
  ANCHOR_TAG_TOKENS,
  FRONTIER_TAGS,
  FRONTIER_TAG_TOKENS,
} from "@/config/theme";
import type { AnchorTag, DegreeProgram, FrontierTag } from "@/types/curriculum";

interface FilterBarProps {
  degrees: DegreeProgram[];
  degree: DegreeProgram;
  onSelectDegree: (degreeId: string) => void;
  selectedAnchorTag: AnchorTag | "ALL";
  onSelectAnchorTag: (tag: AnchorTag | "ALL") => void;
  selectedFrontierTag: FrontierTag | "ALL";
  onSelectFrontierTag: (tag: FrontierTag | "ALL") => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  filteredCount: number;
  totalCount: number;
  customPairsCount: number;
  onResetCustomPairs: () => void;
}

export function FilterBar({
  degrees,
  degree,
  onSelectDegree,
  selectedAnchorTag,
  onSelectAnchorTag,
  selectedFrontierTag,
  onSelectFrontierTag,
  searchQuery,
  onSearchChange,
  hasActiveFilters,
  onClearFilters,
  filteredCount,
  totalCount,
  customPairsCount,
  onResetCustomPairs,
}: FilterBarProps) {
  return (
    <section
      aria-label="Degree switcher, search, and tag filters"
      className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)]"
    >
      {/* Rento-Inspired Unified Horizontal Search & Degree Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Segmented Degree Switcher */}
        <div
          role="group"
          aria-label="Degree program switcher"
          className="inline-flex items-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1"
        >
          {degrees.map((item) => {
            const isActive = item.id === degree.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectDegree(item.id)}
                aria-pressed={isActive}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                {item.shortName}
              </button>
            );
          })}
        </div>

        {/* Elevated Search Pill Input */}
        <div className="flex flex-1 items-center gap-2 lg:max-w-md">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={`Search ${degree.shortName} subjects, 2026 topics, domains...`}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-9 pl-10 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/15 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <span className="hidden shrink-0 rounded-xl bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#1E40AF] sm:inline-block">
            {filteredCount}/{totalCount}
          </span>
        </div>

        {/* Utility Actions */}
        {(hasActiveFilters || customPairsCount > 0) && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onClearFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            )}

            {customPairsCount > 0 && (
              <button
                type="button"
                onClick={onResetCustomPairs}
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-[#EFF6FF] px-3 py-2 font-semibold text-[#1E40AF] transition-colors hover:bg-blue-100/80"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>
                  Reset {customPairsCount} syllabus item
                  {customPairsCount > 1 ? "s" : ""}
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Dual Tag Filters: Anchor Shelf-Life + Frontier Volatility */}
      <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3.5 lg:grid-cols-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            Anchor Shelf-Life:
          </span>
          <button
            type="button"
            onClick={() => onSelectAnchorTag("ALL")}
            aria-pressed={selectedAnchorTag === "ALL"}
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
              selectedAnchorTag === "ALL"
                ? "border-[#0F172A] bg-[#0F172A] text-white"
                : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 hover:border-slate-300 hover:text-[#0F172A]"
            }`}
          >
            All
          </button>
          {ANCHOR_TAGS.map((tag) => {
            const token = ANCHOR_TAG_TOKENS[tag];
            const isSelected = selectedAnchorTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectAnchorTag(isSelected ? "ALL" : tag)}
                aria-pressed={isSelected}
                title={token.description}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  isSelected
                    ? token.activeFilterClass
                    : "border-[#E2E8F0] bg-white text-slate-700 hover:border-blue-200 hover:bg-[#EFF6FF]/60"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-white" : token.dotClass
                  }`}
                />
                {token.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            Frontier Volatility:
          </span>
          <button
            type="button"
            onClick={() => onSelectFrontierTag("ALL")}
            aria-pressed={selectedFrontierTag === "ALL"}
            className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
              selectedFrontierTag === "ALL"
                ? "border-[#2563EB] bg-[#2563EB] text-white"
                : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 hover:border-slate-300 hover:text-[#0F172A]"
            }`}
          >
            All
          </button>
          {FRONTIER_TAGS.map((tag) => {
            const token = FRONTIER_TAG_TOKENS[tag];
            const isSelected = selectedFrontierTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => onSelectFrontierTag(isSelected ? "ALL" : tag)}
                aria-pressed={isSelected}
                title={token.description}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  isSelected
                    ? token.activeFilterClass
                    : "border-[#E2E8F0] bg-white text-slate-700 hover:border-blue-200 hover:bg-[#EFF6FF]/60"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-white" : token.dotClass
                  }`}
                />
                {token.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Whitelist Strip */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1 font-semibold text-[#1E40AF]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
          Verified Source Whitelist:
        </span>
        {degree.allowedDomains.map((domain) => (
          <span
            key={domain}
            className="rounded-md border border-blue-100 bg-[#EFF6FF]/70 px-1.5 py-0.5 font-mono text-[11px] text-[#1E40AF]"
          >
            {domain}
          </span>
        ))}
      </div>
    </section>
  );
}
