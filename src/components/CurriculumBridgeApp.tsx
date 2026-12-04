"use client";

import { useEffect, useMemo, useRef } from "react";
import { CheckCircle2, FilterX, X } from "lucide-react";
import { SURFACE_TOKENS } from "@/config/theme";
import { useCurriculumState } from "@/hooks/useCurriculumState";
import { useUserProfile } from "@/hooks/useUserProfile";
import {
  getPersonalization,
  orderPairsForProfile,
} from "@/lib/personalization";
import { TopNav } from "@/components/TopNav";
import { TradeOffBanners } from "@/components/TradeOffBanners";
import { FilterBar } from "@/components/FilterBar";
import { ComparisonRow } from "@/components/ComparisonRow";
import { StrategyDrawer } from "@/components/StrategyDrawer";
import { SyllabusUploadModal } from "@/components/SyllabusUploadModal";
import { OnboardingModal } from "@/components/OnboardingModal";

export function CurriculumBridgeApp() {
  const state = useCurriculumState();
  const {
    profile,
    isHydrated,
    isOnboardingOpen,
    openOnboarding,
    closeOnboarding,
    saveProfile,
    updateProfileDegree,
    resetProfile,
  } = useUserProfile();

  const personalization = useMemo(
    () => getPersonalization(profile, state.activeDegree),
    [profile, state.activeDegree]
  );

  // Dynamic default sort driven by the profile's emphasized tags
  const orderedPairs = useMemo(
    () => orderPairsForProfile(state.filteredPairs, personalization),
    [state.filteredPairs, personalization]
  );

  // Restore the saved degree once the zero-auth profile hydrates
  const hasAppliedStoredDegree = useRef(false);
  useEffect(() => {
    if (!isHydrated || hasAppliedStoredDegree.current) return;
    hasAppliedStoredDegree.current = true;
    if (profile) state.setActiveDegreeId(profile.degreeId);
  }, [isHydrated, profile, state.setActiveDegreeId]);

  return (
    <div className={`min-h-screen ${SURFACE_TOKENS.pageBg}`}>
      <TopNav
        degrees={state.degrees}
        activeDegree={state.activeDegree}
        personalization={personalization}
        onSelectDegree={(degreeId) => {
          state.setActiveDegreeId(degreeId);
          updateProfileDegree(degreeId);
        }}
        onOpenUpload={() => state.setIsUploadModalOpen(true)}
        onOpenProfile={openOnboarding}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Degree Context Intro */}
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
              {state.activeDegree.name}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {state.activeDegree.tagline}
            </p>
          </div>
          <p className="text-xs font-medium text-stone-500">
            Click <strong className="text-stone-800">Compare &amp; Bridge</strong>{" "}
            on any row for{" "}
            {personalization.persona === "faculty"
              ? "syllabus patch notes"
              : "Exam vs. Career strategy"}
            .
          </p>
        </div>

        {/* Persona reminder: don't skip fundamentals for volatile buzzwords */}
        {personalization.persona === "early-student" && (
          <div
            role="status"
            className="animate-bridge-in flex items-start gap-2 rounded-xl border border-emerald-200/90 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <p className="leading-relaxed">
              <strong className="font-semibold">
                1st–2nd Year fundamentals first.
              </strong>{" "}
              Timeless Core &amp; Foundational anchors are sorted to the top —
              don&apos;t skip them for volatile 2026 buzzwords.
            </p>
          </div>
        )}

        {/* Persistent Anchor vs Frontier Trade-Off Banners */}
        <TradeOffBanners degree={state.activeDegree} />

        {/* Dual Tag Filter Bar + Instant Search */}
        <FilterBar
          degree={state.activeDegree}
          selectedAnchorTag={state.selectedAnchorTag}
          onSelectAnchorTag={state.setSelectedAnchorTag}
          selectedFrontierTag={state.selectedFrontierTag}
          onSelectFrontierTag={state.setSelectedFrontierTag}
          searchQuery={state.searchQuery}
          onSearchChange={state.setSearchQuery}
          hasActiveFilters={state.hasActiveFilters}
          onClearFilters={state.clearFilters}
          filteredCount={orderedPairs.length}
          totalCount={state.allPairsForDegree.length}
          customPairsCount={state.customPairsCount}
          onResetCustomPairs={state.resetCustomPairsForActiveDegree}
        />

        {/* P1 Upload Feedback Banner */}
        {state.lastUploadNotice && (
          <div
            role="status"
            className="flex items-start justify-between gap-3 rounded-xl border border-indigo-200 bg-indigo-50/80 px-4 py-3 text-xs text-indigo-950"
          >
            <div className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
              <p className="leading-relaxed">{state.lastUploadNotice}</p>
            </div>
            <button
              type="button"
              onClick={() => state.setLastUploadNotice(null)}
              aria-label="Dismiss notice"
              className="rounded p-0.5 text-indigo-600 hover:bg-indigo-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Split-Screen Comparison Grid */}
        {orderedPairs.length > 0 ? (
          <section
            aria-label="Anchor versus Frontier curriculum rows"
            className="space-y-4"
          >
            {orderedPairs.map((pair) => (
              <ComparisonRow
                key={pair.id}
                pair={pair}
                degree={state.activeDegree}
                personalization={personalization}
                onCompare={state.setSelectedPair}
              />
            ))}
          </section>
        ) : (
          <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
            <FilterX className="h-8 w-8 text-stone-400" />
            <h3 className="mt-3 text-base font-bold text-stone-900">
              No curriculum pairs match these filters
            </h3>
            <p className="mt-1 max-w-md text-sm text-stone-500">
              Try clearing your Anchor or Frontier tag selection, or adjust your
              search terms.
            </p>
            <button
              type="button"
              onClick={state.clearFilters}
              className="mt-4 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
            >
              Reset all filters
            </button>
          </section>
        )}
      </main>

      <footer className="mt-10 border-t border-stone-200/80 bg-white/80 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="font-semibold text-stone-800">
              Curriculum Bridge
            </strong>{" "}
            — Anchor vs. Frontier · Built for honest academic-to-industry
            navigation.
          </p>
          <p>All outbound links are constrained to verified primary domains.</p>
        </div>
      </footer>

      {/* Compare & Bridge Strategy Slide-Over Drawer */}
      <StrategyDrawer
        pair={state.selectedPair}
        degree={state.activeDegree}
        personalization={personalization}
        onClose={() => state.setSelectedPair(null)}
      />

      {/* P1 Syllabus Upload Modal */}
      <SyllabusUploadModal
        isOpen={state.isUploadModalOpen}
        degree={state.activeDegree}
        onClose={() => state.setIsUploadModalOpen(false)}
        onMapped={(degreeId, newPairs, notice) => {
          state.addSyllabusPairs(degreeId, newPairs);
          state.clearFilters();
          state.setLastUploadNotice(notice);
        }}
      />

      {/* Zero-Auth Onboarding / Personalization Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        profile={profile}
        onClose={closeOnboarding}
        onComplete={(draft) => {
          saveProfile(draft);
          state.setActiveDegreeId(draft.degreeId);
        }}
        onReset={resetProfile}
      />
    </div>
  );
}
