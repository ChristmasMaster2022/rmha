"use client";

import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";

interface ZoomableImageProps {
  src: string;
  alt: string;
}

function getTouchDistance(touches: React.TouchList): number {
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

export function ZoomableImage({ src, alt }: ZoomableImageProps) {
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);

  const pinchStartRef = useRef<{ dist: number; scale: number } | null>(null);
  const panStartRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
  const lastTapRef = useRef<number>(0);

  function clampScale(next: number): number {
    return Math.min(3.5, Math.max(1, Number(next.toFixed(2))));
  }

  function resetZoom() {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  }

  function handleTouchStart(e: React.TouchEvent) {
    if (e.touches.length === 2) {
      pinchStartRef.current = {
        dist: getTouchDistance(e.touches),
        scale,
      };
      panStartRef.current = null;
      return;
    }

    if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapRef.current < 280) {
        if (scale > 1) {
          resetZoom();
        } else {
          setScale(2);
        }
        lastTapRef.current = 0;
        return;
      }
      lastTapRef.current = now;

      if (scale > 1) {
        panStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          tx: translate.x,
          ty: translate.y,
        };
      }
    }
  }

  function handleTouchMove(e: React.TouchEvent) {
    if (e.touches.length === 2 && pinchStartRef.current) {
      e.preventDefault();
      const dist = getTouchDistance(e.touches);
      const ratio = dist / pinchStartRef.current.dist;
      const next = clampScale(pinchStartRef.current.scale * ratio);
      setScale(next);
      if (next <= 1) {
        setTranslate({ x: 0, y: 0 });
      }
      return;
    }

    if (e.touches.length === 1 && scale > 1 && panStartRef.current) {
      e.preventDefault();
      const dx = e.touches[0].clientX - panStartRef.current.x;
      const dy = e.touches[0].clientY - panStartRef.current.y;
      setTranslate({
        x: panStartRef.current.tx + dx,
        y: panStartRef.current.ty + dy,
      });
    }
  }

  function handleTouchEnd() {
    pinchStartRef.current = null;
    panStartRef.current = null;
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-muted)]">
          Подвійний тап або два пальці для масштабування
        </span>
        <div className="flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-0.5">
          <button
            type="button"
            onClick={() => {
              const next = clampScale(scale - 0.35);
              setScale(next);
              if (next <= 1) setTranslate({ x: 0, y: 0 });
            }}
            aria-label="Зменшити зображення"
            className="tap-target inline-flex items-center justify-center rounded-lg px-2 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="min-w-[44px] text-center font-mono text-xs font-semibold text-[var(--text)]">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setScale((s) => clampScale(s + 0.35))}
            aria-label="Збільшити зображення"
            className="tap-target inline-flex items-center justify-center rounded-lg px-2 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>
          {scale > 1 && (
            <button
              type="button"
              onClick={resetZoom}
              aria-label="Скинути масштаб"
              className="tap-target inline-flex items-center justify-center rounded-lg px-2 text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-white p-2 sm:p-4 select-none"
        style={{ touchAction: scale > 1 ? "none" : "pan-y" }}
      >
        {!loaded && (
          <div className="h-64 w-full animate-pulse rounded-xl bg-[var(--surface-muted)]" />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          style={{
            transform: `translate3d(${translate.x}px, ${translate.y}px, 0) scale(${scale})`,
            transformOrigin: "center center",
          }}
          className={`mx-auto max-h-[75vh] w-auto max-w-full rounded-lg object-contain transition-transform duration-100 ${
            loaded ? "opacity-100" : "opacity-0 absolute"
          }`}
        />
      </div>
    </div>
  );
}
