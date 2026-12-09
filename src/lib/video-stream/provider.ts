/**
 * Video provider interface (server only). Every vendor call goes through this, so switching
 * from Mux to Cloudflare Stream means one new implementation, no caller changes.
 *
 * Cloudflare Stream fallback notes (not built):
 *   - create: POST /accounts/{acct}/stream/copy { url, meta: { name }, requireSignedURLs: true }
 *   - ready webhook: "readyToStream": true, signature header Webhook-Signature (time=..,sig1=.. HMAC-SHA256)
 *   - playback: https://customer-{code}.cloudflarestream.com/{uid or signed token}/manifest/video.m3u8
 *   - thumbnails: /{uid}/thumbnails/thumbnail.jpg?time=2s&width=1920
 *   - downloads (MP4): POST /stream/{uid}/downloads; max resolution follows the input (no 1080p cap
 *     setting at the time of writing, so check pricing/limits before switching).
 */
import { videoStreamingConfig } from "@/lib/video-stream/config";

export type StreamStatus = "pending" | "ready" | "errored";

export type CreatedStreamAsset = { assetId: string; playbackId: string };

export type StreamPlaybackUrls = {
  /** Adaptive HLS manifest (tokenized when playback is signed). */
  hls: string;
  /** Static MP4 rendition (<= 1080p) for browsers without HLS support. May 404 for a few minutes after ready. */
  mp4: string;
};

/** A provider webhook, verified and reduced to what we store. */
export type StreamWebhookEvent =
  | {
      type: "ready";
      assetId: string;
      playbackId: string | null;
      /** Our media_assets.id (sent as passthrough at ingest). */
      mediaId: string | null;
      durationSeconds: number | null;
      /** Tallest stored rendition. */
      maxStoredHeight: number | null;
    }
  | { type: "errored"; assetId: string; mediaId: string | null; message: string | null }
  | { type: "ignored"; eventType: string };

export type WebhookVerification = { ok: true } | { ok: false; reason: "missing" | "malformed" | "stale" | "mismatch" };

export interface VideoStreamProvider {
  readonly id: "mux";
  /** Ask the provider to pull the file from `sourceUrl` and build a <= 1080p ladder + MP4 + thumbnails. */
  createAssetFromUrl(input: { sourceUrl: string; mediaId: string }): Promise<CreatedStreamAsset>;
  deleteAsset(assetId: string): Promise<void>;
  /** Width/height of the ORIGINAL input (not the capped renditions). */
  getSourceDimensions(assetId: string): Promise<{ width: number; height: number } | null>;
  playbackUrls(playbackId: string): StreamPlaybackUrls;
  /** High-quality still for posters (server-side fetch only). */
  thumbnailUrl(playbackId: string, opts: { timeSeconds: number; width: number }): string;
  verifyWebhook(rawBody: string, headers: Headers): WebhookVerification;
  parseWebhook(rawBody: string): StreamWebhookEvent;
  /** Delivered seconds over a window (cost tracking). Null when the provider can't say. */
  deliveredSeconds(fromEpochSeconds: number, toEpochSeconds: number): Promise<number | null>;
}

let cached: { key: string; provider: VideoStreamProvider } | null = null;

/** The configured provider, or null when streaming is off (flag off or keys missing). */
export async function getVideoStreamProvider(): Promise<VideoStreamProvider | null> {
  const config = videoStreamingConfig();
  if (!config) return null;
  const key = `${config.provider}:${config.tokenId}:${config.signingKeyId}`;
  if (cached?.key === key) return cached.provider;
  const { createMuxProvider } = await import("@/lib/video-stream/mux");
  const provider = createMuxProvider(config);
  cached = { key, provider };
  return provider;
}
