/**
 * Studio data layer (server only). Every query goes through a tenant service client
 * (auto-scoped to the caller's business_id); routes add role/area checks on top.
 */
import "server-only";
import { gunzipSync } from "node:zlib";
import { createHash, randomUUID } from "node:crypto";
import type { TenantServiceClient } from "@/lib/supabase/tenant-service";
import {
  MAX_AUTO_VERSIONS,
  MAX_DOCUMENT_GZIP_BYTES,
  MAX_DOCUMENT_JSON_BYTES,
  MAX_NAMED_VERSIONS,
  MAX_SYSTEM_VERSIONS,
  STUDIO_DOCUMENTS_BUCKET,
  shouldSnapshot,
  type StudioCreationMode,
  type StudioExportRecord,
  type StudioProjectSummary,
  type StudioVersionRecord,
} from "./shared";

export const STUDIO_SETUP_MESSAGE =
  "Studio needs a one-time database update (migration v153) before it can save projects.";

type PgError = { code?: string; message?: string } | null | undefined;

export function isStudioSchemaMissing(error: PgError): boolean {
  if (!error) return false;
  if (["42P01", "42703", "PGRST205", "PGRST204", "PGRST200"].includes(error.code ?? "")) return true;
  return /studio_(projects|exports|templates|brand_kits|project_versions|user_preferences)/.test(error.message ?? "") &&
    /does not exist|schema cache|Could not find/i.test(error.message ?? "");
}

export const PROJECT_COLUMNS =
  "id, name, status, creation_mode, template_id, shootportal_project_id, brand_kit_id, width, height, fps, duration_seconds, revision, document_path, document_bytes, media_count, thumbnail_path, settings, archived_at, deleted_at, created_by, created_at, updated_at, last_opened_at";

export interface StudioProjectRow {
  id: string;
  name: string;
  status: "draft" | "finished";
  creation_mode: StudioCreationMode;
  template_id: string | null;
  shootportal_project_id: string | null;
  brand_kit_id: string | null;
  width: number;
  height: number;
  fps: number | string;
  duration_seconds: number | string;
  revision: number;
  document_path: string | null;
  document_bytes: number | null;
  media_count: number;
  thumbnail_path: string | null;
  settings: Record<string, unknown> | null;
  archived_at: string | null;
  deleted_at: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  last_opened_at: string | null;
}

export async function loadStudioProject(
  db: TenantServiceClient,
  id: string
): Promise<{ row: StudioProjectRow | null; schemaMissing: boolean }> {
  const { data, error } = await db
    .from("studio_projects")
    .select(PROJECT_COLUMNS)
    .eq("id", id)
    .is("deleted_at", null)
    .maybeSingle();
  if (error) {
    if (isStudioSchemaMissing(error)) return { row: null, schemaMissing: true };
    throw new Error(error.message);
  }
  return { row: (data as StudioProjectRow | null) ?? null, schemaMissing: false };
}

/**
 * Staff may only open Studio projects they created or that belong to a ShootPortal
 * project they can see. Owners see everything in their business.
 */
export function canSeeStudioProject(
  row: Pick<StudioProjectRow, "created_by" | "shootportal_project_id">,
  viewer: { id: string; isOwner: boolean; visibleProjects: "all" | string[] }
): boolean {
  if (viewer.isOwner || viewer.visibleProjects === "all") return true;
  if (row.created_by === viewer.id) return true;
  return !!row.shootportal_project_id && viewer.visibleProjects.includes(row.shootportal_project_id);
}

export async function signedDocumentUrls(
  db: TenantServiceClient,
  paths: string[],
  expiresIn = 3600
): Promise<Map<string, string>> {
  const unique = [...new Set(paths.filter(Boolean))];
  const map = new Map<string, string>();
  if (unique.length === 0) return map;
  const { data } = await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).createSignedUrls(unique, expiresIn);
  for (const entry of data ?? []) {
    if (entry.path && entry.signedUrl) map.set(entry.path, entry.signedUrl);
  }
  return map;
}

