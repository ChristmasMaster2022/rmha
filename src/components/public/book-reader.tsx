"use client";

import {
  ArrowLeft,
  Check,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Contrast,
  Download,
  HardDriveDownload,
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Link from "next/link";
import type { PDFDocumentProxy } from "pdfjs-dist";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CatalogBookPageItem } from "@/lib/catalog";
import { saveBookReaderPage, useSavedBookPage } from "@/lib/client-storage";
import { DownloadPdfButton } from "./download-pdf-button";
import { ShareButton } from "./share-button";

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

const OFFLINE_CACHE_NAME = "rmha-offline-books-v1";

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
  const [nightInvert, setNightInvert] = useState(false);
  const [twoPageMode, setTwoPageMode] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(!isImageMode && hasPdfSource);
  const [imageLoadedPage, setImageLoadedPage] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(800);

  // Пошук всередині PDF (#16)
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchingPdf, setSearchingPdf] = useState(false);
  const [searchHasRun, setSearchHasRun] = useState(false);
  const [searchMatches, setSearchMatches] = useState<{ page: number; snippet: string }[]>([]);

  // Офлайн збереження (#41)
  const [offlineState, setOfflineState] = useState<"idle" | "saving" | "saved">("idle");
  const [offlineProgress, setOfflineProgress] = useState<string | null>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const secondCanvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<PDFDocumentProxy | null>(null);
  const searchCancelRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);

  const rawCurrentPage = manualPage ?? savedPage ?? 1;
  const currentPage =
    totalPages > 0 ? Math.min(Math.max(1, rawCurrentPage), totalPages) : Math.max(1, rawCurrentPage);

  const effectiveTwoPage = twoPageMode && containerWidth >= 820 && currentPage < (totalPages || 9999);
  const stepSize = effectiveTwoPage ? 2 : 1;

  const goToPage = useCallback(
    (next: number) => {
      const clamped =
        totalPages > 0 ? Math.min(Math.max(1, next), totalPages) : Math.max(1, next);
      setManualPage(clamped);
      saveBookReaderPage(bookSlug, clamped);
    },
    [bookSlug, totalPages]
  );

  // Вимір ширини контейнера для адаптивного рендерингу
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

  // Перевірка чи книга вже збережена офлайн
  useEffect(() => {
    if (typeof caches === "undefined" || !hasPdfSource) return;
    caches
      .open(OFFLINE_CACHE_NAME)
      .then((cache) => cache.match(pdfApiUrl))
      .then((match) => {
        if (match) setOfflineState("saved");
      })
      .catch(() => undefined);
  }, [hasPdfSource, pdfApiUrl]);

  // Системний Fullscreen API
  useEffect(() => {
    function onFsChange() {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    }
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  // Завантаження PDF-документа через pdfjs-dist (коли немає готових WebP-сторінок)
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

  // Рендер поточної сторінки (та 2-ї сторінки у spread режимі) + пререндер сусідів (#14, #15)
  useEffect(() => {
    if (isImageMode || !pdfDocRef.current || totalPages === 0) return;

    let cancelled = false;
    const renderTasks: { cancel: () => void; promise: Promise<void> }[] = [];

    async function renderSinglePage(
      doc: PDFDocumentProxy,
      pageNum: number,
      canvas: HTMLCanvasElement,
      targetMaxWidth: number
    ) {
      const page = await doc.getPage(pageNum);
      if (cancelled) return;

      const baseViewport = page.getViewport({ scale: 1 });
      const fitWidth = Math.min(targetMaxWidth, 920);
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

      const task = page.render({
        canvas,
        canvasContext: ctx,
        viewport: renderViewport,
      });
      renderTasks.push(task);
      await task.promise;
    }

    async function renderPages() {
      const doc = pdfDocRef.current;
      const canvas = canvasRef.current;
      if (!doc || !canvas) return;

      setIsLoading(true);
      try {
        const singleMaxW = effectiveTwoPage
          ? Math.floor((containerWidth - 20) / 2)
          : containerWidth;

        await renderSinglePage(doc, currentPage, canvas, singleMaxW);

        if (effectiveTwoPage && secondCanvasRef.current && currentPage + 1 <= totalPages) {
          await renderSinglePage(doc, currentPage + 1, secondCanvasRef.current, singleMaxW);
        }

        if (!cancelled) {
          saveBookReaderPage(bookSlug, currentPage);
          setIsLoading(false);
          // Фоновий пре-ворм сусідньої сторінки (#15)
          if (currentPage + stepSize <= totalPages) {
            doc.getPage(currentPage + stepSize).catch(() => undefined);
          }
          if (currentPage - 1 >= 1) {
            doc.getPage(currentPage - 1).catch(() => undefined);
          }
        }
      } catch (err) {
        if (!cancelled && (err as { name?: string })?.name !== "RenderingCancelledException") {
          console.error("[BookReader] Render error:", err);
          setIsLoading(false);
        }
      }
    }

    renderPages();

    return () => {
      cancelled = true;
      for (const t of renderTasks) t.cancel();
    };
  }, [bookSlug, containerWidth, currentPage, effectiveTwoPage, isImageMode, stepSize, totalPages, zoom]);

  // Клавіатурна навігація
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.key === "ArrowLeft" && currentPage > 1) {
        goToPage(currentPage - stepSize);
      } else if (e.key === "ArrowRight" && totalPages > 0 && currentPage < totalPages) {
        goToPage(currentPage + stepSize);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentPage, goToPage, stepSize, totalPages]);

  // Префетч сусідніх WebP-сторінок у режимі нарізаних зображень (#15)
  useEffect(() => {
    if (!isImageMode) return;
    const neighbors = [currentPage - 1, currentPage + 1, currentPage + 2];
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
      wrapperRef.current.requestFullscreen().catch(() => undefined);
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

  async function handlePdfSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchTerm.trim().toLowerCase();
    if (q.length < 2) return;
    searchCancelRef.current = false;
    setSearchHasRun(true);
    setSearchingPdf(true);
    setSearchMatches([]);
    try {
      let doc = pdfDocRef.current;
      if (!doc && hasPdfSource) {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        doc = await pdfjs.getDocument({ url: pdfApiUrl, disableAutoFetch: true }).promise;
        pdfDocRef.current = doc;
      }
      if (!doc) return;
      const results: { page: number; snippet: string }[] = [];
      const limit = Math.min(doc.numPages, 320);
      for (let p = 1; p <= limit; p += 1) {
        if (searchCancelRef.current) break;
        const page = await doc.getPage(p);
        const content = await page.getTextContent();
        const text = content.items
          .map((it) => ("str" in it ? it.str : ""))
          .join(" ")
          .replace(/\s+/g, " ");
        const idx = text.toLowerCase().indexOf(q);
        if (idx !== -1) {
          const start = Math.max(0, idx - 25);
          const end = Math.min(text.length, idx + q.length + 45);
          results.push({ page: p, snippet: `…${text.slice(start, end)}…` });
          if (results.length >= 20) break;
        }
      }
      setSearchMatches(results);
    } catch {
      setSearchMatches([]);
    } finally {
      setSearchingPdf(false);
    }
  }

  async function handleSaveOffline() {
    if (typeof caches === "undefined" || offlineState === "saving") return;
    setOfflineState("saving");
    setOfflineProgress(isImageMode ? `0/${pages.length}` : "PDF...");
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      if (isImageMode) {
        const batchSize = 15;
        for (let i = 0; i < pages.length; i += batchSize) {
          const chunk = pages.slice(i, i + batchSize);
          await Promise.all(chunk.map((p) => cache.add(p.imageUrl).catch(() => undefined)));
          setOfflineProgress(`${Math.min(i + batchSize, pages.length)}/${pages.length}`);
        }
      }
      if (hasPdfSource) {
        await cache.add(pdfApiUrl).catch(() => undefined);
      }
      setOfflineState("saved");
    } catch {
      setOfflineState("idle");
    } finally {
      setOfflineProgress(null);
    }
  }

  function getTouchDist(touches: React.TouchList): number {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  function handleTouchStart(e: React.TouchEvent) {
    if (e.touches.length === 2) {
      pinchStartRef.current = { dist: getTouchDist(e.touches), zoom };
      touchStartRef.current = null;
      return;
    }
    if (e.touches.length === 1 && zoom <= 1.05) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (e.touches.length === 2 && pinchStartRef.current) {
      const nextDist = getTouchDist(e.touches);
      const ratio = nextDist / Math.max(1, pinchStartRef.current.dist);
      const nextZoom = Math.min(2.4, Math.max(0.6, +(pinchStartRef.current.zoom * ratio).toFixed(2)));
      setZoom(nextZoom);
    }
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (e.touches.length < 2) {
      pinchStartRef.current = null;
    }
    if (!touchStartRef.current || e.changedTouches.length !== 1 || zoom > 1.05) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && totalPages > 0 && currentPage < totalPages) {
        goToPage(currentPage + stepSize);
      } else if (dx > 0 && currentPage > 1) {
        goToPage(currentPage - stepSize);
      }
    }
  }

  const activeImagePage = isImageMode
    ? pages.find((p) => p.pageNumber === currentPage) ?? pages[0]
    : null;
  const secondImagePage =
    isImageMode && effectiveTwoPage
      ? pages.find((p) => p.pageNumber === currentPage + 1) ?? null
      : null;

  const invertClass = nightInvert ? "invert-[0.9] hue-rotate-180" : "";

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
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[24px] border border-[var(--border)] bg-[var(--surface)]/95 p-2.5 sm:p-3 backdrop-blur-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href={bookPath}
            aria-label="Повернутися до книги"
            className="tap-target m3-pill-btn inline-flex items-center justify-center border border-[var(--border)] bg-[var(--m3-surface-container)] px-3.5 text-xs font-bold text-[var(--text)] hover:border-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline ml-1.5">До книги</span>
          </Link>
          <div className="min-w-0">
            <p className="truncate text-xs sm:text-sm font-extrabold text-[var(--text)] max-w-[160px] sm:max-w-xs">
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
              className="h-10 w-16 rounded-full border border-[var(--border)] bg-[var(--bg)] px-2 text-center font-mono text-xs text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              className="tap-target m3-pill-btn inline-flex items-center justify-center border border-[var(--border)] bg-[var(--m3-surface-container)] px-3 text-xs font-bold hover:border-[var(--accent)]"
            >
              Ок
            </button>
          </form>

          {/* Зум */}
          <div className="flex items-center rounded-full border border-[var(--border)] bg-[var(--bg)]">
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
              className="h-10 px-1.5 font-mono text-[11px] font-bold text-[var(--text)]"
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

          {/* Пошук у тексті (#16) */}
          {hasPdfSource && (
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Пошук у тексті книги"
              aria-pressed={searchOpen}
              className={`tap-target m3-pill-btn inline-flex items-center justify-center border px-3 ${
                searchOpen
                  ? "border-[var(--accent)] bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]"
              }`}
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {/* Нічний режим читання (#12) */}
          <button
            type="button"
            onClick={() => setNightInvert((v) => !v)}
            aria-label="Нічний режим сторінок"
            aria-pressed={nightInvert}
            className={`tap-target m3-pill-btn inline-flex items-center justify-center border px-3 ${
              nightInvert
                ? "border-[var(--accent)] bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]"
            }`}
          >
            <Contrast className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Розворот 2 сторінки (#14) */}
          <button
            type="button"
            onClick={() => setTwoPageMode((v) => !v)}
            aria-label="Режим розвороту (2 сторінки)"
            aria-pressed={twoPageMode}
            className={`tap-target m3-pill-btn hidden lg:inline-flex items-center justify-center border px-3 ${
              twoPageMode
                ? "border-[var(--accent)] bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]"
            }`}
          >
            <Columns2 className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Зберегти офлайн (#41) */}
          {(hasPdfSource || isImageMode) && (
            <button
              type="button"
              onClick={handleSaveOffline}
              aria-label="Зберегти для читання офлайн"
              className={`tap-target m3-pill-btn inline-flex items-center gap-1.5 border px-3 text-xs font-bold ${
                offlineState === "saved"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]"
              }`}
            >
              {offlineState === "saving" ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : offlineState === "saved" ? (
                <Check className="h-4 w-4" aria-hidden="true" />
              ) : (
                <HardDriveDownload className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {offlineState === "saving"
                  ? offlineProgress ?? "Збереження..."
                  : offlineState === "saved"
                    ? "Збережено"
                    : "Офлайн"}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Вийти з повноекранного режиму" : "На весь екран"}
            className="tap-target m3-pill-btn inline-flex items-center justify-center border border-[var(--border)] px-3 text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <ShareButton title={bookTitle} path={`${bookPath}/chytaty?page=${currentPage}`} compact />

          {gdzCount > 0 && (
            <Link
              href={gdzPath}
              className="tap-target m3-pill-btn hidden sm:inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--m3-surface-container)] px-3.5 text-xs font-bold text-[var(--text)] hover:border-[var(--accent)]"
            >
              <CheckSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>ГДЗ</span>
            </Link>
          )}

          {hasPdfSource && (
            <DownloadPdfButton url={pdfApiUrl} fileName={`${bookSlug}.pdf`} compact />
          )}
        </div>
      </div>

      {/* Панель пошуку по тексту PDF (#16) */}
      {searchOpen && (
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)]/95 p-3.5 shadow-xs backdrop-blur-xs">
          <form onSubmit={handlePdfSearch} className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Пошук слова або теореми в книзі..."
              className="h-10 flex-1 min-w-[200px] rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={searchingPdf}
              className="m3-pill-btn inline-flex h-10 items-center gap-1.5 bg-[var(--accent)] px-4 text-xs font-bold text-white"
            >
              {searchingPdf ? <Loader2 className="h-4 w-4 animate-spin" /> : "Знайти"}
            </button>
            {searchingPdf && (
              <button
                type="button"
                onClick={() => {
                  searchCancelRef.current = true;
                }}
                className="m3-pill-btn inline-flex h-10 items-center border border-[var(--border)] px-3 text-xs font-bold text-[var(--text-muted)] hover:border-red-400 hover:text-red-600"
              >
                Зупинити
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                searchCancelRef.current = true;
                setSearchOpen(false);
              }}
              aria-label="Закрити пошук"
              className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--m3-surface-container)]"
            >
              <X className="h-4 w-4" />
            </button>
          </form>
          {searchMatches.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {searchMatches.map((m) => (
                <button
                  key={m.page}
                  type="button"
                  onClick={() => goToPage(m.page)}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-left text-xs hover:border-[var(--accent)]"
                >
                  <span className="font-mono font-bold text-[var(--accent)]">Стор. {m.page}</span>
                  <span className="ml-1.5 text-[var(--text-muted)]">{m.snippet}</span>
                </button>
              ))}
            </div>
          ) : (
            searchHasRun &&
            !searchingPdf && (
              <p className="mt-2.5 text-xs text-[var(--text-muted)]">Збігів не знайдено.</p>
            )
          )}
        </div>
      )}

      {/* Область перегляду сторінки */}
      <div
        ref={viewportRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`relative overflow-auto rounded-[28px] border border-[var(--border)] bg-[var(--m3-surface-container)]/80 p-2 sm:p-4 flex justify-center items-start touch-pan-y ${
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
              href={pdfApiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target m3-pill-btn inline-flex items-center gap-2 bg-[var(--accent)] px-5 text-sm font-bold text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Відкрити PDF напряму
            </a>
          </div>
        ) : isImageMode && activeImagePage ? (
          <div className="relative flex justify-center gap-3">
            {imageLoadedPage !== activeImagePage.pageNumber && (
              <div className="h-[65vh] w-[min(85vw,600px)] animate-pulse rounded-2xl bg-[var(--border)]" />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImagePage.imageUrl}
              alt={`${bookTitle} — сторінка ${activeImagePage.pageNumber}`}
              onLoad={() => setImageLoadedPage(activeImagePage.pageNumber)}
              style={{
                width: `${Math.round(
                  Math.min(effectiveTwoPage ? containerWidth / 2 - 12 : containerWidth, 860) * zoom
                )}px`,
              }}
              className={`rounded-2xl border border-[var(--border)] bg-white shadow-sm transition-opacity ${invertClass} ${
                imageLoadedPage === activeImagePage.pageNumber ? "opacity-100" : "opacity-0 absolute"
              }`}
            />
            {secondImagePage && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={secondImagePage.imageUrl}
                alt={`${bookTitle} — сторінка ${secondImagePage.pageNumber}`}
                style={{
                  width: `${Math.round(Math.min(containerWidth / 2 - 12, 860) * zoom)}px`,
                }}
                className={`rounded-2xl border border-[var(--border)] bg-white shadow-sm ${invertClass}`}
              />
            )}
          </div>
        ) : (
          <div className="relative flex justify-center gap-3">
            {isLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-[var(--surface)]/75 backdrop-blur-[1px] min-h-[260px] min-w-[220px]">
                <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-bold shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin text-[var(--accent)]" aria-hidden="true" />
                  <span>Завантаження сторінки...</span>
                </div>
              </div>
            )}
            <canvas
              ref={canvasRef}
              className={`rounded-2xl border border-[var(--border)] bg-white shadow-sm ${invertClass}`}
            />
            {effectiveTwoPage && currentPage + 1 <= totalPages && (
              <canvas
                ref={secondCanvasRef}
                className={`rounded-2xl border border-[var(--border)] bg-white shadow-sm ${invertClass}`}
              />
            )}
          </div>
        )}
      </div>

      {/* Нижня панель керування однією рукою */}
      <div className="sticky bottom-16 md:bottom-3 z-30 flex items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 p-2 shadow-md backdrop-blur-md">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => goToPage(currentPage - stepSize)}
          className="tap-target m3-pill-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-4 text-sm font-bold text-[var(--text)] hover:border-[var(--accent)] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          <span>Попередня</span>
        </button>

        <div className="flex items-center gap-2 px-2 text-xs font-mono font-bold text-[var(--text-muted)]">
          <span>
            {currentPage} / {totalPages || "—"}
          </span>
          {zoom !== 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Скинути зум"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--surface-muted)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="button"
          disabled={totalPages > 0 ? currentPage >= totalPages : false}
          onClick={() => goToPage(currentPage + stepSize)}
          className="tap-target m3-pill-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-[var(--accent)] px-4 text-sm font-bold text-white hover:bg-[var(--accent-hover)] disabled:opacity-40"
        >
          <span>Наступна</span>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
