/**
 * Stopgap (item 16, Phase 0): lossless "fast start" remux of uploaded videos whose MP4 `moov`
 * atom sits at the end of the file, so browsers can start playing without fetching the end first.
 *
 *   ffmpeg -i in.mp4 -c copy -map 0 -movflags +faststart out.mp4
 *
 * `-c copy` = the audio/video streams are copied bit for bit; only the container layout changes.
 * The file stays the full-quality original (same codec, resolution, bitrate, duration).
 *
 * DRY RUN IS THE DEFAULT. Nothing is written without --apply.
 *
 * Safety design (with --apply), per video:
 *   1. ffprobe the signed URL (range reads only). Skip when moov is already first or it isn't MP4/MOV.
 *   2. Download the original to a temp dir, remux with -c copy, verify the result with ffprobe:
 *      moov first, same duration (±0.1 s), same stream count/codecs/size, then
 *   3. upload the remux next to the original as {path without ext}-faststart.{ext} (resumable TUS),
 *      ffprobe it again from Storage, then
 *   4. swap: MOVE the original to {path}.pre-faststart (kept, never deleted by this script) and
 *      MOVE the remux to the original key. If the second move fails, the original is moved back.
 *   media_assets.file_path never changes, so thumbnails, posters, reviews, shares and downloads keep
 *   working. Only file_size is updated to the remux's byte count.
 *   Backups are listed in a JSON log (scripts/out/faststart-remux-<time>.json). Delete them only
 *   after checking playback (there is no delete mode here on purpose).
 *
 * Scope + pacing: one business (--slug or --business-id, required), published portfolio videos
 * first (--scope=portfolio, default) or every client-visible project video (--scope=client-visible).
 * At most --limit videos (default 5), one at a time, --pause-ms between videos (default 5000).
 *
 * Usage:
 *   npx tsx scripts/faststart-remux-videos.ts --slug=elevated-exposures-llc              # dry run
 *   npx tsx scripts/faststart-remux-videos.ts --slug=elevated-exposures-llc --limit=2 --apply
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (.env.local = LIVE data), ffmpeg/ffprobe,
 * and free disk space for the largest file twice.
 */
