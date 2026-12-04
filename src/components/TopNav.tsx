"use client";

import {
  ArrowLeftRight,
  LogOut,
  MapPin,
  Plus,
  Sparkles,
  Upload,
} from "lucide-react";
import { getCampusById } from "@/data/cebuPathways";
import type { WorkspaceTab } from "@/hooks/usePersonalizationState";
import type { Personalization } from "@/lib/personalization";
import type { StudentProfile } from "@/types/curriculum";

interface TopNavProps {
  activeTab: WorkspaceTab;
  onSelectTab: (tab: WorkspaceTab) => void;
  studentProfile: StudentProfile;
  savedPathwaysCount: number;
  personalization: Personalization;
  onOpenProfile: () => void;
  onOpenUploadSyllabus: () => void;
  onOpenAddPartnership: () => void;
  onSignOut: () => void;
}

export function TopNav({
  activeTab,
  onSelectTab,
  studentProfile,
  savedPathwaysCount,
  personalization,
  onOpenProfile,
  onOpenUploadSyllabus,
  onOpenAddPartnership,
  onSignOut,
}: TopNavProps) {
  const campus = getCampusById(studentProfile.universityId);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Brand Wordmark + Rento-Inspired Minimal Nav Links with Active Dot */}
        <div className="flex items-center gap-6 lg:gap-9">
          <button
            type="button"
            onClick={() => onSelectTab("curriculum")}
            className="flex items-center gap-2.5 text-left focus-visible:outline-none"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm shadow-blue-600/20">
              <ArrowLeftRight className="h-4.5 w-4.5" />
            </span>
            <span>
              <span className="block text-base font-extrabold tracking-tight text-[#0F172A]">
                Curriculum Bridge
              </span>
              <span className="block font-mono text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                Anchor vs. Frontier · Cebu
              </span>
            </span>
          </button>

          <nav
            aria-label="Primary workspace navigation"
            className="hidden items-center gap-6 md:flex"
          >
            <button
              type="button"
              onClick={() => onSelectTab("curriculum")}
              aria-current={activeTab === "curriculum" ? "page" : undefined}
              className={`inline-flex items-center gap-2 text-sm transition-colors ${
                activeTab === "curriculum"
                  ? "font-bold text-[#0F172A]"
                  : "font-medium text-slate-500 hover:text-[#0F172A]"
              }`}
            >
              {activeTab === "curriculum" && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              )}
              <span>Anchor vs. Frontier</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab("pathways")}
              aria-current={activeTab === "pathways" ? "page" : undefined}
              className={`inline-flex items-center gap-2 text-sm transition-colors ${
                activeTab === "pathways"
                  ? "font-bold text-[#0F172A]"
                  : "font-medium text-slate-500 hover:text-[#0F172A]"
              }`}
            >
              {activeTab === "pathways" && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
              )}
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Cebu Pathways</span>
              {savedPathwaysCount > 0 && (
                <span className="rounded-full bg-[#EFF6FF] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#1E40AF]">
                  {savedPathwaysCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Right: Primary Pill CTA + Student Profile Outlined Pill (Rento Signature) */}
        <div className="flex items-center gap-2.5">
          {activeTab === "curriculum" ? (
            <button
              type="button"
              onClick={onOpenUploadSyllabus}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Upload Syllabus</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAddPartnership}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E40AF]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Partnership</span>
            </button>
          )}

          {/* Personalized Persona / Student Identity Pill */}
          <div className="hidden items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] py-1 pr-1.5 pl-3 sm:inline-flex">
            <div className="text-right">
              <p className="text-xs font-bold leading-none text-[#0F172A]">
                {studentProfile.name}
              </p>
              <p className="mt-0.5 font-mono text-[10px] font-medium text-[#2563EB]">
                {campus.shortName} · {personalization.pillLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenProfile}
              title="Change who the workspace is tailored for"
              className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1E40AF] transition-colors hover:border-blue-300 hover:bg-[#EFF6FF]"
            >
              Change
            </button>
            <button
              type="button"
              onClick={onSignOut}
              title="Sign out / Switch student"
              aria-label="Sign out or switch student profile"
              className="rounded-full border border-slate-200 bg-white p-1.5 text-slate-500 transition-colors hover:border-blue-300 hover:text-[#1E40AF]"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenProfile}
            aria-label="Change personalization"
            className="inline-flex rounded-full border border-[#E2E8F0] p-2 text-slate-600 hover:bg-slate-50 sm:hidden"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
          </button>

          <button
            type="button"
            onClick={onSignOut}
            aria-label="Sign out"
            className="inline-flex rounded-full border border-[#E2E8F0] p-2 text-slate-600 hover:bg-slate-50 sm:hidden"
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Zero-Auth Persona Greeting Strip */}
      {personalization.greetingTitle && (
        <div className="animate-bridge-in border-t border-[#E2E8F0] bg-gradient-to-r from-[#EFF6FF] via-white to-[#F8FAFC] px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
              <span className="font-bold text-[#0F172A]">
                {personalization.greetingTitle}
              </span>
              <span className="text-slate-600">
                — {personalization.greetingDetail}
              </span>
            </p>
            <button
              type="button"
              onClick={onOpenProfile}
              className="shrink-0 font-mono text-[10px] font-semibold tracking-wider text-[#1E40AF] uppercase hover:underline"
            >
              Switch view
            </button>
          </div>
        </div>
      )}

      {/* Mobile Tab Switcher */}
      <div className="flex border-t border-slate-100 px-4 py-2 md:hidden">
        <div className="grid w-full grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => onSelectTab("curriculum")}
            className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
              activeTab === "curriculum"
                ? "bg-white text-[#0F172A] shadow-2xs"
                : "text-slate-600"
            }`}
          >
            Anchor vs. Frontier
          </button>
          <button
            type="button"
            onClick={() => onSelectTab("pathways")}
            className={`rounded-lg py-1.5 text-xs font-semibold transition-all ${
              activeTab === "pathways"
                ? "bg-white text-[#2563EB] shadow-2xs"
                : "text-slate-600"
            }`}
          >
            Cebu Pathways ({savedPathwaysCount})
          </button>
        </div>
      </div>
    </header>
  );
}
