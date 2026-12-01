"use client";

import {
  AlertTriangle,
  BookOpen,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ThemeToggle } from "@/components/theme-toggle";
import type { SessionPayload } from "@/lib/auth/session";

export function AdminShell({
  session,
  children,
}: {
  session: SessionPayload;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { href: "/admin", label: "Дашборд", icon: LayoutDashboard, exact: true },
    { href: "/admin/books", label: "Книги", icon: BookOpen, exact: false },
    { href: "/admin/dictionaries", label: "Довідники", icon: FolderKanban, exact: false },
    { href: "/admin/reports", label: "Скарги", icon: AlertTriangle, exact: false },
    ...(session.role === "SUPER_ADMIN"
      ? [{ href: "/admin/users", label: "Адміни", icon: Users, exact: false }]
      : []),
  ];

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2 font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-xs text-white">
                §
              </span>
              <span className="text-sm sm:text-base">Параграф Адмін</span>
            </Link>
            <Link
              href="/"
              className="hidden sm:inline-flex rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              На сайт ↗
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline-block text-xs text-[var(--text-muted)]">
              {session.name} ({session.role === "SUPER_ADMIN" ? "Головний" : "Редактор"})
            </span>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Вийти з адмінки"
              className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-semibold text-[var(--text-muted)] hover:border-red-400 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Вийти</span>
            </button>
          </div>
        </div>

        {/* Мобільна та десктопна навігація адмінки */}
        <nav
          aria-label="Навігація адмін-панелі"
          className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`tap-target inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">{children}</main>
    </div>
  );
}
