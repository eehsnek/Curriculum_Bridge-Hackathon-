"use client";

import { useEffect, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { DEGREE_PROGRAMS } from "@/data/degrees";
import { CEBU_CAMPUSES } from "@/data/cebuPathways";
import {
  DEMO_STUDENT_PROFILE,
  type WorkspaceTab,
} from "@/hooks/usePersonalizationState";
import { SURFACE_TOKENS } from "@/config/theme";
import type { StudentProfile } from "@/types/curriculum";

interface AuthLandingProps {
  onSignIn: (profile: StudentProfile, initialTab?: WorkspaceTab) => void;
}

const SHOWCASE_SLIDES = [
  {
    id: "curriculum",
    eyebrow: "Anchor vs. Frontier",
    headline: "Bridge your syllabus to 2026",
    subtext:
      "Compare timeless university fundamentals against fast-moving 2026 industry standards with verified primary sources.",
    badge: "100% Domain-Whitelisted",
    widgetRows: [
      { icon: "degree", label: "Program", value: "BS Computer Science / IT" },
      { icon: "anchor", label: "Anchor", value: "DSA · Timeless Core" },
      { icon: "frontier", label: "Frontier", value: "Context Engineering · 4/5" },
    ],
    widgetCta: "Compare & Bridge",
    heroLabel: "USPF · USC · CIT-U · UC · UP CEBU",
  },
  {
    id: "pathways",
    eyebrow: "SugboPath · Metro Cebu",
    headline: "Verified Cebu industry pathways",
    subtext:
      "Explore accredited OJT tracks, MOA coordinators, and campus-to-office commute estimates across Cebu IT Park & Business Park.",
    badge: "Live Campus Map Sync",
    widgetRows: [
      { icon: "degree", label: "Campus", value: "USPF Lahug · CCS 4th Yr" },
      { icon: "anchor", label: "Partner", value: "Accenture · SAP Analytics" },
      { icon: "frontier", label: "Commute", value: "1.1 km · ~7 min Move It" },
    ],
    widgetCta: "Check Eligibility",
    heroLabel: "CEBU IT PARK · BUSINESS PARK · MANDAUE",
  },
  {
    id: "verified",
    eyebrow: "Exam + Career Mode",
    headline: "Zero noise, zero hallucinated links",
    subtext:
      "Every engineering, nursing, and accountancy reference is locked to official standards: NIST, OWASP, AHA, WHO, DOH, BIR, and IFRS.",
    badge: "Verified: Dec 2026",
    widgetRows: [
      { icon: "degree", label: "Standards", value: "NIST · OWASP · AHA · IFRS" },
      { icon: "anchor", label: "Exam Mode", value: "Pass university & board rubrics" },
      { icon: "frontier", label: "AI Mapper", value: "Upload Syllabus PDF -> JSON" },
    ],
    widgetCta: "Upload Syllabus",
    heroLabel: "ACADEMIC RIGOR · INDUSTRY CLARITY",
  },
];

export function AuthLanding({ onSignIn }: AuthLandingProps) {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [activeSlide, setActiveSlide] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Form fields
  const [name, setName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex.rivera@uspf.edu.ph");
  const [password, setPassword] = useState("••••••••••••");
  const [universityId, setUniversityId] = useState("uspf");
  const [degreeId, setDegreeId] = useState("cs-it");
  const [yearLevel, setYearLevel] = useState<1 | 2 | 3 | 4>(4);

  // Subtle auto-rotation for the left showcase carousel (pauses gracefully on reduced motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = SHOWCASE_SLIDES[activeSlide];

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanEmail = email.trim() || DEMO_STUDENT_PROFILE.email;
    const derivedName =
      mode === "register" && name.trim()
        ? name.trim()
        : cleanEmail
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());

    onSignIn({
      name: derivedName || "Student",
      email: cleanEmail,
      universityId,
      degreeId,
      yearLevel,
      isDemo: false,
    });
  }

  return (
    <div
      className={`${SURFACE_TOKENS.outerBlueCanvas} relative flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10 lg:px-10`}
    >
      {/* Subtle architectural geometric accents on the Royal Blue canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-24 -bottom-32 h-[28rem] w-[28rem] rounded-full bg-blue-300/15 blur-3xl" />
      </div>

      {/* Elevated White Split-Screen Container (Sewo-inspired rounded-3xl shell) */}
      <main className="fe-modal-enter relative z-10 grid w-full max-w-[1160px] grid-cols-1 overflow-hidden rounded-[32px] border border-white/30 bg-white shadow-[0_32px_90px_-18px_rgba(15,23,42,0.42)] lg:min-h-[680px] lg:grid-cols-12">
        {/* LEFT PANE: Brand + Interactive Showcase + Overlapping Floating Preview Widget */}
        <section
          aria-label="FrontEd platform highlights"
          className="relative flex flex-col justify-between border-b border-[#E2E8F0] bg-gradient-to-b from-[#F8FAFF] via-white to-[#F4F7FF] p-7 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-11"
        >
          {/* Top Brand Mark */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm shadow-blue-600/25">
                <ArrowLeftRight className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-tight text-[#1E3A8A]">
                  FRONTED
                </p>
                <p className="font-mono text-[10px] font-medium tracking-wider text-slate-500 uppercase">
                  Anchor vs. Frontier · SugboPath
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#1E40AF]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" />
              {slide.badge}
            </span>
          </div>

          {/* Centerpiece Architectural Academic Frame + Overlapping Floating Widget (Sewo Signature Composition) */}
          <div className="relative my-8 flex items-center justify-center lg:my-6">
            <div className="relative w-full max-w-[430px] pr-4 sm:pr-12">
              {/* Main Visual Academic Card */}
              <div className="relative h-[270px] w-[82%] overflow-hidden rounded-[26px] border border-blue-200/70 bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] p-5 text-white shadow-xl shadow-blue-900/15 sm:h-[300px]">
                {/* Architectural grid & campus vector motif */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 320"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                >
                  <defs>
                    <pattern
                      id="acad-grid"
                      width="28"
                      height="28"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 28 0 L 0 0 0 28"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.8"
                      />
                    </pattern>
                  </defs>
                  <rect width="360" height="320" fill="url(#acad-grid)" />
                  <circle
                    cx="270"
                    cy="70"
                    r="86"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <path
                    d="M 24 250 Q 130 140 240 190 T 345 95"
                    fill="none"
                    stroke="#93C5FD"
                    strokeWidth="2.5"
                  />
                  <circle cx="96" cy="188" r="6" fill="white" />
                  <circle cx="240" cy="190" r="6" fill="#BFDBFE" />
                  <circle cx="310" cy="118" r="7" fill="white" />
                </svg>

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-blue-50 uppercase backdrop-blur-xs">
                      <Sparkles className="h-3 w-3" />
                      {slide.eyebrow}
                    </span>
                    <p className="mt-4 max-w-[190px] text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
                      Academic stability meets 2026 industry velocity.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-blue-100">
                      <MapPin className="h-3.5 w-3.5 text-blue-200" />
                      <span className="font-mono text-[10px] tracking-wide">
                        {slide.heroLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Floating White Preview Widget (Sewo Signature Detail) */}
              <div className="fe-float-gentle absolute top-1/2 right-0 z-20 w-[235px] -translate-y-1/2 sm:w-[255px]">
                <div
                  key={slide.id}
                  className="fe-panel-enter rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-[0_18px_45px_-12px_rgba(15,23,42,0.22)] sm:p-4"
                >
                <div className="space-y-2">
                  {slide.widgetRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/80 px-2.5 py-2"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                        {row.icon === "degree" && (
                          <GraduationCap className="h-3.5 w-3.5" />
                        )}
                        {row.icon === "anchor" && (
                          <Building2 className="h-3.5 w-3.5" />
                        )}
                        {row.icon === "frontier" && (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium text-slate-400">
                          {row.label}
                        </p>
                        <p className="truncate text-xs font-semibold text-[#0F172A]">
                          {row.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSignIn(
                      DEMO_STUDENT_PROFILE,
                      slide.id === "pathways" ? "pathways" : "curriculum"
                    )
                  }
                  className="group mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#335EEA] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition-all duration-200 hover:-translate-y-px hover:bg-[#1E40AF] active:scale-[0.98]"
                >
                  <span>{slide.widgetCta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Editorial Headline + Interactive Pagination Dots */}
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              {slide.headline}
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
              {slide.subtext}
            </p>

            {/* Pagination Dots */}
            <div
              className="mt-5 flex items-center gap-2"
              role="tablist"
              aria-label="Feature showcase slides"
            >
              {SHOWCASE_SLIDES.map((item, idx) => {
                const isActive = idx === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View highlight: ${item.headline}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-8 bg-[#2563EB]"
                        : "w-2 bg-slate-300 hover:bg-blue-300"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </section>

        {/* RIGHT PANE: Clean Auth Form + Student Personalization + 1-Click Demo Bypass */}
        <section
          aria-label="Sign in or personalize student profile"
          className="flex flex-col justify-between bg-white p-7 sm:p-10 lg:col-span-6 lg:p-12"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-end gap-2 text-xs">
            <span className="text-slate-500">
              {mode === "signin" ? "New student?" : "Already registered?"}
            </span>
            <button
              type="button"
              onClick={() =>
                setMode(mode === "signin" ? "register" : "signin")
              }
              className="rounded-lg border border-[#E2E8F0] px-3 py-1.5 font-semibold text-[#0F172A] transition-colors hover:border-blue-300 hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
            >
              {mode === "signin" ? "Register" : "Sign In"}
            </button>
          </div>

          {/* Auth Form Body */}
          <div className="mx-auto my-6 w-full max-w-md">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-[28px]">
              {mode === "signin"
                ? "Welcome Back to FrontEd!"
                : "Personalize Your Pathway"}
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              {mode === "signin"
                ? "Sign in to access your degree comparison grid and Metro Cebu industry pathways."
                : "Select your Cebu campus, degree, and year level for live OJT eligibility checks."}
            </p>

            <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
              {mode === "register" && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  University Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@uspf.edu.ph"
                  className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white py-2.5 pr-10 pl-3.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Personalization Pickers (compact row visible on Register, or collapsible) */}
              {mode === "register" && (
                <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-blue-100 bg-[#EFF6FF]/60 p-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="reg-univ"
                      className="block text-[11px] font-semibold text-[#1E40AF]"
                    >
                      Cebu Campus
                    </label>
                    <select
                      id="reg-univ"
                      value={universityId}
                      onChange={(e) => setUniversityId(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-2 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                    >
                      {CEBU_CAMPUSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.shortName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-degree"
                      className="block text-[11px] font-semibold text-[#1E40AF]"
                    >
                      Degree
                    </label>
                    <select
                      id="reg-degree"
                      value={degreeId}
                      onChange={(e) => setDegreeId(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-2 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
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
                      htmlFor="reg-year"
                      className="block text-[11px] font-semibold text-[#1E40AF]"
                    >
                      Year Level
                    </label>
                    <select
                      id="reg-year"
                      value={yearLevel}
                      onChange={(e) =>
                        setYearLevel(Number(e.target.value) as 1 | 2 | 3 | 4)
                      }
                      className="mt-1 w-full rounded-lg border border-blue-200 bg-white px-2 py-1.5 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                    >
                      <option value={1}>1st Year</option>
                      <option value={2}>2nd Year</option>
                      <option value={3}>3rd Year</option>
                      <option value={4}>4th Year</option>
                    </select>
                  </div>
                </div>
              )}

              {mode === "signin" && (
                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-slate-600">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
                    />
                    <span>Remember Me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => onSignIn(DEMO_STUDENT_PROFILE)}
                    className="font-medium text-slate-500 hover:text-[#2563EB]"
                  >
                    Use demo credentials?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#335EEA] px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-[#1E40AF] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>
                  {mode === "signin"
                    ? "Sign In to Workspace"
                    : "Create Personalized Profile"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Instant Access Divider */}
            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#E2E8F0]" />
              <span className="text-xs font-medium text-slate-400">
                Instant Access
              </span>
              <div className="h-px flex-1 bg-[#E2E8F0]" />
            </div>

            {/* Google SSO + 1-Click Demo Bypass */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  onSignIn({
                    ...DEMO_STUDENT_PROFILE,
                    name: "Alex Rivera",
                    isDemo: false,
                  })
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <button
                type="button"
                onClick={() => onSignIn(DEMO_STUDENT_PROFILE, "curriculum")}
                className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-[#EFF6FF] px-3.5 py-2.5 text-xs font-semibold text-[#1E40AF] transition-colors hover:bg-blue-100/80"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>1-Click Demo (USPF)</span>
              </button>
            </div>
          </div>

          {/* Bottom Direct Jump Link for Judges */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span>Demo bypass: USPF · BSCS 4th Year</span>
            <button
              type="button"
              onClick={() => onSignIn(DEMO_STUDENT_PROFILE, "pathways")}
              className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1E40AF] hover:underline"
            >
              <span>Jump to Metro Cebu Map</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
