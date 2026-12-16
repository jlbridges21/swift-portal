"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { loadPdfJs } from "@/components/projects/pdf-pages";
import { cn } from "@/lib/utils";

type PageInfo = { number: number; aspect: number };

/**
 * A PDF as stacked white pages, each fit to the column width, with an overlay layer per page
 * for signing fields. Overlay coordinates are fractions of the page as displayed (pdf.js applies
 * the page's rotation), which is what the server stamps against.
 */
export function PdfSheets({
  url,
  label,
  renderOverlay,
  onLoaded,
  className,
  pageClassName,
}: {
  url: string;
  label: string;
  renderOverlay?: (page: number) => ReactNode;
  onLoaded?: (pageCount: number) => void;
  className?: string;
  pageClassName?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<Map<number, HTMLCanvasElement>>(new Map());
  const docRef = useRef<Awaited<ReturnType<Awaited<ReturnType<typeof loadPdfJs>>["getDocument"]>["promise"]> | null>(null);
  const [pages, setPages] = useState<PageInfo[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [width, setWidth] = useState(0);
  const onLoadedRef = useRef(onLoaded);
  useEffect(() => {
    onLoadedRef.current = onLoaded;
  }, [onLoaded]);

  // Width of the column, settled after resizes.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let timer: number | undefined;
    setWidth(Math.floor(frame.clientWidth));
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWidth(Math.floor(frame.clientWidth)), 120);
    });
    observer.observe(frame);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  // Load the document once.
  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | null = null;
    setPages(null);
    setError(null);
    void (async () => {
      try {
        const res = await fetch(url, { credentials: "include" });
        if (!res.ok) throw new Error((await res.json().catch(() => null))?.error || "The PDF couldn't be loaded.");
        const bytes = new Uint8Array(await res.arrayBuffer());
        const pdfjs = await loadPdfJs();
        const task = pdfjs.getDocument({ data: bytes });
        destroy = () => void task.destroy();
        const doc = await task.promise;
        if (cancelled) return;
        docRef.current = doc;
        const info: PageInfo[] = [];
        for (let n = 1; n <= doc.numPages; n++) {
          const page = await doc.getPage(n);
          const vp = page.getViewport({ scale: 1 });
          info.push({ number: n, aspect: vp.height / vp.width });
        }
        if (cancelled) return;
        setPages(info);
        onLoadedRef.current?.(doc.numPages);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "The PDF couldn't be loaded.");
      }
    })();
    return () => {
      cancelled = true;
      docRef.current = null;
      destroy?.();
    };
  }, [url]);

  // Draw (and redraw on resize).
  useEffect(() => {
    const doc = docRef.current;
    if (!doc || !pages || width <= 0) return;
    let cancelled = false;
    void (async () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const info of pages) {
        if (cancelled) return;
        const canvas = canvasRefs.current.get(info.number);
        if (!canvas) continue;
        try {
          const page = await doc.getPage(info.number);
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: (width / base.width) * dpr });
          const off = document.createElement("canvas");
          off.width = Math.floor(viewport.width);
          off.height = Math.floor(viewport.height);
          const ctx = off.getContext("2d");
          if (!ctx) continue;
          await page.render({ canvas: off, canvasContext: ctx, viewport }).promise;
          if (cancelled) return;
          canvas.width = off.width;
          canvas.height = off.height;
          canvas.getContext("2d")?.drawImage(off, 0, 0);
        } catch {
          // A page that fails to draw stays blank; the overlay still works.
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pages, width]);

  return (
    <div ref={frameRef} className={cn("w-full", className)}>
      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
      ) : !pages ? (
        <div className="flex h-64 items-center justify-center text-sm text-muted">
          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading document…
        </div>
      ) : (
        <div className="space-y-4">
          {pages.map((p) => (
            <div
              key={p.number}
              data-page={p.number}
              className={cn(
                "relative w-full overflow-hidden rounded-[3px] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.08),0_8px_24px_-12px_rgba(15,23,42,0.25)] ring-1 ring-black/[0.04]",
                pageClassName
              )}
              style={{ aspectRatio: `1 / ${p.aspect}` }}
            >
              <canvas
                ref={(el) => {
                  if (el) canvasRefs.current.set(p.number, el);
                  else canvasRefs.current.delete(p.number);
                }}
                role="img"
                aria-label={`${label}, page ${p.number} of ${pages.length}`}
                className="absolute inset-0 h-full w-full"
              />
              {renderOverlay ? (
                // A size container, so fields can size text to the page (cqh) the way the PDF will.
                <div className="absolute inset-0" style={{ containerType: "size" }}>
                  {renderOverlay(p.number)}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
