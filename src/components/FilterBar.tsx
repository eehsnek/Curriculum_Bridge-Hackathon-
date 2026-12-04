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
  degree: DegreeProgram;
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
  degree,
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
      aria-label="Filter and search curriculum comparisons"
      className="rounded-2xl border border-stone-200/90 bg-white p-4 shadow-2xs"
    >
      {/* Top row: Search + counts + reset actions */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${degree.shortName} subjects, 2026 topics, or domains...`}
            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 py-2 pr-9 pl-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-0.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-lg bg-stone-100 px-2.5 py-1.5 font-medium text-stone-600">
            Showing <strong className="text-stone-900">{filteredCount}</strong>{" "}
            of {totalCount} comparisons
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-medium text-stone-700 transition-colors hover:bg-stone-50"
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear filters</span>
            </button>
          )}

          {customPairsCount > 0 && (
            <button
              type="button"
              onClick={onResetCustomPairs}
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 font-semibold text-indigo-800 transition-colors hover:bg-indigo-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset {customPairsCount} syllabus item{customPairsCount > 1 ? "s" : ""}</span>
            </button>
          )}
        </div>
      </div>

      {/* Dual Tag Filters: Anchor Shelf-Life + Frontier Volatility */}
      <div className="mt-3.5 grid grid-cols-1 gap-3 border-t border-stone-100 pt-3.5 lg:grid-cols-2">
        {/* Anchor Shelf-Life Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Anchor Shelf-Life:
          </span>
          <button
            type="button"
            onClick={() => onSelectAnchorTag("ALL")}
            aria-pressed={selectedAnchorTag === "ALL"}
            className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedAnchorTag === "ALL"
                ? "border-stone-900 bg-stone-900 text-white"
                : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:text-stone-900"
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
                onClick={() =>
                  onSelectAnchorTag(isSelected ? "ALL" : tag)
                }
                aria-pressed={isSelected}
                title={token.description}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? token.activeFilterClass
                    : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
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

        {/* Frontier Volatility Tags */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Frontier Volatility:
          </span>
          <button
            type="button"
            onClick={() => onSelectFrontierTag("ALL")}
            aria-pressed={selectedFrontierTag === "ALL"}
            className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedFrontierTag === "ALL"
                ? "border-stone-900 bg-stone-900 text-white"
                : "border-stone-200 bg-stone-50 text-stone-600 hover:border-stone-300 hover:text-stone-900"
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
                onClick={() =>
                  onSelectFrontierTag(isSelected ? "ALL" : tag)
                }
                aria-pressed={isSelected}
                title={token.description}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isSelected
                    ? token.activeFilterClass
                    : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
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
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-stone-100 pt-3 text-[11px] text-stone-500">
        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          Source Whitelist:
        </span>
        {degree.allowedDomains.map((domain) => (
          <span
            key={domain}
            className="rounded-md border border-stone-200 bg-stone-50 px-1.5 py-0.5 font-mono text-[11px] text-stone-600"
          >
            {domain}
          </span>
        ))}
      </div>
    </section>
  );
}
