"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { AlertTriangle, CheckCircle2, Download, ImagePlus, Loader2, Lock, RotateCcw, X } from "lucide-react";
import { trackEngagement } from "@/lib/analytics/engagement";
import {
  ACCEPTED_TYPES,
  LONG_EDGE_MAX,
  LONG_EDGE_MIN,
  MAX_MB_MAX,
  MAX_MB_MIN,
  MLS_PRESETS,
  clampSettings,
  downscaleSteps,
  findQualityUnderCap,
  fitDimensions,
  formatBytes,
  getPreset,
  isHeic,
  mbToBytes,
  outputFileName,
  uniqueNames,
  type MlsPresetId,
} from "@/lib/tools/mls-resize";
import { useToolState } from "@/components/tools/use-tool-state";
import { NumberField } from "@/components/tools/controls";
import { cn } from "@/lib/utils";

/**
 * Batch MLS resizer. Everything happens in this tab: files are decoded with createImageBitmap,
 * drawn to a canvas and encoded as sRGB JPEG. No photo is uploaded anywhere. Files are
 * processed one at a time to keep memory low, and every object URL is revoked when it is no
 * longer shown.
 */

type Settings = { preset: MlsPresetId; longEdge: number; maxMb: number };
const DEFAULTS: Settings = { preset: "default", longEdge: 2048, maxMb: 3 };

function sanitize(s: Settings): Settings {
  const preset = MLS_PRESETS.some((p) => p.id === s.preset) ? s.preset : "default";
  if (preset !== "custom") {
    const p = getPreset(preset);
    return { preset, longEdge: p.longEdge, maxMb: p.maxMb };
  }
  return { preset, ...clampSettings(s) };
}

type Dim = { width: number; height: number };
type Item = {
  id: string;
  file: File;
  status: "queued" | "working" | "done" | "error";
  before?: Dim;
  after?: Dim & { bytes: number; quality: number; fits: boolean; blob: Blob; url: string; name: string };
  error?: string;
  /** Settings used for the finished file, to spot ones made before a change. */
  key?: string;
};

type AnyCanvas = HTMLCanvasElement | OffscreenCanvas;

function makeCanvas(w: number, h: number): AnyCanvas {
  if (typeof OffscreenCanvas !== "undefined") return new OffscreenCanvas(w, h);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function context(c: AnyCanvas) {
  const ctx = c.getContext("2d", { alpha: false, colorSpace: "srgb" }) as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
  if (!ctx) throw new Error("too-large");
  return ctx;
}

function toJpeg(c: AnyCanvas, quality: number): Promise<Blob> {
  if ("convertToBlob" in c) return c.convertToBlob({ type: "image/jpeg", quality });
  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("encode"))), "image/jpeg", quality));
}

function release(c: AnyCanvas | null) {
  if (!c) return;
  c.width = 0;
  c.height = 0;
}

async function resizeFile(file: File, limits: { longEdge: number; shortEdge?: number }, capBytes: number) {
  // Apply the camera's orientation tag so portrait photos stay upright.
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const before = { width: bmp.width, height: bmp.height };
  const target = fitDimensions(before, limits);
  let source: CanvasImageSource = bmp;
  let prev: AnyCanvas | null = null;
  let out: AnyCanvas | null = null;
  try {
    for (const step of downscaleSteps(before, target)) {
      const c = makeCanvas(step.width, step.height);
      const ctx = context(c);
      // White behind transparent PNG/WebP areas, which JPEG can't store.
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, step.width, step.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(source, 0, 0, step.width, step.height);
      release(prev);
      prev = c;
      source = c;
      out = c;
    }
  } finally {
    bmp.close();
  }
  const canvas = out as AnyCanvas;
  try {
    const result = await findQualityUnderCap((q) => toJpeg(canvas, q), capBytes);
    return { before, after: { width: target.width, height: target.height }, ...result };
  } finally {
    release(canvas);
  }
}

let idSeq = 0;

