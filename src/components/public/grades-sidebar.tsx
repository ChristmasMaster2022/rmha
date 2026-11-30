"use client";

import { GraduationCap, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { CatalogGrade } from "@/lib/catalog";

export function GradesSidebar({ grades }: { grades: CatalogGrade[] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const list = (
    <nav aria-label="Класи 1–11" className="space-y-1">
      {grades.map((g) => {
        const href = `/${g.slug}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        const hasBooks = g.booksCount > 0;
        return (
          <Link
            key={g.slug}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
              active
                ? "bg-[var(--accent)] text-white shadow-sm"
                : hasBooks
                  ? "text-[var(--text)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            <span>{g.number} клас</span>
            {hasBooks && (
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[11px] ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[var(--surface-muted)] text-[var(--text-muted)]"
                }`}
              >
                {g.booksCount}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Мобільна кнопка відкриття сайд-бару */}
      <div className="mb-3 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="tap-target inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--text)] shadow-xs transition-colors hover:border-[var(--accent)]"
        >
          <Menu className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span>Класи 1–11</span>
        </button>
      </div>

      {/* Мобільна шухляда */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="animate-m3-scale relative z-10 flex h-full w-72 flex-col border-r border-[var(--border)] bg-[var(--surface)] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold">
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" />
                Оберіть клас
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Закрити"
                className="rounded-xl p-1.5 text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{list}</div>
          </aside>
        </div>
      )}

      {/* Десктопний липкий сайд-бар */}
      <aside className="hidden lg:block w-56 shrink-0">
        <div className="sticky top-20 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-xs">
          <p className="mb-2.5 flex items-center gap-2 px-2 text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
            <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            Класи 1–11
          </p>
          {list}
        </div>
      </aside>
    </>
  );
}
