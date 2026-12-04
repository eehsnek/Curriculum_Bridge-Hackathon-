"use client";

import { useEffect, useRef, useState } from "react";
import {
  FileText,
  Loader2,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { SAMPLE_SYLLABI } from "@/data/sampleSyllabi";
import type {
  CurriculumPair,
  DegreeProgram,
  SyllabusAnalysisResponse,
} from "@/types/curriculum";

interface SyllabusUploadModalProps {
  isOpen: boolean;
  degree: DegreeProgram;
  onClose: () => void;
  onMapped: (
    degreeId: string,
    pairs: CurriculumPair[],
    notice: string | null
  ) => void;
}

export function SyllabusUploadModal({
  isOpen,
  degree,
  onClose,
  onMapped,
}: SyllabusUploadModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [syllabusText, setSyllabusText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  useEffect(() => {
    setError(null);
  }, [isOpen, degree.id]);

  if (!isOpen) return null;

  const samplePreset = SAMPLE_SYLLABI[degree.id] ?? SAMPLE_SYLLABI["cs-it"];

  async function submitSyllabus(options: { useSample?: boolean } = {}) {
    setError(null);
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("degreeId", degree.id);

      if (options.useSample) {
        formData.append("useSample", "true");
        formData.append("syllabusLabel", samplePreset.label);
      } else {
        if (!selectedFile && !syllabusText.trim()) {
          setError(
            "Upload a syllabus PDF/TXT file or paste course topics first."
          );
          setIsSubmitting(false);
          return;
        }
        if (selectedFile) {
          formData.append("file", selectedFile);
          formData.append("syllabusLabel", selectedFile.name);
        } else {
          formData.append(
            "syllabusLabel",
            `${degree.shortName} Pasted Syllabus`
          );
        }
        if (syllabusText.trim()) {
          formData.append("syllabusText", syllabusText.trim());
        }
      }

      const res = await fetch("/api/analyze-syllabus", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as SyllabusAnalysisResponse & {
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || "Failed to analyze syllabus.");
      }

      onMapped(degree.id, data.pairs, data.notice ?? null);
      setSelectedFile(null);
      setSyllabusText("");
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while mapping your syllabus."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="fe-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      onClick={() => !isSubmitting && onClose()}
    >
      <div
        className="fe-modal-enter w-full max-w-xl rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-wider text-[#2563EB] uppercase">
              AI Syllabus Mapper · {degree.shortName}
            </p>
            <h2
              id="upload-modal-title"
              className="mt-0.5 text-lg font-extrabold text-[#0F172A]"
            >
              Upload Syllabus PDF or Paste Course Topics
            </h2>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-xl border border-[#E2E8F0] p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0F172A] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 px-6 py-5">
          {/* Demo Resilience Banner */}
          <div className="flex flex-col justify-between gap-2.5 rounded-2xl border border-blue-200 bg-[#EFF6FF] p-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold text-[#0F172A]">
                Instant Demo Fallback
              </p>
              <p className="text-xs text-slate-600">
                Test the full mapping flow immediately with a curated{" "}
                {degree.curriculumYear} sample.
              </p>
            </div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => submitSyllabus({ useSample: true })}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-blue-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E40AF] shadow-2xs transition-colors hover:bg-blue-50 disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Load Sample 2018 Syllabus</span>
            </button>
          </div>

          {/* PDF / TXT File Upload Dropzone */}
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Syllabus File (.pdf or .txt, max 10 MB)
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-5 text-center transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF]/40"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,application/pdf,text/plain"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setSelectedFile(file);
                  setError(null);
                }}
              />
              {selectedFile ? (
                <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                  <FileText className="h-4 w-4 text-[#2563EB]" />
                  <span>{selectedFile.name}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="rounded p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                    aria-label="Remove selected file"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5 text-[#2563EB]" />
                  <p className="mt-1.5 text-xs font-semibold text-slate-700">
                    Click to select a syllabus PDF or text file
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Processed securely on the server via Gemini multimodal PDF
                    analysis
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Paste Course Topics */}
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="syllabus-textarea"
                className="block text-xs font-semibold text-slate-700"
              >
                Or Paste Course Topics / Outline
              </label>
              <button
                type="button"
                onClick={() => setSyllabusText(samplePreset.rawText)}
                className="text-[11px] font-semibold text-[#2563EB] hover:underline"
              >
                Prefill sample text
              </button>
            </div>
            <textarea
              id="syllabus-textarea"
              rows={4}
              value={syllabusText}
              onChange={(e) => setSyllabusText(e.target.value)}
              placeholder={`e.g.\nWeek 1: Database Normalization (1NF-3NF)\nWeek 4: Manual QA Checklists\nWeek 7: Legacy Desktop Administration`}
              className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Strict Whitelist Notice */}
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/50 p-3 text-xs text-emerald-900">
            <div className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>Strict Domain Whitelist Enforced Server-Side</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-emerald-800/90">
              All external citations are constrained and post-validated against{" "}
              <span className="font-mono">
                {degree.allowedDomains.join(", ")}
              </span>
              .
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
            >
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 rounded-b-3xl border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting || (!selectedFile && !syllabusText.trim())}
            onClick={() => submitSyllabus({ useSample: false })}
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>Mapping to 2026 Frontier...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                <span>Analyze &amp; Map Syllabus</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
