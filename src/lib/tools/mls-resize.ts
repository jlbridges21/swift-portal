/**
 * MLS photo resizer: pure sizing, quality search and naming helpers. No React, no DOM, no
 * network, so it can be tested with plain Node. The browser side (decode, draw, encode) lives
 * in src/components/tools/mls-resizer.tsx.
 *
 * Preset figures come only from the published MLS limits in
 * src/content/blog/mls-photo-size-requirements.tsx (checked December 16, 2026).
 */

/** 1 MB = 1,000,000 bytes here, so a file under the cap is also under it if the MLS means 1,048,576. */
export const BYTES_PER_MB = 1_000_000;

export const LONG_EDGE_MIN = 320;
export const LONG_EDGE_MAX = 8000;
export const MAX_MB_MIN = 0.2;
export const MAX_MB_MAX = 50;

/** JPEG quality range searched to get under the size cap. Below the floor, photos look visibly worse. */
export const QUALITY_MAX = 0.92;
export const QUALITY_FLOOR = 0.5;

export type MlsPresetId = "default" | "mred" | "canopy" | "flexmls" | "custom";

export type MlsPreset = {
  id: MlsPresetId;
  label: string;
  /** Longest side, in pixels. */
  longEdge: number;
  /** Optional cap on the shorter side (Flexmls publishes 3000 x 2000, not a square box). */
  shortEdge?: number;
  maxMb: number;
  /** Where the numbers come from. */
  basis: string;
  source?: { href: string; label: string };
};

export const MLS_SOURCES = {
  mred: "https://mredllc.freshdesk.com/support/solutions/articles/36000379999-what-do-i-do-if-my-listing-photos-aren-t-uploading-",
  canopy: "https://support.canopymls.com/kb/article/125-matrix-images-a-guide",
  flexmls: "https://help.flexmls.com/en/add-or-change-listing-photos.html",
  crmls: "https://kb.crmls.org/knowledgebase/flex-add-change-listing-photos/",
  armls: "https://armls.com/all-about-armls-photo-rules",
  realcomp:
    "https://realcomp.moveinmichigan.com/News-Events/Feature-2025/July-2025/Important-Photo-Upload-Guidelines-for-Add-Edit-Users",
} as const;

export const MLS_PRESETS: readonly MlsPreset[] = [
  {
    id: "default",
    label: "Safe default (2048 px, under 3 MB)",
    longEdge: 2048,
    maxMb: 3,
    basis:
      "Our practical default, not an MLS rule: it fits every published limit we found across eight MLSs and the Flexmls platform.",
  },
  {
    id: "mred",
    label: "MRED (Chicago area)",
    longEdge: 1920,
    maxMb: 3,
    basis: "MRED caps photos at 3 MB and recommends 1920 x 1080.",
    source: { href: MLS_SOURCES.mred, label: "MRED support" },
  },
  {
    id: "canopy",
    label: "Canopy MLS (Carolinas)",
    longEdge: 3000,
    maxMb: 6,
    basis: "Canopy caps photos at 6 MB and 3000 x 3000 pixels, and recommends at least 2048 x 1536.",
    source: { href: MLS_SOURCES.canopy, label: "Canopy Matrix images guide" },
  },
  {
    id: "flexmls",
    label: "Flexmls MLSs (e.g. CRMLS, ARMLS)",
    longEdge: 3000,
    shortEdge: 2000,
    maxMb: 15,
    basis: "Flexmls accepts up to 3000 x 2000 pixels and 15 MB per photo by default; CRMLS and ARMLS publish the same limits.",
    source: { href: MLS_SOURCES.flexmls, label: "Flexmls help" },
  },
  {
    id: "custom",
    label: "Custom",
    longEdge: 2048,
    maxMb: 3,
    basis: "Your own long edge and file-size cap.",
  },
];

export function getPreset(id: MlsPresetId): MlsPreset {
  return MLS_PRESETS.find((p) => p.id === id) ?? MLS_PRESETS[0];
}

export type Size = { width: number; height: number };

/**
 * Output dimensions that fit inside the long edge (and optional short edge), keeping the
 * aspect ratio. Never upscales: a photo already inside the limits keeps its size.
 */
