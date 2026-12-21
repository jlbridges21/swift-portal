"use client";

import type { DngWorkerMessage, DngWorkerRequest } from "./dng-develop.worker";

/** DNG files by MIME type or extension. */
export function isDngPhoto(mimeType: string, name?: string): boolean {
  return /dng/i.test(mimeType) || /\.dng$/i.test(name ?? "");
}

/**
 * Develop a DNG's sensor data at full resolution in a Web Worker.
 * Resolves null when the DNG isn't a kind this developer supports (caller falls back to the
 * camera's embedded preview). `bytes` is copied, so the caller keeps its buffer.
 */
export function developDngInWorker(
  bytes: ArrayBuffer,
  options: { quality?: number; onProgress?: (fraction: number) => void; signal?: AbortSignal } = {}
): Promise<{ blob: Blob; width: number; height: number } | null> {
  return new Promise((resolve, reject) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL("./dng-develop.worker.ts", import.meta.url), { type: "module" });
    } catch {
      resolve(null);
      return;
    }
    const finish = () => {
      worker.terminate();
      options.signal?.removeEventListener("abort", onAbort);
    };
    const onAbort = () => {
      finish();
      reject(new DOMException("cancelled", "AbortError"));
    };
    options.signal?.addEventListener("abort", onAbort);
    worker.onmessage = (event: MessageEvent<DngWorkerMessage>) => {
      const m = event.data;
      if (m.type === "progress") options.onProgress?.(m.fraction);
      else {
        finish();
        if (m.type === "done") resolve({ blob: m.blob, width: m.width, height: m.height });
        else if (m.type === "unsupported") resolve(null);
        else reject(new Error(m.message));
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      finish();
      resolve(null);
    };
    const copy = bytes.slice(0);
    const request: DngWorkerRequest = { bytes: copy, quality: options.quality ?? 0.95 };
    worker.postMessage(request, [copy]);
  });
}
