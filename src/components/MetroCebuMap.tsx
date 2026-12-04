"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bike,
  Bus,
  CheckCircle2,
  Compass,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
} from "lucide-react";
import {
  CEBU_CAMPUSES,
  estimateCebuCommute,
  getCampusById,
} from "@/data/cebuPathways";
import { checkStudentEligibility } from "@/hooks/usePersonalizationState";
import type { CebuPartnership, StudentProfile } from "@/types/curriculum";

interface MetroCebuMapProps {
  partnerships: CebuPartnership[];
  selectedPartnership: CebuPartnership | null;
  studentProfile: StudentProfile;
  onSelectPartnership: (id: string) => void;
  onOpenDetail: (id: string) => void;
}

export function MetroCebuMap({
  partnerships,
  selectedPartnership,
  studentProfile,
  onSelectPartnership,
  onOpenDetail,
}: MetroCebuMapProps) {
  const [zoom, setZoom] = useState(1);

  const studentCampus = getCampusById(studentProfile.universityId);
  const commute = selectedPartnership
    ? estimateCebuCommute(
        studentCampus.lat,
        studentCampus.lng,
        selectedPartnership.officeLat,
        selectedPartnership.officeLng
      )
    : null;
  const eligibility = selectedPartnership
    ? checkStudentEligibility(studentProfile, selectedPartnership)
    : null;

  return (
    <div className="relative flex h-[500px] w-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#D9E6F2] lg:sticky lg:top-[88px] lg:h-[calc(100vh-112px)] lg:min-h-[420px] lg:max-h-[720px]">
      {/* Top Floating Map Legend & Zoom Controls */}
      <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#0F172A] shadow-sm backdrop-blur-xs">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
          <span>Metro Cebu Corridor</span>
          <span className="text-slate-300">|</span>
          <span className="font-mono text-[10px] text-[#2563EB]">
            {partnerships.length} Active Pin{partnerships.length === 1 ? "" : "s"}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white/95 p-1 shadow-sm backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
            aria-label="Zoom in map"
            className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
            aria-label="Zoom out map"
            className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset map zoom"
            className="rounded-lg p-1.5 text-slate-600 transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Crisp Interactive Vector Metro Cebu Map (Zero External Tile Failures) */}
      <div className="relative h-full w-full overflow-hidden">
        <svg
          viewBox="0 0 1000 760"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoom})` }}
          role="img"
          aria-label="Interactive Metro Cebu university and industry hub map"
        >
          {/* Mactan Channel & Cebu Strait Water */}
          <rect width="1000" height="760" fill="#CFE0F0" />

          {/* Main Cebu City + Mandaue Landmass */}
          <path
            d="M 0,0 L 820,0 L 790,145 L 775,260 L 730,365 L 665,455 L 555,540 L 470,615 L 405,705 L 330,760 L 0,760 Z"
            fill="#F4F7FA"
            stroke="#CBD5E1"
            strokeWidth="2"
          />

          {/* Mactan Island Edge (Bottom Right) */}
          <path
            d="M 855,340 L 1000,260 L 1000,640 L 775,550 L 800,435 Z"
            fill="#EEF3F8"
            stroke="#CBD5E1"
            strokeWidth="2"
          />

          {/* Green Parks & University Open Spaces */}
          <ellipse cx="486" cy="322" rx="46" ry="30" fill="#DCFCE7" opacity="0.65" />
          <ellipse cx="478" cy="414" rx="42" ry="26" fill="#DCFCE7" opacity="0.65" />
          <ellipse cx="505" cy="165" rx="54" ry="32" fill="#DCFCE7" opacity="0.55" />
          <ellipse cx="265" cy="310" rx="95" ry="65" fill="#E2EFE5" opacity="0.55" />

          {/* Subtle Urban Street Grid */}
          <g stroke="#E2E8F0" strokeWidth="1.2">
            <line x1="120" y1="0" x2="120" y2="760" />
            <line x1="240" y1="0" x2="240" y2="760" />
            <line x1="360" y1="0" x2="360" y2="760" />
            <line x1="480" y1="0" x2="480" y2="760" />
            <line x1="600" y1="0" x2="600" y2="540" />
            <line x1="720" y1="0" x2="720" y2="410" />
            <line x1="0" y1="150" x2="790" y2="150" />
            <line x1="0" y1="270" x2="770" y2="270" />
            <line x1="0" y1="390" x2="710" y2="390" />
            <line x1="0" y1="510" x2="590" y2="510" />
            <line x1="0" y1="630" x2="460" y2="630" />
          </g>

          {/* Major Metro Cebu Arterials */}
          <g fill="none" strokeLinecap="round">
            {/* Banilad-Talamban Corridor -> Archbishop Reyes -> Cebu Business Park */}
            <path
              d="M 525,65 Q 530,190 540,260 T 485,355 T 475,425 T 390,515"
              stroke="#FDE68A"
              strokeWidth="8"
            />
            <path
              d="M 525,65 Q 530,190 540,260 T 485,355 T 475,425 T 390,515"
              stroke="#FFFFFF"
              strokeWidth="4.5"
            />
            {/* Salinas Drive / Gorordo Ave / Lahug Corridor */}
            <path
              d="M 270,320 Q 375,350 485,326 T 720,326"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            {/* N. Bacalso Ave & SRP Coastal Road */}
            <path
              d="M 150,690 Q 285,575 390,515 T 555,470 T 720,326"
              stroke="#FFFFFF"
              strokeWidth="5.5"
            />
            {/* Mactan-Mandaue Bridge */}
            <path d="M 738,345 L 845,392" stroke="#CBD5E1" strokeWidth="6" />
          </g>

          {/* District Cartographic Labels */}
          <g
            fontFamily="var(--font-plus-jakarta), sans-serif"
            fontSize="12"
            fontWeight="700"
            fill="#64748B"
            letterSpacing="1.2"
          >
            <text x="530" y="135">TALAMBAN</text>
            <text x="568" y="242">BANILAD</text>
            <text x="320" y="330">LAHUG</text>
            <text x="502" y="294" fill="#1E40AF">CEBU IT PARK</text>
            <text x="502" y="446" fill="#1E40AF">CEBU BUSINESS PARK</text>
            <text x="645" y="296">MANDAUE</text>
            <text x="200" y="610">N. BACALSO</text>
            <text x="770" y="505" fill="#475569" fontSize="11">
              MACTAN CHANNEL
            </text>
          </g>

          {/* Animated Commute Arc from Student Campus -> Selected Partner Hub */}
          {selectedPartnership && (
            <g>
              <path
                d={`M ${studentCampus.mapX},${studentCampus.mapY} Q ${
                  (studentCampus.mapX + selectedPartnership.mapX) / 2
                },${
                  Math.min(studentCampus.mapY, selectedPartnership.mapY) - 48
                } ${selectedPartnership.mapX},${selectedPartnership.mapY}`}
                fill="none"
                stroke="#2563EB"
                strokeWidth="3"
                strokeDasharray="7 6"
              />
            </g>
          )}

          {/* Cebu University Campus Nodes */}
          {CEBU_CAMPUSES.map((campus) => {
            const isStudentCampus = campus.id === studentCampus.id;
            return (
              <g key={campus.id} transform={`translate(${campus.mapX}, ${campus.mapY})`}>
                {isStudentCampus && (
                  <circle r="16" fill="#2563EB" opacity="0.16" />
                )}
                <circle
                  r={isStudentCampus ? 8 : 6}
                  fill={isStudentCampus ? "#0F172A" : "#475569"}
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect
                  x="11"
                  y="-11"
                  width={campus.shortName.length * 7.5 + 14}
                  height="20"
                  rx="6"
                  fill={isStudentCampus ? "#0F172A" : "#FFFFFF"}
                  stroke={isStudentCampus ? "#0F172A" : "#CBD5E1"}
                  strokeWidth="1"
                />
                <text
                  x="18"
                  y="3"
                  fontSize="10"
                  fontWeight="700"
                  fill={isStudentCampus ? "#FFFFFF" : "#334155"}
                >
                  {campus.shortName}
                </text>
              </g>
            );
          })}

          {/* Interactive Royal Blue Partnership Pins (#2563EB) */}
          {partnerships.map((p) => {
            const isSelected = selectedPartnership?.id === p.id;
            return (
              <g
                key={p.id}
                transform={`translate(${p.mapX}, ${p.mapY})`}
                onClick={() => onSelectPartnership(p.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${p.partnerCompany} — ${p.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectPartnership(p.id);
                  }
                }}
              >
                {isSelected && (
                  <>
                    <circle
                      r="24"
                      fill="#2563EB"
                      opacity="0.18"
                      className="fe-pin-pulse"
                    />
                    <circle r="16" fill="#2563EB" opacity="0.28" />
                  </>
                )}
                <circle
                  r={isSelected ? 10.5 : 8}
                  fill={isSelected ? "#1E40AF" : "#2563EB"}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  className="transition-all duration-200"
                />
                <circle r="3" fill="#FFFFFF" />
              </g>
            );
          })}
        </svg>

        {/* Rento-Style Floating Preview Card for the Selected Map Pin */}
        {selectedPartnership && commute && eligibility && (
          <div
            key={selectedPartnership.id}
            className="fe-fade-up absolute right-3 bottom-3 left-3 z-20 sm:left-auto sm:w-[340px]"
          >
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_20px_50px_-14px_rgba(15,23,42,0.28)]">
              {/* Crisp Royal Blue Visual Header Strip */}
              <div className="flex items-center justify-between bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] px-4 py-2.5 text-white">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                  <MapPin className="h-3.5 w-3.5 text-blue-100" />
                  <span>{selectedPartnership.district}</span>
                </div>
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold">
                  {selectedPartnership.universityShortName} ×{" "}
                  {selectedPartnership.partnerCompany.split(" ")[0]}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#2563EB]">
                      {selectedPartnership.partnerCompany}
                    </p>
                    <h3 className="mt-0.5 text-sm font-extrabold leading-snug text-[#0F172A]">
                      {selectedPartnership.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-1.5 text-xs text-slate-500">
                  {selectedPartnership.officeHub}
                </p>

                {/* Live Commute Strip from Student's Personalized Campus */}
                <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-blue-100 bg-[#EFF6FF]/75 px-3 py-2 text-[11px] font-semibold text-[#1E40AF]">
                  <span className="inline-flex items-center gap-1">
                    <Compass className="h-3.5 w-3.5 text-[#2563EB]" />
                    From {studentCampus.shortName}: {commute.distanceKm} km
                  </span>
                  <span className="text-blue-200">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Bike className="h-3.5 w-3.5 text-[#2563EB]" />
                    {commute.moveItMins}m Move It
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <Bus className="h-3.5 w-3.5 text-slate-400" />
                    {commute.jeepneyMins}m Jeep
                  </span>
                </div>

                {/* Eligibility Preview Pill */}
                <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      eligibility.eligible ? "text-emerald-700" : "text-amber-700"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {eligibility.eligible
                      ? "You meet OJT prerequisites"
                      : "Check year/degree criteria"}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {selectedPartnership.durationHours} hrs
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenDetail(selectedPartnership.id)}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  <span>Open Eligibility, Commute &amp; Coordinators</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
