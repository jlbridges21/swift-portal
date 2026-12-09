/**
 * Studio types + pure helpers shared by server routes, pages and client components.
 * No server-only imports here.
 */

export const STUDIO_DOCUMENTS_BUCKET = "studio-documents";

/** Largest gzipped project document accepted (Vercel request bodies cap at 4.5 MB). */
export const MAX_DOCUMENT_GZIP_BYTES = 4 * 1024 * 1024;
/** Largest decompressed document accepted (guards against gzip bombs). */
export const MAX_DOCUMENT_JSON_BYTES = 24 * 1024 * 1024;
export const MAX_THUMBNAIL_BYTES = 400 * 1024;
/** Keep at most this many automatic snapshots per project (named ones are kept). */
export const MAX_AUTO_VERSIONS = 30;
/** Named checkpoints per project (user-created; refused beyond this). */
export const MAX_NAMED_VERSIONS = 100;
/** Conflict and before-restore copies per kind (oldest pruned). */
export const MAX_SYSTEM_VERSIONS = 20;
/** Minimum gap between automatic snapshots. */
export const AUTO_VERSION_INTERVAL_MS = 15 * 60 * 1000;

export type StudioProjectStatus = "draft" | "finished";
export type StudioCreationMode = "quick" | "template" | "blank";
export type StudioAspect = "16:9" | "9:16" | "1:1" | "4:5";

export const STUDIO_ASPECTS: Record<StudioAspect, { width: number; height: number; label: string }> = {
  "16:9": { width: 1920, height: 1080, label: "Landscape 16:9" },
  "9:16": { width: 1080, height: 1920, label: "Vertical 9:16" },
  "1:1": { width: 1080, height: 1080, label: "Square 1:1" },
  "4:5": { width: 1080, height: 1350, label: "Portrait 4:5" },
};

export interface StudioProjectSummary {
  id: string;
  name: string;
  status: StudioProjectStatus;
  creationMode: StudioCreationMode;
  templateId: string | null;
  shootportalProjectId: string | null;
  shootportalProjectName: string | null;
  shootportalProjectAddress: string | null;
  brandKitId: string | null;
  width: number;
  height: number;
  fps: number;
  durationSeconds: number;
  revision: number;
  mediaCount: number;
  thumbnailUrl: string | null;
  archived: boolean;
  createdAt: string;
  updatedAt: string;
  lastOpenedAt: string | null;
  exportCount: number;
  lastExportAt: string | null;
  openFeedbackCount: number;
}

export interface StudioExportRecord {
  id: string;
  destination: "project" | "library" | "download";
  visibility: "client" | "admin" | null;
  projectId: string | null;
  projectName: string | null;
  mediaAssetId: string | null;
  variantLabel: string | null;
  fileName: string | null;
  fileSize: number | null;
  width: number | null;
  height: number | null;
  durationSeconds: number | null;
  status: "uploading" | "completed" | "failed";
  createdAt: string;
  projectRevision: number | null;
}

export interface StudioVersionRecord {
  id: string;
  revision: number;
  kind: "auto" | "named" | "conflict" | "before-restore";
  label: string | null;
  durationSeconds: number | null;
  documentBytes: number | null;
  createdAt: string;
  createdByName: string | null;
}

export function aspectOf(width: number, height: number): StudioAspect | "custom" {
  const ratio = width / height;
  const candidates: Array<[StudioAspect, number]> = [
    ["16:9", 16 / 9],
    ["9:16", 9 / 16],
    ["1:1", 1],
    ["4:5", 4 / 5],
  ];
  for (const [key, value] of candidates) if (Math.abs(ratio - value) < 0.01) return key;
  return "custom";
}

/** Strict sanitizer for user-provided names (project, template, file). */
export function cleanName(value: unknown, fallback: string, max = 160): string {
  if (typeof value !== "string") return fallback;
  const cleaned = value.replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim();
  return cleaned ? cleaned.slice(0, max) : fallback;
}

/** File names for delivered videos: keep it readable, filesystem-safe and .mp4/.mov. */
export function cleanVideoFileName(value: unknown, fallback = "Studio video.mp4"): string {
  const base = cleanName(value, fallback, 150).replace(/[\\/:*?"|]/g, "-");
  return /\.(mp4|mov|m4v)$/i.test(base) ? base : `${base.replace(/\.[a-z0-9]{1,5}$/i, "")}.mp4`;
}

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Decide whether a save should also keep the previous document as an automatic
 * snapshot. Pure so the policy is unit-tested.
 */
export function shouldSnapshot(lastAutoSnapshotAt: number | null, now: number, previousRevision: number): boolean {
  if (previousRevision <= 0) return false;
  if (lastAutoSnapshotAt === null) return true;
  return now - lastAutoSnapshotAt >= AUTO_VERSION_INTERVAL_MS;
}
