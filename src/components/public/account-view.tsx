"use client";

import { BookCheck, Check, LogOut, Plus, Search, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CatalogBook } from "@/lib/catalog";

interface AccountUser {
  id: string;
  email: string;
  name: string;
  gradeNumber: number;
}

interface AccountViewProps {
  initialUser: AccountUser | null;
  initialBookSlugs: string[];
  allBooks: CatalogBook[];
  dbConfigured: boolean;
}

export function AccountView({
  initialUser,
  initialBookSlugs,
  allBooks,
  dbConfigured,
}: AccountViewProps) {
  const router = useRouter();
  const [user, setUser] = useState<AccountUser | null>(initialUser);
  const [selectedSlugs, setSelectedSlugs] = useState<Set<string>>(
    () => new Set(initialBookSlugs)
  );
  const [mode, setMode] = useState<"login" | "register">("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gradeNumber, setGradeNumber] = useState(8);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [bookSearch, setBookSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const endpoint =
        mode === "register" ? "/api/account/register" : "/api/account/login";
      const payload =
        mode === "register"
          ? { name, email, password, gradeNumber }
          : { email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { user?: AccountUser; error?: string };
      if (!res.ok || !data.user) {
        setError(data.error || "Помилка авторизації");
        return;
      }

      setUser(data.user);
      const meRes = await fetch("/api/account/me");
      if (meRes.ok) {
        const meData = (await meRes.json()) as { bookSlugs?: string[] };
        setSelectedSlugs(new Set(meData.bookSlugs ?? []));
      }
      router.refresh();
    } catch {
      setError("Помилка з'єднання з сервером");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/account/logout", { method: "POST" });
    setUser(null);
    setSelectedSlugs(new Set());
    router.refresh();
  }

  async function toggleBook(slug: string) {
    const isAdded = selectedSlugs.has(slug);
    setSelectedSlugs((prev) => {
      const next = new Set(prev);
      if (isAdded) next.delete(slug);
      else next.add(slug);
      return next;
    });

    const res = await fetch("/api/account/books", {
      method: isAdded ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookSlug: slug }),
    });

    if (!res.ok) {
      // Відкат при помилці
      setSelectedSlugs((prev) => {
        const next = new Set(prev);
        if (isAdded) next.add(slug);
        else next.delete(slug);
        return next;
      });
    } else {
      router.refresh();
    }
  }

  const subjects = Array.from(
    new Map(allBooks.map((b) => [b.subjectSlug, b.subjectName])).entries()
  ).sort((a, b) => a[1].localeCompare(b[1], "uk"));

  const filteredBooks = allBooks.filter((b) => {
    if (subjectFilter && b.subjectSlug !== subjectFilter) return false;
    if (bookSearch.trim()) {
      const q = bookSearch.trim().toLowerCase();
      return (
        b.title.toLowerCase().includes(q) ||
        b.subjectName.toLowerCase().includes(q) ||
        b.authorNames.some((a) => a.toLowerCase().includes(q))
      );
    }
    return true;
  });

  if (!user) {
    return (
      <div className="mx-auto max-w-md space-y-5">
        {!dbConfigured && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
            Акаунти запрацюють одразу після підключення PostgreSQL (<code className="font-mono">DATABASE_URL</code>).
            Поки що ти можеш зберігати книги локально через{" "}
            <Link href="/obrane" className="underline font-semibold">
              Обране
            </Link>
            .
          </div>
        )}

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[var(--surface-muted)] p-1">
            <button
              type="button"
              onClick={() => {
                setMode("register");
                setError(null);
              }}
              className={`h-10 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                mode === "register"
                  ? "bg-[var(--surface)] text-[var(--text)] shadow-xs"
                  : "text-[var(--text-muted)]"
              }`}
            >
              Створити акаунт
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError(null);
              }}
              className={`h-10 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                mode === "login"
                  ? "bg-[var(--surface)] text-[var(--text)] shadow-xs"
                  : "text-[var(--text-muted)]"
              }`}
            >
              Увійти
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="block text-xs font-semibold">Ім&apos;я</label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Наприклад: Стас"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold">Клас</label>
                  <select
                    value={gradeNumber}
                    onChange={(e) => setGradeNumber(Number.parseInt(e.target.value, 10))}
                    className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                  >
                    {Array.from({ length: 11 }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} клас
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold">Пароль</label>
              <input
                type="password"
                required
                minLength={mode === "register" ? 6 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Мінімум 6 символів"
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="tap-target w-full rounded-xl bg-[var(--accent)] text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {mode === "register" ? "Створити акаунт" : "Увійти"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <User className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-base font-bold">
              {user.name} · {user.gradeNumber} клас
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {user.email} · Обрано книжок:{" "}
              <span className="font-mono font-semibold text-[var(--text)]">
                {selectedSlugs.size}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="tap-target inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-semibold hover:border-[var(--accent)]"
          >
            На головну →
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 text-xs font-semibold text-[var(--text-muted)] hover:border-red-400 hover:text-red-600"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Вийти</span>
          </button>
        </div>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
        <div>
          <h2 className="inline-flex items-center gap-2 text-lg font-bold">
            <BookCheck className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <span>Оберіть свої підручники</span>
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
            Усі вибрані тут підручники автоматично з&apos;являтимуться вгорі на головній сторінці.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={bookSearch}
              onChange={(e) => setBookSearch(e.target.value)}
              placeholder="Фільтр за предметом або автором..."
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 text-sm"
            />
          </div>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Фільтр за предметом"
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
          >
            <option value="">Усі предмети</option>
            {subjects.map(([slug, subjName]) => (
              <option key={slug} value={slug}>
                {subjName}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredBooks.map((book) => {
            const selected = selectedSlugs.has(book.slug);
            return (
              <button
                key={book.slug}
                type="button"
                onClick={() => toggleBook(book.slug)}
                aria-pressed={selected}
                className={`tap-target flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-colors ${
                  selected
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)]"
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[var(--text)]">
                    {book.title}
                  </p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {book.subjectName} · {book.authorNames.join(", ")}
                  </p>
                </div>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                    selected
                      ? "bg-[var(--accent)] text-white"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  {selected ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
