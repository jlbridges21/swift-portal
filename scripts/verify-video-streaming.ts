/**
 * Fast video playback (item 16): pure checks, no database, no network.
 *   webhook signature verification, webhook parsing, signed playback tokens, feature flag,
 *   getPlayableVideo fallback, quality labels, ingest eligibility.
 *
 * Run: npx tsx scripts/verify-video-streaming.ts
 */
import assert from "node:assert/strict";
import { createHmac, createVerify, generateKeyPairSync } from "node:crypto";
import { decodeSigningKey, parseMuxWebhook, signMuxPlaybackToken, verifyMuxSignature } from "../src/lib/video-stream/mux";
import { estimateMuxMonthlyUsd, videoStreamingConfig } from "../src/lib/video-stream/config";
import { fullQualityLabel, getPlayableVideo, sourceShortEdge, toStreamSources } from "../src/lib/video-stream/playable";
import { parseStreamSources } from "../src/lib/video-stream/client";
import { isStreamEligible } from "../src/lib/video-stream/server";

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`ok  ${name}`);
}

// --- webhook signature ---------------------------------------------------------------------------
const secret = "whsec_test_secret";
const body = JSON.stringify({ type: "video.asset.ready", data: { id: "asset1" } });
const now = 1_765_000_000;
const sign = (t: number, b = body, s = secret) => `t=${t},v1=${createHmac("sha256", s).update(`${t}.${b}`).digest("hex")}`;

check("valid signature passes", () => assert.deepEqual(verifyMuxSignature(sign(now), body, secret, now), { ok: true }));
check("signature within tolerance passes", () => assert.equal(verifyMuxSignature(sign(now - 299), body, secret, now).ok, true));
check("stale timestamp rejected", () => assert.deepEqual(verifyMuxSignature(sign(now - 301), body, secret, now), { ok: false, reason: "stale" }));
check("future timestamp rejected", () => assert.deepEqual(verifyMuxSignature(sign(now + 400), body, secret, now), { ok: false, reason: "stale" }));
check("wrong secret rejected", () => assert.deepEqual(verifyMuxSignature(sign(now, body, "other"), body, secret, now), { ok: false, reason: "mismatch" }));
check("tampered body rejected", () => assert.deepEqual(verifyMuxSignature(sign(now), body + " ", secret, now), { ok: false, reason: "mismatch" }));
check("missing header rejected", () => assert.deepEqual(verifyMuxSignature(null, body, secret, now), { ok: false, reason: "missing" }));
check("missing secret rejected", () => assert.deepEqual(verifyMuxSignature(sign(now), body, "", now), { ok: false, reason: "missing" }));
check("malformed header rejected", () => assert.deepEqual(verifyMuxSignature("v1=abc", body, secret, now), { ok: false, reason: "malformed" }));
check("non-numeric timestamp rejected", () => assert.deepEqual(verifyMuxSignature("t=abc,v1=00", body, secret, now), { ok: false, reason: "malformed" }));
check("any of several v1 values (rotation) passes", () => {
  const good = sign(now).split("v1=")[1];
  assert.equal(verifyMuxSignature(`t=${now},v1=deadbeef,v1=${good}`, body, secret, now).ok, true);
});
check("short signature does not throw (length mismatch)", () => assert.equal(verifyMuxSignature(`t=${now},v1=ab`, body, secret, now).ok, false));

