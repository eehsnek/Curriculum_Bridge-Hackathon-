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

  // Reset error & prefill clean state when opening or switching degrees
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
          setError("Upload a syllabus PDF/TXT file or paste course topics first.");
          setIsSubmitting(false);
          return;
        }
        if (selectedFile) {
          formData.append("file", selectedFile);
          formData.append("syllabusLabel", selectedFile.name);
        } else {
          formData.append("syllabusLabel", `${degree.shortName} Pasted Syllabus`);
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      onClick={() => !isSubmitting && onClose()}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-stone-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-5 py-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
              AI Syllabus Mapper · {degree.shortName}
            </p>
            <h2
              id="upload-modal-title"
              className="mt-0.5 text-lg font-bold text-stone-900"
            >
              Upload Syllabus PDF or Paste Course Topics
            </h2>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-stone-200 p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900 disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 px-5 py-5">
          {/* Demo Resilience Banner */}
          <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold text-stone-900">
                Instant Demo Fallback
              </p>
              <p className="text-xs text-stone-600">
                Test the full mapping flow immediately with a curated{" "}
                {degree.curriculumYear} sample.
              </p>
            </div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => submitSyllabus({ useSample: true })}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-amber-900 shadow-2xs transition-colors hover:bg-amber-100/70 disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              <span>Load Sample 2018 Syllabus</span>
            </button>
          </div>

          {/* PDF / TXT File Upload Dropzone */}
          <div>
            <label className="block text-xs font-semibold text-stone-700">
              Syllabus File (.pdf or .txt, max 10 MB)
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-stone-300 bg-stone-50/70 px-4 py-5 text-center transition-colors hover:border-stone-400 hover:bg-stone-100/60"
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
                <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
                  <FileText className="h-4 w-4 text-indigo-600" />
                  <span>{selectedFile.name}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="rounded p-0.5 text-stone-400 hover:bg-stone-200 hover:text-stone-700"
                    aria-label="Remove selected file"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5 text-stone-400" />
                  <p className="mt-1.5 text-xs font-medium text-stone-700">
                    Click to select a syllabus PDF or text file
                  </p>
                  <p className="mt-0.5 text-[11px] text-stone-500">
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
                className="block text-xs font-semibold text-stone-700"
              >
                Or Paste Course Topics / Outline
              </label>
              <button
                type="button"
                onClick={() => setSyllabusText(samplePreset.rawText)}
                className="text-[11px] font-semibold text-indigo-700 hover:underline"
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
              className="mt-1.5 w-full rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:bg-white focus:outline-none"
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
              . Any unverified URL is automatically remapped to an official
              primary source.
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
            >
              {error}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-stone-200 bg-stone-50 px-5 py-3.5 rounded-b-2xl">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="rounded-lg border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSubmitting || (!selectedFile && !syllabusText.trim())}
            onClick={() => submitSyllabus({ useSample: false })}
            className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:opacity-50"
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
