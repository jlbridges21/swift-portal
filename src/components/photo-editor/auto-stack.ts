"use client";

/**
 * Auto-stack: finds exposure brackets among the session's photos so they can be HDR merged.
 *
 * A bracket is a run of neighbouring photos (filmstrip order = shooting order) that show the same
 * scene at different brightness. Scene similarity uses a rank correlation of tiny grayscale
 * thumbnails, which ignores exposure changes (any brighter/darker version of a scene keeps its
 * pixel ranking, apart from clipped areas). A run only counts as a bracket when its brightness
 * actually varies; a burst of identical exposures isn't one. A new bracket starts when the
 * brightness comes back to where the current one started (cameras repeat the same sequence).
 */
import { HDR_MERGE_MAX_PHOTOS, type PhotoEditorPhoto } from "@/lib/photo-editor/shared";

const SIG_W = 32;
const SIG_H = 24;
/** Rank correlation two frames of one bracket keep (lower when frames are heavily clipped). */
const SAME_SCENE = 0.72;
/** Mean brightness change (0..1) that counts as a different exposure. */
const EXPOSURE_STEP = 0.035;
/** Brightness close to the bracket's first frame: the camera started a new bracket. */
const RESTART_TOLERANCE = 0.02;

type Signature = { ranks: Float32Array; mean: number; aspect: number };

async function signatureOf(url: string): Promise<Signature | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const bitmap = await createImageBitmap(await res.blob());
    const aspect = bitmap.width / bitmap.height;
    const canvas = document.createElement("canvas");
    canvas.width = SIG_W;
    canvas.height = SIG_H;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0, SIG_W, SIG_H);
    bitmap.close();
    const px = ctx.getImageData(0, 0, SIG_W, SIG_H).data;
    const n = SIG_W * SIG_H;
    const gray = new Float32Array(n);
    let sum = 0;
    for (let i = 0; i < n; i++) {
      gray[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
      sum += gray[i];
    }
    // Ranks (ties share their average rank).
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => gray[a] - gray[b]);
    const ranks = new Float32Array(n);
    for (let i = 0; i < n; ) {
      let j = i;
      while (j + 1 < n && gray[order[j + 1]] === gray[order[i]]) j++;
      const r = (i + j) / 2;
      for (let k = i; k <= j; k++) ranks[order[k]] = r;
      i = j + 1;
    }
    return { ranks, mean: sum / n, aspect };
  } catch {
    return null;
  }
}

function spearman(a: Float32Array, b: Float32Array): number {
  const n = a.length;
  const m = (n - 1) / 2;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i] - m;
    const y = b[i] - m;
    num += x * y;
    da += x * x;
    db += y * y;
  }
  return da && db ? num / Math.sqrt(da * db) : 0;
}

export type DetectedStack = { ids: string[] };

/**
 * Brackets among `photos` (in order). `thumbOf` returns an image URL for a photo (the editor's
 * current preview or its grid thumbnail). Photos without a usable thumbnail are skipped.
 */
export async function detectBrackets(
  photos: PhotoEditorPhoto[],
  thumbOf: (photo: PhotoEditorPhoto) => string | null,
  onProgress?: (done: number, total: number) => void
): Promise<DetectedStack[]> {
  const sigs: (Signature | null)[] = [];
  let done = 0;
  // A few at a time: thumbnails are small, but a 200-photo session shouldn't fire 200 requests.
  const queue = photos.map((p, i) => ({ p, i }));
  const workers = Array.from({ length: 6 }, async () => {
    for (;;) {
      const item = queue.shift();
      if (!item) return;
      const url = thumbOf(item.p);
      sigs[item.i] = url ? await signatureOf(url) : null;
      onProgress?.(++done, photos.length);
    }
  });
  await Promise.all(workers);

  const stacks: DetectedStack[] = [];
  let group: number[] = [];
  const flush = () => {
    if (group.length >= 2) {
      const means = group.map((i) => sigs[i]!.mean);
      if (Math.max(...means) - Math.min(...means) >= EXPOSURE_STEP * 1.5) {
        stacks.push({ ids: group.map((i) => photos[i].id) });
      }
    }
    group = [];
  };
  for (let i = 0; i < photos.length; i++) {
    const s = sigs[i];
    if (!s) {
      flush();
      continue;
    }
    if (!group.length) {
      group = [i];
      continue;
    }
    const first = sigs[group[0]]!;
    const prev = sigs[group[group.length - 1]]!;
    const sameShape = Math.abs(first.aspect - s.aspect) < 0.02;
    const sameScene = sameShape && spearman(first.ranks, s.ranks) >= SAME_SCENE && spearman(prev.ranks, s.ranks) >= SAME_SCENE;
    const differentExposure = Math.abs(s.mean - prev.mean) >= EXPOSURE_STEP;
    const restarts = group.length >= 2 && Math.abs(s.mean - first.mean) < RESTART_TOLERANCE;
    if (sameScene && differentExposure && !restarts && group.length < HDR_MERGE_MAX_PHOTOS) {
      group.push(i);
    } else {
      flush();
      group = [i];
    }
  }
  flush();
  return stacks;
}
