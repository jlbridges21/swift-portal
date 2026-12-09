/**
 * Homepage hero media picked from the business's ShootPortal media (server only).
 * Only the exact photo/video saved as the hero is ever served publicly.
 */
import { createTenantServiceClient, type TenantServiceClient } from "@/lib/supabase/tenant-service";
import { parseImageSize, redirectTo, signMediaImage, signVideo } from "@/lib/marketing/media";
import type { EligibleMediaRow } from "@/lib/marketing/server";
import { isPosterPathColumnMissing, notePosterColumnMissing, withPosterColumn } from "@/lib/video-poster";
import { requestedStreamFormat, scheduleIngestForPlayback, streamRedirect } from "@/lib/video-stream/server";

const COLUMNS =
  "id, media_type, media_source, file_name, file_path, file_size, thumbnail_url, title, alt_text, width, height, youtube_url, embed_url, visibility, mime_type";

export async function loadBusinessMediaRow(db: TenantServiceClient, id: string): Promise<EligibleMediaRow | null> {
  const query = (columns: string) => db.from("media_assets").select(columns).eq("id", id).maybeSingle();
  let { data, error } = await query(withPosterColumn(COLUMNS));
  if (error && isPosterPathColumnMissing(error)) {
    // v154 not applied yet: the hero video falls back to its small thumbnail as the poster.
    notePosterColumnMissing();
    ({ data, error } = await query(COLUMNS));
  }
  const row = data as unknown as EligibleMediaRow | null;
  if (!row || (row.media_type !== "photo" && row.media_type !== "video")) return null;
  return row;
}

/** Redirect to a short-lived, size-capped signed URL (image / poster) or the video stream. */
export async function serveHeroMedia(businessId: string, id: string, request: Request, cache: "public" | "private"): Promise<Response> {
  const notFound = () => Response.json({ error: "Not found." }, { status: 404 });
  const db = await createTenantServiceClient(businessId);
  const row = await loadBusinessMediaRow(db, id);
  if (!row) return notFound();
  const url = new URL(request.url);
  if (url.searchParams.get("play") === "1") {
    // ?f=hls|mp4: the 1080p streaming copy (VIDEO_STREAMING_ENABLED, 404 until ready).
    const format = requestedStreamFormat(request);
    if (format) return row.media_type === "video" ? streamRedirect(db, row.id, format) : notFound();
    // The hero is on the live website: send it to the provider on first play (no-op when off).
    if (cache === "public") scheduleIngestForPlayback(db, row, { publicSurface: true });
    const signed = await signVideo(db, row);
    return signed ? redirectTo(signed, "private") : notFound();
  }
  const signed = await signMediaImage(db, row, parseImageSize(url.searchParams.get("s")));
  return signed ? redirectTo(signed, cache) : notFound();
}
