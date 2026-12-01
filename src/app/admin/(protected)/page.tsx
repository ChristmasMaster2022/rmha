import { AlertTriangle, BookOpen, CheckSquare, Plus } from "lucide-react";
import Link from "next/link";
import { R2AuditPanel } from "@/components/admin/r2-audit-panel";
import { TelemetrySummaryCard } from "@/components/admin/telemetry-summary-card";
import { prisma, withDbTimeout } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  let stats = { books: 0, published: 0, tasks: 0, openReports: 0 };
  let recentBooks: {
    id: string;
    title: string;
    status: string;
    year: number;
    updatedAt: Date;
    subject: { name: string };
  }[] = [];
  let dbError = false;

  try {
    const [books, published, tasks, openReports, recent] = await withDbTimeout(
      Promise.all([
        prisma.book.count(),
        prisma.book.count({ where: { status: "PUBLISHED" } }),
        prisma.gdzTask.count(),
        prisma.dmcaReport.count({ where: { status: "NEW" } }),
        prisma.book.findMany({
          take: 8,
          orderBy: { updatedAt: "desc" },
          select: {
            id: true,
            title: true,
            status: true,
            year: true,
            updatedAt: true,
            subject: { select: { name: true } },
          },
        }),
      ]),
      1500
    );
    stats = { books, published, tasks, openReports };
    recentBooks = recent;
  } catch {
    dbError = true;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Дашборд</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Огляд каталогу, розв&apos;язків ГДЗ та звернень правовласників
          </p>
        </div>

        <Link
          href="/admin/books/new"
          className="tap-target inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Додати книгу</span>
        </Link>
      </div>

      {dbError && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
          Не вдалося підключитися до PostgreSQL. Перевірте `DATABASE_URL` і виконайте{" "}
          <code className="font-mono">npm run db:push && npm run db:seed</code>.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
            <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Книг у базі</span>
          </div>
          <p className="mt-2 font-mono text-3xl font-bold">{stats.books}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Опубліковано: {stats.published}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
            <CheckSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <span>Завдань ГДЗ</span>
          </div>
          <p className="mt-2 font-mono text-3xl font-bold">{stats.tasks}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Усіх розв&apos;язків</p>
        </div>

        <Link
          href="/admin/reports"
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)]"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
            <AlertTriangle className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <span>Нових скарг</span>
          </div>
          <p className="mt-2 font-mono text-3xl font-bold">{stats.openReports}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">Перейти до звернень →</p>
        </Link>
      </div>

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold">Останні зміни</h2>
          <Link href="/admin/books" className="text-xs font-semibold text-[var(--accent)] hover:underline">
            Усі книги →
          </Link>
        </div>

        {recentBooks.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">Поки немає записів у БД.</p>
        ) : (
          <ul className="divide-y divide-[var(--border)]">
            {recentBooks.map((book) => (
              <li key={book.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <Link
                    href={`/admin/books/${book.id}`}
                    className="block truncate text-sm font-semibold hover:text-[var(--accent)]"
                  >
                    {book.title}
                  </Link>
                  <p className="text-xs text-[var(--text-muted)]">
                    {book.subject.name} · {book.year}
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-[var(--border)] px-2 py-0.5 text-[11px] font-semibold">
                  {book.status === "PUBLISHED"
                    ? "Опубліковано"
                    : book.status === "HIDDEN"
                      ? "Приховано"
                      : "Чернетка"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <TelemetrySummaryCard />
      <R2AuditPanel />
    </div>
  );
}
