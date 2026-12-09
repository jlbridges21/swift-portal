/**
 * Browser helper: read a media playback JSON endpoint (/api/media/download/{id} and the public
 * link variant) including the optional fast-playback `stream` field (VIDEO_STREAMING_ENABLED).
 */
import type { StreamSources } from "@/lib/video-stream/playable";

export type VideoPlayback = { url: string; stream: StreamSources | null };

export function parseStreamSources(value: unknown): StreamSources | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  if (typeof v.hls !== "string" || !v.hls) return null;
  return {
    hls: v.hls,
    mp4: typeof v.mp4 === "string" && v.mp4 ? v.mp4 : null,
    sourceHeight: typeof v.sourceHeight === "number" ? v.sourceHeight : null,
  };
}

/** Null on any failure (callers fall back to their getDownloadUrl, which reports errors). */
export async function fetchVideoPlayback(url: string, credentials: RequestCredentials = "include"): Promise<VideoPlayback | null> {
  try {
    const res = await fetch(url, { credentials });
    if (!res.ok) return null;
    const data = (await res.json()) as { url?: unknown; stream?: unknown };
    if (typeof data.url !== "string" || !data.url) return null;
    return { url: data.url, stream: parseStreamSources(data.stream) };
  } catch {
    return null;
  }
}
