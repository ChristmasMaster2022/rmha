"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";

export function ShareButton({
  title,
  path,
  compact = false,
}: {
  title: string;
  path?: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url =
      typeof window !== "undefined"
        ? path
          ? `${window.location.origin}${path}`
          : window.location.href
        : "";
    if (!url) return;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fallback to clipboard if user cancels or share fails
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label="Поділитися посиланням"
      className={`tap-target m3-pill-btn inline-flex items-center justify-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)] ${
        compact ? "px-3" : "px-4"
      }`}
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          {!compact && <span>Скопійовано</span>}
        </>
      ) : (
        <>
          <Share2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          {!compact && <span>Поділитися</span>}
        </>
      )}
    </button>
  );
}
