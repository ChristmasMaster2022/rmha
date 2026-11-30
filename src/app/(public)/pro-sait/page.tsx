import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/breadcrumbs";

export const metadata: Metadata = {
  title: "Про сайт",
  description: "RMHA — швидкий каталог шкільних підручників, робочих зошитів і ГДЗ для 1–11 класів.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Про сайт" }]} />

      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl font-bold tracking-tight">Про проєкт RMHA</h1>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
          <strong className="text-[var(--text)]">RMHA (Ready-Made Homework Assignments)</strong> — це
          структурований онлайн-каталог українських шкільних підручників, робочих зошитів і
          готових домашніх завдань (ГДЗ) для 1–11 класів.
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
          Ми робимо акцент на швидкості відкриття з мобільного інтернету, зрозумілій навігації без
          спливаючих банерів і зручному перегляді як самих підручників у PDF, так і покрокових
          розв&apos;язків.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/8-klas"
            className="tap-target inline-flex items-center rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Каталог 8 класу
          </Link>
          <Link
            href="/pravovlasnykam"
            className="tap-target inline-flex items-center rounded-xl border border-[var(--border)] px-4 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
          >
            Інформація для правовласників
          </Link>
        </div>
      </article>
    </div>
  );
}
