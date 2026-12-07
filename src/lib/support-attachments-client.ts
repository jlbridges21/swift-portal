"use client";

import { createClient } from "@/lib/supabase/client";
import {
  SUPPORT_ATTACHMENT_MAX_BYTES,
  SUPPORT_IMAGE_MAX_EDGE,
  formatAttachmentSize,
  supportAttachmentBlocked,
  type SupportAttachment,
} from "@/lib/support-inbox.shared";

/**
 * Browser side of support-message attachments: shrink screenshots before upload, then upload
 * through signed URLs from /api/support/attachments.
 *
 * Screenshots: decoded and re-encoded as WebP (JPEG where the browser can't encode WebP, e.g.
 * Safari) at quality 0.9, keeping full resolution up to 3840px on the long edge. A 3024x1964
 * Retina PNG of 2-5 MB lands around 0.3-0.8 MB with text still crisp at 100% zoom. If the
 * re-encode isn't smaller, the original is kept. GIFs stay as-is (animation).
 */

export type PreparedAttachment = {
  id: string;
  file: Blob;
  name: string;
  type: string;
  size: number;
  originalSize: number;
  width: number | null;
  height: number | null;
  /** Object URL for the composer's thumbnail (images only). Revoke when removed. */
  previewUrl: string | null;
};

export class AttachmentRejected extends Error {}

const REENCODE = /^image\/(png|jpe?g|webp|bmp|heic|heif|tiff|avif)$/i;

function guessType(file: File): string {
  if (file.type) return file.type;
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const map: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    gif: "image/gif",
    heic: "image/heic",
    heif: "image/heif",
    pdf: "application/pdf",
    mov: "video/quicktime",
    mp4: "video/mp4",
    webm: "video/webm",
    txt: "text/plain",
    log: "text/plain",
    csv: "text/csv",
  };
  return map[ext] ?? "application/octet-stream";
}

function canvasBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

function baseName(name: string): string {
  return name.replace(/\.[^.]+$/, "") || "screenshot";
}

async function shrinkImage(file: File, type: string) {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    return null;
  }
  const scale = Math.min(1, SUPPORT_IMAGE_MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return null;
  }
  // Transparent PNG areas would turn black in JPEG.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  let blob = await canvasBlob(canvas, "image/webp", 0.9);
  // Safari returns PNG when asked for WebP.
  if (!blob || blob.type !== "image/webp") blob = await canvasBlob(canvas, "image/jpeg", 0.9);
  canvas.width = canvas.height = 0;
  if (!blob) return null;

  const usable = type === "image/png" || type === "image/jpeg" || type === "image/webp";
  // Keep the original when it's already small, browser-viewable and not oversized.
  if (usable && scale === 1 && blob.size >= file.size) return { blob: file as Blob, type, width, height, ext: null };
  return { blob, type: blob.type, width, height, ext: blob.type === "image/webp" ? "webp" : "jpg" };
}

export async function prepareAttachment(file: File): Promise<PreparedAttachment> {
  const type = guessType(file);
  const id = crypto.randomUUID();
  if (supportAttachmentBlocked(file.name, type)) {
    throw new AttachmentRejected(`${file.name} can't be attached. Try a screenshot, PDF or video.`);
  }

  if (REENCODE.test(type)) {
    const shrunk = await shrinkImage(file, type);
    if (shrunk) {
      const name = shrunk.ext ? `${baseName(file.name)}.${shrunk.ext}` : file.name;
      return {
        id,
        file: shrunk.blob,
        name,
        type: shrunk.type,
        size: shrunk.blob.size,
        originalSize: file.size,
        width: shrunk.width,
        height: shrunk.height,
        previewUrl: URL.createObjectURL(shrunk.blob),
      };
    }
    // HEIC on Chrome etc.: can't decode, so send it as a plain file.
  }

  if (file.size > SUPPORT_ATTACHMENT_MAX_BYTES) {
    throw new AttachmentRejected(
      `${file.name} is ${formatAttachmentSize(file.size)}. Files can be up to ${formatAttachmentSize(SUPPORT_ATTACHMENT_MAX_BYTES)}.`
    );
  }
  const viewable = /^image\/(png|jpe?g|webp|gif|avif)$/i.test(type);
  return {
    id,
    file,
    name: file.name,
    type,
    size: file.size,
    originalSize: file.size,
    width: null,
    height: null,
    previewUrl: viewable ? URL.createObjectURL(file) : null,
  };
}

/** Signs and uploads every file; returns what the message should store. */
export async function uploadAttachments(
  files: PreparedAttachment[],
  onProgress?: (done: number, total: number) => void
): Promise<SupportAttachment[]> {
  if (!files.length) return [];
  const res = await fetch("/api/support/attachments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ files: files.map((f) => ({ name: f.name, type: f.type, size: f.size })) }),
  });
  const json = (await res.json().catch(() => ({}))) as {
    error?: string;
    uploads?: { path: string; token: string }[];
  };
  if (res.status === 503) throw new AttachmentRejected("attachments_not_ready");
  if (!res.ok || !json.uploads || json.uploads.length !== files.length) {
    throw new AttachmentRejected(json.error ?? "Your files couldn't be uploaded. Try again in a moment.");
  }

  const supabase = createClient();
  const out: SupportAttachment[] = [];
  let done = 0;
  onProgress?.(0, files.length);
  await Promise.all(
    files.map(async (f, i) => {
      const { path, token } = json.uploads![i];
      const up = await supabase.storage
        .from("support-attachments")
        // supabase-js sends Blobs as multipart, where the part's own type becomes the stored type.
        .uploadToSignedUrl(path, token, f.file.type === f.type ? f.file : new Blob([f.file], { type: f.type }), {
          contentType: f.type,
          upsert: false,
        });
      if (up.error) throw new AttachmentRejected(`${f.name} didn't upload. Check your connection and try again.`);
      out[i] = { path, name: f.name, type: f.type, size: f.size, width: f.width, height: f.height };
      done += 1;
      onProgress?.(done, files.length);
    })
  );
  return out;
}
