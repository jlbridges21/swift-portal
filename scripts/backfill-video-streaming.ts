/**
 * Phase 3 (item 16): send existing videos to the video provider (Mux) so they play fast, and give
 * them sharp posters (the /api/webhooks/video "ready" handler saves a 1920px poster for every video
 * that has none, which fixes the grainy thumbnails on videos uploaded before Batch 1).
 *
 * DRY RUN IS THE DEFAULT: it only lists what would be sent. Nothing is written without --apply.
 *
 * Order (cost guardrail: only videos a client or the public can watch):
 *   1. published portfolio videos (business_settings.settings.portfolio entries)
 *   2. client-visible project videos (visibility != admin, project Videos section shown, not deleted)
 * Skips anything already sent (stream_status not null). Each send is claimed with a conditional
 * update first, so a concurrent upload/playback ingest can't double-send.
 *
 * Pacing: --limit (default 10, max 200) videos per run, --batch (default 5) per batch, --pause-ms
 * (default 10000) between videos, --batch-pause-ms (default 60000) between batches. Mux downloads
 * the file itself from a 12-hour signed URL, so this script moves no video bytes.
 *
 * --posters-only: for videos already ready at the provider but still without poster_path, save the
 * provider's 1920px frame (2 s in) as the poster. Same dry-run/apply rules.
 *
 * Usage:
 *   npx tsx scripts/backfill-video-streaming.ts                                  # dry run, all businesses
 *   npx tsx scripts/backfill-video-streaming.ts --slug=elevated-exposures-llc    # dry run, one business
 *   npx tsx scripts/backfill-video-streaming.ts --slug=... --limit=5 --apply     # send 5
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (.env.local = LIVE data), migration
 * v157, and for --apply the Mux env vars (MUX_TOKEN_ID, MUX_TOKEN_SECRET, MUX_SIGNING_KEY_ID,
 * MUX_SIGNING_KEY_PRIVATE). The webhook must be live (MUX_WEBHOOK_SECRET in production) before
 * sending, or videos stay "pending".
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { createMuxProvider } from "../src/lib/video-stream/mux";
import { INGEST_SOURCE_URL_TTL_SECONDS, STREAM_MAX_HEIGHT } from "../src/lib/video-stream/config";
import { buildPosterStoragePath } from "../src/lib/media-upload";

const BUCKET = "project-media";

function loadEnv() {
  const env: Record<string, string> = {};
  try {
    for (const line of readFileSync(join(process.cwd(), ".env.local"), "utf8").split("\n")) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* ignore */
  }
  return env;
}
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const flag = (name: string) => process.argv.includes(`--${name}`);
const num = (name: string, def: number, min: number, max: number) => Math.min(Math.max(Number(arg(name) ?? def) || def, min), max);
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Row = {
  id: string;
  business_id: string;
  project_id: string | null;
  file_path: string;
  visibility: string | null;
  stream_status: string | null;
  stream_playback_id?: string | null;
  poster_path?: string | null;
};

const COLS = "id, business_id, project_id, file_path, visibility, stream_status, stream_playback_id";

async function portfolioIds(db: SupabaseClient, businessId: string | null): Promise<string[]> {
  const ids = new Set<string>();
  const pageSize = 50;
  for (let from = 0; from < 2000; from += pageSize) {
    let q = db.from("business_settings").select("business_id, portfolio:settings->portfolio").range(from, from + pageSize - 1);
    if (businessId) q = q.eq("business_id", businessId);
    const { data, error } = await q;
    if (error) throw new Error(`business_settings: ${error.message}`);
    for (const r of (data ?? []) as { portfolio?: { entries?: { mediaIds?: string[] }[] } | null }[]) {
      for (const e of r.portfolio?.entries ?? []) for (const id of e.mediaIds ?? []) ids.add(id);
    }
    if (!data || data.length < pageSize || businessId) break;
    await sleep(500);
  }
  return [...ids];
}

