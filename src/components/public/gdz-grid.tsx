"use client";

import { ArrowRight, Search } from "lucide-react";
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

  const filteredSections = sections
    .map((sec) => ({
      ...sec,
      tasks: filterTasksByQuery(sec.tasks, query),
    }))
    .filter((sec) => sec.tasks.length > 0);

  const filteredUnsectioned = filterTasksByQuery(unsectionedTasks, query);

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleJumpSubmit}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4"
      >
        <label
          htmlFor="gdz-jump-input"
          className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
        >
          Швидкий перехід до номера
        </label>
        <div className="mt-2 flex flex-wrap sm:flex-nowrap gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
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
              placeholder="Перейти до № (напр. 345 або 3.15)"
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-10 pr-3 font-mono text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="tap-target inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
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
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center text-sm text-[var(--text-muted)]">
          За фільтром «{query}» завдань не знайдено.
        </div>
      ) : (
        <div className="space-y-5">
          {filteredSections.map((sec) => (
            <section
              key={sec.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
            >
              <h2 className="mb-3 text-base font-bold text-[var(--text)]">{sec.title}</h2>
              <div className="flex flex-wrap gap-2">
                {sec.tasks.map((task) => (
                  <Link
                    key={task.id}
                    href={`${basePath}/gdz/${task.slug}`}
                    className="tap-target inline-flex min-w-[54px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 font-mono text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                  >
                    {task.number}
                  </Link>
                ))}
              </div>
            </section>
          ))}

          {filteredUnsectioned.length > 0 && (
            <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
              <h2 className="mb-3 text-base font-bold text-[var(--text)]">Завдання</h2>
              <div className="flex flex-wrap gap-2">
                {filteredUnsectioned.map((task) => (
                  <Link
                    key={task.id}
                    href={`${basePath}/gdz/${task.slug}`}
                    className="tap-target inline-flex min-w-[54px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 font-mono text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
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
