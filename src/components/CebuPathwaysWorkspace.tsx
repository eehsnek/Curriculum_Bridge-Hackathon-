"use client";

import { useState, type CSSProperties } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  GitCompareArrows,
  MapPin,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  CEBU_CAMPUSES,
  CEBU_DISTRICTS,
  estimateCebuCommute,
  getCampusById,
} from "@/data/cebuPathways";
import { DEGREE_PROGRAMS } from "@/data/degrees";
import { STAGE_TOKENS } from "@/config/theme";
import {
  checkStudentEligibility,
  type NewPartnershipInput,
  type PathwaysSubTab,
} from "@/hooks/usePersonalizationState";
import { MetroCebuMap } from "@/components/MetroCebuMap";
import { PathwayDetailDrawer } from "@/components/PathwayDetailDrawer";
import type {
  ApplicationStage,
  CebuPartnership,
  StudentProfile,
} from "@/types/curriculum";

interface CebuPathwaysWorkspaceProps {
  studentProfile: StudentProfile;
  onUpdateProfile: (profile: StudentProfile) => void;
  subTab: PathwaysSubTab;
  onSubTabChange: (tab: PathwaysSubTab) => void;
  universityFilter: string;
  onUniversityFilterChange: (id: string) => void;
  districtFilter: string;
  onDistrictFilterChange: (district: string) => void;
  skillFilter: string | null;
  onSkillFilterChange: (skill: string | null) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  allSkills: string[];
  filteredPartnerships: CebuPartnership[];
  selectedPartnership: CebuPartnership | null;
  onSelectPartnership: (id: string) => void;
  drawerPartnership: CebuPartnership | null;
  onOpenDrawer: (id: string | null) => void;
  savedStages: Record<string, ApplicationStage>;
  savedCount: number;
  onToggleSave: (id: string) => void;
  onUpdateStage: (id: string, stage: ApplicationStage) => void;
  compareIds: string[];
  comparedPartnerships: CebuPartnership[];
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  isCompareModalOpen: boolean;
  onCompareModalOpenChange: (open: boolean) => void;
  isAddModalOpen: boolean;
  onAddModalOpenChange: (open: boolean) => void;
  onAddPartnership: (input: NewPartnershipInput) => void;
}

