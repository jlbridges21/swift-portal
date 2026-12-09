import {
  ALLOWED_PHOTO_TYPES,
  ALLOWED_VIDEO_TYPES,
  ALLOWED_DOCUMENT_TYPES,
} from "@/lib/constants";
import { rawMimeForFileName } from "@/lib/raw-photo";

const EXTENSION_MIME: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  mov: "video/quicktime",
  m4v: "video/x-m4v",
  mp4: "video/mp4",
  pdf: "application/pdf",
  zip: "application/zip",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  csv: "text/csv",
};

/** Resolve MIME when the browser leaves file.type empty (common on some OS builds). */
export function resolveMimeType(file: Pick<File, "name" | "type">): string {
  // RAW: browsers report these inconsistently (empty, octet-stream, image/x-dcraw,
  // vendor types), so the extension decides and we record one canonical MIME.
  const rawMime = rawMimeForFileName(file.name);
  if (rawMime) return rawMime;
  const declared = file.type?.trim().toLowerCase();
  if (declared && declared !== "application/octet-stream") {
    if (declared === "image/jpg") return "image/jpeg";
    return declared;
  }
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return EXTENSION_MIME[ext] ?? declared ?? "application/octet-stream";
}

export function sanitizeStorageFileName(fileName: string): string {
  const trimmed = fileName.trim() || "file";
  const lastDot = trimmed.lastIndexOf(".");
  const ext = lastDot > 0 ? trimmed.slice(lastDot + 1).replace(/[^a-zA-Z0-9]/g, "").toLowerCase() : "";
  const base = (lastDot > 0 ? trimmed.slice(0, lastDot) : trimmed)
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_+/g, "_")
    .slice(0, 80) || "file";
  return ext ? `${base}.${ext}` : base;
}

/**
 * Object key for NEW uploads. Two shapes coexist in storage forever:
 *   NEW     {businessId}/{projectId}/{file}     project-attached
 *           {businessId}/library/{file}         unassigned library
 *   LEGACY  {projectId}/{file}                  pre-v36 project media
 *           library/unassigned/{file}           pre-v36 library (do not write again)
 *
 * Do not move, rename, or rewrite existing file_path / storage_path values.
 * `buildThumbnailStoragePath` derives a sibling key from an already-chosen path.
 */
export function buildStoragePath(options: {
  businessId: string;
  projectId?: string | null;
  fileName: string;
}): string {
  const businessId = options.businessId?.trim();
  if (!businessId) {
    throw new Error("buildStoragePath requires businessId");
  }
  const safeName = sanitizeStorageFileName(options.fileName);
  const unique = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${safeName}`;
  if (options.projectId) {
    return `${businessId}/${options.projectId}/${unique}`;
  }
  return `${businessId}/library/${unique}`;
}

/**
 * True when `filePath` is a plain object key: non-empty `/`-separated segments with no
 * `.`/`..`, backslashes, percent-escapes, `?`/`#` or control characters. Storage clients
 * put the key into a URL, and URL parsing collapses dot segments, so `A/../B/x` would
 * otherwise pass a prefix check for A and address B's object.
 */
export function isSafeStorageKey(filePath: string): boolean {
  if (typeof filePath !== "string" || filePath.length === 0 || filePath.length > 1024) return false;
  if (/[\\%?#\u0000-\u001f\u007f]/.test(filePath)) return false;
  return filePath.split("/").every((segment) => segment.length > 0 && segment !== "." && segment !== "..");
}

/** True when `filePath` is a safe v36+ object key for this business (never `library/unassigned/`). */
export function isTenantPrefixedStoragePath(filePath: string, businessId: string): boolean {
  return Boolean(businessId) && isSafeStorageKey(filePath) && filePath.startsWith(`${businessId}/`);
}

/** Sibling object key for a derived thumbnail (same tenant prefix as the original). */
export function buildThumbnailStoragePath(
  filePath: string,
  ext: "jpg" | "webp" = "jpg"
): string {
  const dot = filePath.lastIndexOf(".");
  const base = dot > 0 ? filePath.slice(0, dot) : filePath;
  return `${base}-thumb.${ext}`;
}

/** Large video poster sibling: `{video path without ext}-poster.{webp|jpg}` (v154). */
export function buildPosterStoragePath(
  filePath: string,
  ext: "jpg" | "webp" = "webp"
): string {
  const dot = filePath.lastIndexOf(".");
  const base = dot > 0 ? filePath.slice(0, dot) : filePath;
  return `${base}-poster.${ext}`;
}

/**
 * A poster key is only accepted when it is exactly the sibling derived from the asset's own
 * file_path, so a client can never point poster_path at another asset, folder or business.
 */
export function isValidPosterPathForAsset(posterPath: unknown, assetFilePath: string | null | undefined): boolean {
  if (typeof posterPath !== "string" || !assetFilePath) return false;
  return (
    posterPath === buildPosterStoragePath(assetFilePath, "webp") ||
    posterPath === buildPosterStoragePath(assetFilePath, "jpg")
  );
}

export function getAllowedTypes(mediaType: string): readonly string[] {
  if (mediaType === "photo") return ALLOWED_PHOTO_TYPES;
  if (mediaType === "video") return ALLOWED_VIDEO_TYPES;
  return ALLOWED_DOCUMENT_TYPES;
}

export function validateMediaFile(
  file: Pick<File, "name" | "type" | "size">,
  mediaType: string,
  sizeLimit: number
): { ok: true; mimeType: string } | { ok: false; error: string } {
  const mimeType = resolveMimeType(file);
  const allowed = getAllowedTypes(mediaType);

  if (!allowed.includes(mimeType)) {
    return {
      ok: false,
      error: `${file.name}: unsupported file type (${mimeType || "unknown"}). Allowed: ${allowed.join(", ")}`,
    };
  }

  if (file.size > sizeLimit) {
    return { ok: false, error: `${file.name}: file exceeds size limit` };
  }

  if (file.size <= 0) {
    return { ok: false, error: `${file.name}: file is empty` };
  }

  return { ok: true, mimeType };
}
