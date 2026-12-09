/**
 * Mux implementation of the video provider (server only). Plain fetch against the Mux REST API,
 * no SDK. Docs: https://www.mux.com/docs (assets, signed playback, webhooks, delivery usage).
 *
 * Ingest settings:
 *   - signed playback (tokens are minted per request; nothing public is stored or rendered)
 *   - max_resolution_tier 1080p: streaming stays cheap, "Watch in 4K" plays the original file
 *   - static rendition "highest" (<= 1080p because of the tier cap) as a plain MP4 fallback
 *   - video_quality basic by default (free encoding); MUX_VIDEO_QUALITY=plus for a higher-bitrate ladder
 */
import { createHmac, createSign, timingSafeEqual } from "node:crypto";
import type { MuxConfig } from "@/lib/video-stream/config";
import { PLAYBACK_TOKEN_TTL_SECONDS } from "@/lib/video-stream/config";
import type { StreamWebhookEvent, VideoStreamProvider, WebhookVerification } from "@/lib/video-stream/provider";

const API = "https://api.mux.com";
/** Mux's own SDKs default to 5 minutes. */
export const MUX_WEBHOOK_TOLERANCE_SECONDS = 300;

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
}

/** The private key as Mux hands it out (base64 of a PEM); a raw PEM is accepted too. */
export function decodeSigningKey(value: string): string {
  const trimmed = value.trim();
  if (trimmed.includes("-----BEGIN")) return trimmed.replace(/\\n/g, "\n");
  return Buffer.from(trimmed, "base64").toString("utf8");
}

/** RS256 JWT for signed playback. `aud`: v = video, t = thumbnail. Extra claims carry image options. */
export function signMuxPlaybackToken(input: {
  playbackId: string;
  audience: "v" | "t" | "s" | "g";
  keyId: string;
  privateKeyPem: string;
  ttlSeconds?: number;
  nowSeconds?: number;
  claims?: Record<string, string | number>;
}): string {
  const now = input.nowSeconds ?? Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT", kid: input.keyId };
  const payload = {
    sub: input.playbackId,
    aud: input.audience,
    exp: now + (input.ttlSeconds ?? PLAYBACK_TOKEN_TTL_SECONDS),
    kid: input.keyId,
    ...(input.claims ?? {}),
  };
  const unsigned = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(input.privateKeyPem);
  return `${unsigned}.${base64url(signature)}`;
}

/**
 * Mux-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">.
 * Several v1 values may appear during secret rotation; any match passes.
 */
export function verifyMuxSignature(
  header: string | null,
  rawBody: string,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
  toleranceSeconds = MUX_WEBHOOK_TOLERANCE_SECONDS
): WebhookVerification {
  if (!header || !secret) return { ok: false, reason: "missing" };
  let timestamp: string | null = null;
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const [k, ...rest] = part.trim().split("=");
    const v = rest.join("=");
    if (k === "t") timestamp = v;
    else if (k === "v1" && v) signatures.push(v);
  }
  if (!timestamp || !/^\d+$/.test(timestamp) || !signatures.length) return { ok: false, reason: "malformed" };
  if (Math.abs(nowSeconds - Number(timestamp)) > toleranceSeconds) return { ok: false, reason: "stale" };
  const expected = Buffer.from(createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest("hex"), "utf8");
  for (const sig of signatures) {
    const given = Buffer.from(sig, "utf8");
    if (given.length === expected.length && timingSafeEqual(given, expected)) return { ok: true };
  }
  return { ok: false, reason: "mismatch" };
}

type MuxTrack = { type?: string; max_height?: number; max_width?: number; height?: number; width?: number };
type MuxAssetData = {
  id?: string;
  status?: string;
  passthrough?: string | null;
  duration?: number;
  playback_ids?: { id: string; policy?: string }[];
  tracks?: MuxTrack[];
  errors?: { type?: string; messages?: string[] };
};

/** Reduce a (verified) Mux webhook body to what we store. Pure: no I/O. */
export function parseMuxWebhook(rawBody: string): StreamWebhookEvent {
  let body: { type?: string; data?: MuxAssetData };
  try {
    body = JSON.parse(rawBody);
  } catch {
    return { type: "ignored", eventType: "invalid_json" };
  }
  const eventType = String(body?.type ?? "");
  const data = body?.data ?? {};
  const assetId = typeof data.id === "string" ? data.id : null;
  const mediaId = typeof data.passthrough === "string" && data.passthrough ? data.passthrough : null;
  if (!assetId) return { type: "ignored", eventType };
  if (eventType === "video.asset.ready") {
    const video = (data.tracks ?? []).find((t) => t.type === "video");
    const playback = (data.playback_ids ?? []).find((p) => p.policy === "signed") ?? data.playback_ids?.[0] ?? null;
    return {
      type: "ready",
      assetId,
      mediaId,
      playbackId: playback?.id ?? null,
      durationSeconds: typeof data.duration === "number" ? data.duration : null,
      maxStoredHeight: typeof video?.max_height === "number" ? video.max_height : null,
    };
  }
  if (eventType === "video.asset.errored") {
    return { type: "errored", assetId, mediaId, message: data.errors?.messages?.join("; ") || data.errors?.type || null };
  }
  return { type: "ignored", eventType };
}

