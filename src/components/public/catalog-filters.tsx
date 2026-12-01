"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface CatalogFiltersProps {
  availableYears: number[];
  availableAuthors: string[];
  currentType?: string;
  currentYear?: string;
  currentAuthor?: string;
  currentHasGdz?: boolean;
  currentSort?: string;
}

export function CatalogFilters({
  availableYears,
  availableAuthors,
  currentType = "",
  currentYear = "",
  currentAuthor = "",
  currentHasGdz = false,
  currentSort = "newest",
}: CatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function resetAll() {
    router.push(pathname);
  }

  const hasAnyFilter = Boolean(currentType || currentYear || currentAuthor || currentHasGdz);

  return (
    <div className="rounded-[28px] border border-[var(--border)] bg-[var(--m3-surface-container-low)]/95 p-3.5 sm:p-4 backdrop-blur-xs">
      <div className="flex flex-wrap items-center gap-2.5">
        <select
          aria-label="Тип книги"
          value={currentType}
          onChange={(e) => updateParam("type", e.target.value)}
          className="h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold text-[var(--text)]"
        >
          <option value="">Усі типи</option>
          <option value="TEXTBOOK">Підручники</option>
          <option value="WORKBOOK">Робочі зошити</option>
        </select>

        {availableYears.length > 0 && (
          <select
            aria-label="Рік видання"
            value={currentYear}
            onChange={(e) => updateParam("year", e.target.value)}
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm font-medium text-[var(--text)]"
          >
            <option value="">Усі роки</option>
            {availableYears.map((y) => (
              <option key={y} value={String(y)}>
                {y} рік
              </option>
            ))}
          </select>
        )}

        {availableAuthors.length > 1 && (
          <select
            aria-label="Автор"
            value={currentAuthor}
            onChange={(e) => updateParam("author", e.target.value)}
            className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm font-medium text-[var(--text)]"
          >
            <option value="">Усі автори</option>
            {availableAuthors.map((author) => (
              <option key={author} value={author}>
                {author}
              </option>
            ))}
          </select>
        )}

        <label className="tap-target inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm font-medium text-[var(--text)]">
          <input
            type="checkbox"
            checked={currentHasGdz}
            onChange={(e) => updateParam("hasGdz", e.target.checked ? "1" : "")}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span>Тільки з ГДЗ</span>
        </label>

        <select
          aria-label="Сортування"
          value={currentSort}
          onChange={(e) => updateParam("sort", e.target.value)}
          className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm font-medium text-[var(--text)] sm:ml-auto"
        >
          <option value="newest">Спочатку новіші</option>
          <option value="title">За назвою</option>
          <option value="popular">За переглядами</option>
        </select>

        {hasAnyFilter && (
          <button
            type="button"
            onClick={resetAll}
            className="tap-target inline-flex items-center rounded-xl px-3 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
          >
            Скинути
          </button>
        )}
      </div>
    </div>
  );
}
