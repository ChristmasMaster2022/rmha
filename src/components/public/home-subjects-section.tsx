"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { CatalogSubject } from "@/lib/catalog";
import { SubjectIcon } from "./subject-icon";

export function HomeSubjectsSection({
  subjectsByGrade,
  availableGrades,
}: {
  subjectsByGrade: Record<number, CatalogSubject[]>;
  availableGrades: number[];
}) {
  const [selectedGrade, setSelectedGrade] = useState<number>(() =>
    availableGrades.includes(8) ? 8 : availableGrades[0] ?? 8
  );

  const subjects = subjectsByGrade[selectedGrade] ?? [];

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">Шкільні предмети</h2>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Вибір класу">
            {availableGrades.map((g) => {
              const active = g === selectedGrade;
              return (
                <button
                  key={g}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGrade(g)}
                  className={`m3-pill-btn px-3 py-1 text-xs font-bold ${
                    active
                      ? "bg-[var(--accent)] text-white"
                      : "bg-[var(--m3-surface-container)] text-[var(--text-muted)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
                  }`}
                >
                  {g} кл.
                </button>
              );
            })}
          </div>
        </div>

        <Link
          href={`/${selectedGrade}-klas`}
          className="m3-pill-btn inline-flex items-center gap-1.5 bg-[var(--m3-surface-container)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
        >
          Усі предмети {selectedGrade} класу
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {subjects.slice(0, 12).map((subject) => (
          <Link
            key={`${selectedGrade}-${subject.slug}`}
            href={`/${selectedGrade}-klas/${subject.slug}`}
            className="tap-target m3-card flex items-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3.5 hover:border-[var(--accent)]"
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
              style={{ backgroundColor: subject.color }}
            >
              <SubjectIcon name={subject.icon} className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[var(--text)]">{subject.name}</p>
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                {subject.booksCount}{" "}
                {subject.booksCount === 1 ? "книга" : subject.booksCount < 5 ? "книги" : "книг"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
