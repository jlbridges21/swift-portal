"use client";

import type { HdrWorkerMessage, HdrWorkerRequest } from "./hdr-merge.worker";

export type HdrMergeProgress = Extract<HdrWorkerMessage, { type: "progress" }>;

export interface HdrMergeOutput {
  blob: Blob;
  width: number;
  height: number;
  shifts: { dx: number; dy: number }[];
}

const MERGE_JPEG_QUALITY = 0.95;

/** Merge decoded bracket frames in a Web Worker. The bitmaps are transferred (closed here). */
export function mergeBracketsInWorker(
  frames: ImageBitmap[],
  options: { align: boolean; deghost: boolean; onProgress?: (p: HdrMergeProgress) => void; signal?: AbortSignal }
): Promise<HdrMergeOutput> {
  return new Promise((resolve, reject) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL("./hdr-merge.worker.ts", import.meta.url), { type: "module" });
    } catch {
      reject(new Error("This browser can't merge photos. Try an up-to-date Chrome, Edge, Firefox or Safari."));
      return;
    }
    const finish = () => {
      worker.terminate();
      options.signal?.removeEventListener("abort", onAbort);
    };
    const onAbort = () => {
      finish();
      reject(new DOMException("Merge cancelled", "AbortError"));
    };
    options.signal?.addEventListener("abort", onAbort);

    worker.onmessage = (event: MessageEvent<HdrWorkerMessage>) => {
      const m = event.data;
      if (m.type === "progress") options.onProgress?.(m);
      else if (m.type === "done") {
        finish();
        resolve({ blob: m.blob, width: m.width, height: m.height, shifts: m.shifts });
      } else {
        finish();
        reject(new Error(m.message));
      }
    };
    worker.onerror = (event) => {
      event.preventDefault();
      finish();
      reject(new Error("The photos couldn't be merged. Please try again."));
    };
    const request: HdrWorkerRequest = { frames, align: options.align, deghost: options.deghost, quality: MERGE_JPEG_QUALITY };
    worker.postMessage(request, frames);
  });
}

/** "IMG_8247.CR3" → "IMG_8247-HDR.jpg" (Lightroom's naming). */
export function hdrFileName(firstName: string): string {
  const base = firstName.replace(/\.[^.]+$/, "").trim() || "Photo";
  return `${base}-HDR.jpg`;
}
