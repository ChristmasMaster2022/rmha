"use client";

import { CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface ReportItem {
  id: string;
  name: string;
  email: string;
  bookUrl: string | null;
  message: string;
  status: "NEW" | "RESOLVED";
  createdAt: string;
}

export default function AdminReportsPage() {
  const [items, setItems] = useState<ReportItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/reports")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setItems(data.items);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function toggleStatus(item: ReportItem) {
    const nextStatus = item.status === "NEW" ? "RESOLVED" : "NEW";
    setItems((prev) =>
      prev.map((x) => (x.id === item.id ? { ...x, status: nextStatus } : x))
    );
    await fetch("/api/admin/reports", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, status: nextStatus }),
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Звернення правовласників</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Отримані скарги з форми /pravovlasnykam
          </p>
        </div>
        <Link
          href="/admin/books"
          className="tap-target inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold hover:border-[var(--accent)]"
        >
          До списку книг (приховати) →
        </Link>
      </div>

      {loading ? (
        <p className="text-sm text-[var(--text-muted)]">Завантаження...</p>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          Звернень поки немає.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold">{item.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {item.email} · {new Date(item.createdAt).toLocaleString("uk-UA")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleStatus(item)}
                  className={`tap-target inline-flex items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold ${
                    item.status === "NEW"
                      ? "border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                      : "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                  }`}
                >
                  {item.status === "NEW" ? (
                    <>
                      <Clock className="h-3.5 w-3.5" />
                      <span>Нове (позначити вирішеним)</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Вирішено</span>
                    </>
                  )}
                </button>
              </div>
              {item.bookUrl && (
                <p className="truncate font-mono text-xs text-[var(--accent)]">
                  Посилання: {item.bookUrl}
                </p>
              )}
              <p className="text-sm text-[var(--text)] whitespace-pre-line">{item.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
