"use client";

import { ArrowRight, ChevronDown, ChevronsUpDown, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CatalogGdzTaskSummary } from "@/lib/catalog";
import { filterTasksByQuery, findMatchingTask } from "@/lib/gdz-lookup";

interface GdzGridProps {
  basePath: string;
  sections: {
    id: string;
    title: string;
    tasks: CatalogGdzTaskSummary[];
  }[];
  unsectionedTasks: CatalogGdzTaskSummary[];
}

export function GdzGrid({ basePath, sections, unsectionedTasks }: GdzGridProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [notFoundHint, setNotFoundHint] = useState<string | null>(null);
  const [expandAll, setExpandAll] = useState(sections.length <= 4);
  const [openIds, setOpenIds] = useState<Set<string>>(() =>
    new Set(sections.slice(0, 2).map((s) => s.id))
  );

  const allTasks: CatalogGdzTaskSummary[] = [
    ...sections.flatMap((s) => s.tasks),
    ...unsectionedTasks,
  ];

  function handleJumpSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    const match = findMatchingTask(allTasks, trimmed);
    if (match) {
      setNotFoundHint(null);
      router.push(`${basePath}/gdz/${match.slug}`);
    } else {
      setNotFoundHint(`Завдання «${trimmed}» не знайдено у цьому підручнику.`);
    }
  }

  function toggleSection(id: string) {
    if (expandAll) {
      setExpandAll(false);
      setOpenIds(new Set(sections.map((s) => s.id).filter((sid) => sid !== id)));
      return;
    }
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const filteredSections = sections
    .map((sec) => ({
      ...sec,
      tasks: filterTasksByQuery(sec.tasks, query),
    }))
    .filter((sec) => sec.tasks.length > 0);

  const filteredUnsectioned = filterTasksByQuery(unsectionedTasks, query);
  const isSearching = query.trim().length > 0;

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleJumpSubmit}
        className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-4 sm:p-5 backdrop-blur-xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="gdz-jump-input"
            className="block text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Швидкий перехід до номера або фільтр
          </label>
          {sections.length > 4 && !isSearching && (
            <button
              type="button"
              onClick={() => setExpandAll((v) => !v)}
              className="m3-pill-btn inline-flex items-center gap-1.5 bg-[var(--m3-surface-container)] px-3 py-1 text-xs font-bold text-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
            >
              <ChevronsUpDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{expandAll ? "Згорнути розділи" : "Розгорнути всі"}</span>
            </button>
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap sm:flex-nowrap gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              id="gdz-jump-input"
              type="text"
              inputMode="decimal"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setNotFoundHint(null);
              }}
              placeholder="Перейти до № (напр. 345 або 13.1)"
              className="h-11 w-full rounded-full border border-[var(--border)] bg-[var(--bg)] pl-11 pr-4 font-mono text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="tap-target m3-pill-btn inline-flex items-center justify-center gap-1.5 bg-[var(--accent)] px-6 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
          >
            <span>Відкрити</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {notFoundHint && (
          <p className="mt-2 text-xs font-medium text-amber-700 dark:text-amber-400">
            {notFoundHint}
          </p>
        )}
      </form>

      {filteredSections.length === 0 && filteredUnsectioned.length === 0 ? (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-6 text-center text-sm text-[var(--text-muted)]">
          За фільтром «{query}» завдань не знайдено.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredSections.map((sec) => {
            const isOpen = isSearching || expandAll || openIds.has(sec.id);
            return (
              <section
                key={sec.id}
                className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-4 sm:p-5 backdrop-blur-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(sec.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <div>
                    <h2 className="text-sm sm:text-base font-extrabold text-[var(--text)]">
                      {sec.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Завдань: {sec.tasks.length}
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="mt-3.5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-3.5">
                    {sec.tasks.map((task) => (
                      <Link
                        key={task.id}
                        href={`${basePath}/gdz/${task.slug}`}
                        className="tap-target m3-spring inline-flex min-w-[54px] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3.5 font-mono text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
                      >
                        {task.number}
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {filteredUnsectioned.length > 0 && (
            <section className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-4 sm:p-5 backdrop-blur-xs">
              <h2 className="mb-3 text-base font-extrabold text-[var(--text)]">Завдання</h2>
              <div className="flex flex-wrap gap-2">
                {filteredUnsectioned.map((task) => (
                  <Link
                    key={task.id}
                    href={`${basePath}/gdz/${task.slug}`}
                    className="tap-target m3-spring inline-flex min-w-[54px] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3.5 font-mono text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
                  >
                    {task.number}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