export function createMuxProvider(config: MuxConfig): VideoStreamProvider {
  const auth = `Basic ${Buffer.from(`${config.tokenId}:${config.tokenSecret}`).toString("base64")}`;
  const privateKeyPem = decodeSigningKey(config.signingKeyPrivate);
  const videoQuality = /^plus$/i.test(process.env.MUX_VIDEO_QUALITY ?? "") ? "plus" : "basic";

  async function api<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${API}${path}`, {
      ...init,
      headers: { Authorization: auth, "Content-Type": "application/json", ...(init?.headers ?? {}) },
      cache: "no-store",
    });
    if (res.status === 204) return undefined as T;
    const text = await res.text();
    if (!res.ok) throw new Error(`Mux ${init?.method ?? "GET"} ${path} failed (${res.status}): ${text.slice(0, 300)}`);
    return (text ? JSON.parse(text) : undefined) as T;
  }

  const token = (playbackId: string, audience: "v" | "t", claims?: Record<string, string | number>) =>
    signMuxPlaybackToken({ playbackId, audience, keyId: config.signingKeyId, privateKeyPem, claims });

  return {
    id: "mux",

    async createAssetFromUrl({ sourceUrl, mediaId }) {
      const res = await api<{ data: MuxAssetData }>("/video/v1/assets", {
        method: "POST",
        body: JSON.stringify({
          inputs: [{ url: sourceUrl }],
          playback_policies: ["signed"],
          video_quality: videoQuality,
          max_resolution_tier: "1080p",
          static_renditions: [{ resolution: "highest" }],
          passthrough: mediaId,
        }),
      });
      const assetId = res.data?.id;
      const playbackId = res.data?.playback_ids?.[0]?.id;
      if (!assetId || !playbackId) throw new Error("Mux did not return an asset id and playback id.");
      return { assetId, playbackId };
    },

    async deleteAsset(assetId) {
      try {
        await api<void>(`/video/v1/assets/${encodeURIComponent(assetId)}`, { method: "DELETE" });
      } catch (e) {
        // Already gone is fine.
        if (!/\(404\)/.test(String(e))) throw e;
      }
    },

    async getSourceDimensions(assetId) {
      const res = await api<{ data?: { file?: { tracks?: MuxTrack[] } }[] }>(
        `/video/v1/assets/${encodeURIComponent(assetId)}/input-info`
      );
      for (const input of res.data ?? []) {
        const v = (input.file?.tracks ?? []).find((t) => t.type === "video" && t.width && t.height);
        if (v?.width && v.height) return { width: v.width, height: v.height };
      }
      return null;
    },

    playbackUrls(playbackId) {
      const t = token(playbackId, "v");
      return {
        hls: `https://stream.mux.com/${playbackId}.m3u8?token=${t}`,
        mp4: `https://stream.mux.com/${playbackId}/highest.mp4?token=${t}`,
      };
    },

    thumbnailUrl(playbackId, { timeSeconds, width }) {
      // Signed playback: image options must live in the token claims, not the query string.
      const t = token(playbackId, "t", { time: timeSeconds, width });
      return `https://image.mux.com/${playbackId}/thumbnail.webp?token=${t}`;
    },

    verifyWebhook(rawBody, headers) {
      return verifyMuxSignature(headers.get("mux-signature"), rawBody, config.webhookSecret ?? "");
    },

    parseWebhook: parseMuxWebhook,

    async deliveredSeconds(from, to) {
      let total = 0;
      // At most 10 pages of 100 assets: a cost readout, not an export.
      for (let page = 1; page <= 10; page++) {
        const qs = new URLSearchParams({ limit: "100", page: String(page) });
        qs.append("timeframe[]", String(from));
        qs.append("timeframe[]", String(to));
        const res = await api<{ data?: { delivered_seconds?: number }[] }>(`/video/v1/delivery-usage?${qs}`);
        const rows = res.data ?? [];
        for (const r of rows) total += Number(r.delivered_seconds) || 0;
        if (rows.length < 100) break;
      }
      return total;
    },
  };
}
