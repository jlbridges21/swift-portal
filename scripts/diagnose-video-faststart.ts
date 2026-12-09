/**
 * Phase 0 (item 16): why do portfolio videos take ~13 s to start?
 *
 * READ-ONLY. For one business, picks at most 2 published portfolio videos and runs ffprobe on a
 * short-lived signed URL of each original to report:
 *   - whether the MP4 `moov` atom sits before `mdat` (faststart) or at the end of the file
 *   - width/height, codec, duration, bit_rate, size
 *
 * Live DB access: 3 tiny reads (business by name/slug, that business's settings row, media_assets
 * `id in (published ids)` limit 2). Storage: 2 signed URLs (10 min). ffprobe only reads byte ranges.
 * Nothing is written.
 *
 * Usage:
 *   npx tsx scripts/diagnose-video-faststart.ts                 # Elevated Exposures (name ilike)
 *   npx tsx scripts/diagnose-video-faststart.ts --slug=<slug>
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env.local, ffprobe on PATH.
 */
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { promisify } from "node:util";
import { createClient } from "@supabase/supabase-js";

const run = promisify(execFile);
const BUCKET = "project-media";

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

function arg(name: string): string | undefined {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : undefined;
}

export function projectRef(url: string): string {
  try {
    return new URL(url).hostname.split(".")[0] ?? url;
  } catch {
    return url;
  }
}

/** Order of the first moov/mdat boxes in `ffprobe -v trace` output. */
export function moovPosition(trace: string): "front" | "end" | "unknown" {
  const order: string[] = [];
  for (const m of trace.matchAll(/type:'(moov|mdat)'/g)) {
    order.push(m[1]!);
    if (order.length === 2) break;
  }
  if (order[0] === "moov") return "front";
  if (order[0] === "mdat") return "end";
  return "unknown";
}

async function probe(url: string) {
  // trace output is huge; we only need the first two box headers.
  let trace = "";
  try {
    const r = await run("ffprobe", ["-v", "trace", "-i", url], { maxBuffer: 64 * 1024 * 1024, timeout: 120_000 });
    trace = `${r.stdout}\n${r.stderr}`;
  } catch (e) {
    const err = e as { stdout?: string; stderr?: string };
    trace = `${err.stdout ?? ""}\n${err.stderr ?? ""}`;
  }
  const boxes = [...trace.matchAll(/type:'(moov|mdat)'[^\n]*/g)].slice(0, 2).map((m) => m[0]);
  const json = await run(
    "ffprobe",
    ["-v", "error", "-print_format", "json", "-show_entries", "format=bit_rate,size,duration,format_name:stream=codec_type,codec_name,width,height,bit_rate,r_frame_rate", url],
    { timeout: 60_000 }
  );
  return { moov: moovPosition(trace), boxes, info: JSON.parse(json.stdout) as Record<string, unknown> };
}

async function main() {
  const env = { ...loadEnv(), ...process.env };
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  console.log(`Target Supabase project: ${projectRef(url)} (READ-ONLY)`);
  const db = createClient(url, key, { auth: { persistSession: false } });

  const slug = arg("slug");
  const bizQuery = db.from("businesses").select("id, name, slug").limit(2);
  const { data: biz, error: bizErr } = slug ? await bizQuery.eq("slug", slug) : await bizQuery.ilike("name", "%elevated%exposures%");
  if (bizErr) throw new Error(`business lookup: ${bizErr.message}`);
  if (!biz?.length) throw new Error("No matching business.");
  if (biz.length > 1) console.warn(`Several businesses matched; using the first: ${biz.map((b) => b.name).join(", ")}`);
  const business = biz[0]!;
  console.log(`Business: ${business.name} (${business.slug})`);

  const { data: settingsRow, error: setErr } = await db
    .from("business_settings")
    .select("portfolio:settings->portfolio")
    .eq("business_id", business.id)
    .maybeSingle();
  if (setErr) throw new Error(`settings: ${setErr.message}`);
  const entries = ((settingsRow as { portfolio?: { entries?: { mediaIds?: string[] }[] } } | null)?.portfolio?.entries ?? []);
  const ids = [...new Set(entries.flatMap((e) => e.mediaIds ?? []))].slice(0, 60);
  console.log(`Published portfolio entries: ${entries.length}, approved media ids: ${ids.length}`);
  if (!ids.length) return;

  const { data: videos, error: vErr } = await db
    .from("media_assets")
    .select("id, file_name, file_path, file_size, width, height")
    .in("id", ids)
    .eq("media_type", "video")
    .eq("media_source", "upload")
    .limit(2);
  if (vErr) throw new Error(`media_assets: ${vErr.message}`);
  if (!videos?.length) {
    console.log("No uploaded videos among the published portfolio media.");
    return;
  }

  for (const v of videos) {
    console.log(`\n--- ${v.id}  (${(v.file_path as string).split(".").pop()}, db file_size=${v.file_size ?? "?"})`);
    const { data: signed, error: sErr } = await db.storage.from(BUCKET).createSignedUrl(v.file_path as string, 600);
    if (sErr || !signed?.signedUrl) {
      console.log(`  could not sign: ${sErr?.message}`);
      continue;
    }
    const t0 = Date.now();
    try {
      const r = await probe(signed.signedUrl);
      const fmt = (r.info.format ?? {}) as Record<string, string>;
      const streams = (r.info.streams ?? []) as Record<string, string | number>[];
      const video = streams.find((s) => s.codec_type === "video") ?? {};
      const mb = Number(fmt.size) / 1e6;
      const mbps = Number(fmt.bit_rate) / 1e6;
      console.log(`  moov: ${r.moov.toUpperCase()}   boxes: ${r.boxes.join(" | ") || "(none found)"}`);
      console.log(`  ${video.codec_name} ${video.width}x${video.height} @ ${video.r_frame_rate}  duration ${Number(fmt.duration).toFixed(1)}s`);
      console.log(`  size ${mb.toFixed(1)} MB   bitrate ${mbps.toFixed(1)} Mbps   container ${fmt.format_name}`);
      console.log(`  ~MB to buffer 3s of playback: ${((mbps * 3) / 8).toFixed(1)}   probe time ${((Date.now() - t0) / 1000).toFixed(1)}s`);
    } catch (e) {
      console.log(`  ffprobe failed: ${(e as Error).message.split("\n")[0]}`);
    }
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