export async function listStudioProjects(
  db: TenantServiceClient,
  viewer: { id: string; isOwner: boolean; visibleProjects: "all" | string[] }
): Promise<{ projects: StudioProjectSummary[]; schemaMissing: boolean }> {
  const { data, error } = await db
    .from("studio_projects")
    .select(PROJECT_COLUMNS)
    .is("deleted_at", null)
    .order("updated_at", { ascending: false })
    .limit(500);
  if (error) {
    if (isStudioSchemaMissing(error)) return { projects: [], schemaMissing: true };
    throw new Error(error.message);
  }
  const rows = ((data ?? []) as StudioProjectRow[]).filter((row) => canSeeStudioProject(row, viewer));
  if (rows.length === 0) return { projects: [], schemaMissing: false };

  const spIds = [...new Set(rows.map((r) => r.shootportal_project_id).filter((v): v is string => !!v))];
  const ids = rows.map((r) => r.id);
  const [projectsRes, exportsRes, thumbs] = await Promise.all([
    spIds.length
      ? db.from("projects").select("id, project_name, property_address").in("id", spIds)
      : Promise.resolve({ data: [], error: null }),
    db.from("studio_exports").select("studio_project_id, created_at, media_asset_id, status").in("studio_project_id", ids),
    signedDocumentUrls(db, rows.map((r) => r.thumbnail_path ?? "").filter(Boolean)),
  ]);
  const projectNames = new Map<string, { name: string | null; address: string | null }>();
  for (const p of (projectsRes.data ?? []) as Array<{ id: string; project_name: string | null; property_address: string | null }>) {
    projectNames.set(p.id, { name: p.project_name, address: p.property_address });
  }
  const exportStats = new Map<string, { count: number; last: string | null; mediaIds: string[] }>();
  for (const e of (exportsRes.data ?? []) as Array<{ studio_project_id: string; created_at: string; media_asset_id: string | null; status: string }>) {
    if (e.status !== "completed") continue;
    const stat = exportStats.get(e.studio_project_id) ?? { count: 0, last: null, mediaIds: [] };
    stat.count += 1;
    if (!stat.last || e.created_at > stat.last) stat.last = e.created_at;
    if (e.media_asset_id) stat.mediaIds.push(e.media_asset_id);
    exportStats.set(e.studio_project_id, stat);
  }
  const feedback = await openFeedbackCounts(db, exportStats);

  const projects = rows.map((row): StudioProjectSummary => {
    const sp = row.shootportal_project_id ? projectNames.get(row.shootportal_project_id) : undefined;
    const stat = exportStats.get(row.id);
    return {
      id: row.id,
      name: row.name,
      status: row.status,
      creationMode: row.creation_mode,
      templateId: row.template_id,
      shootportalProjectId: row.shootportal_project_id,
      shootportalProjectName: sp?.name ?? null,
      shootportalProjectAddress: sp?.address ?? null,
      brandKitId: row.brand_kit_id,
      width: row.width,
      height: row.height,
      fps: Number(row.fps),
      durationSeconds: Number(row.duration_seconds) || 0,
      revision: row.revision,
      mediaCount: row.media_count,
      thumbnailUrl: row.thumbnail_path ? thumbs.get(row.thumbnail_path) ?? null : null,
      archived: !!row.archived_at,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      lastOpenedAt: row.last_opened_at,
      exportCount: stat?.count ?? 0,
      lastExportAt: stat?.last ?? null,
      openFeedbackCount: feedback.get(row.id) ?? 0,
    };
  });
  return { projects, schemaMissing: false };
}

