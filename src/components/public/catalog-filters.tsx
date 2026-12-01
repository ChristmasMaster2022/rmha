"use client";

import { ChevronDown } from "lucide-react";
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

function FilterSelect({
  ariaLabel,
  value,
  onChange,
  className = "",
  children,
}: {
  ariaLabel: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 cursor-pointer appearance-none rounded-full border border-[var(--border)] bg-[var(--surface)] pl-4 pr-9 text-xs sm:text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
        aria-hidden="true"
      />
    </div>
  );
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
        <FilterSelect
          ariaLabel="Тип книги"
          value={currentType}
          onChange={(v) => updateParam("type", v)}
        >
          <option value="">Усі типи</option>
          <option value="TEXTBOOK">Підручники</option>
          <option value="WORKBOOK">Робочі зошити</option>
        </FilterSelect>

        {availableYears.length > 0 && (
          <FilterSelect
            ariaLabel="Рік видання"
            value={currentYear}
            onChange={(v) => updateParam("year", v)}
          >
            <option value="">Усі роки</option>
            {availableYears.map((y) => (
              <option key={y} value={String(y)}>
                {y} рік
              </option>
            ))}
          </FilterSelect>
        )}

        {availableAuthors.length > 1 && (
          <FilterSelect
            ariaLabel="Автор"
            value={currentAuthor}
            onChange={(v) => updateParam("author", v)}
          >
            <option value="">Усі автори</option>
            {availableAuthors.map((author) => (
              <option key={author} value={author}>
                {author}
              </option>
            ))}
          </FilterSelect>
        )}

        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]">
          <input
            type="checkbox"
            checked={currentHasGdz}
            onChange={(e) => updateParam("hasGdz", e.target.checked ? "1" : "")}
            className="h-4 w-4 accent-[var(--accent)]"
          />
          <span>Тільки з ГДЗ</span>
        </label>

        <FilterSelect
          ariaLabel="Сортування"
          value={currentSort}
          onChange={(v) => updateParam("sort", v)}
          className="sm:ml-auto"
        >
          <option value="newest">Спочатку новіші</option>
          <option value="title">За назвою</option>
          <option value="popular">За переглядами</option>
        </FilterSelect>

        {hasAnyFilter && (
          <button
            type="button"
            onClick={resetAll}
            className="m3-pill-btn inline-flex h-10 items-center bg-[var(--m3-primary-container)] px-4 text-xs font-bold text-[var(--m3-on-primary-container)] hover:bg-[var(--accent)] hover:text-white"
          >
            Скинути
          </button>
        )}
      </div>
    </div>
  );
}
