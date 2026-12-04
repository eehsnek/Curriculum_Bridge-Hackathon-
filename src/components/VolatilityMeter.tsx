import { Clock } from "lucide-react";
import { getVolatilityMeta } from "@/config/theme";

interface VolatilityMeterProps {
  score: number; // 1 to 5
  lastMajorShift: string;
}

export function VolatilityMeter({
  score,
  lastMajorShift,
}: VolatilityMeterProps) {
  const clamped = Math.max(1, Math.min(5, Math.round(score)));
  const meta = getVolatilityMeta(clamped);

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs"
      aria-label={`Volatility ${clamped} out of 5 (${meta.label}), last major shift ${lastMajorShift}`}
    >
      <div className="flex items-center gap-2">
        <span className="font-medium text-slate-500">Volatility</span>
        <div
          className="flex items-center gap-1"
          role="meter"
          aria-valuenow={clamped}
          aria-valuemin={1}
          aria-valuemax={5}
        >
          {[1, 2, 3, 4, 5].map((segment) => (
            <span
              key={segment}
              className={`h-2 w-4 rounded-xs transition-all duration-300 ${
                segment <= clamped ? meta.barFillClass : "bg-slate-200"
              }`}
            />
          ))}
        </div>
        <span className={`font-semibold ${meta.textClass}`}>
          {clamped}/5 · {meta.label}
        </span>
      </div>

      <span className="inline-flex items-center gap-1 text-slate-500">
        <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span>Shift: {lastMajorShift}</span>
      </span>
    </div>
  );
}
