import { SubjectPatternBackground } from "./subject-pattern-bg";

/* eslint-disable @next/next/no-img-element */
export function BookCover({
  title,
  subjectName,
  subjectSlug,
  subjectColor,
  authorNames,
  gradeNumber,
  year,
  type,
  coverUrl,
  size = "md",
}: {
  title: string;
  subjectName: string;
  subjectSlug?: string;
  subjectColor: string;
  authorNames: string[];
  gradeNumber: number;
  year: number;
  type: "TEXTBOOK" | "WORKBOOK";
  coverUrl?: string | null;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses =
    size === "sm"
      ? "w-14 h-20 rounded-lg text-[9px]"
      : size === "lg"
        ? "w-44 sm:w-52 aspect-[3/4] rounded-2xl text-sm"
        : "w-full aspect-[3/4] rounded-xl text-xs";

  if (coverUrl) {
    return (
      <div
        className={`relative overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)] shrink-0 ${sizeClasses}`}
      >
        <img
          src={coverUrl}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border border-[var(--border)] bg-[var(--surface)] shrink-0 flex flex-col justify-between select-none shadow-xs ${sizeClasses}`}
      style={{
        backgroundImage: `linear-gradient(155deg, ${subjectColor}16 0%, var(--surface) 52%, ${subjectColor}0d 100%)`,
      }}
      aria-hidden="true"
    >
      {subjectSlug && size !== "sm" && (
        <SubjectPatternBackground subjectSlug={subjectSlug} color={subjectColor} subtle />
      )}
      {/* Корінець книги */}
      <div
        className="absolute inset-y-0 left-0 w-1.5 sm:w-2 z-10"
        style={{ backgroundColor: subjectColor }}
      />

      <div className={size === "sm" ? "pl-2.5 pr-1.5 py-1.5" : "pl-4 pr-3 py-3 sm:py-4"}>
        <div className="flex items-center justify-between gap-1">
          <span
            className="inline-block font-mono font-semibold uppercase tracking-wider"
            style={{ color: subjectColor }}
          >
            {gradeNumber} кл.
          </span>
          {size !== "sm" && (
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {year}
            </span>
          )}
        </div>

        <p
          className={`mt-1.5 font-bold leading-tight text-[var(--text)] ${
            size === "sm"
              ? "line-clamp-2 text-[9px]"
              : size === "lg"
                ? "line-clamp-4 text-base sm:text-lg"
                : "line-clamp-3 text-sm"
          }`}
        >
          {subjectName}
        </p>
      </div>

      {size !== "sm" && (
        <div className="pl-4 pr-3 pb-3 pt-2 border-t border-[var(--border)] bg-[var(--surface-muted)]/60">
          <p className="truncate font-medium text-[var(--text)]">
            {authorNames[0] ?? "Авторський колектив"}
          </p>
          <p className="text-[10px] text-[var(--text-muted)]">
            {type === "TEXTBOOK" ? "Підручник" : "Робочий зошит"}
          </p>
        </div>
      )}
    </div>
  );
}