/** Unresolved client comments on videos delivered from each Studio project (existing Video Review). */
async function openFeedbackCounts(
  db: TenantServiceClient,
  exportStats: Map<string, { mediaIds: string[] }>
): Promise<Map<string, number>> {
  const result = new Map<string, number>();
  const mediaToProject = new Map<string, string>();
  for (const [projectId, stat] of exportStats) for (const m of stat.mediaIds) mediaToProject.set(m, projectId);
  if (mediaToProject.size === 0) return result;
  try {
    const { data: versions } = await db
      .from("video_review_versions")
      .select("id, media_asset_id")
      .in("media_asset_id", [...mediaToProject.keys()]);
    const versionRows = (versions ?? []) as Array<{ id: string; media_asset_id: string }>;
    if (versionRows.length === 0) return result;
    const { data: comments } = await db
      .from("video_review_comments")
      .select("version_id, status, parent_comment_id")
      .in("version_id", versionRows.map((v) => v.id))
      .eq("status", "unresolved")
      .is("parent_comment_id", null);
    const versionToMedia = new Map(versionRows.map((v) => [v.id, v.media_asset_id]));
    for (const c of (comments ?? []) as Array<{ version_id: string }>) {
      const mediaId = versionToMedia.get(c.version_id);
      const projectId = mediaId ? mediaToProject.get(mediaId) : undefined;
      if (projectId) result.set(projectId, (result.get(projectId) ?? 0) + 1);
    }
  } catch {
    /* feedback counts are decorative; never fail the list */
  }
  return result;
}

/* ───────────────────────────── Documents ───────────────────────────── */

export interface DecodedDocument {
  json: string;
  bytes: number;
  hash: string;
  durationSeconds: number;
  mediaCount: number;
}

/** Validate a gzipped `{ document, mediaManifest }` payload from the editor. */
export function decodeDocumentPayload(gzip: Buffer): DecodedDocument {
  if (gzip.byteLength === 0) throw new DocumentError("Empty document.", 400);
  if (gzip.byteLength > MAX_DOCUMENT_GZIP_BYTES) throw new DocumentError("This project is too large to save to the cloud.", 413);
  let raw: Buffer;
  try {
    raw = gunzipSync(gzip, { maxOutputLength: MAX_DOCUMENT_JSON_BYTES });
  } catch {
    throw new DocumentError("The project data could not be read (corrupt or too large).", 400);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    throw new DocumentError("The project data is not valid JSON.", 400);
  }
  if (!parsed || typeof parsed !== "object") throw new DocumentError("Invalid project data.", 400);
  const payload = parsed as { document?: unknown; mediaManifest?: unknown; durationSeconds?: unknown };
  const doc = payload.document as { id?: unknown; metadata?: unknown; timeline?: unknown } | undefined;
  if (!doc || typeof doc !== "object" || typeof doc.id !== "string" || typeof doc.metadata !== "object") {
    throw new DocumentError("Invalid project document.", 400);
  }
  const manifest = payload.mediaManifest;
  if (manifest !== undefined && (typeof manifest !== "object" || manifest === null || Array.isArray(manifest))) {
    throw new DocumentError("Invalid media manifest.", 400);
  }
  const duration = Number(payload.durationSeconds);
  return {
    json: raw.toString("utf8"),
    bytes: raw.byteLength,
    hash: createHash("sha256").update(raw).digest("hex"),
    durationSeconds: Number.isFinite(duration) && duration >= 0 ? Math.min(duration, 86_400) : 0,
    mediaCount: manifest ? Object.keys(manifest as object).length : 0,
  };
}

export class DocumentError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function documentPath(businessId: string, projectId: string, revision: number, suffix = ""): string {
  return `${businessId}/${projectId}/r${revision}${suffix}.json.gz`;
}

export interface SaveDocumentResult {
  ok: true;
  revision: number;
  updatedAt: string;
}
export interface SaveConflict {
  ok: false;
  conflict: true;
  currentRevision: number;
}

/**
 * Store a new revision. Writes the object first under a revision-specific path, then
 * advances the row only if its revision still equals `baseRevision` (or `force`). On
 * conflict the orphan object is removed and nothing changes. The previous document is
 * kept as an automatic snapshot every ~15 minutes, otherwise deleted.
 */
