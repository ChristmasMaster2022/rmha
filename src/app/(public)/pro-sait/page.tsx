import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/breadcrumbs";

export const metadata: Metadata = {
  title: "Про сайт",
  description: "Параграф (Paragraf) — швидкий каталог шкільних підручників, робочих зошитів і ГДЗ для 1–11 класів.",
  alternates: { canonical: "/pro-sait" },
};

const AVAILABLE_GRADES = [5, 6, 7, 8, 9];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-m3-up">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Про сайт" }]} />

      <article className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Про проєкт Параграф (Paragraf)</h1>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
          <strong className="text-[var(--text)]">Параграф (Paragraf)</strong> — це
          структурований онлайн-каталог українських шкільних підручників, робочих зошитів і
          готових домашніх завдань (ГДЗ) для 1–11 класів.
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
          Ми робимо акцент на швидкості відкриття з мобільного інтернету, зрозумілій навігації без
          спливаючих банерів і зручному перегляді як самих підручників (онлайн-читалка + офлайн-кеш),
          так і покрокових розв&apos;язків з підказками.
        </p>

        <div className="pt-2 flex flex-wrap gap-2.5">
          {AVAILABLE_GRADES.map((g) => (
            <Link
              key={g}
              href={`/${g}-klas`}
              className="tap-target m3-pill-btn inline-flex items-center bg-[var(--m3-primary-container)] px-4 text-xs sm:text-sm font-bold text-[var(--m3-on-primary-container)] hover:bg-[var(--accent)] hover:text-white"
            >
              {g} клас
            </Link>
          ))}
          <Link
            href="/pravovlasnykam"
            className="tap-target m3-pill-btn inline-flex items-center border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
          >
            Правовласникам
          </Link>
          <Link
            href="/privacy"
            className="tap-target m3-pill-btn inline-flex items-center border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
          >
            Приватність
          </Link>
          <Link
            href="/terms"
            className="tap-target m3-pill-btn inline-flex items-center border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
          >
            Умови
          </Link>
        </div>
      </article>
    </div>
  );
}
