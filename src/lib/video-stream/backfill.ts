import type { SupabaseClient } from "@supabase/supabase-js";
import { createServiceClient } from "@/lib/supabase/server";
import { buildPosterStoragePath } from "@/lib/media-upload";
import { getVideoStreamProvider } from "@/lib/video-stream/provider";
import { INGEST_SOURCE_URL_TTL_SECONDS, STREAM_MAX_HEIGHT } from "@/lib/video-stream/config";
import { isStreamColumnMissing } from "@/lib/video-stream/server";

/**
 * Server-side backfill of EXISTING videos into the streaming provider (item 16, phase 3).
 *
 * Runs from /api/cron/video-streaming-backfill a few videos at a time so the Micro DB and the
 * provider see a gentle trickle. Each run:
 *   1. saves a 1920px poster for videos already ready at the provider that still have none
 *      (the "ready" webhook does this too; this catches any it missed), then
 *   2. sends up to `sendLimit` never-sent videos, in this order:
 *        a. videos shown on a business website (published portfolio entries + homepage hero video)
 *        b. client-visible project videos (visibility != admin, project Videos section shown)
 * Skips anything already sent (stream_status not null). Every send is claimed with a conditional
 * update, so it can't race the upload/playback ingest paths. Once nothing is left a run is a few
 * cheap reads.
 *
 * Same selection rules as scripts/backfill-video-streaming.ts (which needs the Mux keys locally).
 */

const BUCKET = "project-media";
const COLS = "id, business_id, project_id, file_path, visibility, stream_status";

type Row = {
  id: string;
  business_id: string;
  project_id: string | null;
  file_path: string;
  visibility: string | null;
  stream_status: string | null;
};

export type BackfillResult = {
  enabled: boolean;
  postersSaved: number;
  sent: number;
  failed: number;
  remainingWebsite: number;
  remainingClientVisible: number;
  dryRun: boolean;
};

/** Media ids shown on business websites: published portfolio entries + the homepage hero video. */
async function websiteMediaIds(db: SupabaseClient): Promise<string[]> {
  const ids = new Set<string>();
  const pageSize = 100;
  for (let from = 0; from < 5000; from += pageSize) {
    const { data, error } = await db
      .from("business_settings")
      .select("portfolio:settings->portfolio, hero:settings->website->heroVideoMedia")
      .range(from, from + pageSize - 1);
    if (error) throw new Error(`business_settings: ${error.message}`);
    for (const r of (data ?? []) as {
      portfolio?: { entries?: { mediaIds?: string[] }[] } | null;
      hero?: { id?: string; source?: string } | null;
    }[]) {
      for (const e of r.portfolio?.entries ?? []) for (const id of e.mediaIds ?? []) ids.add(id);
      if (r.hero?.id && r.hero.source !== "youtube") ids.add(r.hero.id);
    }
    if (!data || data.length < pageSize) break;
  }
  return [...ids];
}

async function websiteVideos(db: SupabaseClient, ids: string[]): Promise<Row[]> {
  const out: Row[] = [];
  for (let i = 0; i < ids.length; i += 100) {
    const { data, error } = await db
      .from("media_assets")
      .select(COLS)
      .in("id", ids.slice(i, i + 100))
      .eq("media_type", "video")
      .eq("media_source", "upload")
      .is("stream_status", null);
    if (error) throw error;
    out.push(...((data ?? []) as Row[]));
  }
  return out;
}

