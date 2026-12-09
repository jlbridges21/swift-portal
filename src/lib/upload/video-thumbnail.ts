import { createClient } from "@/lib/supabase/client";
import { buildPosterStoragePath, buildThumbnailStoragePath } from "@/lib/media-upload";
import { compressPhotoThumbnail } from "@/lib/image-compress";
import { THUMBNAIL_CAPTURE_TIMEOUT_MS } from "./constants";
import { UPLOAD_DIAGNOSTIC_MODE } from "./diagnostic";
import { logUploadStep } from "./logger";

/** Small grid thumbnail: captured at most this wide, then compressed by compressPhotoThumbnail. */
const THUMB_MAX_WIDTH = 640;
/** Large poster for full-width players (website portfolio, hero, client portal player). */
export const VIDEO_POSTER_MAX_WIDTH = 1920;
export const VIDEO_POSTER_QUALITY = 0.85;

/**
 * Poster seek rule (skips black slates and fade-ins at t=0):
 * - primary: ~2s in, or 10% of duration for clips under 20s
 * - fallback: 25% of duration
 * Times are clamped so short files never seek past the end.
 */
export function chooseVideoPosterSeekSeconds(duration: number, pass: "primary" | "fallback"): number {
  if (!Number.isFinite(duration) || duration <= 0) {
    return pass === "primary" ? 2 : 5;
  }
  const maxSeek = Math.max(0.05, duration - 0.1);
  if (pass === "primary") {
    if (duration < 20) return Math.min(maxSeek, Math.max(0.05, duration * 0.1));
    return Math.min(maxSeek, 2);
  }
  return Math.min(maxSeek, Math.max(0.05, duration * 0.25));
}

/**
 * Ordered seek times to try: primary, then 5s, then 25% of duration. The first frame that is
 * not near-black / uniform wins. Duplicates (within 0.25s) are dropped.
 */
export function videoPosterSeekCandidates(duration: number): number[] {
  const known = Number.isFinite(duration) && duration > 0;
  const maxSeek = known ? Math.max(0.05, duration - 0.1) : Infinity;
  const raw = [
    chooseVideoPosterSeekSeconds(duration, "primary"),
    Math.min(maxSeek, 5),
    chooseVideoPosterSeekSeconds(duration, "fallback"),
  ];
  const out: number[] = [];
  for (const t of raw) {
    if (!out.some((existing) => Math.abs(existing - t) < 0.25)) out.push(t);
  }
  return out;
}

/**
 * True for frames that make a bad poster: near-black (fade-in, slate), blown-out white, or a
 * single flat color. Samples about 1,000 pixels so it stays cheap on a 1920px canvas.
 */
function isUniformFrame(canvas: HTMLCanvasElement): boolean {
  const ctx = canvas.getContext("2d");
  if (!ctx) return true;
  const { width, height } = canvas;
  if (width < 2 || height < 2) return true;

  const { data } = ctx.getImageData(0, 0, width, height);
  const stride = Math.max(1, Math.floor((width * height) / 1024)) * 4;

  let darkCount = 0;
  let lightCount = 0;
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let sumLum = 0;
  let count = 0;

  for (let i = 0; i < data.length; i += stride) {
    const r = data[i] ?? 0;
    const g = data[i + 1] ?? 0;
    const b = data[i + 2] ?? 0;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    if (lum <= 20) darkCount++;
    if (lum >= 235) lightCount++;
    sumR += r;
    sumG += g;
    sumB += b;
    sumLum += lum;
    count++;
  }

  if (!count) return true;
  // Near-black: almost every sample is dark, or the whole frame averages very dark
  // (a fade-in a few frames from black still has a faint image).
  if (darkCount / count >= 0.97 || sumLum / count < 14) return true;
  if (lightCount / count >= 0.97) return true;

  const meanR = sumR / count;
  const meanG = sumG / count;
  const meanB = sumB / count;
  let variance = 0;
  for (let i = 0; i < data.length; i += stride) {
    const dr = (data[i] ?? 0) - meanR;
    const dg = (data[i + 1] ?? 0) - meanG;
    const db = (data[i + 2] ?? 0) - meanB;
    variance += dr * dr + dg * dg + db * db;
  }
  variance /= count;
  return variance < 40;
}

function scaleCanvas(source: HTMLCanvasElement, maxWidth: number): HTMLCanvasElement | null {
  if (source.width <= maxWidth) return source;
  const width = maxWidth;
  const height = Math.max(1, Math.round((source.height * width) / source.width));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, width, height);
  return canvas;
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob(resolve, type, quality);
    } catch {
      resolve(null);
    }
  });
}

