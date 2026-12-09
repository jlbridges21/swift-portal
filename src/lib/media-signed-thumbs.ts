import type { SupabaseClient } from "@supabase/supabase-js";
import { photoDisplaySource } from "@/lib/raw-photo";
import type { MediaAsset } from "@/lib/types";

/** Signed thumbnail URL TTL — long enough for browser cache / scroll-back reuse. */
export const THUMB_SIGNED_TTL_SECONDS = 7200;

/** Supabase Image Transformation rejects sources larger than this. */
export const TRANSFORM_MAX_SOURCE_BYTES = 25 * 1024 * 1024;

/** Grid transform size when no stored thumbnail exists (and source ≤ 25MB). */
export const THUMB_TRANSFORM_EDGE = 400;

export type ThumbSignAsset = Pick<
  MediaAsset,
  | "id"
  | "file_path"
  | "thumbnail_url"
  | "media_type"
  | "media_source"
  | "mime_type"
  | "file_name"
  | "file_size"
  | "business_id"
> & { poster_path?: string | null };

/** "thumb" = grid tile (default). "poster" = big video player: large poster, else the thumbnail. */
export type ThumbVariant = "thumb" | "poster";

export function parseThumbVariant(raw: unknown): ThumbVariant {
  return raw === "poster" ? "poster" : "thumb";
}

/**
 * Resolve a signed URL suitable for a grid/list tile.
 * Prefer stored thumbnail_url (photos + uploaded videos); else on-the-fly transform for photos ≤25MB;
 * else null (caller shows placeholder).
 */
export async function signMediaThumbnailUrl(
  storage: SupabaseClient,
  bucket: string,
  asset: ThumbSignAsset,
  ttlSeconds: number = THUMB_SIGNED_TTL_SECONDS,
  variant: ThumbVariant = "thumb"
): Promise<string | null> {
  if (asset.media_source === "youtube") return null;
  if (asset.media_type === "document") return null;

  if (variant === "poster" && asset.media_type === "video" && asset.poster_path) {
    const { data, error } = await storage.storage.from(bucket).createSignedUrl(asset.poster_path, ttlSeconds);
    if (!error && data?.signedUrl) return data.signedUrl;
    // Fall through to the grid thumbnail.
  }

  if (asset.thumbnail_url) {
    const { data, error } = await storage.storage
      .from(bucket)
      .createSignedUrl(asset.thumbnail_url, ttlSeconds);
    if (!error && data?.signedUrl) return data.signedUrl;
    if (error) {
      console.warn("[media-thumbs] thumbnail_url sign failed", {
        assetId: asset.id,
        path: asset.thumbnail_url,
        message: error.message,
      });
    }
  }

  if (asset.media_type === "video") return null;

  if (asset.media_type !== "photo" || !asset.file_path) return null;

  // RAW originals can't be transformed — use their stored JPEG preview.
  const display = photoDisplaySource(asset);
  const size = display.size ?? 0;
  const canTransform = size > 0 && size <= TRANSFORM_MAX_SOURCE_BYTES;

  const { data, error } = await storage.storage.from(bucket).createSignedUrl(
    display.path,
    ttlSeconds,
    canTransform
      ? {
          transform: {
            width: THUMB_TRANSFORM_EDGE,
            height: THUMB_TRANSFORM_EDGE,
            resize: "contain",
            quality: 70,
          },
        }
      : undefined
  );

  if (error || !data?.signedUrl) {
    if (error) {
      console.warn("[media-thumbs] file_path sign failed", {
        assetId: asset.id,
        path: asset.file_path,
        message: error.message,
      });
    }
    return null;
  }
  return data.signedUrl;
}
