"use client";

import { Plus, Trash2 } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface DictItem {
  id: string;
  name: string;
  slug: string;
  color?: string;
  _count: { books: number };
}

export default function AdminDictionariesPage() {
  const [subjects, setSubjects] = useState<DictItem[]>([]);
  const [authors, setAuthors] = useState<DictItem[]>([]);
  const [publishers, setPublishers] = useState<DictItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [subjectName, setSubjectName] = useState("");
  const [subjectColor, setSubjectColor] = useState("#1E40AF");
  const [authorName, setAuthorName] = useState("");
  const [publisherName, setPublisherName] = useState("");

  const loadAll = useCallback(async () => {
    const res = await fetch("/api/admin/dictionaries");
    if (res.ok) {
      const data = (await res.json()) as {
        subjects: DictItem[];
        authors: DictItem[];
        publishers: DictItem[];
      };
      setSubjects(data.subjects);
      setAuthors(data.authors);
      setPublishers(data.publishers);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/dictionaries")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setSubjects(data.subjects);
        setAuthors(data.authors);
        setPublishers(data.publishers);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  async function addItem(
    kind: "subject" | "author" | "publisher",
    name: string,
    clear: () => void,
    color?: string
  ) {
    setError(null);
    const res = await fetch("/api/admin/dictionaries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, name, color }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Помилка додавання");
      return;
    }
    clear();
    await loadAll();
  }

  async function deleteItem(kind: "subject" | "author" | "publisher", id: string) {
    setError(null);
    const res = await fetch("/api/admin/dictionaries", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, id }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setError(data.error || "Не вдалося видалити");
      return;
    }
    await loadAll();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Довідники</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Предмети, автори та видавництва для форми додавання книг
        </p>
      </div>

      {error && (
        <p className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Предмети */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <h2 className="text-base font-bold">Предмети ({subjects.length})</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addItem("subject", subjectName, () => setSubjectName(""), subjectColor);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              required
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              placeholder="Назва предмету"
              className="h-11 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
            />
            <input
              type="color"
              value={subjectColor}
              onChange={(e) => setSubjectColor(e.target.value)}
              aria-label="Колір предмету"
              className="h-11 w-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1"
            />
            <button
              type="submit"
              aria-label="Додати предмет"
              className="tap-target inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-3 text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <ul className="max-h-96 divide-y divide-[var(--border)] overflow-y-auto">
            {subjects.map((s) => (
              <li key={s.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-3 w-3 shrink-0 rounded-full"
                    style={{ backgroundColor: s.color || "#1E40AF" }}
                  />
                  <span className="truncate font-medium">{s.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {s._count.books}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteItem("subject", s.id)}
                    aria-label={`Видалити ${s.name}`}
                    className="p-1.5 text-[var(--text-muted)] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Автори */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <h2 className="text-base font-bold">Автори ({authors.length})</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addItem("author", authorName, () => setAuthorName(""));
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Прізвище або Ініціали"
              className="h-11 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
            />
            <button
              type="submit"
              aria-label="Додати автора"
              className="tap-target inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-3 text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <ul className="max-h-96 divide-y divide-[var(--border)] overflow-y-auto">
            {authors.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                <span className="truncate font-medium">{a.name}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {a._count.books}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteItem("author", a.id)}
                    aria-label={`Видалити ${a.name}`}
                    className="p-1.5 text-[var(--text-muted)] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Видавництва */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <h2 className="text-base font-bold">Видавництва ({publishers.length})</h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addItem("publisher", publisherName, () => setPublisherName(""));
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              required
              value={publisherName}
              onChange={(e) => setPublisherName(e.target.value)}
              placeholder="Назва видавництва"
              className="h-11 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
            />
            <button
              type="submit"
              aria-label="Додати видавництво"
              className="tap-target inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-3 text-white"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>

          <ul className="max-h-96 divide-y divide-[var(--border)] overflow-y-auto">
            {publishers.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-2 py-2.5 text-sm">
                <span className="truncate font-medium">{p.name}</span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {p._count.books}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteItem("publisher", p.id)}
                    aria-label={`Видалити ${p.name}`}
                    className="p-1.5 text-[var(--text-muted)] hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
