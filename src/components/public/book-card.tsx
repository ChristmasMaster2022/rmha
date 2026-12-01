import Link from "next/link";
import type { CatalogBook } from "@/lib/catalog";
import { formatFileSize } from "@/lib/format";
import { BookCover } from "./book-cover";
import { FavoriteButton } from "./favorite-button";

export function BookCard({ book }: { book: CatalogBook }) {
  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const href = `/${primaryGrade}-klas/${book.subjectSlug}/${book.urlSlug}`;
  const sizeLabel = formatFileSize(book.fileSizeBytes);

  return (
    <article className="m3-card group relative flex flex-col rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-4 backdrop-blur-[2px]">
      <div className="flex gap-3.5">
        <Link href={href} className="w-24 shrink-0" tabIndex={-1}>
          <BookCover
            title={book.title}
            subjectName={book.subjectName}
            subjectSlug={book.subjectSlug}
            subjectColor={book.subjectColor}
            authorNames={book.authorNames}
            gradeNumber={primaryGrade}
            year={book.year}
            type={book.type}
            coverUrl={book.coverThumbUrl ?? book.coverUrl}
            size="md"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                style={{
                  backgroundColor:
                    book.type === "TEXTBOOK"
                      ? "var(--badge-textbook-bg)"
                      : "var(--badge-workbook-bg)",
                  color:
                    book.type === "TEXTBOOK"
                      ? "var(--badge-textbook-fg)"
                      : "var(--badge-workbook-fg)",
                }}
              >
                {book.type === "TEXTBOOK" ? "Підручник" : "Зошит"}
              </span>

              {book.gdzCount > 0 && (
                <span
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--badge-gdz-bg)",
                    color: "var(--badge-gdz-fg)",
                  }}
                >
                  ГДЗ + підказки ({book.gdzCount})
                </span>
              )}

              {sizeLabel && (
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  PDF {sizeLabel}
                </span>
              )}
            </div>

            <Link
              href={href}
              className="mt-2 block text-sm sm:text-base font-extrabold leading-snug text-[var(--text)] group-hover:text-[var(--accent)]"
            >
              {book.title}
            </Link>

            <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
              {book.authorNames.join(", ")} · {book.year}
              {book.part ? ` · ${book.part}` : ""}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <Link
                href={href}
                className="tap-target m3-pill-btn inline-flex items-center bg-[var(--m3-surface-container)] px-4 text-xs font-bold text-[var(--text)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
              >
                Відкрити
              </Link>
              {book.gdzCount > 0 && (
                <Link
                  href={`${href}/gdz`}
                  className="tap-target m3-pill-btn inline-flex items-center bg-emerald-600/12 px-3 text-xs font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white dark:text-emerald-300"
                >
                  ГДЗ
                </Link>
              )}
            </div>

            <FavoriteButton
              book={{
                slug: book.slug,
                urlSlug: book.urlSlug,
                title: book.title,
                subjectName: book.subjectName,
                subjectSlug: book.subjectSlug,
                subjectColor: book.subjectColor,
                gradeNumber: primaryGrade,
                authorNames: book.authorNames,
                year: book.year,
                type: book.type,
                coverUrl: book.coverUrl,
                gdzCount: book.gdzCount,
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
