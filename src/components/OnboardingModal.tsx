"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  GraduationCap,
  Sparkles,
  X,
} from "lucide-react";
import { DEGREE_PROGRAMS } from "@/data/degrees";
import { STUDENT_STAGE_LABELS } from "@/lib/personalization";
import type { ProfileDraft } from "@/hooks/useUserProfile";
import type { StudentStage, UserProfile, UserRole } from "@/types/curriculum";

interface OnboardingModalProps {
  isOpen: boolean;
  profile: UserProfile | null;
  onClose: () => void;
  onComplete: (draft: ProfileDraft) => void;
  onReset: () => void;
}

const SKIP_DEFAULT: ProfileDraft = {
  role: "student",
  studentStage: "senior",
  degreeId: "cs-it",
};

export function OnboardingModal({
  isOpen,
  profile,
  onClose,
  onComplete,
  onReset,
}: OnboardingModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState<UserRole | null>(null);
  const [studentStage, setStudentStage] = useState<StudentStage>("senior");
  const [degreeId, setDegreeId] = useState<string | null>(null);
  const [name, setName] = useState("");

  const canDismiss = Boolean(profile);

  // Seed the form from the existing profile (or clean defaults) each open
  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setRole(profile?.role ?? null);
    setStudentStage(profile?.studentStage ?? "senior");
    setDegreeId(profile?.degreeId ?? null);
    setName(profile?.name ?? "");
  }, [isOpen, profile]);

  useEffect(() => {
    if (!isOpen || !canDismiss) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, canDismiss, onClose]);

  if (!isOpen) return null;

  function finish(nextDegreeId: string) {
    if (!role) return;
    onComplete({
      name: name.trim() || undefined,
      role,
      studentStage: role === "student" ? studentStage : undefined,
      degreeId: nextDegreeId,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F172A]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      onClick={() => canDismiss && onClose()}
    >
      <div
        className="animate-bridge-in w-full max-w-lg overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-white shadow-[0_28px_70px_-18px_rgba(15,23,42,0.45)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-5 py-4">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-wider text-[#2563EB] uppercase">
              Step {step} of 2 · No account needed
            </p>
            <h2
              id="onboarding-title"
              className="mt-1 text-lg font-extrabold tracking-tight text-[#0F172A]"
            >
              {step === 1 ? "Who are you?" : "What's your course / department?"}
            </h2>
          </div>
          {canDismiss && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close personalization"
              className="rounded-xl border border-[#E2E8F0] p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Body */}
        <div className="space-y-4 px-5 py-5">
          {step === 1 ? (
            <>
              <div>
                <label
                  htmlFor="onboarding-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  First name{" "}
                  <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="onboarding-name"
                  type="text"
                  maxLength={40}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Only used for your greeting"
                  className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                />
              </div>

              <div
                role="group"
                aria-label="Select your role"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => setRole("student")}
                  aria-pressed={role === "student"}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                    role === "student"
                      ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/25"
                      : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-blue-300 hover:bg-[#EFF6FF]"
                  }`}
                >
                  <span className="flex w-full items-center justify-between">
                    <GraduationCap className="h-4.5 w-4.5" />
                    {role === "student" && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="mt-2 text-sm font-bold">Student</span>
                  <span
                    className={`mt-0.5 text-[11px] leading-relaxed ${
                      role === "student" ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    Bridging my course against the 2026 frontier.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("faculty")}
                  aria-pressed={role === "faculty"}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                    role === "faculty"
                      ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm shadow-blue-600/25"
                      : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-blue-300 hover:bg-[#EFF6FF]"
                  }`}
                >
                  <span className="flex w-full items-center justify-between">
                    <BookOpen className="h-4.5 w-4.5" />
                    {role === "faculty" && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <span className="mt-2 text-sm font-bold">
                    Faculty / Educator
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] leading-relaxed ${
                      role === "faculty" ? "text-blue-100" : "text-slate-500"
                    }`}
                  >
                    Patching syllabi and lecture decks for 2026.
                  </span>
                </button>
              </div>

              {role === "student" && (
                <div className="animate-bridge-in rounded-xl border border-blue-200 bg-[#EFF6FF]/70 p-3">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#1E40AF] uppercase">
                    Year level
                  </p>
                  <div
                    role="group"
                    aria-label="Select your year level"
                    className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
                  >
                    {(Object.keys(STUDENT_STAGE_LABELS) as StudentStage[]).map(
                      (stage) => {
                        const isActive = studentStage === stage;
                        return (
                          <button
                            key={stage}
                            type="button"
                            onClick={() => setStudentStage(stage)}
                            aria-pressed={isActive}
                            className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                              isActive
                                ? "border-[#1E40AF] bg-[#1E40AF] text-white shadow-xs"
                                : "border-blue-200 bg-white text-[#1E40AF] hover:bg-blue-100/70"
                            }`}
                          >
                            {STUDENT_STAGE_LABELS[stage]}
                          </button>
                        );
                      }
                    )}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#1E3A8A]">
                    {studentStage === "early"
                      ? "1st–2nd Year view puts Timeless Core & Foundational anchors first."
                      : "3rd–4th Year view leads with Standardizing & High Volatility 2026 frontier topics."}
                  </p>
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-xs leading-relaxed text-slate-600">
                Pick the program you belong to. This sets your default degree and
                personalizes every comparison — you can change it any time from
                the top bar.
              </p>
              <div
                role="group"
                aria-label="Select your course or department"
                className="space-y-2.5"
              >
                {DEGREE_PROGRAMS.map((degree) => {
                  const isActive = degreeId === degree.id;
                  return (
                    <button
                      key={degree.id}
                      type="button"
                      onClick={() => {
                        setDegreeId(degree.id);
                        finish(degree.id);
                      }}
                      aria-pressed={isActive}
                      className="flex w-full items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                    >
                      <span className="flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#0F172A]">
                            {degree.name}
                          </span>
                          <span className="rounded-full border border-blue-200 bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1E40AF]">
                            {degree.curriculumYear}
                          </span>
                        </span>
                        <span className="mt-1 block text-[11px] leading-relaxed text-slate-500">
                          {degree.tagline}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#2563EB]" />
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5">
          {canDismiss ? (
            <button
              type="button"
              onClick={onReset}
              className="text-[11px] font-semibold text-slate-500 underline-offset-4 hover:text-[#0F172A] hover:underline"
            >
              Start fresh
            </button>
          ) : (
            <p className="text-[11px] text-slate-500">
              Saved locally · no sign-up, no email
            </p>
          )}

          <div className="flex items-center gap-2">
            {step === 1 ? (
              <button
                type="button"
                disabled={!role}
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Continue</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => onComplete(SKIP_DEFAULT)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100/70"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  <span>Skip &amp; Explore</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
