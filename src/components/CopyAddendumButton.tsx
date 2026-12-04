"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ClipboardCopy, TriangleAlert } from "lucide-react";

interface CopyAddendumButtonProps {
  text: string;
  label?: string;
}

async function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for non-secure contexts / older browsers
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!copied) throw new Error("Clipboard unavailable");
}

export function CopyAddendumButton({
  text,
  label = "Copy 2026 Addendum",
}: CopyAddendumButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function flash(next: "copied" | "error") {
    setStatus(next);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStatus("idle"), 2200);
  }

  async function handleCopy() {
    try {
      await copyText(text);
      flash("copied");
    } catch {
      flash("error");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#1E40AF] transition-colors hover:border-[#2563EB] hover:bg-blue-100"
      aria-live="polite"
    >
      {status === "copied" ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>Addendum copied</span>
        </>
      ) : status === "error" ? (
        <>
          <TriangleAlert className="h-3.5 w-3.5" />
          <span>Copy failed</span>
        </>
      ) : (
        <>
          <ClipboardCopy className="h-3.5 w-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
