import { BookOpen, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { DEMO_BOOKS, DEMO_GRADES, DEMO_SUBJECTS } from "@/lib/demo-data";

export default function HomePage() {
  const totalTasks = DEMO_BOOKS.reduce((sum, book) => sum + book.tasks.length, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-white font-bold tracking-tight">
              R
            </div>
            <div>
              <span className="block text-base font-bold leading-none tracking-tight">RMHA</span>
              <span className="block text-[11px] text-[var(--text-muted)]">
                Ready-Made Homework Assignments
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
              Етап 1 · База 8 класу
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-10 space-y-8">
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Бібліотека 1–11 класів
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]">
            Підручники, зошити й ГДЗ без реклами та зайвих кліків
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-muted)]">
            Оберіть клас або предмет нижче. На старті підготовлено повний 8 клас: {DEMO_SUBJECTS.length} предметів,{" "}
            {DEMO_BOOKS.length} книг та {totalTasks} розв&apos;язків із формулами.
          </p>

          <div className="mt-5 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-3 text-sm text-[var(--text-muted)]">
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Швидкий пошук (напр. «алгебра 8 істер 345») буде підключено на Етапі 2</span>
          </div>

          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-3">
              Класи
            </h2>
            <div className="flex flex-wrap gap-2">
              {DEMO_GRADES.map((grade) => {
                const isEighth = grade.number === 8;
                return (
                  <span
                    key={grade.slug}
                    className={`tap-target inline-flex items-center justify-center rounded-xl border px-3.5 text-sm font-semibold transition-colors ${
                      isEighth
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {grade.number} клас
                  </span>
                );
              })}
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <h2 className="text-lg font-bold tracking-tight">Предмети 8 класу</h2>
            <span className="text-xs text-[var(--text-muted)]">{DEMO_SUBJECTS.length} предметів</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {DEMO_SUBJECTS.map((subject) => (
              <div
                key={subject.slug}
                className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white text-xs font-bold"
                  style={{ backgroundColor: subject.color }}
                >
                  {subject.name.slice(0, 2).toUpperCase()}
                </span>
                <span className="text-sm font-medium leading-snug text-[var(--text)]">
                  {subject.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-baseline justify-between gap-2 mb-4">
            <h2 className="text-lg font-bold tracking-tight">Демо-бібліотека 8 класу</h2>
            <span className="text-xs text-[var(--text-muted)]">{DEMO_BOOKS.length} книг</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEMO_BOOKS.map((book) => {
              const subject = DEMO_SUBJECTS.find((s) => s.slug === book.subjectSlug);
              return (
                <article
                  key={book.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
                        style={{
                          backgroundColor:
                            book.type === "TEXTBOOK"
                              ? "var(--badge-textbook-bg)"
                              : "var(--badge-workbook-bg)",
                          color:
                            book.type === "TEXTBOOK"
                              ? "var(--badge-textbook-fg)"
                              : "var(--badge-workbook-fg)",
                        }}
                      >
                        {book.type === "TEXTBOOK" ? "Підручник" : "Зошит"}
                      </span>
                      <span
                        className="inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
                        style={{
                          backgroundColor: "var(--badge-gdz-bg)",
                          color: "var(--badge-gdz-fg)",
                        }}
                      >
                        ГДЗ: {book.tasks.length}
                      </span>
                    </div>

                    <h3 className="mt-3 text-base font-bold leading-snug text-[var(--text)]">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
                      {book.authorNames.join(", ")} · {book.year} · {book.publisherName}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs text-[var(--text-muted)]">
                      {book.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text)]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {subject?.name}
                    </span>
                    <span className="font-mono">{book.viewsCount} перегл.</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-5 text-center text-xs text-[var(--text-muted)]">
        RMHA — Ready-Made Homework Assignments · Каркас і схема БД (Етап 1)
      </footer>
    </div>
  );
}
