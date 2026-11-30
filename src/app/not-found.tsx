import Link from "next/link";
import { MobileBottomNav } from "@/components/public/mobile-bottom-nav";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <span className="font-mono text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">
          Помилка 404
        </span>
        <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
          Сторінку або книгу не знайдено
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Можливо, матеріал було переміщено, приховано або в адресі є помилка.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="tap-target inline-flex items-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            На головну
          </Link>
          <Link
            href="/8-klas"
            className="tap-target inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
          >
            Каталог 8 класу
          </Link>
          <Link
            href="/poshuk"
            className="tap-target inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
          >
            Пошук
          </Link>
        </div>
      </main>
      <SiteFooter />
      <MobileBottomNav />
    </div>
  );
}
