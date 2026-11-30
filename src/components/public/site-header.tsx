import { Bookmark, User } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { SearchBar } from "./search-bar";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-sm font-bold tracking-tight text-white">
            R
          </div>
          <div>
            <span className="block text-base font-bold leading-none tracking-tight text-[var(--text)]">
              RMHA
            </span>
            <span className="hidden sm:block text-[11px] text-[var(--text-muted)]">
              Підручники та ГДЗ
            </span>
          </div>
        </Link>

        <div className="hidden md:block flex-1 max-w-md mx-4">
          <SearchBar compact placeholder="Швидкий пошук книги..." />
        </div>

        <nav aria-label="Верхня навігація" className="flex items-center gap-2">
          <Link
            href="/8-klas"
            className="tap-target hidden sm:inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
          >
            8 клас
          </Link>
          <Link
            href="/obrane"
            aria-label="Обране"
            className="tap-target hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
          >
            <Bookmark className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Обране</span>
          </Link>
          <Link
            href="/account"
            aria-label="Акаунт"
            className="tap-target hidden md:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
          >
            <User className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Акаунт</span>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
