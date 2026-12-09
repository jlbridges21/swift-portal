/**
 * Which file a player should use for a video (pure, client + server safe).
 *
 * getPlayableVideo() returns the streaming URLs only when the provider copy is ready; in every
 * other state (flag off, migration not applied, never sent, pending, errored) it returns just
 * today's signed original, so nothing breaks mid-transition.
 */

/** v157 columns on media_assets. All optional: absent before the migration. */
export type StreamColumns = {
  stream_provider?: string | null;
  stream_asset_id?: string | null;
  stream_playback_id?: string | null;
  stream_status?: string | null;
  stream_max_height?: number | null;
  source_height?: number | null;
  stream_duration_seconds?: number | string | null;
};

export type PlayableVideo = {
  /** HLS manifest (null = play the original). */
  streamUrl: string | null;
  /** <= 1080p MP4 rendition for browsers without HLS (null = none). */
  mp4Url: string | null;
  posterUrl: string | null;
  /** The untouched upload. Always present; "Watch in 4K" and downloads use it. */
  originalUrl: string;
  /** Short edge of the original in pixels (null = unknown). */
  sourceHeight: number | null;
};

/** What a page/JSON hands to <SmartVideo> next to the original URL. */
export type StreamSources = { hls: string; mp4: string | null; sourceHeight: number | null };

export function isStreamReady(asset: StreamColumns | null | undefined): boolean {
  return Boolean(asset && asset.stream_status === "ready" && asset.stream_playback_id);
}

export function getPlayableVideo(
  asset: StreamColumns & { height?: number | null; width?: number | null },
  ctx: {
    originalUrl: string;
    posterUrl?: string | null;
    /** Builds provider URLs for a playback id; null when streaming is off. */
    stream?: ((playbackId: string) => { hls: string; mp4: string | null }) | null;
  }
): PlayableVideo {
  const sourceHeight = sourceShortEdge(asset);
  const base: PlayableVideo = {
    streamUrl: null,
    mp4Url: null,
    posterUrl: ctx.posterUrl ?? null,
    originalUrl: ctx.originalUrl,
    sourceHeight,
  };
  if (!ctx.stream || !isStreamReady(asset)) return base;
  const urls = ctx.stream(asset.stream_playback_id as string);
  return { ...base, streamUrl: urls.hls, mp4Url: urls.mp4 };
}

/** PlayableVideo → the optional `stream` field pages and JSON carry (null = original only). */
export function toStreamSources(p: PlayableVideo): StreamSources | null {
  return p.streamUrl ? { hls: p.streamUrl, mp4: p.mp4Url, sourceHeight: p.sourceHeight } : null;
}

/** source_height from the webhook, else the stored upload dimensions (short edge). */
export function sourceShortEdge(asset: { source_height?: number | null; height?: number | null; width?: number | null }): number | null {
  if (typeof asset.source_height === "number" && asset.source_height > 0) return asset.source_height;
  const dims = [asset.height, asset.width].filter((n): n is number => typeof n === "number" && n > 0);
  return dims.length ? Math.min(...dims) : null;
}

/**
 * "4K" / "5K" / "6K" / "8K" for the full-quality switch, from the original's short edge.
 * Null at 1080 and below (nothing better than the stream to offer).
 *   2160 → 4K (3840x2160), 2700 → 5K (DJI 5.1K 5120x2700), 3240 → 6K (6144x3240), 4320 → 8K.
 */
export function fullQualityLabel(sourceHeight: number | null | undefined): string | null {
  if (!sourceHeight || sourceHeight <= 1080) return null;
  if (sourceHeight >= 4320) return "8K";
  if (sourceHeight >= 3160) return "6K";
  if (sourceHeight >= 2600) return "5K";
  if (sourceHeight >= 2000) return "4K";
  if (sourceHeight >= 1500) return "2.7K";
  return "full quality";
}

export const FULL_QUALITY_HINT = "Full quality, may take a few seconds to load";