/** WebP when the browser can encode it; older Safari silently returns PNG, so fall back to JPEG. */
async function encodePoster(canvas: HTMLCanvasElement): Promise<Blob | null> {
  const webp = await canvasToBlob(canvas, "image/webp", VIDEO_POSTER_QUALITY);
  if (webp && webp.type === "image/webp" && webp.size > 0) return webp;
  const jpeg = await canvasToBlob(canvas, "image/jpeg", VIDEO_POSTER_QUALITY);
  return jpeg && jpeg.size > 0 ? jpeg : null;
}

type FrameCapture = { canvas: HTMLCanvasElement | null; durationSeconds: number | null };

/**
 * Open the file once, then seek through the candidate times and keep the first frame that is
 * not near-black. Draws at the source size, capped at VIDEO_POSTER_MAX_WIDTH.
 */
function captureBestFrame(file: File): Promise<FrameCapture> {
  if (typeof window === "undefined") return Promise.resolve({ canvas: null, durationSeconds: null });

  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    let settled = false;
    let durationSeconds: number | null = null;
    let candidates: number[] = [];
    let index = 0;
    let firstCanvas: HTMLCanvasElement | null = null;

    const finish = (canvas: HTMLCanvasElement | null) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(url);
      video.removeAttribute("src");
      video.load();
      resolve({ canvas, durationSeconds });
    };

    const seekNext = () => {
      const t = candidates[index];
      if (t == null) {
        // Every candidate was dark or flat: keep the first frame rather than nothing.
        finish(firstCanvas);
        return;
      }
      try {
        const duration = video.duration;
        const clamped =
          Number.isFinite(duration) && duration > 0 ? Math.min(t, Math.max(0, duration - 0.05)) : t;
        video.currentTime = clamped;
      } catch {
        finish(firstCanvas);
      }
    };

    video.addEventListener("error", () => finish(firstCanvas));

    video.addEventListener("loadedmetadata", () => {
      const duration = video.duration || 0;
      durationSeconds = Number.isFinite(duration) && duration > 0 ? Math.round(duration) : null;
      candidates = videoPosterSeekCandidates(duration);
      seekNext();
    });

    video.addEventListener("seeked", () => {
      try {
        const vw = video.videoWidth || THUMB_MAX_WIDTH;
        const vh = video.videoHeight || Math.round(vw * (9 / 16));
        const ratio = vw / vh || 16 / 9;
        const width = Math.min(VIDEO_POSTER_MAX_WIDTH, vw);
        const height = Math.max(1, Math.round(width / ratio));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) {
          finish(firstCanvas);
          return;
        }
        ctx.drawImage(video, 0, 0, width, height);
        if (!firstCanvas) firstCanvas = canvas;
        if (!isUniformFrame(canvas)) {
          finish(canvas);
          return;
        }
        index++;
        seekNext();
      } catch {
        finish(firstCanvas);
      }
    });

    video.src = url;
  });
}

export type VideoFrameCapture = {
  /** Small grid thumbnail (640px source, compressed). */
  blob: Blob | null;
  /** Large poster for big players (up to 1920px, WebP or JPEG). */
  posterBlob: Blob | null;
  durationSeconds: number | null;
};

async function captureVideoFramesInner(file: File): Promise<VideoFrameCapture> {
  const { canvas, durationSeconds } = await captureBestFrame(file);
  if (!canvas) return { blob: null, posterBlob: null, durationSeconds };

  let blob: Blob | null = null;
  const small = scaleCanvas(canvas, THUMB_MAX_WIDTH);
  if (small) {
    const raw = await canvasToBlob(small, "image/jpeg", 0.92);
    if (raw) {
      const compressed = await compressPhotoThumbnail(raw);
      blob = compressed?.blob ?? raw;
    }
  }

  const posterBlob = await encodePoster(canvas);
  return { blob, posterBlob, durationSeconds };
}

/** Probe duration from a local video file without capturing a poster. */
export async function probeVideoFileDuration(file: File): Promise<number | null> {
  if (typeof window === "undefined") return null;
  const probeUrl = URL.createObjectURL(file);
  const probe = document.createElement("video");
  probe.muted = true;
  probe.preload = "metadata";
  probe.src = probeUrl;

  const duration = await new Promise<number>((resolve) => {
    const done = (value: number) => {
      probe.removeAttribute("src");
      probe.load();
      URL.revokeObjectURL(probeUrl);
      resolve(value);
    };
    probe.addEventListener("loadedmetadata", () => done(probe.duration || 0));
    probe.addEventListener("error", () => done(0));
  });

  return Number.isFinite(duration) && duration > 0 ? Math.round(duration) : null;
}