// --- webhook parsing -----------------------------------------------------------------------------
check("ready event parsed", () => {
  const e = parseMuxWebhook(
    JSON.stringify({
      type: "video.asset.ready",
      data: {
        id: "a1",
        passthrough: "11111111-1111-1111-1111-111111111111",
        duration: 53.2,
        playback_ids: [{ id: "pb-public", policy: "public" }, { id: "pb-signed", policy: "signed" }],
        tracks: [{ type: "audio" }, { type: "video", max_height: 1080, max_width: 1920 }],
      },
    })
  );
  assert.deepEqual(e, { type: "ready", assetId: "a1", mediaId: "11111111-1111-1111-1111-111111111111", playbackId: "pb-signed", durationSeconds: 53.2, maxStoredHeight: 1080 });
});
check("errored event parsed", () => {
  const e = parseMuxWebhook(JSON.stringify({ type: "video.asset.errored", data: { id: "a2", errors: { type: "invalid_input", messages: ["bad file"] } } }));
  assert.deepEqual(e, { type: "errored", assetId: "a2", mediaId: null, message: "bad file" });
});
check("other events ignored", () => assert.equal(parseMuxWebhook(JSON.stringify({ type: "video.asset.created", data: { id: "a3" } })).type, "ignored"));
check("invalid JSON ignored", () => assert.equal(parseMuxWebhook("{nope").type, "ignored"));

