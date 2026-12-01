"use client";

import { useState } from "react";
import { HardDrive, Trash2, RefreshCw } from "lucide-react";

interface R2AuditResult {
  configured: boolean;
  objects: number;
  totalBytes: number;
  orphanCount: number;
  orphanBytes: number;
  orphans: Array<{ key: string; size: number }>;
}

function formatMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
}

export function R2AuditPanel() {
  const [data, setData] = useState<R2AuditResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [cleaning, setCleaning] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function runAudit() {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/r2");
      if (res.ok) {
        setData((await res.json()) as R2AuditResult);
      } else {
        setMessage("Не вдалося виконати аудит R2");
      }
    } finally {
      setLoading(false);
    }
  }

  async function deleteOrphans() {
    if (!data || data.orphans.length === 0) return;
    setCleaning(true);
    try {
      const res = await fetch("/api/admin/r2", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keys: data.orphans.map((o) => o.key) }),
      });
      if (res.ok) {
        const resData = (await res.json()) as { deleted: number };
        setMessage(`Видалено ${resData.deleted} зайвих об'єктів з R2`);
        await runAudit();
      }
    } finally {
      setCleaning(false);
    }
  }

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <h2 className="text-base font-bold">Аудит сховища R2</h2>
        </div>
        <button
          type="button"
          onClick={runAudit}
          disabled={loading}
          className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-xs font-semibold hover:border-[var(--accent)] disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          <span>{loading ? "Перевірка..." : "Перевірити R2"}</span>
        </button>
      </div>

      {message && <p className="text-xs font-semibold text-[var(--accent)]">{message}</p>}

      {data && (
        <div className="space-y-3 text-xs sm:text-sm">
          {!data.configured ? (
            <p className="text-[var(--text-muted)]">S3/R2 не налаштовано в середовищі.</p>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="text-[11px] text-[var(--text-muted)]">Об&apos;єктів у R2</p>
                  <p className="font-mono text-lg font-bold">{data.objects}</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="text-[11px] text-[var(--text-muted)]">Зайнято</p>
                  <p className="font-mono text-lg font-bold">{formatMb(data.totalBytes)}</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="text-[11px] text-[var(--text-muted)]">Сиріт (без БД)</p>
                  <p className="font-mono text-lg font-bold">{data.orphanCount}</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                  <p className="text-[11px] text-[var(--text-muted)]">Можна звільнити</p>
                  <p className="font-mono text-lg font-bold">{formatMb(data.orphanBytes)}</p>
                </div>
              </div>

              {data.orphans.length > 0 && (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950/30">
                  <span className="text-xs text-amber-900 dark:text-amber-200">
                    Знайдено {data.orphanCount} файлів без посилань у БД.
                  </span>
                  <button
                    type="button"
                    onClick={deleteOrphans}
                    disabled={cleaning}
                    className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{cleaning ? "Видалення..." : "Очистити перші 100"}</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
