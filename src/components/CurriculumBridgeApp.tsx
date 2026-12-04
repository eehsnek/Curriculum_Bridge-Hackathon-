"use client";

import { useEffect, useMemo } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FilterX,
  GraduationCap,
  Lightbulb,
  MapPin,
  X,
} from "lucide-react";
import { SURFACE_TOKENS } from "@/config/theme";
import { getCampusById } from "@/data/cebuPathways";
import { useCurriculumState } from "@/hooks/useCurriculumState";
import { usePersonalizationState } from "@/hooks/usePersonalizationState";
import { AuthLanding } from "@/components/AuthLanding";
import { TopNav } from "@/components/TopNav";
import { TradeOffBanners } from "@/components/TradeOffBanners";
import { FilterBar } from "@/components/FilterBar";
import { ComparisonRow } from "@/components/ComparisonRow";
import { StrategyDrawer } from "@/components/StrategyDrawer";
import { SyllabusUploadModal } from "@/components/SyllabusUploadModal";
import { CebuPathwaysWorkspace } from "@/components/CebuPathwaysWorkspace";
import { OnboardingModal } from "@/components/OnboardingModal";
import { useUserProfile, type ProfileDraft } from "@/hooks/useUserProfile";
import {
  getPersonalization,
  orderPairsForProfile,
} from "@/lib/personalization";

