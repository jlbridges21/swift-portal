/**
 * Fast video playback: database + provider glue (server only).
 *
 * Everything here is a no-op when streaming is off (flag off or Mux keys missing) and degrades to
 * "original file only" when migration v157 has not been applied (pattern from video-poster.ts).
 *
 * Which videos are sent to the provider (cost guardrail, Phase 4):
 *   an uploaded video that a client or the public can actually watch, i.e.
 *     - in a project, visibility not "admin", and the project's Videos section shown to clients
 *       (this also covers every published portfolio / listing-site video, which must meet the same
 *       rules), or
 *     - the business website hero video.
 *   Library-only uploads and admin-only videos are never sent.
 * When: right after upload finalize (if already eligible), and lazily the first time an eligible
 * video is played through a public route or the client portal (covers videos made visible or
 * published later). A conditional update claims the row first, so each video is sent at most once.
 */
import { after } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import type { TenantServiceClient } from "@/lib/supabase/tenant-service";
import { isClientVisibleMedia } from "@/lib/client-media";
import { mediaSectionsFromProject } from "@/lib/project-media-sections";
import { INGEST_SOURCE_URL_TTL_SECONDS, isVideoStreamingEnabled, STREAM_MAX_HEIGHT } from "@/lib/video-stream/config";
import { getVideoStreamProvider } from "@/lib/video-stream/provider";
import { getPlayableVideo, isStreamReady, toStreamSources, type StreamColumns, type StreamSources } from "@/lib/video-stream/playable";

const BUCKET = "project-media";

export const STREAM_COLUMNS =
  "stream_provider, stream_asset_id, stream_playback_id, stream_status, stream_max_height, source_height, stream_duration_seconds";

type PgLikeError = { code?: string | null; message?: string | null } | null | undefined;

/** Undefined column / schema-cache miss for any v157 column. */
export function isStreamColumnMissing(error: PgLikeError): boolean {
  if (!error) return false;
  const message = error.message ?? "";
  if (!/stream_|source_height/i.test(message)) return false;
  return error.code === "42703" || error.code === "PGRST204" || /does not exist|schema cache|could not find/i.test(message);
}

const RECHECK_MS = 5 * 60_000;
let missingUntil = 0;
function noteMissing() {
  missingUntil = Date.now() + RECHECK_MS;
}
function knownMissing() {
  return Date.now() < missingUntil;
}

export type StreamRow = StreamColumns & { id: string };

/** v157 fields for these media ids (empty map when streaming is off or the migration is missing). */
export async function loadStreamFields(db: TenantServiceClient, ids: string[]): Promise<Map<string, StreamRow>> {
  const out = new Map<string, StreamRow>();
  if (!ids.length || !isVideoStreamingEnabled() || knownMissing()) return out;
  const { data, error } = await db.from("media_assets").select(`id, ${STREAM_COLUMNS}`).in("id", ids.slice(0, 200));
  if (error) {
    if (isStreamColumnMissing(error)) noteMissing();
    else console.warn("[video-stream] stream fields read failed", error.message);
    return out;
  }
  for (const row of (data ?? []) as unknown as StreamRow[]) out.set(row.id, row);
  return out;
}

/** Copy v157 fields onto video rows in place (one query; no-op when off). */
export async function attachStreamFields<T extends { id: string; media_type: string }>(db: TenantServiceClient, rows: T[]): Promise<T[]> {
  const videos = rows.filter((r) => r.media_type === "video");
  if (!videos.length || !isVideoStreamingEnabled()) return rows;
  const fields = await loadStreamFields(db, videos.map((r) => r.id));
  for (const r of videos) {
    const f = fields.get(r.id);
    if (f) Object.assign(r, f);
  }
  return rows;
}

/** `{ hls, mp4, sourceHeight }` pointing at our own playback route (`?f=hls|mp4`), or null. */
export function routeStreamSources(row: StreamColumns & { height?: number | null; width?: number | null }, routeUrl: string): StreamSources | null {
  if (!isVideoStreamingEnabled()) return null;
  const sep = routeUrl.includes("?") ? "&" : "?";
  return toStreamSources(
    getPlayableVideo(row, {
      originalUrl: routeUrl,
      stream: () => ({ hls: `${routeUrl}${sep}f=hls`, mp4: `${routeUrl}${sep}f=mp4` }),
    })
  );
}

/** Same, with tokenized provider URLs (JSON endpoints that already authorized the viewer). */
export async function directStreamSources(row: StreamColumns & { height?: number | null; width?: number | null }, originalUrl: string): Promise<StreamSources | null> {
  if (!isStreamReady(row)) return null;
  const provider = await getVideoStreamProvider();
  if (!provider) return null;
  return toStreamSources(getPlayableVideo(row, { originalUrl, stream: (id) => provider.playbackUrls(id) }));
}