async function portfolioVideos(db: SupabaseClient, ids: string[], limit: number): Promise<Row[]> {
  const out: Row[] = [];
  for (let i = 0; i < ids.length && out.length < limit; i += 100) {
    const { data, error } = await db
      .from("media_assets")
      .select(COLS)
      .in("id", ids.slice(i, i + 100))
      .eq("media_type", "video")
      .eq("media_source", "upload")
      .is("stream_status", null);
    if (error) throw new Error(`media_assets: ${error.message}`);
    out.push(...((data ?? []) as Row[]));
  }
  return out.slice(0, limit);
}

async function clientVisibleVideos(db: SupabaseClient, businessId: string | null, limit: number, exclude: Set<string>): Promise<Row[]> {
  let q = db
    .from("media_assets")
    .select(COLS)
    .eq("media_type", "video")
    .eq("media_source", "upload")
    .is("stream_status", null)
    .neq("visibility", "admin")
    .not("project_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(Math.min(limit * 2, 400));
  if (businessId) q = q.eq("business_id", businessId);
  const { data, error } = await q;
  if (error) throw new Error(`media_assets: ${error.message}`);
  const rows = ((data ?? []) as Row[]).filter((r) => !exclude.has(r.id));
  const projectIds = [...new Set(rows.map((r) => r.project_id as string))];
  const shown = new Set<string>();
  for (let i = 0; i < projectIds.length; i += 100) {
    const { data: projects } = await db
      .from("projects")
      .select("id, client_section_videos, deleted_at")
      .in("id", projectIds.slice(i, i + 100));
    for (const p of (projects ?? []) as { id: string; client_section_videos: boolean | null; deleted_at: string | null }[]) {
      if (p.client_section_videos !== false && !p.deleted_at) shown.add(p.id);
    }
  }
  return rows.filter((r) => shown.has(r.project_id as string)).slice(0, limit);
}

async function main() {
  const env = { ...loadEnv(), ...process.env };
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  const apply = flag("apply");
  const postersOnly = flag("posters-only");
  const limit = num("limit", 10, 1, 200);
  const batch = num("batch", 5, 1, 20);
  const pauseMs = num("pause-ms", 10_000, 2_000, 600_000);
  const batchPauseMs = num("batch-pause-ms", 60_000, 10_000, 3_600_000);
  console.log(`Target Supabase project: ${new URL(url).hostname.split(".")[0]}`);
  console.log(`Mode: ${apply ? "APPLY" : "DRY RUN (read-only)"}${postersOnly ? " posters-only" : ""}  limit=${limit} batch=${batch}`);

  const muxReady = env.MUX_TOKEN_ID && env.MUX_TOKEN_SECRET && env.MUX_SIGNING_KEY_ID && env.MUX_SIGNING_KEY_PRIVATE;
  if (apply && !muxReady) throw new Error("--apply needs MUX_TOKEN_ID, MUX_TOKEN_SECRET, MUX_SIGNING_KEY_ID, MUX_SIGNING_KEY_PRIVATE.");
  const provider = muxReady
    ? createMuxProvider({
        provider: "mux",
        tokenId: env.MUX_TOKEN_ID as string,
        tokenSecret: env.MUX_TOKEN_SECRET as string,
        signingKeyId: env.MUX_SIGNING_KEY_ID as string,
        signingKeyPrivate: env.MUX_SIGNING_KEY_PRIVATE as string,
        webhookSecret: null,
      })
    : null;

  const db = createClient(url, key, { auth: { persistSession: false } });
  let businessId = arg("business-id") ?? null;
  const slug = arg("slug");
  if (!businessId && slug) {
    const { data } = await db.from("businesses").select("id, name").eq("slug", slug).maybeSingle();
    if (!data) throw new Error("Business not found.");
    businessId = data.id as string;
    console.log(`Business: ${data.name}`);
  }

  if (postersOnly) {
    let q = db
      .from("media_assets")
      .select("id, business_id, file_path, stream_playback_id, poster_path")
      .eq("media_type", "video")
      .eq("stream_status", "ready")
      .is("poster_path", null)
      .limit(limit);
    if (businessId) q = q.eq("business_id", businessId);
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    const rows = (data ?? []) as Row[];
    console.log(`Ready videos without a poster: ${rows.length}`);
    for (const r of rows) {
      if (!apply || !provider || !r.stream_playback_id) {
        console.log(`- ${r.id} would save poster`);
        continue;
      }
      const res = await fetch(provider.thumbnailUrl(r.stream_playback_id, { timeSeconds: 2, width: 1920 }));
      if (!res.ok) {
        console.log(`- ${r.id} thumbnail ${res.status}`);
        continue;
      }
      const posterPath = buildPosterStoragePath(r.file_path, "webp");
      const up = await db.storage.from(BUCKET).upload(posterPath, Buffer.from(await res.arrayBuffer()), { contentType: "image/webp", upsert: true });
      if (up.error) {
        console.log(`- ${r.id} upload failed: ${up.error.message}`);
        continue;
      }
      await db.from("media_assets").update({ poster_path: posterPath }).eq("id", r.id).eq("business_id", r.business_id);
      console.log(`- ${r.id} poster saved`);
      await sleep(Math.min(pauseMs, 5000));
    }
    return;
  }

  const pIds = await portfolioIds(db, businessId);
  const portfolio = await portfolioVideos(db, pIds, limit);
  const rest = portfolio.length < limit ? await clientVisibleVideos(db, businessId, limit - portfolio.length, new Set(portfolio.map((r) => r.id))) : [];
  const queue = [...portfolio.map((r) => ({ r, why: "portfolio" })), ...rest.map((r) => ({ r, why: "client-visible" }))];
  console.log(`Queue: ${portfolio.length} portfolio + ${rest.length} client-visible`);

  let sent = 0;
  for (let i = 0; i < queue.length; i++) {
    const { r, why } = queue[i]!;
    if (!apply || !provider) {
      console.log(`- ${r.id} (${why}) would send`);
      continue;
    }
    const { data: claimed, error: claimErr } = await db
      .from("media_assets")
      .update({ stream_status: "pending", stream_provider: provider.id, stream_requested_at: new Date().toISOString() })
      .eq("id", r.id)
      .eq("business_id", r.business_id)
      .is("stream_status", null)
      .select("id");
    if (claimErr) throw new Error(`claim: ${claimErr.message}`);
    if (!claimed?.length) {
      console.log(`- ${r.id} already sent elsewhere, skipped`);
      continue;
    }
    try {
      const { data: signed } = await db.storage.from(BUCKET).createSignedUrl(r.file_path, INGEST_SOURCE_URL_TTL_SECONDS);
      if (!signed?.signedUrl) throw new Error("could not sign");
      const created = await provider.createAssetFromUrl({ sourceUrl: signed.signedUrl, mediaId: r.id });
      await db
        .from("media_assets")
        .update({ stream_asset_id: created.assetId, stream_playback_id: created.playbackId, stream_max_height: STREAM_MAX_HEIGHT })
        .eq("id", r.id)
        .eq("business_id", r.business_id);
      sent += 1;
      console.log(`- ${r.id} (${why}) sent → ${created.assetId}`);
    } catch (e) {
      await db.from("media_assets").update({ stream_status: "errored" }).eq("id", r.id).eq("business_id", r.business_id);
      console.log(`- ${r.id} FAILED: ${e instanceof Error ? e.message : String(e)}`);
    }
    const endOfBatch = (i + 1) % batch === 0;
    await sleep(endOfBatch ? batchPauseMs : pauseMs);
  }
  console.log(apply ? `Sent ${sent}. Posters arrive with the "ready" webhooks.` : "Dry run only. Add --apply to send.");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