export async function saveProjectDocument(
  db: TenantServiceClient,
  row: StudioProjectRow,
  gzip: Buffer,
  decoded: DecodedDocument,
  opts: { baseRevision: number; force: boolean; userId: string }
): Promise<SaveDocumentResult | SaveConflict> {
  if (!opts.force && opts.baseRevision !== row.revision) {
    return { ok: false, conflict: true, currentRevision: row.revision };
  }
  const nextRevision = row.revision + 1;
  // A unique key per attempt: two windows saving the same base revision must never
  // write (or, on losing the race, delete) the same object.
  const path = documentPath(db.businessId, row.id, nextRevision, `-${randomUUID().slice(0, 12)}`);
  const upload = await db.raw.storage
    .from(STUDIO_DOCUMENTS_BUCKET)
    .upload(path, gzip, { contentType: "application/gzip", upsert: false, cacheControl: "0" });
  if (upload.error) throw new Error(`document upload failed: ${upload.error.message}`);

  const now = new Date().toISOString();
  const { data: updated, error } = await db
    .from("studio_projects")
    .update({
      revision: nextRevision,
      document_path: path,
      document_bytes: decoded.bytes,
      duration_seconds: decoded.durationSeconds,
      media_count: decoded.mediaCount,
      updated_at: now,
      updated_by: opts.userId,
    })
    .eq("id", row.id)
    .eq("revision", row.revision)
    .select("revision, updated_at")
    .maybeSingle();
  if (error || !updated) {
    await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).remove([path]).catch(() => undefined);
    if (error) throw new Error(error.message);
    const { row: fresh } = await loadStudioProject(db, row.id);
    return { ok: false, conflict: true, currentRevision: fresh?.revision ?? row.revision };
  }

  // Previous document: keep as an automatic snapshot or delete it.
  if (row.document_path) {
    const keep = await shouldKeepSnapshot(db, row, opts.force);
    if (keep) {
      await db.from("studio_project_versions").insert({
        studio_project_id: row.id,
        revision: row.revision,
        kind: opts.force ? "conflict" : "auto",
        label: opts.force ? "Replaced by a save from another window" : null,
        document_path: row.document_path,
        document_bytes: row.document_bytes,
        duration_seconds: Number(row.duration_seconds) || 0,
        created_by: opts.userId,
      });
      await pruneAutoVersions(db, row.id);
    } else {
      await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).remove([row.document_path]).catch(() => undefined);
    }
  }
  return { ok: true, revision: (updated as { revision: number }).revision, updatedAt: (updated as { updated_at: string }).updated_at };
}

async function shouldKeepSnapshot(db: TenantServiceClient, row: StudioProjectRow, force: boolean): Promise<boolean> {
  if (force) return true;
  const { data } = await db
    .from("studio_project_versions")
    .select("created_at")
    .eq("studio_project_id", row.id)
    .eq("kind", "auto")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const last = data ? Date.parse((data as { created_at: string }).created_at) : null;
  return shouldSnapshot(last, Date.now(), row.revision);
}

async function pruneAutoVersions(db: TenantServiceClient, projectId: string): Promise<void> {
  await pruneVersions(db, projectId, "auto", MAX_AUTO_VERSIONS);
}

async function pruneVersions(db: TenantServiceClient, projectId: string, kind: string, keep: number): Promise<void> {
  const { data } = await db
    .from("studio_project_versions")
    .select("id, document_path")
    .eq("studio_project_id", projectId)
    .eq("kind", kind)
    .order("created_at", { ascending: false })
    .range(keep, keep + 50);
  const stale = (data ?? []) as Array<{ id: string; document_path: string }>;
  if (stale.length === 0) return;
  await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).remove(stale.map((v) => v.document_path)).catch(() => undefined);
  await db.from("studio_project_versions").delete().in("id", stale.map((v) => v.id));
}