export function fitDimensions(src: Size, limits: { longEdge: number; shortEdge?: number }): Size & { resized: boolean } {
  const w = Math.max(1, Math.round(src.width));
  const h = Math.max(1, Math.round(src.height));
  const long = Math.max(w, h);
  const short = Math.min(w, h);
  const longLimit = Math.max(1, Math.floor(limits.longEdge));
  const shortLimit = limits.shortEdge && limits.shortEdge > 0 ? Math.floor(limits.shortEdge) : Number.POSITIVE_INFINITY;
  const scale = Math.min(1, longLimit / long, shortLimit / short);
  if (scale >= 1) return { width: w, height: h, resized: false };
  const width = Math.max(1, Math.round(w * scale));
  const height = Math.max(1, Math.round(h * scale));
  // Rounding never pushes a side past its limit.
  const outLong = Math.min(Math.max(width, height), longLimit);
  const outShort = Math.min(Math.min(width, height), shortLimit);
  return w >= h ? { width: outLong, height: outShort, resized: true } : { width: outShort, height: outLong, resized: true };
}

/**
 * Halving steps for a high-quality downscale: each step at most halves, which avoids the
 * aliasing a single large drawImage reduction can cause. Ends at the target size.
 */
export function downscaleSteps(src: Size, target: Size): Size[] {
  const steps: Size[] = [];
  let cur = { width: src.width, height: src.height };
  while (cur.width / 2 > target.width && cur.height / 2 > target.height) {
    cur = { width: Math.round(cur.width / 2), height: Math.round(cur.height / 2) };
    steps.push(cur);
  }
  steps.push({ width: target.width, height: target.height });
  return steps;
}

export function mbToBytes(mb: number): number {
  return Math.floor(mb * BYTES_PER_MB);
}

export type QualityResult<T> = { output: T; quality: number; fits: boolean };

/**
 * Find the highest JPEG quality whose output is under `capBytes`. Tries the top quality first
 * (most photos fit straight away), then the floor (if even that is too big, stop and report),
 * then a short binary search in between. At most 2 + `iterations` encodes.
 */
export async function findQualityUnderCap<T extends { size: number }>(
  encode: (quality: number) => Promise<T>,
  capBytes: number,
  opts: { max?: number; floor?: number; iterations?: number } = {}
): Promise<QualityResult<T>> {
  const max = opts.max ?? QUALITY_MAX;
  const floor = opts.floor ?? QUALITY_FLOOR;
  const iterations = opts.iterations ?? 4;

  const top = await encode(max);
  if (top.size <= capBytes) return { output: top, quality: max, fits: true };
  const bottom = await encode(floor);
  if (bottom.size > capBytes) return { output: bottom, quality: floor, fits: false };

  let lo = floor;
  let hi = max;
  let best: QualityResult<T> = { output: bottom, quality: floor, fits: true };
  for (let i = 0; i < iterations; i++) {
    const mid = Math.round(((lo + hi) / 2) * 100) / 100;
    if (mid <= lo || mid >= hi) break;
    const out = await encode(mid);
    if (out.size <= capBytes) {
      best = { output: out, quality: mid, fits: true };
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return best;
}

/** "kitchen photo (1).HEIC" → "kitchen-photo-1-mls.jpg". MLS uploaders reject special characters. */
export function outputFileName(original: string, suffix = "mls"): string {
  const base = original.replace(/\.[^./\\]+$/, "");
  const safe = base
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  return `${safe || "photo"}-${suffix}.jpg`;
}

/** Make names unique inside one ZIP: a.jpg, a-2.jpg, a-3.jpg. */
export function uniqueNames(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((n) => {
    const key = n.toLowerCase();
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    if (count === 1) return n;
    return n.replace(/(\.[^.]+)?$/, (ext) => `-${count}${ext}`);
  });
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 KB";
  if (bytes < BYTES_PER_MB) return `${Math.max(1, Math.round(bytes / 1000))} KB`;
  return `${(bytes / BYTES_PER_MB).toFixed(bytes < 10 * BYTES_PER_MB ? 2 : 1)} MB`;
}

/** File types the resizer accepts from the picker. HEIC is attempted only if the browser can decode it. */
export const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export function isHeic(file: { name: string; type: string }): boolean {
  return /hei[cf]$/i.test(file.type) || /\.hei[cf]$/i.test(file.name);
}

export function clampSettings(s: { longEdge: number; maxMb: number }): { longEdge: number; maxMb: number } {
  const longEdge = Number.isFinite(s.longEdge) ? Math.round(Math.min(LONG_EDGE_MAX, Math.max(LONG_EDGE_MIN, s.longEdge))) : 2048;
  const maxMb = Number.isFinite(s.maxMb) ? Math.min(MAX_MB_MAX, Math.max(MAX_MB_MIN, s.maxMb)) : 3;
  return { longEdge, maxMb };
}