export function CurriculumBridgeApp() {
  const curriculum = useCurriculumState();
  const personalization = usePersonalizationState();
  const userProfile = useUserProfile();

  // Zero-auth onboarding persona, derived from the localStorage profile
  const persona = useMemo(
    () => getPersonalization(userProfile.profile, curriculum.activeDegree),
    [userProfile.profile, curriculum.activeDegree]
  );

  // Dynamic default focus: persona-emphasized tags first, syllabus pairs pinned
  const visiblePairs = useMemo(
    () => orderPairsForProfile(curriculum.filteredPairs, persona),
    [curriculum.filteredPairs, persona]
  );

  const handleProfileComplete = (draft: ProfileDraft) => {
    const next = userProfile.saveProfile(draft);
    curriculum.setActiveDegreeId(next.degreeId);
    // Keep the campus/degree identity pill in sync with the onboarding choice
    personalization.setStudentProfile((prev) =>
      prev
        ? {
            ...prev,
            degreeId: next.degreeId,
            yearLevel:
              next.role === "student"
                ? next.studentStage === "early"
                  ? 2
                  : 4
                : prev.yearLevel,
          }
        : prev
    );
  };

  const handleSelectDegree = (degreeId: string) => {
    curriculum.setActiveDegreeId(degreeId);
    userProfile.updateProfileDegree(degreeId);
  };

  // Sync student's personalized degree with the Curriculum Bridge view on sign-in
  useEffect(() => {
    if (personalization.studentProfile?.degreeId) {
      curriculum.setActiveDegreeId(personalization.studentProfile.degreeId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [personalization.studentProfile?.degreeId]);

  // Avoid flash before localStorage hydrates
  if (!personalization.hasHydrated || !userProfile.isHydrated) {
    return (
      <div
        className={`${SURFACE_TOKENS.outerBlueCanvas} flex items-center justify-center`}
      >
        <div className="rounded-2xl bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs">
          Loading Curriculum Bridge...
        </div>
      </div>
    );
  }

  // Royal Blue Split-Screen Auth Landing Page (Image 2 Inspiration)
  if (!personalization.studentProfile) {
    return <AuthLanding onSignIn={personalization.signIn} />;
  }

  const studentCampus = getCampusById(
    personalization.studentProfile.universityId
  );

  return (
    <div
      className={`${SURFACE_TOKENS.outerBlueCanvas} px-2.5 py-3 sm:px-5 sm:py-5 lg:px-7 lg:py-6`}
    >
      {/* Unified Elevated Rounded-3xl White App Container */}
      <div className={SURFACE_TOKENS.workspaceShell}>
        <TopNav
          activeTab={personalization.activeWorkspaceTab}
          onSelectTab={personalization.setActiveWorkspaceTab}
          studentProfile={personalization.studentProfile}
          savedPathwaysCount={personalization.savedCount}
          onOpenUploadSyllabus={() => curriculum.setIsUploadModalOpen(true)}
          onOpenAddPartnership={() =>
            personalization.setIsAddPartnershipOpen(true)
          }
          onSignOut={personalization.signOut}
          personalization={persona}
          onOpenProfile={userProfile.openOnboarding}
        />

        {personalization.activeWorkspaceTab === "curriculum" ? (
          <main className="space-y-5 px-4 py-6 sm:px-6 lg:px-8">
            {/* Personalized Student Context Bar linking seamlessly to Cebu Pathways */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-200/80 bg-gradient-to-r from-[#EFF6FF] via-white to-[#F8FAFC] p-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-xs">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-wider text-[#2563EB] uppercase">
                    Personalized Workspace · {studentCampus.shortName} · Year{" "}
                    {personalization.studentProfile.yearLevel}
                  </p>
                  <h1 className="text-lg font-extrabold tracking-tight text-[#0F172A] sm:text-xl">
                    {curriculum.activeDegree.name}
                  </h1>
                  <p className="text-xs text-slate-600">
                    {curriculum.activeDegree.tagline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => personalization.setActiveWorkspaceTab("pathways")}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-bold text-[#1E40AF] shadow-2xs transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>Explore Metro Cebu OJT Pathways</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Persistent Anchor vs Frontier Trade-Off Banners */}
            <TradeOffBanners degree={curriculum.activeDegree} />

            {/* Early-stage reminder: fundamentals before frontier hype */}
            {persona.persona === "early-student" && (
              <div className="animate-bridge-in flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-900">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <p className="leading-relaxed">
                  <strong className="font-bold">Fundamentals first.</strong>{" "}
                  Timeless Core &amp; Foundational anchors are pinned to the top
                  — do not skip them for volatile 2026 buzzwords.
                </p>
              </div>
            )}

            {/* Unified Degree Switcher + Dual Tag Filter Bar + Instant Search */}
            <FilterBar
              degrees={curriculum.degrees}
              degree={curriculum.activeDegree}
              onSelectDegree={handleSelectDegree}
              selectedAnchorTag={curriculum.selectedAnchorTag}
              onSelectAnchorTag={curriculum.setSelectedAnchorTag}
              selectedFrontierTag={curriculum.selectedFrontierTag}
              onSelectFrontierTag={curriculum.setSelectedFrontierTag}
              searchQuery={curriculum.searchQuery}
              onSearchChange={curriculum.setSearchQuery}
              hasActiveFilters={curriculum.hasActiveFilters}
              onClearFilters={curriculum.clearFilters}
              filteredCount={curriculum.filteredPairs.length}
              totalCount={curriculum.allPairsForDegree.length}
              customPairsCount={curriculum.customPairsCount}
              onResetCustomPairs={curriculum.resetCustomPairsForActiveDegree}
            />

            {/* P1 Upload Feedback Banner */}
            {curriculum.lastUploadNotice && (
              <div
                role="status"
                className="flex items-start justify-between gap-3 rounded-2xl border border-blue-200 bg-[#EFF6FF] px-4 py-3 text-xs text-[#1E3A8A]"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <p className="leading-relaxed">
                    {curriculum.lastUploadNotice}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => curriculum.setLastUploadNotice(null)}
                  aria-label="Dismiss notice"
                  className="rounded p-0.5 text-[#2563EB] hover:bg-blue-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {/* Split-Screen Comparison Grid */}
            {visiblePairs.length > 0 ? (
              <section
                aria-label="Anchor versus Frontier curriculum rows"
                className="space-y-4"
              >
                {visiblePairs.map((pair) => (
                  <ComparisonRow
                    key={pair.id}
                    pair={pair}
                    onCompare={curriculum.setSelectedPair}
                    degree={curriculum.activeDegree}
                    personalization={persona}
                  />
                ))}
              </section>
            ) : (
              <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-14 text-center">
                <FilterX className="h-8 w-8 text-slate-400" />
                <h3 className="mt-3 text-base font-bold text-[#0F172A]">
                  No curriculum pairs match these filters
                </h3>
                <p className="mt-1 max-w-md text-sm text-slate-500">
                  Try clearing your Anchor or Frontier tag selection, or adjust
                  your search terms.
                </p>
                <button
                  type="button"
                  onClick={curriculum.clearFilters}
                  className="mt-4 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  Reset all filters
                </button>
              </section>
            )}
          </main>
        ) : (
          <CebuPathwaysWorkspace
            studentProfile={personalization.studentProfile}
            onUpdateProfile={personalization.setStudentProfile}
            subTab={personalization.subTab}
            onSubTabChange={personalization.setSubTab}
            universityFilter={personalization.universityFilter}
            onUniversityFilterChange={personalization.setUniversityFilter}
            districtFilter={personalization.districtFilter}
            onDistrictFilterChange={personalization.setDistrictFilter}
            skillFilter={personalization.skillFilter}
            onSkillFilterChange={personalization.setSkillFilter}
            searchQuery={personalization.pathwaySearch}
            onSearchChange={personalization.setPathwaySearch}
            allSkills={personalization.allSkills}
            filteredPartnerships={personalization.filteredPartnerships}
            selectedPartnership={personalization.selectedPartnership}
            onSelectPartnership={personalization.setSelectedPartnershipId}
            drawerPartnership={personalization.drawerPartnership}
            onOpenDrawer={personalization.setDrawerPartnershipId}
            savedStages={personalization.savedStages}
            savedCount={personalization.savedCount}
            onToggleSave={personalization.toggleSavePartnership}
            onUpdateStage={personalization.updateApplicationStage}
            compareIds={personalization.compareIds}
            comparedPartnerships={personalization.comparedPartnerships}
            onToggleCompare={personalization.toggleCompareId}
            onClearCompare={personalization.clearCompareIds}
            isCompareModalOpen={personalization.isCompareModalOpen}
            onCompareModalOpenChange={personalization.setIsCompareModalOpen}
            isAddModalOpen={personalization.isAddPartnershipOpen}
            onAddModalOpenChange={personalization.setIsAddPartnershipOpen}
            onAddPartnership={personalization.addPartnership}
          />
        )}

        {/* Unified Workspace Footer */}
        <footer className="mt-6 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
            <p>
              <strong className="font-bold text-[#0F172A]">
                Curriculum Bridge
              </strong>{" "}
              · Anchor vs. Frontier &amp; Metro Cebu SugboPath Portal
            </p>
            <p>
              All external curriculum links are constrained to verified primary
              domains.
            </p>
          </div>
        </footer>
      </div>

      {/* Compare & Bridge Strategy Slide-Over Drawer */}
      <StrategyDrawer
        pair={curriculum.selectedPair}
        onClose={() => curriculum.setSelectedPair(null)}
        degree={curriculum.activeDegree}
        personalization={persona}
      />

      {/* P1 Syllabus Upload Modal */}
      <SyllabusUploadModal
        isOpen={curriculum.isUploadModalOpen}
        degree={curriculum.activeDegree}
        onClose={() => curriculum.setIsUploadModalOpen(false)}
        onMapped={(degreeId, newPairs, notice) => {
          curriculum.addSyllabusPairs(degreeId, newPairs);
          curriculum.clearFilters();
          curriculum.setLastUploadNotice(notice);
        }}
      />

      {/* Zero-Auth Onboarding & Personalization (feature 4.5) */}
      <OnboardingModal
        isOpen={userProfile.isOnboardingOpen}
        profile={userProfile.profile}
        onClose={userProfile.closeOnboarding}
        onComplete={handleProfileComplete}
        onReset={userProfile.resetProfile}
      />
    </div>
  );
}