/** Download a stored gzip object (document or snapshot). */
export async function downloadDocument(db: TenantServiceClient, path: string): Promise<Buffer | null> {
  if (!path.startsWith(`${db.businessId}/`)) return null;
  const { data, error } = await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).download(path);
  if (error || !data) return null;
  return Buffer.from(await data.arrayBuffer());
}

/** Store a gzip payload as a named / conflict snapshot without touching the current revision. */
export async function storeSnapshot(
  db: TenantServiceClient,
  row: StudioProjectRow,
  gzip: Buffer,
  decoded: DecodedDocument,
  opts: { kind: "named" | "conflict" | "before-restore"; label: string | null; userId: string }
): Promise<StudioVersionRecord> {
  if (opts.kind === "named") {
    const { count } = await db
      .from("studio_project_versions")
      .select("id", { count: "exact", head: true })
      .eq("studio_project_id", row.id)
      .eq("kind", "named");
    if ((count ?? 0) >= MAX_NAMED_VERSIONS) {
      throw new DocumentError(`This project already has ${MAX_NAMED_VERSIONS} checkpoints, the most Studio keeps.`, 409);
    }
  }
  const path = documentPath(db.businessId, row.id, row.revision, `-${opts.kind}-${randomUUID().slice(0, 12)}`);
  const upload = await db.raw.storage
    .from(STUDIO_DOCUMENTS_BUCKET)
    .upload(path, gzip, { contentType: "application/gzip", upsert: false });
  if (upload.error) throw new Error(`snapshot upload failed: ${upload.error.message}`);
  const { data, error } = await db
    .from("studio_project_versions")
    .insert({
      studio_project_id: row.id,
      revision: row.revision,
      kind: opts.kind,
      label: opts.label,
      document_path: path,
      document_bytes: decoded.bytes,
      duration_seconds: decoded.durationSeconds,
      created_by: opts.userId,
    })
    .select("id, revision, kind, label, duration_seconds, document_bytes, created_at")
    .single();
  if (error || !data) {
    await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).remove([path]).catch(() => undefined);
    throw new Error(error?.message ?? "snapshot insert failed");
  }
  // Automatic copies (conflicts, before-restore) are bounded; named checkpoints are capped above.
  if (opts.kind !== "named") await pruneVersions(db, row.id, opts.kind, MAX_SYSTEM_VERSIONS);
  return versionRecord(data as VersionRow, null);
}

interface VersionRow {
  id: string;
  revision: number;
  kind: StudioVersionRecord["kind"];
  label: string | null;
  duration_seconds: number | string | null;
  document_bytes: number | null;
  created_at: string;
  created_by?: string | null;
}

function versionRecord(row: VersionRow, createdByName: string | null): StudioVersionRecord {
  return {
    id: row.id,
    revision: row.revision,
    kind: row.kind,
    label: row.label,
    durationSeconds: row.duration_seconds === null ? null : Number(row.duration_seconds),
    documentBytes: row.document_bytes,
    createdAt: row.created_at,
    createdByName,
  };
}

export async function listVersions(db: TenantServiceClient, projectId: string): Promise<StudioVersionRecord[]> {
  const { data } = await db
    .from("studio_project_versions")
    .select("id, revision, kind, label, duration_seconds, document_bytes, created_at, created_by")
    .eq("studio_project_id", projectId)
    .order("created_at", { ascending: false })
    .limit(100);
  const rows = (data ?? []) as VersionRow[];
  const userIds = [...new Set(rows.map((r) => r.created_by).filter((v): v is string => !!v))];
  const names = new Map<string, string>();
  if (userIds.length) {
    const { data: people } = await db.raw.from("profiles").select("id, full_name, business_id").in("id", userIds);
    for (const p of (people ?? []) as Array<{ id: string; full_name: string | null; business_id: string | null }>) {
      if (p.business_id === db.businessId && p.full_name) names.set(p.id, p.full_name);
    }
  }
  return rows.map((r) => versionRecord(r, r.created_by ? names.get(r.created_by) ?? null : null));
}