import { execFile } from "node:child_process";
import { createReadStream, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";
import { createWriteStream } from "node:fs";
import { promisify } from "node:util";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { Upload } from "tus-js-client";

const run = promisify(execFile);
const BUCKET = "project-media";
const BACKUP_SUFFIX = ".pre-faststart";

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
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Probe = { moov: "front" | "end" | "unknown"; duration: number; streams: string; size: number };

async function probe(input: string): Promise<Probe> {
  let trace = "";
  try {
    const r = await run("ffprobe", ["-v", "trace", "-i", input], { maxBuffer: 64 * 1024 * 1024, timeout: 180_000 });
    trace = `${r.stdout}\n${r.stderr}`;
  } catch (e) {
    const err = e as { stdout?: string; stderr?: string };
    trace = `${err.stdout ?? ""}\n${err.stderr ?? ""}`;
  }
  const first = trace.match(/type:'(moov|mdat)'/)?.[1];
  const j = await run(
    "ffprobe",
    ["-v", "error", "-print_format", "json", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height", input],
    { timeout: 120_000 }
  );
  const info = JSON.parse(j.stdout) as { format?: { duration?: string; size?: string }; streams?: Record<string, unknown>[] };
  return {
    moov: first === "moov" ? "front" : first === "mdat" ? "end" : "unknown",
    duration: Number(info.format?.duration ?? 0),
    size: Number(info.format?.size ?? 0),
    streams: (info.streams ?? []).map((s) => `${s.codec_type}:${s.codec_name}:${s.width ?? ""}x${s.height ?? ""}`).join("|"),
  };
}

function sameMedia(a: Probe, b: Probe): boolean {
  return Math.abs(a.duration - b.duration) <= 0.1 && a.streams === b.streams;
}

function siblingKey(path: string, suffix: string): string {
  const dot = path.lastIndexOf(".");
  return dot > 0 ? `${path.slice(0, dot)}${suffix}${path.slice(dot)}` : `${path}${suffix}`;
}

async function download(url: string, dest: string) {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`download ${res.status}`);
  await pipeline(Readable.fromWeb(res.body as never), createWriteStream(dest));
}

async function tusUpload(supabaseUrl: string, serviceKey: string, key: string, file: string, contentType: string) {
  const host = new URL(supabaseUrl).hostname.match(/^([a-z0-9-]+)\.supabase\.co$/i)?.[1];
  const endpoint = host ? `https://${host}.storage.supabase.co/storage/v1/upload/resumable` : `${supabaseUrl}/storage/v1/upload/resumable`;
  const size = statSync(file).size;
  await new Promise<void>((resolve, reject) => {
    const upload = new Upload(createReadStream(file), {
      endpoint,
      uploadSize: size,
      chunkSize: 6 * 1024 * 1024, // Supabase requires 6 MB chunks
      retryDelays: [0, 3000, 5000, 10000, 20000],
      headers: { authorization: `Bearer ${serviceKey}`, apikey: serviceKey, "x-upsert": "false" },
      metadata: { bucketName: BUCKET, objectName: key, contentType, cacheControl: "3600" },
      removeFingerprintOnSuccess: true,
      onError: reject,
      onSuccess: () => resolve(),
    });
    upload.start();
  });
}

async function candidates(db: SupabaseClient, businessId: string, scope: string, limit: number) {
  let ids: string[] | null = null;
  if (scope === "portfolio") {
    const { data } = await db.from("business_settings").select("portfolio:settings->portfolio").eq("business_id", businessId).maybeSingle();
    const entries = ((data as { portfolio?: { entries?: { mediaIds?: string[] }[] } } | null)?.portfolio?.entries ?? []);
    ids = [...new Set(entries.flatMap((e) => e.mediaIds ?? []))].slice(0, 200);
    if (!ids.length) return [];
  }
  let q = db
    .from("media_assets")
    .select("id, file_path, file_size, mime_type, visibility, project_id")
    .eq("business_id", businessId)
    .eq("media_type", "video")
    .eq("media_source", "upload")
    .neq("visibility", "admin")
    .not("project_id", "is", null)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (ids) q = q.in("id", ids);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as { id: string; file_path: string; file_size: number | null; mime_type: string | null }[];
}

async function main() {
  const env = { ...loadEnv(), ...process.env };
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  const apply = flag("apply");
  const limit = Math.min(Math.max(Number(arg("limit") ?? 5) || 5, 1), 25);
  const pauseMs = Math.max(Number(arg("pause-ms") ?? 5000) || 5000, 1000);
  const scope = arg("scope") === "client-visible" ? "client-visible" : "portfolio";
  console.log(`Target Supabase project: ${new URL(url).hostname.split(".")[0]}`);
  console.log(`Mode: ${apply ? "APPLY (writes Storage + file_size)" : "DRY RUN (read-only)"}  scope=${scope} limit=${limit}`);

  const db = createClient(url, key, { auth: { persistSession: false } });
  const slug = arg("slug");
  const businessIdArg = arg("business-id");
  if (!slug && !businessIdArg) throw new Error("Pass --slug=<business slug> or --business-id=<uuid>.");
  const bq = db.from("businesses").select("id, name").limit(1);
  const { data: biz } = businessIdArg ? await bq.eq("id", businessIdArg) : await bq.eq("slug", slug as string);
  const business = biz?.[0];
  if (!business) throw new Error("Business not found.");
  console.log(`Business: ${business.name}`);

  const rows = await candidates(db, business.id, scope, limit);
  console.log(`Candidates: ${rows.length}`);
  const log: Record<string, unknown>[] = [];
  const work = apply ? mkdtempSync(join(tmpdir(), "faststart-")) : null;

  try {
    for (const row of rows) {
      const entry: Record<string, unknown> = { id: row.id, path: row.file_path };
      log.push(entry);
      if (!/\.(mp4|m4v|mov)$/i.test(row.file_path)) {
        entry.result = "skipped: not mp4/mov";
        console.log(`- ${row.id} skipped (not MP4/MOV)`);
        continue;
      }
      const { data: signed } = await db.storage.from(BUCKET).createSignedUrl(row.file_path, 3600);
      if (!signed?.signedUrl) {
        entry.result = "skipped: could not sign";
        continue;
      }
      const before = await probe(signed.signedUrl);
      entry.before = before;
      if (before.moov !== "end") {
        entry.result = `skipped: moov ${before.moov}`;
        console.log(`- ${row.id} moov ${before.moov}, nothing to do`);
        continue;
      }
      console.log(`- ${row.id} moov at END, ${(before.size / 1e6).toFixed(1)} MB, ${before.duration.toFixed(1)} s${apply ? "" : "  (would remux)"}`);
      if (!apply || !work) {
        entry.result = "would remux";
        await sleep(Math.min(pauseMs, 2000));
        continue;
      }

      const ext = row.file_path.slice(row.file_path.lastIndexOf("."));
      const inFile = join(work, `in${ext}`);
      const outFile = join(work, `out${ext}`);
      await download(signed.signedUrl, inFile);
      await run("ffmpeg", ["-y", "-v", "error", "-i", inFile, "-map", "0", "-c", "copy", "-movflags", "+faststart", outFile], {
        timeout: 30 * 60_000,
        maxBuffer: 16 * 1024 * 1024,
      });
      const local = await probe(outFile);
      if (local.moov !== "front" || !sameMedia(before, local)) {
        entry.result = "aborted: local verify failed";
        entry.local = local;
        console.log(`  local verify FAILED, original untouched`);
        continue;
      }

      const tempKey = siblingKey(row.file_path, "-faststart");
      const backupKey = `${row.file_path}${BACKUP_SUFFIX}`;
      await tusUpload(url, key, tempKey, outFile, row.mime_type || "video/mp4");
      const { data: tempSigned } = await db.storage.from(BUCKET).createSignedUrl(tempKey, 3600);
      const remote = tempSigned?.signedUrl ? await probe(tempSigned.signedUrl) : null;
      if (!remote || remote.moov !== "front" || !sameMedia(before, remote)) {
        await db.storage.from(BUCKET).remove([tempKey]);
        entry.result = "aborted: uploaded copy failed verify (removed it), original untouched";
        console.log(`  remote verify FAILED, original untouched`);
        continue;
      }

      const m1 = await db.storage.from(BUCKET).move(row.file_path, backupKey);
      if (m1.error) {
        entry.result = `aborted: could not move original aside (${m1.error.message}); remux left at ${tempKey}`;
        continue;
      }
      const m2 = await db.storage.from(BUCKET).move(tempKey, row.file_path);
      if (m2.error) {
        await db.storage.from(BUCKET).move(backupKey, row.file_path);
        entry.result = `aborted: swap failed (${m2.error.message}); original restored; remux left at ${tempKey}`;
        continue;
      }
      const newSize = statSync(outFile).size;
      await db.from("media_assets").update({ file_size: newSize }).eq("id", row.id).eq("business_id", business.id);
      entry.result = "remuxed";
      entry.backupKey = backupKey;
      entry.sizeBefore = before.size;
      entry.sizeAfter = newSize;
      console.log(`  remuxed; original kept at ${backupKey}`);
      rmSync(inFile, { force: true });
      rmSync(outFile, { force: true });
      await sleep(pauseMs);
    }
  } finally {
    if (work) rmSync(work, { recursive: true, force: true });
    mkdirSync(join(process.cwd(), "scripts/out"), { recursive: true });
    const file = join(process.cwd(), `scripts/out/faststart-remux-${Date.now()}.json`);
    writeFileSync(file, JSON.stringify({ apply, business: business.name, log }, null, 2));
    console.log(`Log: ${file}`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
