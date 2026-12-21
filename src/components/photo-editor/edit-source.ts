"use client";

import { isRawPhotoMimeType } from "@/lib/raw-photo";
import { extractRawEditSource } from "@/lib/upload/raw-preview";
import type { PhotoEditorPhoto } from "@/lib/photo-editor/shared";
import { developDngInWorker, isDngPhoto } from "./dng-develop-client";

/** Embedded RAW previews smaller than this (long edge) are worth developing or flagging. */
export const SMALL_RAW_PREVIEW_EDGE = 3000;

export type EditSource = {
  bytes: ArrayBuffer;
  mimeType: string;
  /** RAW edited from the camera's embedded JPEG (size of that JPEG); null otherwise. */
  raw: { width: number; height: number } | null;
  /** DNG developed from its sensor data at full resolution. */
  developed: { width: number; height: number } | null;
};

/** The original file's bytes (signed Storage URL from the editor API). */
export async function fetchOriginalBytes(photoId: string, signal?: AbortSignal): Promise<ArrayBuffer> {
  const res = await fetch(`/api/media/editor/photos/${photoId}/source`, { credentials: "include", cache: "no-store", signal });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data.error || "This photo couldn't be loaded.");
  const file = await fetch(data.url as string, { signal });
  if (!file.ok) throw new Error("This photo couldn't be downloaded. Please try again.");
  return file.arrayBuffer();
}

/**
 * Bytes the engine (and HDR merge) can open, at the best resolution available:
 * web formats as-is; DNGs whose embedded preview is small (drones) developed from sensor data;
 * other RAW photos as the camera's full-size embedded JPEG.
 */
export async function toEditSource(
  photo: Pick<PhotoEditorPhoto, "mimeType" | "name">,
  bytes: ArrayBuffer,
  options: { signal?: AbortSignal; onDevelopProgress?: (fraction: number) => void } = {}
): Promise<EditSource> {
  if (!isRawPhotoMimeType(photo.mimeType)) return { bytes, mimeType: photo.mimeType, raw: null, developed: null };
  const preview = await extractRawEditSource(new Blob([bytes])).catch(() => null);
  if (isDngPhoto(photo.mimeType, photo.name) && (!preview || preview.longEdge < SMALL_RAW_PREVIEW_EDGE)) {
    const developed = await developDngInWorker(bytes, { signal: options.signal, onProgress: options.onDevelopProgress }).catch(
      (err) => {
        if (err instanceof DOMException && err.name === "AbortError") throw err;
        return null;
      }
    );
    if (developed && (!preview || Math.max(developed.width, developed.height) > preview.longEdge)) {
      return {
        bytes: await developed.blob.arrayBuffer(),
        mimeType: "image/jpeg",
        raw: null,
        developed: { width: developed.width, height: developed.height },
      };
    }
  }
  if (!preview) throw new Error("This RAW file doesn't contain a camera preview the editor can open.");
  return {
    bytes: await preview.blob.arrayBuffer(),
    mimeType: "image/jpeg",
    raw: { width: preview.width, height: preview.height },
    developed: null,
  };
}
