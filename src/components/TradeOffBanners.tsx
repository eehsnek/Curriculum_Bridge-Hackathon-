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
        className={`rounded-2xl border p-4 sm:p-5 ${SURFACE_TOKENS.anchorBanner}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
              <Anchor className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Left Column · {degree.curriculumYear}
              </p>
              <h2 className="text-base font-bold text-slate-900">
                Standard Curriculum{" "}
                <span className="font-medium text-slate-500">
                  (Safe · Slow)
                </span>
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            Exam Anchor
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 text-xs leading-relaxed sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-lg bg-white/80 p-2.5 ring-1 ring-slate-200/70">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <p className="text-slate-700">
              <strong className="font-semibold text-slate-900">Value:</strong>{" "}
              Graded for your degree & boards; builds durable, transferable
              mental models.
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-white/80 p-2.5 ring-1 ring-slate-200/70">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
            <p className="text-slate-700">
              <strong className="font-semibold text-slate-900">Drawback:</strong>{" "}
              Accreditation moves on 5–10 year cycles and retains obsolete
              syllabus artifacts.
            </p>
          </div>
        </div>
      </div>

      {/* Right Banner: 2026 Industry Frontier (Volatile, Fast) */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 ${SURFACE_TOKENS.frontierBanner}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-600 text-white">
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-800/80">
                Right Column · Live Authoritative Sources
              </p>
              <h2 className="text-base font-bold text-stone-900">
                2026 Industry Frontier{" "}
                <span className="font-medium text-amber-800/80">
                  (Volatile · Fast)
                </span>
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-amber-300/80 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
            Career Leverage
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 text-xs leading-relaxed sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-lg bg-white/85 p-2.5 ring-1 ring-amber-200/70">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />
            <p className="text-stone-700">
              <strong className="font-semibold text-stone-900">Value:</strong>{" "}
              Current 2026 guidelines & employer expectations from whitelisted
              primary sources.
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-white/85 p-2.5 ring-1 ring-amber-200/70">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600" />
            <p className="text-stone-700">
              <strong className="font-semibold text-stone-900">Drawback:</strong>{" "}
              Tools and hype cycles mutate fast — never replaces core
              fundamentals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