export function MlsResizer() {
  const { state, setState, reset } = useToolState<Settings>({ storageKey: "sp:tool:mls-resizer:v1", defaults: DEFAULTS, sanitize });
  const preset = getPreset(state.preset);
  const limits = useMemo(() => ({ longEdge: state.longEdge, shortEdge: state.preset === "flexmls" ? preset.shortEdge : undefined }), [state.longEdge, state.preset, preset.shortEdge]);
  const capBytes = mbToBytes(state.maxMb);
  const settingsKey = `${limits.longEdge}x${limits.shortEdge ?? 0}@${capBytes}`;

  const [items, setItems] = useState<Item[]>([]);
  const [dragging, setDragging] = useState(false);
  const [zipping, setZipping] = useState(false);
  const [zipError, setZipError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const running = useRef(false);
  const urls = useRef(new Set<string>());

  // Revoke every object URL when the page unmounts.
  useEffect(() => {
    const set = urls.current;
    return () => {
      set.forEach((u) => URL.revokeObjectURL(u));
      set.clear();
    };
  }, []);

  const dropUrl = (url?: string) => {
    if (!url) return;
    URL.revokeObjectURL(url);
    urls.current.delete(url);
  };

  const addFiles = useCallback((list: FileList | File[]) => {
    const files = Array.from(list).filter((f) => f.type.startsWith("image/") || isHeic(f));
    if (!files.length) return;
    setItems((prev) => [...prev, ...files.map((file) => ({ id: `f${++idSeq}`, file, status: "queued" as const }))]);
  }, []);

  // Work through the queue one file at a time.
  useEffect(() => {
    if (running.current) return;
    const next = items.find((i) => i.status === "queued");
    if (!next) return;
    running.current = true;
    setItems((prev) => prev.map((i) => (i.id === next.id ? { ...i, status: "working" } : i)));
    const key = settingsKey;
    resizeFile(next.file, limits, capBytes)
      .then((r) => {
        const url = URL.createObjectURL(r.output);
        urls.current.add(url);
        setItems((prev) => {
          if (!prev.some((i) => i.id === next.id)) {
            dropUrl(url);
            return prev;
          }
          return prev.map((i) =>
            i.id === next.id
              ? {
                  ...i,
                  status: "done",
                  key,
                  before: r.before,
                  after: { ...r.after, bytes: r.output.size, quality: r.quality, fits: r.fits, blob: r.output, url, name: outputFileName(next.file.name) },
                }
              : i
          );
        });
        trackEngagement("tool:mls-resizer:resized");
      })
      .catch((e: unknown) => {
        const tooLarge = e instanceof Error && e.message === "too-large";
        const error = isHeic(next.file)
          ? "This browser can't open HEIC files. Export the photo as JPEG first (Photos, Lightroom or your editor can do this), then add it again."
          : tooLarge
            ? "This photo is too large for this browser to resize. Try a smaller long edge, or another browser on a computer."
            : "This file couldn't be opened as a photo. Use JPEG, PNG or WebP.";
        setItems((prev) => prev.map((i) => (i.id === next.id ? { ...i, status: "error", error } : i)));
      })
      .finally(() => {
        running.current = false;
        // Nudge the effect to pick up the next queued file.
        setItems((prev) => [...prev]);
      });
    // Only the queue drives this effect; settings are read when each file starts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const remove = (id: string) =>
    setItems((prev) => {
      const it = prev.find((i) => i.id === id);
      dropUrl(it?.after?.url);
      return prev.filter((i) => i.id !== id);
    });

  const clearAll = () =>
    setItems((prev) => {
      prev.forEach((i) => dropUrl(i.after?.url));
      return prev.filter((i) => i.status === "working");
    });

  const redoAll = () =>
    setItems((prev) =>
      prev.map((i) => {
        if (i.status !== "done" && i.status !== "error") return i;
        dropUrl(i.after?.url);
        return { id: i.id, file: i.file, status: "queued" };
      })
    );

  const done = items.filter((i) => i.status === "done" && i.after);
  const pending = items.filter((i) => i.status === "queued" || i.status === "working").length;
  const overCap = done.filter((i) => i.after && !i.after.fits).length;
  const failed = items.filter((i) => i.status === "error").length;
  const stale = done.some((i) => i.key !== settingsKey);
  const beforeTotal = done.reduce((s, i) => s + i.file.size, 0);
  const afterTotal = done.reduce((s, i) => s + (i.after?.bytes ?? 0), 0);

  async function downloadAll() {
    setZipError(null);
    setZipping(true);
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      const names = uniqueNames(done.map((i) => i.after!.name));
      done.forEach((i, n) => zip.file(names[n], i.after!.blob, { compression: "STORE" }));
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "mls-photos.zip";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
      trackEngagement("tool:mls-resizer:zip");
    } catch {
      setZipError("The ZIP couldn't be created. Download the photos one at a time instead.");
    } finally {
      setZipping(false);
    }
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) addFiles(e.dataTransfer.files);
  };

  const pickPreset = (id: MlsPresetId) => {
    const p = getPreset(id);
    setState(id === "custom" ? { ...state, preset: "custom" } : { preset: id, longEdge: p.longEdge, maxMb: p.maxMb });
  };

  const summary =
    items.length === 0
      ? "No photos added yet."
      : pending > 0
        ? `Resizing: ${done.length + failed} of ${items.length} finished.`
        : `${done.length} of ${items.length} photos ready${overCap ? `, ${overCap} still over ${state.maxMb} MB` : ""}${failed ? `, ${failed} couldn't be opened` : ""}.`;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
      {/* Settings */}
      <div className="min-w-0 space-y-5">
        <section aria-labelledby="mls-size" className="rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-7">
          <h2 id="mls-size" className="text-lg font-semibold tracking-tight text-[#0F172A]">
            Choose a size
          </h2>
          <p className="mt-0.5 text-sm leading-relaxed text-[#64748B]">Presets use each MLS&apos;s published limits. Check your MLS&apos;s current rules before you rely on one.</p>
          <div role="radiogroup" aria-label="Size preset" className="mt-4 grid gap-2">
            {MLS_PRESETS.map((p) => {
              const on = state.preset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => pickPreset(p.id)}
                  className={cn(
                    "flex min-h-12 touch-manipulation items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left text-sm font-medium transition-[background-color,border-color,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]",
                    on ? "border-[#4F46E5] bg-[#EEF2FF] text-[#312E81] shadow-[0_0_0_1px_#4F46E5]" : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#C7D2FE]"
                  )}
                >
                  <span>{p.label}</span>
                  {p.id !== "custom" ? (
                    <span className={cn("shrink-0 text-xs tabular-nums", on ? "text-[#4F46E5]" : "text-[#64748B]")}>
                      {p.shortEdge ? `${p.longEdge} x ${p.shortEdge}` : `${p.longEdge} px`}, {p.maxMb} MB
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="mt-4 rounded-xl bg-[#F8FAFC] px-3 py-2.5 text-sm leading-relaxed text-[#475569]">
            {preset.basis}{" "}
            {preset.source ? (
              <>
                Source:{" "}
                <a href={preset.source.href} target="_blank" rel="noopener noreferrer" className="font-medium text-[#4F46E5] underline underline-offset-2">
                  {preset.source.label}
                </a>
                , checked December 16, 2026.{" "}
              </>
            ) : null}
            Check your MLS&apos;s current rules.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <NumberField
              label="Long edge"
              suffix="px"
              integer
              min={LONG_EDGE_MIN}
              max={LONG_EDGE_MAX}
              value={state.longEdge}
              onChange={(longEdge) => setState({ ...state, preset: "custom", longEdge })}
              hint={state.preset === "flexmls" ? "Short edge up to 2000 px." : "Never enlarged."}
            />
            <NumberField
              label="Max file size"
              suffix="MB"
              min={MAX_MB_MIN}
              max={MAX_MB_MAX}
              value={state.maxMb}
              onChange={(maxMb) => setState({ ...state, preset: "custom", maxMb })}
              hint="1 MB = 1,000,000 bytes."
            />
          </div>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Back to the safe default
          </button>
        </section>

        <p className="flex items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            <strong>Your photos never leave your device.</strong> Resizing happens in this browser tab. Nothing is uploaded to ShootPortal or anyone else.
          </span>
        </p>
      </div>

      {/* Files */}
      <div className="min-w-0 space-y-4">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "rounded-3xl border-2 border-dashed p-6 text-center transition-colors sm:p-8",
            dragging ? "border-[#4F46E5] bg-[#EEF2FF]" : "border-[#CBD5E1] bg-white"
          )}
        >
          <ImagePlus className="mx-auto h-8 w-8 text-[#4F46E5]" aria-hidden />
          <p className="mt-3 font-semibold text-[#0F172A]">Drop listing photos here</p>
          <p className="mt-1 text-sm text-[#64748B]">JPEG, PNG or WebP. HEIC isn&apos;t supported by most browsers, so export those as JPEG first.</p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#4F46E5] px-5 font-semibold text-white shadow-md shadow-indigo-500/25 hover:bg-[#4338CA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            Choose photos
          </button>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPTED_TYPES.join(",")}
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={(e) => {
              if (e.target.files) addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>

        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#334155]" aria-live="polite" role="status">
              {summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {items.length > 0 ? (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex min-h-10 items-center rounded-xl border border-[#E2E8F0] px-3 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                >
                  Clear
                </button>
              ) : null}
              <button
                type="button"
                onClick={downloadAll}
                disabled={!done.length || pending > 0 || zipping}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 text-sm font-semibold text-white hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Download className="h-4 w-4" aria-hidden />
                {zipping ? "Creating ZIP…" : "Download all (ZIP)"}
              </button>
            </div>
          </div>

          {done.length ? (
            <p className="mt-2 text-xs tabular-nums text-[#64748B]">
              Total {formatBytes(beforeTotal)} before, {formatBytes(afterTotal)} after.
            </p>
          ) : null}
          {stale && pending === 0 ? (
            <p className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800">
              Some photos were made with different settings.
              <button type="button" onClick={redoAll} className="font-semibold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]">
                Resize them again
              </button>
            </p>
          ) : null}
          {zipError ? (
            <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
              {zipError}
            </p>
          ) : null}

          {items.length ? (
            <ul className="mt-4 divide-y divide-[#F1F5F9]">
              {items.map((i) => (
                <li key={i.id} className="flex items-start gap-3 py-3">
                  <span className="mt-0.5 shrink-0" aria-hidden>
                    {i.status === "done" && i.after?.fits ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : i.status === "done" || i.status === "error" ? (
                      <AlertTriangle className="h-5 w-5 text-amber-600" />
                    ) : (
                      <Loader2 className={cn("h-5 w-5 text-[#94A3B8]", i.status === "working" && "animate-spin text-[#4F46E5]")} />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#0F172A]">{i.file.name}</p>
                    {i.status === "done" && i.before && i.after ? (
                      <>
                        <p className="mt-0.5 text-xs tabular-nums leading-relaxed text-[#475569]">
                          {i.before.width} x {i.before.height}, {formatBytes(i.file.size)} <span aria-hidden>→</span>
                          <span className="sr-only">to</span> {i.after.width} x {i.after.height}, {formatBytes(i.after.bytes)}
                          <span className="text-[#94A3B8]"> · JPEG quality {Math.round(i.after.quality * 100)}</span>
                        </p>
                        {!i.after.fits ? (
                          <p className="mt-1 text-xs text-amber-700">
                            Still over {state.maxMb} MB at the lowest quality we use. Try a smaller long edge.
                          </p>
                        ) : null}
                      </>
                    ) : i.status === "error" ? (
                      <p className="mt-0.5 text-xs leading-relaxed text-amber-700">{i.error}</p>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#64748B]">
                        {formatBytes(i.file.size)} · {i.status === "working" ? "Resizing…" : "Waiting"}
                      </p>
                    )}
                  </div>
                  {i.status === "done" && i.after ? (
                    <a
                      href={i.after.url}
                      download={i.after.name}
                      className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-lg px-2 text-sm font-semibold text-[#4F46E5] hover:bg-[#EEF2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                    >
                      <Download className="h-4 w-4" aria-hidden />
                      <span className="sr-only sm:not-sr-only">Download</span>
                      <span className="sr-only"> {i.after.name}</span>
                    </a>
                  ) : null}
                  {i.status !== "working" ? (
                    <button
                      type="button"
                      onClick={() => remove(i.id)}
                      aria-label={`Remove ${i.file.name}`}
                      className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#F8FAFC] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                    >
                      <X className="h-4 w-4" aria-hidden />
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              Add photos and each one is resized to fit the long edge and file-size cap, then saved as an sRGB JPEG named for upload (for example, kitchen-mls.jpg).
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
