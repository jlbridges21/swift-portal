/**
 * Fast video playback feature flag (server only).
 *
 * Streaming is ON only when every one of these is set:
 *   VIDEO_STREAMING_ENABLED=1        the switch
 *   MUX_TOKEN_ID / MUX_TOKEN_SECRET  Mux API access token (Video: read + write)
 *   MUX_SIGNING_KEY_ID / MUX_SIGNING_KEY_PRIVATE
 *                                    Mux signing key (playback is signed so client-portal videos stay
 *                                    as private as today's 2-hour signed Storage URLs)
 * MUX_WEBHOOK_SECRET is required by /api/webhooks/video (videos never become "ready" without it).
 *
 * Anything missing → everything behaves exactly as before: original files, no provider calls.
 */

export type MuxConfig = {
  provider: "mux";
  tokenId: string;
  tokenSecret: string;
  signingKeyId: string;
  /** Base64-encoded PEM, as Mux shows it when the signing key is created. */
  signingKeyPrivate: string;
  webhookSecret: string | null;
};

export type VideoStreamingConfig = MuxConfig;

type Env = Record<string, string | undefined>;

export function isTruthyFlag(value: string | undefined): boolean {
  return /^(1|true|yes|on)$/i.test((value ?? "").trim());
}

/** Null unless the flag is on and the provider keys are present. */
export function videoStreamingConfig(env: Env = process.env): VideoStreamingConfig | null {
  if (!isTruthyFlag(env.VIDEO_STREAMING_ENABLED)) return null;
  const tokenId = env.MUX_TOKEN_ID?.trim();
  const tokenSecret = env.MUX_TOKEN_SECRET?.trim();
  const signingKeyId = env.MUX_SIGNING_KEY_ID?.trim();
  const signingKeyPrivate = env.MUX_SIGNING_KEY_PRIVATE?.trim();
  if (!tokenId || !tokenSecret || !signingKeyId || !signingKeyPrivate) return null;
  return {
    provider: "mux",
    tokenId,
    tokenSecret,
    signingKeyId,
    signingKeyPrivate,
    webhookSecret: env.MUX_WEBHOOK_SECRET?.trim() || null,
  };
}

export function isVideoStreamingEnabled(env: Env = process.env): boolean {
  return videoStreamingConfig(env) !== null;
}

/** Streaming renditions top out here; the "Watch in 4K" path plays the original file. */
export const STREAM_MAX_HEIGHT = 1080;
/** Signed playback tokens: long enough for a long clip, short enough to stay a capability. */
export const PLAYBACK_TOKEN_TTL_SECONDS = 6 * 3600;
/** Signed Storage URL handed to the provider for ingest (large drone masters take a while). */
export const INGEST_SOURCE_URL_TTL_SECONDS = 12 * 3600;

/**
 * Mux list prices used for the /platform cost readout (mux.com/pricing, checked 2026-12-08;
 * 1080p, basic quality, starting-at rates). Update here if Mux changes them.
 */
export const MUX_PRICES = {
  storagePerMinuteMonth: 0.003,
  deliveryPerMinute: 0.001,
  freeDeliveredMinutesPerMonth: 100_000,
  /** Pay-as-you-go monthly usage credit. */
  monthlyCredit: 20,
} as const;

/** Rough monthly bill before credits: stored minutes + delivered minutes past the free tier. */
export function estimateMuxMonthlyUsd(storedMinutes: number, deliveredMinutesPerMonth: number): number {
  const delivered = Math.max(0, deliveredMinutesPerMonth - MUX_PRICES.freeDeliveredMinutesPerMonth);
  return storedMinutes * MUX_PRICES.storagePerMinuteMonth + delivered * MUX_PRICES.deliveryPerMinute;
}