const EMPTY_CAPTURE: VideoFrameCapture = { blob: null, posterBlob: null, durationSeconds: null };

/**
 * Capture the grid thumbnail, the large poster and the duration in one pass over the file.
 * Never throws; on timeout or failure every field is null.
 */
export async function captureVideoPosterAndDuration(
  file: File,
  timeoutMs = THUMBNAIL_CAPTURE_TIMEOUT_MS
): Promise<VideoFrameCapture> {
  const result = await Promise.race([
    captureVideoFramesInner(file).catch(() => EMPTY_CAPTURE),
    UPLOAD_DIAGNOSTIC_MODE
      ? new Promise<VideoFrameCapture>(() => {
          /* diagnostic: no timeout */
        })
      : new Promise<VideoFrameCapture>((resolve) => setTimeout(() => resolve(EMPTY_CAPTURE), timeoutMs)),
  ]);

  if (result.blob === null && result.durationSeconds === null) {
    logUploadStep("warn", {
      step: "thumbnail_generate",
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type || "unknown",
      providerMessage: "Video poster capture failed; upload continues without thumbnail",
      details: { timeoutMs },
    });
  }

  return result;
}

/** Capture a grid poster from a local video file. Never throws; returns null on failure. */
export async function captureVideoThumbnailBlob(
  file: File,
  _seekSeconds = 1,
  timeoutMs = THUMBNAIL_CAPTURE_TIMEOUT_MS
): Promise<Blob | null> {
  const result = await captureVideoPosterAndDuration(file, timeoutMs);
  return result.blob;
}

export { buildPosterStoragePath, buildThumbnailStoragePath };

/**
 * Upload the large poster next to the video ({video path without ext}-poster.{webp|jpg}).
 * Returns the storage key, or null on failure. Never throws.
 */
export async function uploadVideoPosterBlob(
  bucket: string,
  videoFilePath: string,
  posterBlob: Blob,
  context?: { fileName?: string; projectId?: string | null }
): Promise<string | null> {
  try {
    const ext: "webp" | "jpg" = posterBlob.type === "image/webp" ? "webp" : "jpg";
    const posterPath = buildPosterStoragePath(videoFilePath, ext);
    const supabase = createClient();
    const { error } = await supabase.storage.from(bucket).upload(posterPath, posterBlob, {
      contentType: posterBlob.type || "image/jpeg",
      upsert: true,
      cacheControl: "86400",
    });
    if (error) {
      logUploadStep("warn", {
        step: "thumbnail_upload",
        fileName: context?.fileName,
        projectId: context?.projectId ?? undefined,
        filePath: posterPath,
        providerMessage: error.message,
      });
      return null;
    }
    return posterPath;
  } catch {
    return null;
  }
}

/** Upload a grid poster alongside the video. Never blocks upload on failure. */
export async function uploadVideoThumbnail(
  bucket: string,
  videoFilePath: string,
  file: File,
  context?: { fileName?: string; projectId?: string | null; filePath?: string }
): Promise<string | null> {
  logUploadStep("info", {
    step: "generating_thumbnail",
    fileName: context?.fileName ?? file.name,
    fileSize: file.size,
    fileType: file.type || "unknown",
    projectId: context?.projectId ?? undefined,
    filePath: context?.filePath ?? videoFilePath,
  });

  const blob = await captureVideoThumbnailBlob(file);
  if (!blob) {
    return null;
  }

  const ext: "webp" | "jpg" = blob.type === "image/webp" ? "webp" : "jpg";
  const thumbPath = buildThumbnailStoragePath(videoFilePath, ext);
  const supabase = createClient();
  const { error } = await supabase.storage.from(bucket).upload(thumbPath, blob, {
    contentType: blob.type || "image/jpeg",
    upsert: true,
    cacheControl: "86400",
  });

  if (error) {
    logUploadStep("warn", {
      step: "thumbnail_upload",
      fileName: context?.fileName ?? file.name,
      projectId: context?.projectId ?? undefined,
      filePath: thumbPath,
      providerMessage: error.message,
    });
    return null;
  }

  logUploadStep("info", {
    step: "thumbnail_upload",
    fileName: context?.fileName ?? file.name,
    filePath: thumbPath,
    details: { bytes: blob.size, contentType: blob.type },
  });

  return thumbPath;
}
