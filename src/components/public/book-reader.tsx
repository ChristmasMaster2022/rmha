"use client";

import {
  ArrowLeft,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Link from "next/link";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CatalogBookPageItem } from "@/lib/catalog";
import { saveBookReaderPage, useSavedBookPage } from "@/lib/client-storage";

interface BookReaderProps {
  bookSlug: string;
  bookTitle: string;
  bookPath: string;
  gdzPath: string;
  gdzCount: number;
  pdfApiUrl: string;
  hasPdfSource: boolean;
  pages: CatalogBookPageItem[];
  initialPageParam?: number;
}

export function BookReader({
  bookSlug,
  bookTitle,
  bookPath,
  gdzPath,
  gdzCount,
  pdfApiUrl,
  hasPdfSource,
  pages,
  initialPageParam,
}: BookReaderProps) {
  const isImageMode = pages.length > 0;
  const savedPage = useSavedBookPage(bookSlug);

  const [manualPage, setManualPage] = useState<number | null>(
    initialPageParam && initialPageParam >= 1 ? initialPageParam : null
  );
  const [totalPages, setTotalPages] = useState<number>(isImageMode ? pages.length : 0);
  const [pageInput, setPageInput] = useState<string>("");
  const [zoom, setZoom] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(!isImageMode && hasPdfSource);
  const [imageLoadedPage, setImageLoadedPage] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(800);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const rawCurrentPage = manualPage ?? savedPage ?? 1;
  const currentPage =
    totalPages > 0 ? Math.min(Math.max(1, rawCurrentPage), totalPages) : Math.max(1, rawCurrentPage);

  const goToPage = useCallback(
    (next: number) => {
      const clamped =
        totalPages > 0 ? Math.min(Math.max(1, next), totalPages) : Math.max(1, next);
      setManualPage(clamped);
      saveBookReaderPage(bookSlug, clamped);
    },
    [bookSlug, totalPages]
  );

  // Вимір ширини контейнера для адаптивного рендерингу PDF
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateWidth = () => {
      const next = Math.max(280, Math.floor(el.clientWidth - 16));
      setContainerWidth(next);
    };
    updateWidth();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [isFullscreen]);

  // Синхронізація системного Fullscreen API
  useEffect(() => {
    function onFsChange() {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    }
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Завантаження PDF-документа через pdfjs-dist (тільки якщо немає готових WebP-сторінок)
  useEffect(() => {
    if (isImageMode || !hasPdfSource) return;

    let cancelled = false;
    let loadingTask: ReturnType<typeof import("pdfjs-dist")["getDocument"]> | null = null;

    async function loadPdf() {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        loadingTask = pdfjs.getDocument({
          url: pdfApiUrl,
          disableAutoFetch: true,
          disableStream: false,
          rangeChunkSize: 65536 * 4,
        });

        const doc = await loadingTask.promise;
        if (cancelled) {
          doc.cleanup();
          return;
        }
        pdfDocRef.current = doc;
        setTotalPages(doc.numPages);
        setIsLoading(false);
      } catch (err) {
        if (!cancelled) {
          console.error("[BookReader] PDF load error:", err);
          setErrorMsg("Не вдалося завантажити PDF-документ. Спробуйте оновити сторінку або скачати файл.");
          setIsLoading(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        loadingTask.destroy().catch(() => undefined);
      }
      if (pdfDocRef.current) {
        pdfDocRef.current.cleanup();
        pdfDocRef.current = null;
      }
    };
  }, [hasPdfSource, isImageMode, pdfApiUrl]);

  // Рендер поточної сторінки PDF на canvas
  useEffect(() => {
    if (isImageMode || !pdfDocRef.current || totalPages === 0) return;

    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function renderCurrentPage() {
      const doc = pdfDocRef.current;
      const canvas = canvasRef.current;
      if (!doc || !canvas) return;

      setIsLoading(true);
      try {
        const page = await doc.getPage(currentPage);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitWidth = Math.min(containerWidth, 920);
        const cssScale = (fitWidth / baseViewport.width) * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: cssScale });
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        renderTask = page.render({
          canvasContext: ctx,
          canvas,
          viewport: renderViewport,
        });

        await renderTask.promise;
        if (!cancelled) {
          saveBookReaderPage(bookSlug, currentPage);
          setIsLoading(false);
        }
      } catch (err) {
        if (!cancelled && (err as { name?: string })?.name !== "RenderingCancelledException") {
          console.error("[BookReader] Render error:", err);
          setIsLoading(false);
        }
      }
    }

    renderCurrentPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [bookSlug, containerWidth, currentPage, isImageMode, totalPages, zoom]);

  // Клавіатурна навігація (ArrowLeft / ArrowRight)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft" && currentPage > 1) {
        goToPage(currentPage - 1);
      } else if (e.key === "ArrowRight" && totalPages > 0 && currentPage < totalPages) {
        goToPage(currentPage + 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentPage, goToPage, totalPages]);

  // Префетч сусідніх WebP-сторінок у режимі нарізаних зображень
  useEffect(() => {
    if (!isImageMode) return;
    const neighbors = [currentPage - 1, currentPage + 1];
    for (const p of neighbors) {
      const found = pages.find((item) => item.pageNumber === p);
      if (found) {
        const img = new window.Image();
        img.src = found.imageUrl;
      }
    }
  }, [currentPage, isImageMode, pages]);

  function toggleFullscreen() {
    const next = !isFullscreen;
    setIsFullscreen(next);
    if (next && wrapperRef.current?.requestFullscreen) {
      wrapperRef.current.requestFullscreen().catch(() => {
        // Fallback: CSS fixed fullscreen still works (e.g., iOS Safari)
      });
    } else if (!next && document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined);
    }
  }

  function handleJumpSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = Number.parseInt(pageInput.trim(), 10);
    if (Number.isFinite(parsed) && parsed >= 1) {
      goToPage(parsed);
      setPageInput("");
    }
  }

  function handleTouchStart(e: React.TouchEvent) {
    if (e.touches.length !== 1 || zoom > 1.05) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!touchStartRef.current || e.changedTouches.length !== 1 || zoom > 1.05) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && totalPages > 0 && currentPage < totalPages) {
        goToPage(currentPage + 1);
      } else if (dx > 0 && currentPage > 1) {
        goToPage(currentPage - 1);
      }
    }
  }

  const activeImagePage = isImageMode
    ? pages.find((p) => p.pageNumber === currentPage) ?? pages[0]
    : null;

  return (
    <div
      ref={wrapperRef}
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[var(--bg)] p-2 sm:p-4"
          : "flex flex-col space-y-3"
      }
    >
      {/* Верхня панель інструментів */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2.5 sm:p-3">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={bookPath}
            aria-label="Повернутися до книги"
            className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-3 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline ml-1.5">До книги</span>
          </Link>
          <div className="min-w-0">
            <p className="truncate text-xs sm:text-sm font-bold text-[var(--text)] max-w-[180px] sm:max-w-xs">
              {bookTitle}
            </p>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              Стор. {currentPage} {totalPages > 0 ? `/ ${totalPages}` : ""}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Перейти до сторінки */}
          <form onSubmit={handleJumpSubmit} className="flex items-center gap-1">
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={pageInput}
              onChange={(e) => setPageInput(e.target.value)}
              placeholder="Стор."
              aria-label="Перейти до сторінки"
              className="h-11 w-16 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-2 text-center font-mono text-xs text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 text-xs font-semibold hover:border-[var(--accent)]"
            >
              Ок
            </button>
          </form>

          {/* Зум */}
          <div className="flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(2)))}
              aria-label="Зменшити масштаб"
              className="tap-target inline-flex items-center justify-center px-2.5 text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <ZoomOut className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Скинути масштаб до 100%"
              className="h-11 px-1.5 font-mono text-[11px] font-semibold text-[var(--text)]"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.2).toFixed(2)))}
              aria-label="Збільшити масштаб"
              className="tap-target inline-flex items-center justify-center px-2.5 text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Вийти з повноекранного режиму" : "На весь екран"}
            className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-3 text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {gdzCount > 0 && (
            <Link
              href={gdzPath}
              className="tap-target hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-3 text-xs font-semibold text-[var(--text)] hover:border-[var(--accent)]"
            >
              <CheckSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>ГДЗ</span>
            </Link>
          )}

          {hasPdfSource && (
            <a
              href={`${pdfApiUrl}?download=1`}
              aria-label="Скачати PDF"
              className="tap-target inline-flex items-center justify-center rounded-xl bg-[var(--accent)] px-3 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline ml-1.5">PDF</span>
            </a>
          )}
        </div>
      </div>

      {/* Область перегляду сторінки */}
      <div
        ref={viewportRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative overflow-auto rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-2 sm:p-4 flex justify-center items-start ${
          isFullscreen ? "flex-1" : "min-h-[60vh] max-h-[78vh]"
        }`}
      >
        {!hasPdfSource && !isImageMode ? (
          <div className="my-auto py-12 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              Для цієї книги ще не завантажено PDF-файл або нарізані сторінки.
            </p>
          </div>
        ) : errorMsg ? (
          <div className="my-auto max-w-md space-y-3 py-12 text-center">
            <p className="text-sm text-red-600 dark:text-red-400">{errorMsg}</p>
            <a
              href={`${pdfApiUrl}?download=1`}
              className="tap-target inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Завантажити PDF напряму
            </a>
          </div>
        ) : isImageMode && activeImagePage ? (
          <div className="relative flex justify-center">
            {imageLoadedPage !== activeImagePage.pageNumber && (
              <div className="h-[65vh] w-[min(85vw,600px)] animate-pulse rounded-xl bg-[var(--border)]" />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImagePage.imageUrl}
              alt={`${bookTitle} — сторінка ${activeImagePage.pageNumber}`}
              onLoad={() => setImageLoadedPage(activeImagePage.pageNumber)}
              style={{ width: `${Math.round(Math.min(containerWidth, 860) * zoom)}px` }}
              className={`rounded-xl border border-[var(--border)] bg-white shadow-sm transition-opacity ${
                imageLoadedPage === activeImagePage.pageNumber ? "opacity-100" : "opacity-0 absolute"
              }`}
            />
          </div>
        ) : (
          <div className="relative flex justify-center">
            {isLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-[var(--surface)]/75 backdrop-blur-[1px] min-h-[260px] min-w-[220px]">
                <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin text-[var(--accent)]" aria-hidden="true" />
                  <span>Завантаження сторінки...</span>
                </div>
              </div>
            )}
            <canvas
              ref={canvasRef}
              className="rounded-xl border border-[var(--border)] bg-white shadow-sm"
            />
          </div>
        )}
      </div>

      {/* Нижня панель керування однією рукою */}
      <div className="sticky bottom-16 md:bottom-3 z-30 flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-2 shadow-sm backdrop-blur-sm">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - 1)}
          className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Попередня</span>
        </button>

        <div className="flex items-center gap-2 px-2 text-xs font-mono font-semibold text-[var(--text-muted)]">
          <span>
            {currentPage} / {totalPages || "—"}
          </span>
          {zoom !== 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Скинути зум"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--surface-muted)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={totalPages > 0 ? currentPage >= totalPages : false}
          onClick={() => goToPage(currentPage + 1)}
          className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-40"
        >
          <span>Наступна</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