async function clientVisibleVideos(db: SupabaseClient, exclude: Set<string>): Promise<Row[]> {
  const { data, error } = await db
    .from("media_assets")
    .select(COLS)
    .eq("media_type", "video")
    .eq("media_source", "upload")
    .is("stream_status", null)
    .neq("visibility", "admin")
    .not("project_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  const rows = ((data ?? []) as Row[]).filter((r) => !exclude.has(r.id));
  const projectIds = [...new Set(rows.map((r) => r.project_id as string))];
  const shown = new Set<string>();
  for (let i = 0; i < projectIds.length; i += 100) {
    const { data: projects, error: pErr } = await db
      .from("projects")
      .select("id, client_section_videos, deleted_at")
      .in("id", projectIds.slice(i, i + 100));
    if (pErr) throw pErr;
    for (const p of (projects ?? []) as { id: string; client_section_videos: boolean | null; deleted_at: string | null }[]) {
      if (p.client_section_videos !== false && !p.deleted_at) shown.add(p.id);
    }
  }
  return rows.filter((r) => shown.has(r.project_id as string));
}

export async function runVideoStreamingBackfill(opts: { sendLimit: number; posterLimit: number; dryRun: boolean }): Promise<BackfillResult> {
  const result: BackfillResult = {
    enabled: false,
    postersSaved: 0,
    sent: 0,
    failed: 0,
    remainingWebsite: 0,
    remainingClientVisible: 0,
    dryRun: opts.dryRun,
  };
  const provider = await getVideoStreamProvider();
  if (!provider) return result;
  result.enabled = true;
  const db = (await createServiceClient()) as unknown as SupabaseClient;

  // 1. Posters for ready videos that still have none.
  const { data: needPoster, error: posterErr } = await db
    .from("media_assets")
    .select("id, file_path, stream_playback_id")
    .eq("media_type", "video")
    .eq("stream_status", "ready")
    .is("poster_path", null)
    .not("stream_playback_id", "is", null)
    .limit(opts.posterLimit);
  if (posterErr) {
    if (isStreamColumnMissing(posterErr)) return { ...result, enabled: false };
    throw posterErr;
  }
  for (const r of (needPoster ?? []) as { id: string; file_path: string; stream_playback_id: string }[]) {
    if (opts.dryRun) continue;
    try {
      const res = await fetch(provider.thumbnailUrl(r.stream_playback_id, { timeSeconds: 2, width: 1920 }));
      if (!res.ok) continue;
      const posterPath = buildPosterStoragePath(r.file_path, "webp");
      const up = await db.storage
        .from(BUCKET)
        .upload(posterPath, Buffer.from(await res.arrayBuffer()), { contentType: "image/webp", upsert: true });
      if (up.error) continue;
      await db.from("media_assets").update({ poster_path: posterPath }).eq("id", r.id).is("poster_path", null);
      result.postersSaved += 1;
    } catch (e) {
      console.warn("[video-backfill] poster failed", { mediaId: r.id, error: e instanceof Error ? e.message : String(e) });
    }
  }

  // 2. Never-sent videos: website first, then client portals.
  const website = await websiteVideos(db, await websiteMediaIds(db));
  const clientVisible = await clientVisibleVideos(db, new Set(website.map((r) => r.id)));
  result.remainingWebsite = website.length;
  result.remainingClientVisible = clientVisible.length;
  const queue = [...website, ...clientVisible].slice(0, opts.sendLimit);
  if (opts.dryRun) return result;

  for (const r of queue) {
    const { data: claimed, error: claimErr } = await db
      .from("media_assets")
      .update({ stream_status: "pending", stream_provider: provider.id, stream_requested_at: new Date().toISOString() })
      .eq("id", r.id)
      .is("stream_status", null)
      .select("id");
    if (claimErr) throw claimErr;
    if (!claimed?.length) continue;
    try {
      const { data: signed, error: signErr } = await db.storage.from(BUCKET).createSignedUrl(r.file_path, INGEST_SOURCE_URL_TTL_SECONDS);
      if (signErr || !signed?.signedUrl) throw new Error(`sign failed: ${signErr?.message ?? "no url"}`);
      const created = await provider.createAssetFromUrl({ sourceUrl: signed.signedUrl, mediaId: r.id });
      await db
        .from("media_assets")
        .update({ stream_asset_id: created.assetId, stream_playback_id: created.playbackId, stream_max_height: STREAM_MAX_HEIGHT })
        .eq("id", r.id);
      result.sent += 1;
    } catch (e) {
      await db.from("media_assets").update({ stream_status: "errored" }).eq("id", r.id);
      result.failed += 1;
      console.warn("[video-backfill] send failed", { mediaId: r.id, error: e instanceof Error ? e.message : String(e) });
    }
  }
  result.remainingWebsite = Math.max(0, result.remainingWebsite - queue.filter((q) => website.includes(q)).length);
  result.remainingClientVisible = Math.max(0, website.length + clientVisible.length - queue.length - result.remainingWebsite);
  return result;
}
