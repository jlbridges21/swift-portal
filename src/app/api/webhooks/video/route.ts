import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { buildPosterStoragePath } from "@/lib/media-upload";
import { getVideoStreamProvider } from "@/lib/video-stream/provider";
import { videoStreamingConfig, STREAM_MAX_HEIGHT } from "@/lib/video-stream/config";
import { isStreamColumnMissing } from "@/lib/video-stream/server";
import { isPosterPathColumnMissing } from "@/lib/video-poster";

export const dynamic = "force-dynamic";

const BUCKET = "project-media";
/** Poster frame: about 2 s in (past most fade-ins), full HD wide. */
const POSTER_TIME_SECONDS = 2;
const POSTER_WIDTH = 1920;

type Row = {
  id: string;
  business_id: string;
  file_path: string | null;
  poster_path?: string | null;
  stream_asset_id: string | null;
};

/**
 * Video provider webhook (Mux). Verifies the signature (HMAC-SHA256, 5-minute timestamp
 * tolerance), then:
 *   video.asset.ready    → stream_status ready, playback id, source_height (short edge of the
 *                          original), duration, and a 1920px poster when the video has none yet
 *   video.asset.errored  → stream_status errored (players keep using the original file)
 * Anything else is acknowledged and ignored. Returns 404 while streaming is switched off.
 */
export async function POST(request: Request) {
  const provider = await getVideoStreamProvider();
  if (!provider) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (!videoStreamingConfig()?.webhookSecret) {
    console.error("[webhooks/video] MUX_WEBHOOK_SECRET is not set");
    return NextResponse.json({ error: "Webhook not configured." }, { status: 500 });
  }

  const rawBody = await request.text();
  const verified = provider.verifyWebhook(rawBody, request.headers);
  if (!verified.ok) {
    console.warn("[webhooks/video] rejected", verified.reason);
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  const event = provider.parseWebhook(rawBody);
  if (event.type === "ignored") return NextResponse.json({ received: true, ignored: event.eventType });

  const db = await createServiceClient();
  const row = await findRow(db, event.assetId, event.mediaId);
  if (!row) {
    // Not ours (another environment sharing the Mux account) or deleted meanwhile. Never delete
    // provider assets from here: the passthrough id might belong to a different database.
    console.warn("[webhooks/video] no media row for provider asset", { assetId: event.assetId, mediaId: event.mediaId });
    return NextResponse.json({ received: true, matched: false });
  }

  if (event.type === "errored") {
    await db
      .from("media_assets")
      .update({ stream_status: "errored", stream_asset_id: event.assetId })
      .eq("id", row.id)
      .eq("business_id", row.business_id);
    console.warn("[webhooks/video] provider could not process video", { mediaId: row.id, message: event.message });
    return NextResponse.json({ received: true });
  }

  let sourceHeight: number | null = null;
  try {
    const dims = await provider.getSourceDimensions(event.assetId);
    if (dims) sourceHeight = Math.min(dims.width, dims.height);
  } catch (e) {
    console.warn("[webhooks/video] input-info failed", e instanceof Error ? e.message : String(e));
  }

  const update: Record<string, unknown> = {
    stream_status: "ready",
    stream_asset_id: event.assetId,
    stream_max_height: event.maxStoredHeight ?? STREAM_MAX_HEIGHT,
    stream_duration_seconds: event.durationSeconds,
  };
  if (event.playbackId) update.stream_playback_id = event.playbackId;
  if (sourceHeight) update.source_height = sourceHeight;
  const { error } = await db.from("media_assets").update(update).eq("id", row.id).eq("business_id", row.business_id);
  if (error) {
    console.error("[webhooks/video] update failed", error.message);
    // 500 → the provider retries later (e.g. right after the migration is applied).
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }

  const playbackId = event.playbackId ?? null;
  if (playbackId && row.file_path && !row.poster_path) {
    await savePoster(db, row, provider.thumbnailUrl(playbackId, { timeSeconds: POSTER_TIME_SECONDS, width: POSTER_WIDTH }));
  }
  return NextResponse.json({ received: true });
}

type ServiceDb = Awaited<ReturnType<typeof createServiceClient>>;

async function findRow(db: ServiceDb, assetId: string, mediaId: string | null): Promise<Row | null> {
  const select = async (withPoster: boolean, by: "asset" | "media") => {
    const cols = `id, business_id, file_path, stream_asset_id${withPoster ? ", poster_path" : ""}`;
    const q = db.from("media_assets").select(cols);
    return by === "asset" ? q.eq("stream_asset_id", assetId).limit(1).maybeSingle() : q.eq("id", mediaId as string).maybeSingle();
  };
  const tryBoth = async (by: "asset" | "media") => {
    let { data, error } = await select(true, by);
    if (error && isPosterPathColumnMissing(error)) ({ data, error } = await select(false, by));
    if (error) {
      if (!isStreamColumnMissing(error)) console.error("[webhooks/video] lookup failed", error.message);
      return null;
    }
    return data as unknown as Row | null;
  };
  const byAsset = await tryBoth("asset");
  if (byAsset) return byAsset;
  if (!mediaId || !/^[0-9a-f-]{36}$/i.test(mediaId)) return null;
  const byMedia = await tryBoth("media");
  // Ready can arrive before the ingest request stored the asset id; a different id means a stale copy.
  if (byMedia && (!byMedia.stream_asset_id || byMedia.stream_asset_id === assetId)) return byMedia;
  return null;
}

async function savePoster(db: ServiceDb, row: Row, thumbnailUrl: string): Promise<void> {
  try {
    const res = await fetch(thumbnailUrl, { cache: "no-store" });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) throw new Error(`thumbnail ${res.status} ${type}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    const posterPath = buildPosterStoragePath(row.file_path as string, "webp");
    const { error: upErr } = await db.storage.from(BUCKET).upload(posterPath, bytes, { contentType: "image/webp", upsert: true });
    if (upErr) throw new Error(upErr.message);
    const { error } = await db.from("media_assets").update({ poster_path: posterPath }).eq("id", row.id).eq("business_id", row.business_id);
    if (error && !isPosterPathColumnMissing(error)) throw new Error(error.message);
  } catch (e) {
    console.warn("[webhooks/video] poster save failed", { mediaId: row.id, error: e instanceof Error ? e.message : String(e) });
  }
}
