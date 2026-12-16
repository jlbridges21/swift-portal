/**
 * Video file size and upload time math. Pure functions, no React.
 *
 * Units (decimal, the convention internet speeds and drive makers use):
 *   1 megabit (Mb) = 1,000,000 bits; 1 byte = 8 bits
 *   1 megabyte (MB) = 1,000,000 bytes = 8 megabits
 *   1 gigabyte (GB) = 1,000 MB
 * So a clip's size in MB = bitrate (Mbps) × seconds ÷ 8, and upload seconds = MB × 8 ÷ Mbps.
 * Operating systems that count in binary units (macOS before 10.6, Windows Explorer) show
 * the same file as a slightly smaller "GB" number (1 GiB = 1,073.74 MB).
 */

export const MB_PER_GB = 1000;

/** Megabytes from an average bitrate (megabits per second) and a duration in seconds. */
export function fileSizeMB(bitrateMbps: number, seconds: number): number {
  if (!(bitrateMbps > 0) || !(seconds > 0)) return 0;
  return (bitrateMbps * seconds) / 8;
}

/**
 * Seconds to upload `sizeMB` at `uploadMbps`, using only `efficiencyPct` of the line speed.
 * Real uploads rarely reach the advertised or tested speed because of protocol overhead,
 * Wi-Fi, other traffic and the receiving server, so the default assumption is 85%.
 */
export function uploadSeconds(sizeMB: number, uploadMbps: number, efficiencyPct = 85): number | null {
  if (!(sizeMB > 0)) return 0;
  const effective = uploadMbps * (efficiencyPct / 100);
  if (!(effective > 0)) return null;
  return (sizeMB * 8) / effective;
}

export type SizeMode = "bitrate" | "size";

export type UploadItem = {
  id: string;
  label: string;
  mode: SizeMode;
  /** Average video bitrate, Mbps (mode "bitrate"). */
  bitrateMbps: number;
  /** Clip length (mode "bitrate"). */
  minutes: number;
  seconds: number;
  /** Known file size in GB (mode "size"). */
  sizeGB: number;
  /** How many files like this one. */
  count: number;
};

export type UploadState = {
  items: UploadItem[];
  uploadMbps: number;
  efficiencyPct: number;
};

export function itemSizeMB(item: UploadItem): number {
  const each = item.mode === "size" ? Math.max(0, item.sizeGB) * MB_PER_GB : fileSizeMB(item.bitrateMbps, item.minutes * 60 + item.seconds);
  return each * Math.max(0, Math.round(item.count));
}

export type UploadResult = {
  perItemMB: number[];
  totalMB: number;
  totalFiles: number;
  /** Seconds at the effective speed, or null if the speed is zero. */
  seconds: number | null;
  effectiveMbps: number;
};

export function calculateUpload(state: UploadState): UploadResult {
  const perItemMB = state.items.map(itemSizeMB);
  const totalMB = perItemMB.reduce((a, b) => a + b, 0);
  return {
    perItemMB,
    totalMB,
    totalFiles: state.items.reduce((a, i) => a + Math.max(0, Math.round(i.count)), 0),
    seconds: uploadSeconds(totalMB, state.uploadMbps, state.efficiencyPct),
    effectiveMbps: state.uploadMbps * (state.efficiencyPct / 100),
  };
}

/** "750 MB", "1.6 GB", "12.4 GB". */
export function formatSize(mb: number): string {
  if (!(mb > 0)) return "0 MB";
  if (mb < 1) return `${(mb * 1000).toLocaleString("en-US", { maximumFractionDigits: 0 })} KB`;
  if (mb < MB_PER_GB) return `${mb.toLocaleString("en-US", { maximumFractionDigits: mb < 10 ? 1 : 0 })} MB`;
  const gb = mb / MB_PER_GB;
  return `${gb.toLocaleString("en-US", { maximumFractionDigits: gb < 100 ? 2 : 1 })} GB`;
}

/** "45 sec", "26 min 40 sec", "3 hr 12 min". */
export function formatDuration(seconds: number | null): string {
  if (seconds === null || !Number.isFinite(seconds)) return "Enter an upload speed";
  const s = Math.round(seconds);
  if (s < 60) return `${s} sec`;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h === 0) return sec ? `${m} min ${sec} sec` : `${m} min`;
  if (h >= 48) return `${(s / 86400).toLocaleString("en-US", { maximumFractionDigits: 1 })} days`;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