export function CebuPathwaysWorkspace({
  studentProfile,
  onUpdateProfile,
  subTab,
  onSubTabChange,
  universityFilter,
  onUniversityFilterChange,
  districtFilter,
  onDistrictFilterChange,
  skillFilter,
  onSkillFilterChange,
  searchQuery,
  onSearchChange,
  allSkills,
  filteredPartnerships,
  selectedPartnership,
  onSelectPartnership,
  drawerPartnership,
  onOpenDrawer,
  savedStages,
  savedCount,
  onToggleSave,
  onUpdateStage,
  compareIds,
  comparedPartnerships,
  onToggleCompare,
  onClearCompare,
  isCompareModalOpen,
  onCompareModalOpenChange,
  isAddModalOpen,
  onAddModalOpenChange,
  onAddPartnership,
}: CebuPathwaysWorkspaceProps) {
  const studentCampus = getCampusById(studentProfile.universityId);

  // Add Partnership form state
  const [newTitle, setNewTitle] = useState("");
  const [newUnivId, setNewUnivId] = useState(studentProfile.universityId);
  const [newDept, setNewDept] = useState("College of Computer Studies");
  const [newCompany, setNewCompany] = useState("");
  const [newTrackType, setNewTrackType] =
    useState<CebuPartnership["trackType"]>("OJT Track");
  const [newDegreeId, setNewDegreeId] = useState(studentProfile.degreeId);
  const [newDistrict, setNewDistrict] =
    useState<CebuPartnership["district"]>("Cebu IT Park");
  const [newOfficeHub, setNewOfficeHub] = useState("");
  const [newMinYear, setNewMinYear] = useState<2 | 3 | 4>(4);
  const [newAllowance, setNewAllowance] = useState("Paid Stipend · ₱10k/mo");
  const [newSkillsText, setNewSkillsText] = useState("React, Python, Cloud");
  const [newSummary, setNewSummary] = useState("");
  const [newFaculty, setNewFaculty] = useState("");
  const [newRecruiter, setNewRecruiter] = useState("");

  function handleCreatePartnership(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || !newCompany.trim()) return;
    onAddPartnership({
      title: newTitle,
      universityId: newUnivId,
      department: newDept,
      partnerCompany: newCompany,
      trackType: newTrackType,
      degreeId: newDegreeId,
      district: newDistrict,
      officeHub: newOfficeHub || `${newDistrict}, Cebu City`,
      minYearLevel: newMinYear,
      allowanceIndicator: newAllowance,
      techStack: newSkillsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      summary:
        newSummary.trim() ||
        `Accredited Metro Cebu university-industry track connecting students to ${newCompany}.`,
      facultyName: newFaculty,
      recruiterName: newRecruiter,
    });
    setNewTitle("");
    setNewCompany("");
    setNewOfficeHub("");
    setNewSummary("");
    onAddModalOpenChange(false);
  }

  return (
    <div
      className={`fe-panel-enter relative px-4 py-6 sm:px-6 lg:px-8 ${
        comparedPartnerships.length > 0 ? "pb-24" : ""
      }`}
    >
      {/* Two-Pane Rento Split-Screen Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT PANE: Headline, Underlined Sub-Tabs, Rento Filter Bar, Skill Pills, Partnership Grid */}
        <div className="space-y-5 lg:col-span-7">
          {/* Editorial Headline + Quick Sub-Tabs (Rento Aesthetic) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
                Find your Metro Cebu pathway
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#1E40AF]">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                Origin: {studentCampus.shortName} · Yr {studentProfile.yearLevel}
              </span>
            </div>

            {/* Clean Underlined Sub-Tabs */}
            <div className="mt-3 flex flex-wrap items-center gap-5 border-b border-[#E2E8F0] text-sm">
              {(
                [
                  { id: "all", label: "All Pathways" },
                  { id: "eligible", label: "Eligible for Me" },
                  { id: "saved", label: `My Pathways (${savedCount})` },
                ] as const
              ).map((tab) => {
                const isActive = subTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSubTabChange(tab.id)}
                    className={`border-b-2 pb-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "border-[#0F172A] text-[#0F172A]"
                        : "border-transparent text-slate-500 hover:text-[#0F172A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rento-Style Elevated Multi-Criteria Filter Pill Bar */}
          <div className="flex flex-col gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-[0_8px_28px_-14px_rgba(15,23,42,0.12)] sm:flex-row sm:items-center">
            <select
              aria-label="Filter by Cebu university"
              value={universityFilter}
              onChange={(e) => onUniversityFilterChange(e.target.value)}
              className="rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:w-36"
            >
              <option value="ALL">All Campuses</option>
              {CEBU_CAMPUSES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.shortName}
                </option>
              ))}
            </select>

            <div className="hidden h-6 w-px bg-[#E2E8F0] sm:block" />

            <select
              aria-label="Filter by Metro Cebu district"
              value={districtFilter}
              onChange={(e) => onDistrictFilterChange(e.target.value)}
              className="rounded-xl bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] focus:ring-2 focus:ring-blue-500/20 focus:outline-none sm:w-44"
            >
              <option value="ALL">All Cebu Districts</option>
              {CEBU_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <div className="hidden h-6 w-px bg-[#E2E8F0] sm:block" />

            <div className="relative flex flex-1 items-center">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search company, SAP, React, OJT..."
                className="w-full rounded-xl bg-transparent py-2 pr-3 pl-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:outline-none sm:text-sm"
              />
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-white"
              >
                <Search className="h-4 w-4" />
              </span>
            </div>
          </div>

          {/* Interactive Tech Stack & Skills Gap Matcher Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              Skill Matcher:
            </span>
            {skillFilter && (
              <button
                type="button"
                onClick={() => onSkillFilterChange(null)}
                className="inline-flex items-center gap-1 rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                <span>{skillFilter}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {allSkills.slice(0, 10).map((skill) => {
              const isSelected = skillFilter === skill;
              if (isSelected) return null;
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => onSkillFilterChange(skill)}
                  className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-blue-300 hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
                >
                  {skill}
                </button>
              );
            })}
          </div>

          {/* Scrollable 2-Column Partnership Card Grid (Rento Composition) */}
          {filteredPartnerships.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {filteredPartnerships.map((p, idx) => {
                const isSelected = selectedPartnership?.id === p.id;
                const eligibility = checkStudentEligibility(studentProfile, p);
                const stage = savedStages[p.id];
                const isCompared = compareIds.includes(p.id);
                const commute = estimateCebuCommute(
                  studentCampus.lat,
                  studentCampus.lng,
                  p.officeLat,
                  p.officeLng
                );

                return (
                  <article
                    key={p.id}
                    style={{ "--stagger": idx } as CSSProperties}
                    onClick={() => onSelectPartnership(p.id)}
                    className={`fe-fade-up group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? "border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-[0_14px_34px_-16px_rgba(37,99,235,0.3)]"
                        : "border-[#E2E8F0] hover:border-blue-300 hover:shadow-md"
                    }`}
                  >
                    {/* Crisp Visual Academic-Industry Header Banner */}
                    <div>
                      <div className="relative flex h-28 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-3.5 text-white">
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-lg bg-white/15 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide backdrop-blur-xs">
                            {p.universityShortName} × {p.partnerCompany}
                          </span>

                          <div
                            className="flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => onToggleCompare(p.id)}
                              title={
                                isCompared
                                  ? "Remove from comparison"
                                  : "Pin to compare"
                              }
                              aria-pressed={isCompared}
                              className={`rounded-lg p-1.5 transition-colors ${
                                isCompared
                                  ? "bg-white text-[#2563EB]"
                                  : "bg-white/15 text-white hover:bg-white/25"
                              }`}
                            >
                              <GitCompareArrows className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleSave(p.id)}
                              title={stage ? "Saved to My Pathways" : "Save pathway"}
                              aria-pressed={Boolean(stage)}
                              className={`rounded-lg p-1.5 transition-colors ${
                                stage
                                  ? "bg-white text-[#2563EB]"
                                  : "bg-white/15 text-white hover:bg-white/25"
                              }`}
                            >
                              <Bookmark
                                className={`h-3.5 w-3.5 ${
                                  stage ? "fill-current" : ""
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-end justify-between gap-2">
                          <span className="text-xs font-bold text-blue-100">
                            {p.allowanceIndicator}
                          </span>
                          <span className="rounded-md bg-white/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold">
                            {commute.distanceKm} km · {commute.moveItMins}m
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {eligibility.eligible && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-bold text-[#1E40AF]">
                              <BadgeCheck className="h-3 w-3 text-[#2563EB]" />
                              Eligible
                            </span>
                          )}
                          {stage && (
                            <span
                              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${STAGE_TOKENS[stage].badgeClass}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${STAGE_TOKENS[stage].dotClass}`}
                              />
                              {stage}
                            </span>
                          )}
                          {p.isUserSubmitted && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                              <Sparkles className="h-3 w-3" />
                              Live Pin
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2 text-sm font-extrabold leading-snug text-[#0F172A]">
                          {p.title}
                        </h3>
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3 w-3 shrink-0 text-[#2563EB]" />
                          <span className="truncate">{p.officeHub}</span>
                        </p>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                          {p.summary}
                        </p>

                        {/* Clickable Tech Stack Pills */}
                        <div
                          className="mt-3 flex flex-wrap gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {p.techStack.slice(0, 4).map((skill) => (
                            <button
                              key={skill}
                              type="button"
                              onClick={() =>
                                onSkillFilterChange(
                                  skillFilter === skill ? null : skill
                                )
                              }
                              className={`rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors ${
                                skillFilter === skill
                                  ? "bg-[#2563EB] text-white"
                                  : "bg-slate-100 text-slate-700 hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
                              }`}
                            >
                              {skill}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Action */}
                    <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 text-xs">
                      <span className="font-mono text-[10px] font-medium text-slate-500">
                        Yr {p.minYearLevel}+ · {p.durationHours}h
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectPartnership(p.id);
                          onOpenDrawer(p.id);
                        }}
                        className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:text-[#1E40AF]"
                      >
                        <span>Inspect Track</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-12 text-center">
              <p className="text-sm font-bold text-[#0F172A]">
                No Cebu pathways match your active filters
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try switching back to All Pathways or clearing the skill filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSubTabChange("all");
                  onUniversityFilterChange("ALL");
                  onDistrictFilterChange("ALL");
                  onSkillFilterChange(null);
                  onSearchChange("");
                }}
                className="mt-3 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                Reset pathway filters
              </button>
            </div>
          )}
        </div>

        {/* RIGHT PANE: Synchronized Interactive Metro Cebu Campus & Office Map */}
        <div className="lg:col-span-5">
          <MetroCebuMap
            partnerships={filteredPartnerships}
            selectedPartnership={selectedPartnership}
            studentProfile={studentProfile}
            onSelectPartnership={onSelectPartnership}
            onOpenDetail={(id) => onOpenDrawer(id)}
          />
        </div>
      </div>

      {/* Floating Royal Blue Side-by-Side Partnership Comparison Tray */}
      {comparedPartnerships.length > 0 && (
        <div className="fixed right-4 bottom-5 left-4 z-40 mx-auto max-w-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-400/40 bg-[#1E3A8A] px-4 py-3 text-white shadow-[0_20px_50px_-10px_rgba(15,23,42,0.5)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                <GitCompareArrows className="h-4 w-4 text-blue-300" />
                Compare Tray ({comparedPartnerships.length}/3):
              </span>
              {comparedPartnerships.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold"
                >
                  {p.universityShortName} × {p.partnerCompany.split(" ")[0]}
                  <button
                    type="button"
                    onClick={() => onToggleCompare(p.id)}
                    aria-label={`Remove ${p.title} from compare`}
                    className="rounded-full p-0.5 hover:bg-white/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClearCompare}
                className="text-xs font-medium text-blue-200 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => onCompareModalOpenChange(true)}
                className="rounded-xl bg-white px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-blue-50"
              >
                Compare Side-by-Side
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Right-Pane Partnership Detail Drawer */}
      <PathwayDetailDrawer
        partnership={drawerPartnership}
        studentProfile={studentProfile}
        savedStage={
          drawerPartnership ? savedStages[drawerPartnership.id] : undefined
        }
        onUpdateProfile={onUpdateProfile}
        onToggleSave={onToggleSave}
        onUpdateStage={onUpdateStage}
        onClose={() => onOpenDrawer(null)}
      />

      {/* Side-by-Side Partnership Comparison Modal */}
      {isCompareModalOpen && comparedPartnerships.length > 0 && (
        <div
          className="fe-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side partnership comparison"
          onClick={() => onCompareModalOpenChange(false)}
        >
          <div
            className="fe-modal-enter max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-wider text-[#2563EB] uppercase">
                  Side-by-Side Comparison
                </p>
                <h2 className="mt-0.5 text-xl font-extrabold text-[#0F172A]">
                  Compare Metro Cebu University-Industry Pathways
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onCompareModalOpenChange(false)}
                className="rounded-xl border border-[#E2E8F0] p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {comparedPartnerships.map((p) => {
                const commute = estimateCebuCommute(
                  studentCampus.lat,
                  studentCampus.lng,
                  p.officeLat,
                  p.officeLng
                );
                const elig = checkStudentEligibility(studentProfile, p);
                return (
                  <div
                    key={p.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                  >
                    <div>
                      <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1E40AF]">
                        {p.universityShortName} × {p.partnerCompany}
                      </span>
                      <h3 className="mt-2 text-sm font-extrabold text-[#0F172A]">
                        {p.title}
                      </h3>

                      <dl className="mt-4 space-y-2.5 text-xs">
                        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
                          <dt className="text-[10px] font-semibold text-slate-400 uppercase">
                            Allowance / Credit
                          </dt>
                          <dd className="mt-0.5 font-bold text-[#2563EB]">
                            {p.allowanceIndicator}
                          </dd>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
                            <dt className="text-[10px] text-slate-400">
                              Required Units
                            </dt>
                            <dd className="mt-0.5 font-bold text-[#0F172A]">
                              {p.requiredUnits} units
                            </dd>
                          </div>
                          <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
                            <dt className="text-[10px] text-slate-400">
                              OJT Hours
                            </dt>
                            <dd className="mt-0.5 font-bold text-[#0F172A]">
                              {p.durationHours} hrs
                            </dd>
                          </div>
                        </div>
                        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
                          <dt className="text-[10px] text-slate-400">
                            Commute from {studentCampus.shortName}
                          </dt>
                          <dd className="mt-0.5 font-semibold text-[#0F172A]">
                            {commute.distanceKm} km · ~{commute.moveItMins}m Move
                            It / ~{commute.jeepneyMins}m Jeep
                          </dd>
                        </div>
                        <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/70">
                          <dt className="text-[10px] text-slate-400">
                            Tech Stack
                          </dt>
                          <dd className="mt-1.5 flex flex-wrap gap-1">
                            {p.techStack.map((t) => (
                              <span
                                key={t}
                                className="rounded bg-[#EFF6FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#1E40AF]"
                              >
                                {t}
                              </span>
                            ))}
                          </dd>
                        </div>
                        <div className="flex items-center gap-1.5 pt-1 text-xs font-semibold">
                          <CheckCircle2
                            className={`h-4 w-4 ${
                              elig.eligible
                                ? "text-emerald-600"
                                : "text-amber-500"
                            }`}
                          />
                          <span>
                            {elig.eligible
                              ? "Eligible for your profile"
                              : "Check year/degree criteria"}
                          </span>
                        </div>
                      </dl>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Admin / Faculty "+ Add Partnership" Live Map Drop Modal */}
      {isAddModalOpen && (
        <div
          className="fe-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Submit new Cebu partnership"
          onClick={() => onAddModalOpenChange(false)}
        >
          <div
            className="fe-modal-enter max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-wider text-[#2563EB] uppercase">
                  Faculty / Coordinator Portal
                </p>
                <h2 className="mt-0.5 text-lg font-extrabold text-[#0F172A]">
                  Add New Metro Cebu Partnership
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onAddModalOpenChange(false)}
                className="rounded-xl border border-[#E2E8F0] p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreatePartnership} className="space-y-3.5 p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Program / Track Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Data Engineering OJT Track"
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Partner Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                    placeholder="e.g. Alliance Software Cebu"
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    University
                  </label>
                  <select
                    value={newUnivId}
                    onChange={(e) => setNewUnivId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    {CEBU_CAMPUSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.shortName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Office District
                  </label>
                  <select
                    value={newDistrict}
                    onChange={(e) =>
                      setNewDistrict(
                        e.target.value as CebuPartnership["district"]
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    {CEBU_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Target Degree
                  </label>
                  <select
                    value={newDegreeId}
                    onChange={(e) => setNewDegreeId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    {DEGREE_PROGRAMS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.shortName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Office Hub / Building
                  </label>
                  <input
                    type="text"
                    value={newOfficeHub}
                    onChange={(e) => setNewOfficeHub(e.target.value)}
                    placeholder="e.g. eBloc Tower 4, Cebu IT Park"
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Skills (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={newSkillsText}
                    onChange={(e) => setNewSkillsText(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Department
                  </label>
                  <input
                    type="text"
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Track Type
                  </label>
                  <select
                    value={newTrackType}
                    onChange={(e) =>
                      setNewTrackType(
                        e.target.value as CebuPartnership["trackType"]
                      )
                    }
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    <option value="OJT Track">OJT Track</option>
                    <option value="Capstone Pipeline">Capstone Pipeline</option>
                    <option value="Clinical Rotation">Clinical Rotation</option>
                    <option value="Audit Immersion">Audit Immersion</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Min Year Level
                  </label>
                  <select
                    value={newMinYear}
                    onChange={(e) =>
                      setNewMinYear(Number(e.target.value) as 2 | 3 | 4)
                    }
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A]"
                  >
                    <option value={2}>2nd Year+</option>
                    <option value={3}>3rd Year+</option>
                    <option value={4}>4th Year</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Allowance / Credit Indicator
                  </label>
                  <input
                    type="text"
                    value={newAllowance}
                    onChange={(e) => setNewAllowance(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Faculty OJT Coordinator
                  </label>
                  <input
                    type="text"
                    value={newFaculty}
                    onChange={(e) => setNewFaculty(e.target.value)}
                    placeholder="Optional faculty name"
                    className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Partner Campus Recruiter
                </label>
                <input
                  type="text"
                  value={newRecruiter}
                  onChange={(e) => setNewRecruiter(e.target.value)}
                  placeholder="Optional company recruiter name"
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Short Summary
                </label>
                <textarea
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="1-2 sentences describing the curriculum-to-industry track..."
                  className="mt-1 w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => onAddModalOpenChange(false)}
                  className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Drop Pin on Cebu Map</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