/** Requested stream format on a playback route: `?f=hls` / `?f=mp4`; null = the original. */
export function requestedStreamFormat(request: Request): "hls" | "mp4" | null {
  const f = new URL(request.url).searchParams.get("f");
  return f === "hls" || f === "mp4" ? f : null;
}

/**
 * Playback route answer for `?f=hls|mp4`: 302 to a tokenized provider URL when the copy is ready,
 * else 404 (the player then falls back to the original). Access was checked by the caller.
 */
export async function streamRedirect(db: TenantServiceClient, mediaId: string, format: "hls" | "mp4"): Promise<Response> {
  const notFound = () => Response.json({ error: "Not found." }, { status: 404 });
  const provider = await getVideoStreamProvider();
  if (!provider) return notFound();
  const row = (await loadStreamFields(db, [mediaId])).get(mediaId);
  if (!row || !isStreamReady(row)) return notFound();
  const urls = provider.playbackUrls(row.stream_playback_id as string);
  return new Response(null, {
    status: 302,
    headers: {
      Location: format === "hls" ? urls.hls : urls.mp4,
      // Tokens last hours; keep browser reuse well inside that.
      "Cache-Control": "private, max-age=1500",
      "Referrer-Policy": "no-referrer",
    },
  });
}

export type IngestCandidate = {
  id: string;
  media_type: string;
  media_source: string | null;
  file_path: string | null;
  file_size?: number | null;
  project_id?: string | null;
  visibility?: string | null;
} & StreamColumns;

type ProjectSections = Parameters<typeof mediaSectionsFromProject>[0];

/** Phase 4 rule (see header). `publicSurface`: hero video / already-authorized public route. */
export function isStreamEligible(
  asset: IngestCandidate,
  opts: { project?: ProjectSections; publicSurface?: boolean }
): boolean {
  if (asset.media_type !== "video" || asset.media_source !== "upload" || !asset.file_path) return false;
  if (opts.publicSurface) return true;
  if (!asset.project_id) return false;
  if (!isClientVisibleMedia({ visibility: (asset.visibility ?? null) as never })) return false;
  return mediaSectionsFromProject(opts.project ?? null).videos;
}

/**
 * Send one video to the provider if it has never been sent. Safe to call often: returns quickly
 * when off, already sent, or ineligible. Never throws.
 */
export async function ensureVideoStreamIngest(
  db: TenantServiceClient,
  asset: IngestCandidate,
  opts: { project?: ProjectSections; publicSurface?: boolean } = {}
): Promise<"off" | "skipped" | "requested" | "failed"> {
  try {
    const provider = await getVideoStreamProvider();
    if (!provider) return "off";
    if (asset.stream_status !== undefined && asset.stream_status !== null) return "skipped";
    if (!isStreamEligible(asset, opts)) return "skipped";
    if (knownMissing()) return "skipped";

    // Claim: only one request ever wins (stream_status null → pending).
    const { data: claimed, error: claimErr } = await db
      .from("media_assets")
      .update({ stream_status: "pending", stream_provider: provider.id, stream_requested_at: new Date().toISOString() })
      .eq("id", asset.id)
      .is("stream_status", null)
      .select("id");
    if (claimErr) {
      if (isStreamColumnMissing(claimErr)) noteMissing();
      else console.warn("[video-stream] claim failed", claimErr.message);
      return "skipped";
    }
    if (!claimed?.length) return "skipped";

    const { data: signed, error: signErr } = await db.raw.storage
      .from(BUCKET)
      .createSignedUrl(asset.file_path as string, INGEST_SOURCE_URL_TTL_SECONDS);
    if (signErr || !signed?.signedUrl) throw new Error(`sign failed: ${signErr?.message ?? "no url"}`);

    try {
      const created = await provider.createAssetFromUrl({ sourceUrl: signed.signedUrl, mediaId: asset.id });
      await db
        .from("media_assets")
        .update({ stream_asset_id: created.assetId, stream_playback_id: created.playbackId, stream_max_height: STREAM_MAX_HEIGHT })
        .eq("id", asset.id);
      return "requested";
    } catch (e) {
      await db.from("media_assets").update({ stream_status: "errored" }).eq("id", asset.id);
      throw e;
    }
  } catch (e) {
    console.warn("[video-stream] ingest failed", { mediaId: asset.id, error: e instanceof Error ? e.message : String(e) });
    return "failed";
  }
}

