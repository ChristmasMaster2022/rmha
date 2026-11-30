"use client";

import { BookCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CatalogBook } from "@/lib/catalog";
import { BookCard } from "./book-card";

interface AccountMeResponse {
  user: { name: string } | null;
  books?: CatalogBook[];
}

export function MyBooksSection() {
  const [data, setData] = useState<AccountMeResponse | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/account/me?withBooks=1")
      .then((res) => (res.ok ? (res.json() as Promise<AccountMeResponse>) : null))
      .then((json) => {
        if (active && json?.user) setData(json);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!data?.user) return null;
  const books = data.books ?? [];

  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight">
          <BookCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          Мої підручники ({data.user.name})
        </h2>
        <Link
          href="/account"
          className="text-xs font-semibold text-[var(--accent)] hover:underline"
        >
          Налаштувати
        </Link>
      </div>
      {books.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {books.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--text-muted)]">
          Ти ще не вибрав свої підручники.{" "}
          <Link href="/account" className="font-semibold text-[var(--accent)] hover:underline">
            Обрати книжки в акаунті →
          </Link>
        </div>
      )}
    </section>
  );
}
