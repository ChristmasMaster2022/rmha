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

interface FilterOption {
  value: string;
  label: string;
}

function FilterSelect({
  ariaLabel,
  value,
  options,
  onChange,
  className = "",
}: {
  ariaLabel: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const selectedLabel =
    options.find((o) => o.value === value)?.label ?? options[0]?.label ?? "";

  return (
    <div className={`relative inline-flex ${className}`}>
      <div className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] pl-4 pr-3 text-xs sm:text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]">
        <span className="whitespace-nowrap">{selectedLabel}</span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
          aria-hidden="true"
        />
      </div>
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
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

  const typeOptions: FilterOption[] = [
    { value: "", label: "Усі типи" },
    { value: "TEXTBOOK", label: "Підручники" },
    { value: "WORKBOOK", label: "Робочі зошити" },
  ];

  const yearOptions: FilterOption[] = [
    { value: "", label: "Усі роки" },
    ...availableYears.map((y) => ({ value: String(y), label: `${y} рік` })),
  ];

  const authorOptions: FilterOption[] = [
    { value: "", label: "Усі автори" },
    ...availableAuthors.map((author) => ({ value: author, label: author })),
  ];

  const sortOptions: FilterOption[] = [
    { value: "newest", label: "Спочатку новіші" },
    { value: "title", label: "За назвою" },
    { value: "popular", label: "За переглядами" },
  ];

  return (
    <div className="rounded-[28px] border border-[var(--border)] bg-[var(--m3-surface-container-low)]/95 p-3.5 sm:p-4 backdrop-blur-xs">
      <div className="flex flex-wrap items-center gap-2.5">
        <FilterSelect
          ariaLabel="Тип книги"
          value={currentType}
          options={typeOptions}
          onChange={(v) => updateParam("type", v)}
        />

        {availableYears.length > 0 && (
          <FilterSelect
            ariaLabel="Рік видання"
            value={currentYear}
            options={yearOptions}
            onChange={(v) => updateParam("year", v)}
          />
        )}

        {availableAuthors.length > 1 && (
          <FilterSelect
            ariaLabel="Автор"
            value={currentAuthor}
            options={authorOptions}
            onChange={(v) => updateParam("author", v)}
          />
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
          options={sortOptions}
          onChange={(v) => updateParam("sort", v)}
          className="sm:ml-auto"
        />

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
