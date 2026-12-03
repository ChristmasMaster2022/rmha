import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/public/book-card";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { SearchBar } from "@/components/public/search-bar";
import { getSubjectsByGrade, searchCatalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Пошук підручників і ГДЗ",
  description: "Швидкий пошук шкільних підручників, робочих зошитів і ГДЗ за предметом, класом або автором.",
  alternates: { canonical: "/poshuk" },
};

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    grade?: string;
    subject?: string;
    type?: string;
    hasGdz?: string;
  }>;
}) {
  const sp = await searchParams;
  const q = sp.q?.trim() ?? "";
  const grade = sp.grade ? Number.parseInt(sp.grade, 10) : undefined;
  const subject = sp.subject || undefined;
  const type = sp.type === "TEXTBOOK" || sp.type === "WORKBOOK" ? sp.type : undefined;
  const hasGdz = sp.hasGdz === "1";

  const [results, subjects8] = await Promise.all([
    searchCatalog({
      q,
      grade: Number.isFinite(grade) ? grade : undefined,
      subject,
      type,
      hasGdz,
      limit: 60,
    }),
    getSubjectsByGrade(8),
  ]);

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Пошук" }]} />

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Пошук по каталогу</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Підтримує запити з одруківками, наприклад: «алгбера істер» або «фізика 8 бар&apos;яхтар».
        </p>
      </div>

      <SearchBar initialQuery={q} />

      <form
        method="GET"
        action="/poshuk"
        className="flex flex-wrap items-center gap-2.5 rounded-[28px] border border-[var(--border)] bg-[var(--m3-surface-container-low)] p-3.5"
      >
        {q && <input type="hidden" name="q" value={q} />}

        <select
          name="grade"
          defaultValue={grade ? String(grade) : ""}
          aria-label="Фільтр за класом"
          className="h-10 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold"
        >
          <option value="">Усі класи</option>
          {Array.from({ length: 11 }, (_, idx) => idx + 1).map((n) => (
            <option key={n} value={String(n)}>
              {n} клас
            </option>
          ))}
        </select>

        <select
          name="subject"
          defaultValue={subject ?? ""}
          aria-label="Фільтр за предметом"
          className="h-10 max-w-[230px] rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold"
        >
          <option value="">Усі предмети</option>
          {subjects8.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          name="type"
          defaultValue={type ?? ""}
          aria-label="Фільтр за типом"
          className="h-10 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold"
        >
          <option value="">Підручники і зошити</option>
          <option value="TEXTBOOK">Лише підручники</option>
          <option value="WORKBOOK">Лише робочі зошити</option>
        </select>

        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold">
          <input
            type="checkbox"
            name="hasGdz"
            value="1"
            defaultChecked={hasGdz}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span>Тільки з ГДЗ</span>
        </label>

        <button
          type="submit"
          className="m3-pill-btn inline-flex h-10 items-center bg-[var(--accent)] px-5 text-xs sm:text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
        >
          Застосувати
        </button>

        {(q || grade || subject || type || hasGdz) && (
          <Link
            href="/poshuk"
            className="m3-pill-btn inline-flex h-10 items-center bg-[var(--m3-primary-container)] px-4 text-xs font-bold text-[var(--m3-on-primary-container)]"
          >
            Скинути
          </Link>
        )}
      </form>

      <div>
        <p className="mb-3 text-sm text-[var(--text-muted)]">
          Знайдено книг: <span className="font-semibold text-[var(--text)]">{results.total}</span>
        </p>

        {results.books.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {results.books.map((book) => (
              <BookCard key={book.slug} book={book} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <h2 className="text-base font-bold">За вашим запитом нічого не знайдено</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Перевірте правопис або скиньте частину фільтрів.
            </p>
            <Link
              href="/8-klas"
              className="tap-target mt-4 inline-flex items-center rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              Перейти до 8 класу
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
