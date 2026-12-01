"use client";

import {
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { CatalogGdzTaskDetail, CatalogGdzTaskSummary } from "@/lib/catalog";
import { toggleFavoriteTask, useFavoriteTasks } from "@/lib/client-storage";
import { GdzMarkdown } from "./gdz-markdown";
import { ZoomableImage } from "./zoomable-image";

interface GdzTaskViewerProps {
  book: {
    slug: string;
    urlSlug: string;
    title: string;
    gradeNumber: number;
    subjectSlug: string;
  };
  basePath: string;
  task: CatalogGdzTaskDetail;
  prevTask: CatalogGdzTaskSummary | null;
  nextTask: CatalogGdzTaskSummary | null;
}

export function GdzTaskViewer({
  book,
  basePath,
  task,
  prevTask,
  nextTask,
}: GdzTaskViewerProps) {
  const router = useRouter();
  const favTasks = useFavoriteTasks();
  const isSaved = favTasks.some(
    (t) => t.bookSlug === book.slug && t.taskSlug === task.slug
  );
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (task.id.startsWith("static-task-")) return;
    fetch(`/api/gdz/${encodeURIComponent(task.id)}/view`, {
      method: "POST",
    }).catch(() => undefined);
  }, [task.id]);

  function handleTouchStart(e: React.TouchEvent) {
    if (e.touches.length !== 1) return;
    swipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!swipeStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - swipeStartRef.current.x;
    const dy = e.changedTouches[0].clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && nextTask) {
        router.push(`${basePath}/gdz/${nextTask.slug}`);
      } else if (dx > 0 && prevTask) {
        router.push(`${basePath}/gdz/${prevTask.slug}`);
      }
    }
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="space-y-5"
    >
      {/* Верхні дії */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {task.bookPage != null && task.bookPage > 0 && (
            <Link
              href={`${basePath}/chytaty?page=${task.bookPage}`}
              className="tap-target m3-pill-btn inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
            >
              <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Відкрити стор. {task.bookPage} у підручнику</span>
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() =>
            toggleFavoriteTask({
              bookSlug: book.slug,
              bookUrlSlug: book.urlSlug,
              bookTitle: book.title,
              gradeNumber: book.gradeNumber,
              subjectSlug: book.subjectSlug,
              taskNumber: task.number,
              taskSlug: task.slug,
            })
          }
          aria-pressed={isSaved}
          className={`tap-target inline-flex items-center gap-2 rounded-xl border px-4 text-xs sm:text-sm font-semibold transition-colors ${
            isSaved
              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} aria-hidden="true" />
          <span>{isSaved ? "В обраному" : "Зберегти завдання"}</span>
        </button>
      </div>

      {/* Зображення розв'язку */}
      {task.images.length > 0 && (
        <div className="space-y-4">
          {task.images.map((img, index) => (
            <ZoomableImage
              key={img.id}
              src={img.imageUrl}
              alt={`${book.title} — завдання №${task.number}${task.images.length > 1 ? ` (фото ${index + 1})` : ""}`}
            />
          ))}
        </div>
      )}

      {/* Текстовий розв'язок з формулами KaTeX */}
      {task.textMarkdown && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Розв&apos;язання
          </h2>
          <GdzMarkdown content={task.textMarkdown} />
        </div>
      )}

      {task.images.length === 0 && !task.textMarkdown && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          Для цього завдання ще не завантажено зображення або текст розв&apos;язку.
        </div>
      )}

      {/* Нижня навігація однією рукою */}
      <div className="sticky bottom-16 md:bottom-3 z-30 flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-2 shadow-sm backdrop-blur-sm">
        {prevTask ? (
          <Link
            href={`${basePath}/gdz/${prevTask.slug}`}
            className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs sm:text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>№{prevTask.number}</span>
          </Link>
        ) : (
          <span className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs text-[var(--text-muted)] opacity-40">
            Початок
          </span>
        )}

        <Link
          href={`${basePath}/gdz`}
          className="tap-target inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          <span>Усі №</span>
        </Link>

        {nextTask ? (
          <Link
            href={`${basePath}/gdz/${nextTask.slug}`}
            className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <span>№{nextTask.number}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <span className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs text-[var(--text-muted)] opacity-40">
            Кінець
          </span>
        )}
      </div>
    </div>
  );
}
