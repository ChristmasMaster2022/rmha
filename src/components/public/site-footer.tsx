import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]/50 pb-20 md:pb-6">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 py-5 text-xs text-[var(--text-muted)]">
        <p>RMHA — Готові домашні завдання · Каталог підручників та ГДЗ (1–11 класи)</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/poshuk" className="hover:text-[var(--text)] transition-colors">
            Пошук
          </Link>
          <Link href="/pro-sait" className="hover:text-[var(--text)] transition-colors">
            Про сайт
          </Link>
          <Link href="/pravovlasnykam" className="hover:text-[var(--text)] transition-colors">
            Правовласникам
          </Link>
          <Link href="/privacy" className="hover:text-[var(--text)] transition-colors">
            Приватність
          </Link>
          <Link href="/terms" className="hover:text-[var(--text)] transition-colors">
            Умови
          </Link>
        </div>
      </div>
    </footer>
  );
}