// --- signed playback token -----------------------------------------------------------------------
check("RS256 playback token verifies and carries claims", () => {
  const { privateKey, publicKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const pem = privateKey.export({ type: "pkcs1", format: "pem" }).toString();
  const b64 = Buffer.from(pem).toString("base64");
  assert.equal(decodeSigningKey(b64), pem, "base64 key decodes to PEM");
  const token = signMuxPlaybackToken({ playbackId: "pb1", audience: "t", keyId: "kid1", privateKeyPem: decodeSigningKey(b64), nowSeconds: 1000, ttlSeconds: 60, claims: { time: 2, width: 1920 } });
  const [h, p, s] = token.split(".");
  const header = JSON.parse(Buffer.from(h!, "base64url").toString());
  const payload = JSON.parse(Buffer.from(p!, "base64url").toString());
  assert.deepEqual(header, { alg: "RS256", typ: "JWT", kid: "kid1" });
  assert.deepEqual(payload, { sub: "pb1", aud: "t", exp: 1060, kid: "kid1", time: 2, width: 1920 });
  const ok = createVerify("RSA-SHA256").update(`${h}.${p}`).verify(publicKey, Buffer.from(s!, "base64url"));
  assert.equal(ok, true);
});

// --- feature flag --------------------------------------------------------------------------------
const keys = { MUX_TOKEN_ID: "id", MUX_TOKEN_SECRET: "sec", MUX_SIGNING_KEY_ID: "kid", MUX_SIGNING_KEY_PRIVATE: "key" };
check("flag off → disabled even with keys", () => assert.equal(videoStreamingConfig({ ...keys }), null));
check("flag on, a key missing → disabled", () => assert.equal(videoStreamingConfig({ ...keys, VIDEO_STREAMING_ENABLED: "1", MUX_SIGNING_KEY_PRIVATE: "" }), null));
check("flag on + keys → enabled", () => assert.equal(videoStreamingConfig({ ...keys, VIDEO_STREAMING_ENABLED: "true" })?.provider, "mux"));
check("flag value 0 → disabled", () => assert.equal(videoStreamingConfig({ ...keys, VIDEO_STREAMING_ENABLED: "0" }), null));

// --- getPlayableVideo fallback -------------------------------------------------------------------
const builder = (id: string) => ({ hls: `https://stream.test/${id}.m3u8`, mp4: `https://stream.test/${id}/highest.mp4` });
const original = { originalUrl: "https://storage.test/original.mp4", posterUrl: "https://storage.test/poster.webp" };
check("before migration (no columns) → original only", () => {
  const p = getPlayableVideo({ height: 2160, width: 3840 }, { ...original, stream: builder });
  assert.equal(p.streamUrl, null);
  assert.equal(p.mp4Url, null);
  assert.equal(p.originalUrl, original.originalUrl);
  assert.equal(p.posterUrl, original.posterUrl);
  assert.equal(p.sourceHeight, 2160);
  assert.equal(toStreamSources(p), null);
});
for (const status of [null, "pending", "errored"]) {
  check(`stream_status ${status} → original only`, () => {
    const p = getPlayableVideo({ stream_status: status, stream_playback_id: "pb" }, { ...original, stream: builder });
    assert.equal(p.streamUrl, null);
  });
}
check("ready without playback id → original only", () => assert.equal(getPlayableVideo({ stream_status: "ready" }, { ...original, stream: builder }).streamUrl, null));
check("ready but streaming off (no builder) → original only", () => assert.equal(getPlayableVideo({ stream_status: "ready", stream_playback_id: "pb" }, { ...original, stream: null }).streamUrl, null));
check("ready + builder → stream + mp4 + original", () => {
  const p = getPlayableVideo({ stream_status: "ready", stream_playback_id: "pb", source_height: 2700 }, { ...original, stream: builder });
  assert.deepEqual(p, { streamUrl: "https://stream.test/pb.m3u8", mp4Url: "https://stream.test/pb/highest.mp4", posterUrl: original.posterUrl, originalUrl: original.originalUrl, sourceHeight: 2700 });
  assert.deepEqual(toStreamSources(p), { hls: "https://stream.test/pb.m3u8", mp4: "https://stream.test/pb/highest.mp4", sourceHeight: 2700 });
});
check("source short edge: portrait 4K counts as 2160", () => assert.equal(sourceShortEdge({ width: 2160, height: 3840 }), 2160));
check("source_height wins over stored dims", () => assert.equal(sourceShortEdge({ source_height: 3240, width: 1920, height: 1080 }), 3240));

// --- labels --------------------------------------------------------------------------------------
check("quality labels", () => {
  assert.equal(fullQualityLabel(null), null);
  assert.equal(fullQualityLabel(1080), null);
  assert.equal(fullQualityLabel(720), null);
  assert.equal(fullQualityLabel(1440), "full quality");
  assert.equal(fullQualityLabel(1512), "2.7K");
  assert.equal(fullQualityLabel(2160), "4K");
  assert.equal(fullQualityLabel(2700), "5K");
  assert.equal(fullQualityLabel(2880), "5K");
  assert.equal(fullQualityLabel(3240), "6K");
  assert.equal(fullQualityLabel(4320), "8K");
});

// --- client JSON parsing -------------------------------------------------------------------------
check("stream JSON parsed defensively", () => {
  assert.equal(parseStreamSources(undefined), null);
  assert.equal(parseStreamSources({ hls: "" }), null);
  assert.deepEqual(parseStreamSources({ hls: "h", mp4: 5, sourceHeight: "x" }), { hls: "h", mp4: null, sourceHeight: null });
});

// --- eligibility (Phase 4 guardrail) -------------------------------------------------------------
const video = { id: "v", media_type: "video", media_source: "upload", file_path: "b/p/v.mp4", project_id: "p", visibility: "client" };
check("client-visible project video is eligible", () => assert.equal(isStreamEligible(video, { project: { client_section_videos: true } }), true));
check("admin-only video is not", () => assert.equal(isStreamEligible({ ...video, visibility: "admin" }, { project: null }), false));
check("Videos section hidden → not eligible", () => assert.equal(isStreamEligible(video, { project: { client_section_videos: false } }), false));
check("library upload (no project) → not eligible", () => assert.equal(isStreamEligible({ ...video, project_id: null }, {}), false));
check("YouTube → never", () => assert.equal(isStreamEligible({ ...video, media_source: "youtube" }, { publicSurface: true }), false));
check("photo → never", () => assert.equal(isStreamEligible({ ...video, media_type: "photo" }, { publicSurface: true }), false));
check("public surface (hero / published) → eligible", () => assert.equal(isStreamEligible({ ...video, project_id: null, visibility: null }, { publicSurface: true }), true));

// --- cost estimate -------------------------------------------------------------------------------
check("cost estimate: free delivery tier applied", () => {
  assert.equal(estimateMuxMonthlyUsd(1000, 50_000), 3);
  assert.equal(Math.round(estimateMuxMonthlyUsd(1000, 150_000) * 100) / 100, 53);
});

console.log(`\nverify-video-streaming: ${passed} checks passed`);