/** Fire-and-forget ingest after the response is sent (no-op when off or already sent). */
export function scheduleVideoStreamIngest(
  db: TenantServiceClient,
  asset: IngestCandidate,
  opts: { project?: ProjectSections; publicSurface?: boolean } = {}
): void {
  if (!isVideoStreamingEnabled()) return;
  // null = never sent. undefined = the row was read without v157 columns (or before the migration).
  if (asset.stream_status !== null) return;
  if (!isStreamEligible(asset, opts)) return;
  try {
    after(() => ensureVideoStreamIngest(db, asset, opts));
  } catch {
    // Outside a request scope (scripts): run inline, unawaited.
    void ensureVideoStreamIngest(db, asset, opts);
  }
}

/**
 * Lazy ingest from a playback route whose row came from a select without v157 columns
 * (portfolio/listing/hero): read the status first, then schedule.
 */
export function scheduleIngestForPlayback(db: TenantServiceClient, asset: IngestCandidate, opts: { project?: ProjectSections; publicSurface?: boolean }): void {
  if (!isVideoStreamingEnabled() || knownMissing()) return;
  if (asset.media_type !== "video" || asset.media_source !== "upload") return;
  // Row already carries the v157 fields (loadEligibleMedia attached them): no extra read.
  if ("stream_status" in asset) {
    scheduleVideoStreamIngest(db, asset, opts);
    return;
  }
  const run = async () => {
    const row = (await loadStreamFields(db, [asset.id])).get(asset.id);
    if (!row || row.stream_status) return;
    await ensureVideoStreamIngest(db, { ...asset, ...row }, opts);
  };
  try {
    after(run);
  } catch {
    void run();
  }
}

/** Remove provider copies of media rows that are being permanently deleted. Best effort, never throws. */
export async function deleteProviderAssets(rows: Array<{ stream_asset_id?: string | null } | null | undefined>): Promise<void> {
  const ids = [...new Set(rows.map((r) => r?.stream_asset_id).filter((v): v is string => Boolean(v)))];
  if (!ids.length) return;
  const provider = await getVideoStreamProvider();
  if (!provider) {
    // Keys removed after videos were sent: the copies stay at the provider. Log so it can be cleaned up.
    console.warn("[video-stream] provider copies not deleted (streaming is off)", { count: ids.length });
    return;
  }
  for (const id of ids) {
    try {
      await provider.deleteAsset(id);
    } catch (e) {
      console.warn("[video-stream] provider delete failed", { assetId: id, error: e instanceof Error ? e.message : String(e) });
    }
  }
}

/** Provider asset ids of a project's videos (read before a project delete removes the rows). */
export async function projectStreamAssetIds(db: TenantServiceClient, projectId: string): Promise<Array<{ stream_asset_id: string }>> {
  if (!isVideoStreamingEnabled() || knownMissing()) return [];
  const { data, error } = await db
    .from("media_assets")
    .select("stream_asset_id")
    .eq("project_id", projectId)
    .not("stream_asset_id", "is", null);
  if (error) {
    if (isStreamColumnMissing(error)) noteMissing();
    return [];
  }
  return (data ?? []) as Array<{ stream_asset_id: string }>;
}

/** Platform-wide totals for /platform (super admin). Null when off or not migrated. */
export async function loadStreamingUsage(): Promise<{
  ready: number;
  pending: number;
  errored: number;
  storedMinutes: number;
  deliveredMinutes30d: number | null;
} | null> {
  const provider = await getVideoStreamProvider();
  if (!provider) return null;
  const raw = await createServiceClient();
  const { data, error } = await raw
    .from("media_assets")
    .select("stream_status, stream_duration_seconds")
    .not("stream_status", "is", null)
    .limit(10000);
  if (error) return null;
  let ready = 0;
  let pending = 0;
  let errored = 0;
  let seconds = 0;
  for (const r of (data ?? []) as { stream_status: string; stream_duration_seconds: number | string | null }[]) {
    if (r.stream_status === "ready") {
      ready += 1;
      seconds += Number(r.stream_duration_seconds) || 0;
    } else if (r.stream_status === "pending") pending += 1;
    else if (r.stream_status === "errored") errored += 1;
  }
  let deliveredMinutes30d: number | null = null;
  try {
    const now = Math.floor(Date.now() / 1000);
    const delivered = await provider.deliveredSeconds(now - 30 * 86400, now);
    deliveredMinutes30d = delivered == null ? null : delivered / 60;
  } catch (e) {
    console.warn("[video-stream] delivery usage read failed", e instanceof Error ? e.message : String(e));
  }
  return { ready, pending, errored, storedMinutes: seconds / 60, deliveredMinutes30d };
}
