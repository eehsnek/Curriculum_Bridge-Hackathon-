import { Anchor, Flame, CheckCircle2, AlertTriangle } from "lucide-react";
import { SURFACE_TOKENS } from "@/config/theme";
import type { DegreeProgram } from "@/types/curriculum";

interface TradeOffBannersProps {
  degree: DegreeProgram;
}

export function TradeOffBanners({ degree }: TradeOffBannersProps) {
  return (
    <section
      aria-label="Curriculum trade-off framing"
      className="grid grid-cols-1 gap-4 lg:grid-cols-2"
    >
      {/* Left Banner: Standard Curriculum (Anchor — Safe, Slow) */}
      <div
        className={`fe-fade-up rounded-2xl border p-4 transition-shadow duration-200 hover:shadow-sm sm:p-5 ${SURFACE_TOKENS.anchorBanner}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-white shadow-2xs">
              <Anchor className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                Left Column · {degree.curriculumYear}
              </p>
              <h2 className="text-base font-extrabold tracking-tight text-[#0F172A]">
                Standard Curriculum{" "}
                <span className="font-medium text-slate-500">
                  (Safe · Slow)
                </span>
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            Exam Anchor
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2 text-xs leading-relaxed sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-xl bg-white p-2.5 ring-1 ring-[#E2E8F0]">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <p className="text-slate-600">
              <strong className="font-semibold text-[#0F172A]">Value:</strong>{" "}
              Graded for your degree &amp; boards; builds durable, transferable
              mental models.
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-xl bg-white p-2.5 ring-1 ring-[#E2E8F0]">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
            <p className="text-slate-600">
              <strong className="font-semibold text-[#0F172A]">
                Drawback:
              </strong>{" "}
              Accreditation moves on 5–10 year cycles and retains obsolete
              syllabus artifacts.
            </p>
          </div>
        </div>
      </div>

      {/* Right Banner: 2026 Industry Frontier (Volatile, Fast) */}
      <div
        className={`fe-fade-up rounded-2xl border p-4 transition-shadow duration-200 hover:shadow-sm sm:p-5 ${SURFACE_TOKENS.frontierBanner}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-xs shadow-blue-600/20">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-wider text-[#2563EB] uppercase">
                Right Column · Verified Authoritative Sources
              </p>
              <h2 className="text-base font-extrabold tracking-tight text-[#0F172A]">
                2026 Industry Frontier{" "}
                <span className="font-medium text-[#1E40AF]">
                  (Volatile · Fast)
                </span>
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-blue-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#1E40AF]">
            Career Leverage
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2 text-xs leading-relaxed sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-xl bg-white/95 p-2.5 ring-1 ring-blue-200/70">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
            <p className="text-slate-600">
              <strong className="font-semibold text-[#0F172A]">Value:</strong>{" "}
              Current 2026 guidelines &amp; employer expectations from
              whitelisted primary sources.
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-xl bg-white/95 p-2.5 ring-1 ring-blue-200/70">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
            <p className="text-slate-600">
              <strong className="font-semibold text-[#0F172A]">
                Drawback:
              </strong>{" "}
              Tools and hype cycles mutate fast — never replaces core
              fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