/* ───────────────────────────── Exports ───────────────────────────── */

/** Export history. Staff only see the names of ShootPortal projects they can access. */
export async function listExports(
  db: TenantServiceClient,
  projectId: string,
  visibleProjects: "all" | string[] = "all"
): Promise<StudioExportRecord[]> {
  const { data } = await db
    .from("studio_exports")
    .select("id, destination, visibility, project_id, media_asset_id, variant_label, file_name, file_size, width, height, duration_seconds, status, created_at, project_revision")
    .eq("studio_project_id", projectId)
    .order("created_at", { ascending: false })
    .limit(200);
  const rows = (data ?? []) as Array<{
    id: string;
    destination: StudioExportRecord["destination"];
    visibility: StudioExportRecord["visibility"];
    project_id: string | null;
    media_asset_id: string | null;
    variant_label: string | null;
    file_name: string | null;
    file_size: number | null;
    width: number | null;
    height: number | null;
    duration_seconds: number | string | null;
    status: StudioExportRecord["status"];
    created_at: string;
    project_revision: number | null;
  }>;
  const projectIds = [...new Set(rows.map((r) => r.project_id).filter((v): v is string => !!v))];
  const names = new Map<string, string>();
  if (projectIds.length) {
    const { data: projects } = await db.from("projects").select("id, project_name").in("id", projectIds);
    for (const p of (projects ?? []) as Array<{ id: string; project_name: string | null }>) names.set(p.id, p.project_name ?? "Project");
  }
  return rows.map((r) => ({
    id: r.id,
    destination: r.destination,
    visibility: r.visibility,
    projectId: r.project_id,
    projectName: r.project_id
      ? visibleProjects === "all" || visibleProjects.includes(r.project_id)
        ? names.get(r.project_id) ?? null
        : "Another project"
      : null,
    mediaAssetId: r.media_asset_id,
    variantLabel: r.variant_label,
    fileName: r.file_name,
    fileSize: r.file_size,
    width: r.width,
    height: r.height,
    durationSeconds: r.duration_seconds === null ? null : Number(r.duration_seconds),
    status: r.status,
    createdAt: r.created_at,
    projectRevision: r.project_revision,
  }));
}

/* ───────────────────── Review page → Studio links ───────────────────── */

export interface StudioReviewLink {
  studioProjectId: string;
  /** Export of the main timeline: a review timestamp maps to the same editor time. */
  mappable: boolean;
}

/**
 * For a video review: which versions were exported from Studio, so admins can
 * jump from a client's timestamped comment to that moment in the editor.
 * Returns {} when Studio is off for the business or its tables are not there yet.
 */
export async function studioLinksForMediaAssets(
  db: TenantServiceClient,
  mediaAssetIds: string[],
): Promise<Record<string, StudioReviewLink>> {
  const ids = [...new Set(mediaAssetIds.filter(Boolean))].slice(0, 200);
  if (ids.length === 0) return {};
  const { data, error } = await db
    .from("studio_exports")
    .select("media_asset_id, studio_project_id, variant_label, settings, studio_projects!inner(deleted_at)")
    .in("media_asset_id", ids)
    .eq("status", "completed")
    .is("studio_projects.deleted_at", null);
  if (error || !data) return {};
  const out: Record<string, StudioReviewLink> = {};
  for (const row of data as Array<{ media_asset_id: string | null; studio_project_id: string; variant_label: string | null; settings: Record<string, unknown> | null }>) {
    if (!row.media_asset_id) continue;
    const mappable = row.settings?.timelineMappable === true || (!row.variant_label && row.settings?.timelineMappable !== false);
    out[row.media_asset_id] = { studioProjectId: row.studio_project_id, mappable };
  }
  return out;
}