export type BitratePreset = { id: string; label: string; mbps: number; group: "youtube" | "camera"; source: { label: string; href: string } };

const YT = { label: "YouTube Help: recommended upload encoding settings", href: "https://support.google.com/youtube/answer/1722171" };

/**
 * Example bitrates. YouTube's are its recommended upload bitrates for SDR video (upper end
 * of the 4K range used). Camera figures are each manufacturer's published maximum, so real
 * files at lower settings are often smaller. Checked December 16, 2026.
 */
export const BITRATE_PRESETS: readonly BitratePreset[] = [
  { id: "yt-1080-30", label: "1080p, 24 to 30 fps (YouTube recommended)", mbps: 8, group: "youtube", source: YT },
  { id: "yt-1080-60", label: "1080p, 48 to 60 fps (YouTube recommended)", mbps: 12, group: "youtube", source: YT },
  { id: "yt-1440-30", label: "1440p, 24 to 30 fps (YouTube recommended)", mbps: 16, group: "youtube", source: YT },
  { id: "yt-4k-30", label: "4K, 24 to 30 fps (YouTube recommended, top of 35 to 45)", mbps: 45, group: "youtube", source: YT },
  { id: "yt-4k-60", label: "4K, 48 to 60 fps (YouTube recommended, top of 53 to 68)", mbps: 68, group: "youtube", source: YT },
  { id: "dji-mini-4-pro", label: "DJI Mini 4 Pro, max bitrate", mbps: 150, group: "camera", source: { label: "DJI Mini 4 Pro specs", href: "https://www.dji.com/mini-4-pro/specs" } },
  { id: "dji-air-3s", label: "DJI Air 3S, max bitrate", mbps: 130, group: "camera", source: { label: "DJI Air 3S specs", href: "https://www.dji.com/air-3s/specs" } },
  { id: "dji-mavic-3-pro", label: "DJI Mavic 3 Pro, Hasselblad camera, H.264/H.265 max", mbps: 200, group: "camera", source: { label: "DJI Mavic 3 Pro specs", href: "https://www.dji.com/global/mavic-3-pro/specs" } },
  { id: "dji-mavic-3-pro-prores", label: "DJI Mavic 3 Pro Cine, ProRes 422 HQ max", mbps: 3772, group: "camera", source: { label: "DJI Mavic 3 Pro specs", href: "https://www.dji.com/global/mavic-3-pro/specs" } },
];

let nextId = 0;
export function newItem(patch: Partial<UploadItem> = {}): UploadItem {
  nextId += 1;
  return { id: `f${Date.now().toString(36)}${nextId}`, label: "", mode: "bitrate", bitrateMbps: 45, minutes: 2, seconds: 0, sizeGB: 1, count: 1, ...patch };
}

export const UPLOAD_DEFAULTS: UploadState = {
  items: [{ id: "f0", label: "Listing video", mode: "bitrate", bitrateMbps: 45, minutes: 2, seconds: 0, sizeGB: 1, count: 1 }],
  uploadMbps: 20,
  efficiencyPct: 85,
};

const num = (v: unknown, min: number, max: number, fallback: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
};

/** Clean up state restored from storage or a shared link. */
export function sanitizeUploadState(s: UploadState): UploadState {
  const items = (Array.isArray(s.items) ? s.items : []).slice(0, 20).map((i, idx) => ({
    id: typeof i?.id === "string" && i.id ? i.id.slice(0, 40) : `f${idx}`,
    label: typeof i?.label === "string" ? i.label.slice(0, 60) : "",
    mode: i?.mode === "size" ? ("size" as const) : ("bitrate" as const),
    bitrateMbps: num(i?.bitrateMbps, 0, 10_000, 45),
    minutes: Math.round(num(i?.minutes, 0, 1_440, 2)),
    seconds: Math.round(num(i?.seconds, 0, 59, 0)),
    sizeGB: num(i?.sizeGB, 0, 100_000, 1),
    count: Math.round(num(i?.count, 0, 10_000, 1)),
  }));
  return {
    items: items.length ? items : UPLOAD_DEFAULTS.items,
    uploadMbps: num(s.uploadMbps, 0, 100_000, UPLOAD_DEFAULTS.uploadMbps),
    efficiencyPct: num(s.efficiencyPct, 10, 100, UPLOAD_DEFAULTS.efficiencyPct),
  };
}
