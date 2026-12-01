"use client";

import { Download, Loader2 } from "lucide-react";
import { useState } from "react";

export function DownloadPdfButton({
  url,
  fileName,
  label = "Завантажити PDF",
  compact = false,
}: {
  url: string;
  fileName: string;
  label?: string;
  compact?: boolean;
}) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload(e: React.MouseEvent) {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <a
      href={url}
      download={fileName}
      onClick={handleDownload}
      aria-label={label}
      className={`tap-target m3-pill-btn inline-flex items-center justify-center gap-2 ${
        compact
          ? "bg-[var(--accent)] px-3.5 text-xs font-bold text-white hover:bg-[var(--accent-hover)]"
          : "border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
      }`}
    >
      {downloading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="h-4 w-4" aria-hidden="true" />
      )}
      {compact ? (
        <span className="hidden md:inline">{downloading ? "..." : "PDF"}</span>
      ) : (
        <span>{downloading ? "Завантаження..." : label}</span>
      )}
    </a>
  );
}
