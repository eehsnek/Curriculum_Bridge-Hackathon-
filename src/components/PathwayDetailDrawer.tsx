"use client";

import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Bike,
  Bookmark,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  Footprints,
  GraduationCap,
  Mail,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import {
  CEBU_CAMPUSES,
  estimateCebuCommute,
  getCampusById,
} from "@/data/cebuPathways";
import { DEGREE_PROGRAMS } from "@/data/degrees";
import { APPLICATION_STAGES, STAGE_TOKENS } from "@/config/theme";
import { checkStudentEligibility } from "@/hooks/usePersonalizationState";
import type {
  ApplicationStage,
  CebuPartnership,
  StudentProfile,
} from "@/types/curriculum";

interface PathwayDetailDrawerProps {
  partnership: CebuPartnership | null;
  studentProfile: StudentProfile;
  savedStage?: ApplicationStage;
  onUpdateProfile: (profile: StudentProfile) => void;
  onToggleSave: (id: string) => void;
  onUpdateStage: (id: string, stage: ApplicationStage) => void;
  onClose: () => void;
}

type DrawerTab = "eligibility" | "commute" | "directory";

export function PathwayDetailDrawer({
  partnership,
  studentProfile,
  savedStage,
  onUpdateProfile,
  onToggleSave,
  onUpdateStage,
  onClose,
}: PathwayDetailDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>("eligibility");
  const [commuteOriginId, setCommuteOriginId] = useState(
    studentProfile.universityId
  );

  useEffect(() => {
    setCommuteOriginId(studentProfile.universityId);
  }, [studentProfile.universityId]);

  useEffect(() => {
    if (!partnership) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [partnership, onClose]);

  if (!partnership) return null;

  const eligibility = checkStudentEligibility(studentProfile, partnership);
  const originCampus = getCampusById(commuteOriginId);
  const commute = estimateCebuCommute(
    originCampus.lat,
    originCampus.lng,
    partnership.officeLat,
    partnership.officeLng
  );

  return (
    <div
      className="fe-backdrop-enter fixed inset-0 z-50 flex justify-end bg-[#0F172A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pathway-drawer-title"
      onClick={onClose}
    >
      <div
        className="fe-drawer-enter flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-[#E2E8F0] px-5 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1E40AF]">
                  {partnership.universityShortName} × {partnership.partnerCompany}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                  <ShieldCheck className="h-3 w-3 text-emerald-600" />
                  {partnership.moaStatus}
                </span>
              </div>
              <h2
                id="pathway-drawer-title"
                className="mt-2 text-lg font-extrabold text-[#0F172A]"
              >
                {partnership.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-500">
                {partnership.department} · {partnership.officeHub}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close partnership drawer"
              className="rounded-xl border border-[#E2E8F0] p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Drawer Sub-Tabs */}
          <div className="mt-4 flex gap-5 border-b border-transparent text-xs font-semibold">
            {(
              [
                { id: "eligibility", label: "Eligibility & Tracker" },
                { id: "commute", label: "Live Cebu Commute" },
                { id: "directory", label: "Coordinators & MOA" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 pb-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-[#2563EB] text-[#2563EB]"
                    : "border-transparent text-slate-500 hover:text-[#0F172A]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {activeTab === "eligibility" && (
            <>
              {/* Interactive OJT & Curriculum Eligibility Checker */}
              <section className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/65 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4 text-[#2563EB]" />
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      Interactive OJT &amp; Curriculum Eligibility Checker
                    </h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      eligibility.eligible
                        ? "bg-[#2563EB] text-white"
                        : "bg-amber-100 text-amber-900"
                    }`}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {eligibility.eligible ? "Eligible" : "Needs Prerequisite"}
                  </span>
                </div>

                {/* Live Student Profile Controls */}
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="drawer-univ"
                      className="block text-[11px] font-semibold text-slate-600"
                    >
                      Your University
                    </label>
                    <select
                      id="drawer-univ"
                      value={studentProfile.universityId}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...studentProfile,
                          universityId: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                    >
                      {CEBU_CAMPUSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.shortName} ({c.district.split(",")[0]})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-degree"
                      className="block text-[11px] font-semibold text-slate-600"
                    >
                      Degree Program
                    </label>
                    <select
                      id="drawer-degree"
                      value={studentProfile.degreeId}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...studentProfile,
                          degreeId: e.target.value,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                    >
                      {DEGREE_PROGRAMS.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.shortName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-year"
                      className="block text-[11px] font-semibold text-slate-600"
                    >
                      Year Level
                    </label>
                    <select
                      id="drawer-year"
                      value={studentProfile.yearLevel}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...studentProfile,
                          yearLevel: Number(e.target.value) as 1 | 2 | 3 | 4,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                    >
                      <option value={1}>1st Year</option>
                      <option value={2}>2nd Year</option>
                      <option value={3}>3rd Year</option>
                      <option value={4}>4th Year</option>
                    </select>
                  </div>
                </div>

                <p className="mt-3 rounded-xl bg-white p-3 text-xs leading-relaxed text-slate-700 ring-1 ring-blue-100">
                  {eligibility.summary}
                </p>

                <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
                  <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/80">
                    <p className="text-[10px] text-slate-500">Min Year</p>
                    <p className="mt-0.5 font-bold text-[#0F172A]">
                      Year {partnership.minYearLevel}+
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/80">
                    <p className="text-[10px] text-slate-500">Required Units</p>
                    <p className="mt-0.5 font-bold text-[#0F172A]">
                      {partnership.requiredUnits} units
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/80">
                    <p className="text-[10px] text-slate-500">Duration</p>
                    <p className="mt-0.5 font-bold text-[#0F172A]">
                      {partnership.durationHours} hrs
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-2.5 ring-1 ring-slate-200/80">
                    <p className="text-[10px] text-slate-500">Next Cohort</p>
                    <p className="mt-0.5 font-bold text-[#2563EB]">
                      {partnership.nextCohort}
                    </p>
                  </div>
                </div>
              </section>

              {/* Prerequisites & Required Tech Stack */}
              <section className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Prerequisites &amp; Target Stack
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {partnership.prerequisites.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-xs text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  {partnership.techStack.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-blue-200/80 bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#1E40AF]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              {/* Student Bookmarking & Application Tracker */}
              <section className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      My Pathways Application Tracker
                    </h3>
                    <p className="text-xs text-slate-500">
                      Save this track and update your milestone progress
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSave(partnership.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      savedStage
                        ? "bg-[#2563EB] text-white hover:bg-[#1E40AF]"
                        : "border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-blue-300"
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>{savedStage ? "Saved" : "Save Track"}</span>
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {APPLICATION_STAGES.map((stage) => {
                    const isCurrent = savedStage === stage;
                    const token = STAGE_TOKENS[stage];
                    return (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => onUpdateStage(partnership.id, stage)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all ${
                          isCurrent
                            ? `${token.badgeClass} ring-2 ring-[#2563EB]/30`
                            : "border-[#E2E8F0] bg-white text-slate-600 hover:border-blue-200 hover:text-[#0F172A]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${token.dotClass}`}
                        />
                        {stage}
                      </button>
                    );
                  })}
                </div>
              </section>
            </>
          )}

          {activeTab === "commute" && (
            <section className="space-y-4">
              <div className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/65 p-4">
                <div className="flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[#2563EB]" />
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    Campus-to-Office Metro Cebu Commute Estimator
                  </h3>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Compare travel time from any Metro Cebu university campus to{" "}
                  <strong>{partnership.officeHub}</strong>.
                </p>

                <div className="mt-3">
                  <label
                    htmlFor="commute-origin"
                    className="block text-[11px] font-semibold text-slate-600"
                  >
                    Origin University Campus
                  </label>
                  <select
                    id="commute-origin"
                    value={commuteOriginId}
                    onChange={(e) => setCommuteOriginId(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-blue-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                  >
                    {CEBU_CAMPUSES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.district})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-blue-100">
                    <p className="text-[11px] font-semibold text-slate-500">
                      Est. Road Distance
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-[#0F172A]">
                      {commute.distanceKm} km
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {originCampus.shortName} → {partnership.district}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-blue-100">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB]">
                      <Bike className="h-3.5 w-3.5" />
                      <span>Move It / Angkas</span>
                    </div>
                    <p className="mt-1 text-2xl font-extrabold text-[#1E40AF]">
                      ~{commute.moveItMins} min
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      Typical off-peak ride
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-3.5 ring-1 ring-blue-100">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                      <Bus className="h-3.5 w-3.5" />
                      <span>Modern Jeepney</span>
                    </div>
                    <p className="mt-1 text-2xl font-extrabold text-[#0F172A]">
                      ~{commute.jeepneyMins} min
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      17B / 04L / 13C corridor
                    </p>
                  </div>
                </div>

                {commute.walkingFriendly && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                    <Footprints className="h-3.5 w-3.5" />
                    <span>
                      Walking-friendly corridor from {originCampus.shortName}!
                    </span>
                  </div>
                )}
              </div>
            </section>
          )}

          {activeTab === "directory" && (
            <section className="space-y-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <div className="flex items-center gap-2 text-[#0F172A]">
                  <Users className="h-4 w-4 text-[#2563EB]" />
                  <h3 className="text-sm font-bold">
                    University OJT &amp; Endorsement Coordinator
                  </h3>
                </div>
                <p className="mt-2 text-sm font-bold text-[#0F172A]">
                  {partnership.coordinator.facultyName}
                </p>
                <p className="text-xs text-slate-600">
                  {partnership.coordinator.facultyRole}
                </p>
                <a
                  href={`mailto:${partnership.coordinator.facultyEmail}`}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#1E40AF] hover:bg-[#EFF6FF]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                  {partnership.coordinator.facultyEmail}
                </a>
              </div>

              <div className="rounded-2xl border border-blue-200 bg-[#EFF6FF]/60 p-4">
                <div className="flex items-center gap-2 text-[#0F172A]">
                  <Building2 className="h-4 w-4 text-[#2563EB]" />
                  <h3 className="text-sm font-bold">
                    Partner Company Campus Recruiter
                  </h3>
                </div>
                <p className="mt-2 text-sm font-bold text-[#0F172A]">
                  {partnership.coordinator.recruiterName}
                </p>
                <p className="text-xs text-slate-600">
                  {partnership.coordinator.recruiterRole}
                </p>
                <a
                  href={`mailto:${partnership.coordinator.recruiterEmail}`}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-[#1E40AF] hover:bg-blue-50"
                >
                  <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                  {partnership.coordinator.recruiterEmail}
                </a>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs text-emerald-900">
                <p className="font-bold">Memorandum of Agreement (MOA) Status</p>
                <p className="mt-1 leading-relaxed text-emerald-800">
                  {partnership.moaStatus} between{" "}
                  <strong>{partnership.universityShortName}</strong> and{" "}
                  <strong>{partnership.partnerCompany}</strong>. Students can
                  request endorsement letters directly through the faculty
                  coordinator listed above.
                </p>
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:px-6">
          <span className="text-xs font-semibold text-slate-600">
            {partnership.allowanceIndicator}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
