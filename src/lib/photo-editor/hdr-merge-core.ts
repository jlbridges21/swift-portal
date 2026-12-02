/**
 * HDR merge of bracketed exposures — pure TypeScript (no DOM), run inside a Web Worker.
 *
 * 1. Align: median-threshold-bitmap (MTB, Ward 2003) translation search on a gray pyramid.
 *    MTB is exposure-invariant, so frames 2+ stops apart still lock together. ±255 px range.
 * 2. Fuse: Mertens exposure fusion (contrast × saturation × well-exposedness weights blended
 *    through a Laplacian pyramid), computed on a ≤1536 px working copy. That's where the
 *    tonal decisions live (which frame lights the window, which the room).
 * 3. Compose at full size: fused base + each frame's own fine detail (frame − its blurred
 *    working copy), weighted by the same fusion weights. A two-band pyramid, so a 24 MP merge
 *    needs only the input frames plus one output buffer instead of full-size float pyramids.
 *
 * Output is display-referred 8-bit sRGB, ready to edit in the Photo Editor like any JPEG.
 */

export type RgbaImage = { width: number; height: number; data: Uint8ClampedArray };

export type HdrMergeStep = "aligning" | "blending" | "composing";

export interface HdrMergeOptions {
  align?: boolean;
  /**
   * Suppress ghosts: where a frame disagrees with the reference exposure (people, trees,
   * cars, or handheld parallax that alignment can't remove), use the reference there.
   */
  deghost?: boolean;
  /** Working size for the fusion weights (long edge). */
  workingLongEdge?: number;
  onProgress?: (step: HdrMergeStep, fraction: number) => void;
}

/** Where reference pixel (X, Y) lies in a frame: (a·X + b·Y + c, d·X + e·Y + f). */
export type FrameTransform = { a: number; b: number; c: number; d: number; e: number; f: number };

export interface HdrMergeResult extends RgbaImage {
  /** Per-frame overall offset (rounded translation part of each transform). */
  shifts: { dx: number; dy: number }[];
  transforms: FrameTransform[];
  reference: number;
  /** Pixels trimmed from each edge so every frame covers the result. */
  crop: { left: number; top: number; right: number; bottom: number };
}

export class HdrMergeError extends Error {}

const WELL_EXPOSED_SIGMA = 0.2;
/** Floors keep flat areas (sky, walls) decided by exposure rather than by noise. */
const CONTRAST_FLOOR = 0.02;
const SATURATION_FLOOR = 0.02;
const MTB_EXCLUDE = 4;
/** 8 levels search ±255 px — handheld brackets drift 100–200 px on a 24 MP frame. */
const MTB_MAX_LEVELS = 8;

// ───────────────────────────────────────────────────────────────────────────── helpers

function toGray(img: RgbaImage): Uint8Array {
  const n = img.width * img.height;
  const out = new Uint8Array(n);
  const d = img.data;
  for (let i = 0, j = 0; i < n; i++, j += 4) out[i] = (d[j] * 54 + d[j + 1] * 183 + d[j + 2] * 19) >> 8;
  return out;
}

function meanOf(a: Uint8Array): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i];
  return s / Math.max(1, a.length);
}

type GrayLevel = { w: number; h: number; g: Uint8Array };

function halve(l: GrayLevel): GrayLevel {
  const w = l.w >> 1;
  const h = l.h >> 1;
  const g = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const r0 = 2 * y * l.w;
    const r1 = r0 + l.w;
    for (let x = 0; x < w; x++) {
      const i = 2 * x;
      g[y * w + x] = (l.g[r0 + i] + l.g[r0 + i + 1] + l.g[r1 + i] + l.g[r1 + i + 1] + 2) >> 2;
    }
  }
  return { w, h, g };
}

function grayPyramid(g: Uint8Array, w: number, h: number): GrayLevel[] {
  const levels: GrayLevel[] = [{ w, h, g }];
  while (levels.length < MTB_MAX_LEVELS && Math.min(levels[levels.length - 1].w, levels[levels.length - 1].h) >= 48) {
    levels.push(halve(levels[levels.length - 1]));
  }
  return levels;
}

function median(g: Uint8Array): number {
  const hist = new Uint32Array(256);
  for (let i = 0; i < g.length; i++) hist[g[i]]++;
  const half = g.length / 2;
  let acc = 0;
  for (let v = 0; v < 256; v++) {
    acc += hist[v];
    if (acc >= half) return v;
  }
  return 128;
}

/** Bitmaps for one level: threshold (above median) and exclusion (not near the median). */
function mtbBitmaps(l: GrayLevel) {
  const med = median(l.g);
  const n = l.g.length;
  const tb = new Uint8Array(n);
  const eb = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const v = l.g[i];
    tb[i] = v > med ? 1 : 0;
    eb[i] = v > med + MTB_EXCLUDE || v < med - MTB_EXCLUDE ? 1 : 0;
  }
  return { tb, eb };
}

type MtbLevel = GrayLevel & { tb: Uint8Array; eb: Uint8Array };

function mtbLevels(g: Uint8Array, w: number, h: number): MtbLevel[] {
  return grayPyramid(g, w, h).map((l) => ({ ...l, ...mtbBitmaps(l) }));
}

/** MTB mismatch over a reference-space rectangle with the frame offset by (sx, sy); null if no overlap. */
function mtbError(r: MtbLevel, m: MtbLevel, rx0: number, ry0: number, rx1: number, ry1: number, sx: number, sy: number) {
  const x0 = Math.max(rx0, -sx);
  const x1 = Math.min(rx1, r.w - sx, m.w - sx);
  const y0 = Math.max(ry0, -sy);
  const y1 = Math.min(ry1, r.h - sy, m.h - sy);
  if (x1 - x0 < 4 || y1 - y0 < 4) return null;
  let err = 0;
  const w = r.w;
  const mw = m.w;
  for (let y = y0; y < y1; y++) {
    const ri = y * w;
    const mi = (y + sy) * mw + sx;
    for (let x = x0; x < x1; x++) err += (r.tb[ri + x] ^ m.tb[mi + x]) & r.eb[ri + x] & m.eb[mi + x];
  }
  return err / ((x1 - x0) * (y1 - y0));
}

/** Best offset within ±radius around (cx, cy) on one level. */
function searchLevel(r: MtbLevel, m: MtbLevel, rect: [number, number, number, number], cx: number, cy: number, radius: number) {
  let best = { dx: cx, dy: cy, err: Infinity };
  for (let oy = -radius; oy <= radius; oy++) {
    for (let ox = -radius; ox <= radius; ox++) {
      const e = mtbError(r, m, rect[0], rect[1], rect[2], rect[3], cx + ox, cy + oy);
      if (e != null && e < best.err) best = { dx: cx + ox, dy: cy + oy, err: e };
    }
  }
  return best;
}

/** Whole-frame translation, coarse to fine: img(x+dx, y+dy) ≈ ref(x, y). */
export function mtbShift(refLevels: MtbLevel[], imgLevels: MtbLevel[]): { dx: number; dy: number } {
  let dx = 0;
  let dy = 0;
  for (let l = refLevels.length - 1; l >= 0; l--) {
    dx *= 2;
    dy *= 2;
    const r = refLevels[l];
    const best = searchLevel(r, imgLevels[l], [0, 0, r.w, r.h], dx, dy, 1);
    dx = best.dx;
    dy = best.dy;
  }
  return { dx, dy };
}

const TILE_COLS = 6;
const TILE_ROWS = 4;
/** Share of a tile's pixels that must sit on an MTB edge for its match to be trusted. */
const TILE_MIN_EDGES = 0.002;

/**
 * Handheld brackets also rotate / zoom a little between frames. Match a grid of tiles (each
 * searched around the global shift), then fit an affine transform through the tile offsets,
 * dropping outliers (moving people, flat walls). Falls back to the translation when unsure.
 */
function refineAffine(refL: MtbLevel[], imgL: MtbLevel[], global: { dx: number; dy: number }): FrameTransform {
  const fallback: FrameTransform = { a: 1, b: 0, c: global.dx, d: 0, e: 1, f: global.dy };
  const W = refL[0].w;
  const H = refL[0].h;
  const start = Math.min(3, refL.length - 1);
  const pts: { x: number; y: number; u: number; v: number }[] = [];
  for (let ty = 0; ty < TILE_ROWS; ty++) {
    for (let tx = 0; tx < TILE_COLS; tx++) {
      const x0 = Math.floor((tx * W) / TILE_COLS);
      const x1 = Math.floor(((tx + 1) * W) / TILE_COLS);
      const y0 = Math.floor((ty * H) / TILE_ROWS);
      const y1 = Math.floor(((ty + 1) * H) / TILE_ROWS);
      // Texture check on level 1 (edges in the threshold bitmap).
      const tl = refL[Math.min(1, refL.length - 1)];
      const sc = tl.w / W;
      const lx0 = Math.floor(x0 * sc), lx1 = Math.floor(x1 * sc) - 1, ly0 = Math.floor(y0 * sc), ly1 = Math.floor(y1 * sc) - 1;
      let edges = 0;
      for (let y = ly0; y < ly1; y++) {
        for (let x = lx0; x < lx1; x++) {
          const i = y * tl.w + x;
          if (tl.eb[i] && (tl.tb[i] !== tl.tb[i + 1] || tl.tb[i] !== tl.tb[i + tl.w])) edges++;
        }
      }
      if (edges < TILE_MIN_EDGES * Math.max(1, (lx1 - lx0) * (ly1 - ly0))) continue;

      let dx = Math.round(global.dx / 2 ** start);
      let dy = Math.round(global.dy / 2 ** start);
      let ok = true;
      for (let l = start; l >= 0; l--) {
        if (l !== start) {
          dx *= 2;
          dy *= 2;
        }
        const f = 2 ** l;
        const rect: [number, number, number, number] = [Math.floor(x0 / f), Math.floor(y0 / f), Math.floor(x1 / f), Math.floor(y1 / f)];
        const best = searchLevel(refL[l], imgL[l], rect, dx, dy, l === start ? 3 : 1);
        if (!Number.isFinite(best.err)) {
          ok = false;
          break;
        }
        dx = best.dx;
        dy = best.dy;
      }
      if (!ok) continue;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      pts.push({ x: cx, y: cy, u: cx + dx, v: cy + dy });
    }
  }

  let inliers = pts;
  let fit: FrameTransform | null = null;
  for (let iter = 0; iter < 4; iter++) {
    if (inliers.length < 6) return fallback;
    fit = fitAffine(inliers);
    if (!fit) return fallback;
    const f = fit;
    const res = inliers.map((p) => Math.hypot(f.a * p.x + f.b * p.y + f.c - p.u, f.d * p.x + f.e * p.y + f.f - p.v));
    const sorted = [...res].sort((a, b) => a - b);
    const limit = Math.max(2.5, 2.5 * sorted[Math.floor(sorted.length / 2)]);
    const next = inliers.filter((_, i) => res[i] <= limit);
    if (next.length === inliers.length) break;
    inliers = next;
  }
  if (!fit || inliers.length < 6) return fallback;
  // Brackets differ by a few degrees / percent at most; anything wilder is a bad fit.
  if (Math.abs(fit.a - 1) > 0.06 || Math.abs(fit.e - 1) > 0.06 || Math.abs(fit.b) > 0.06 || Math.abs(fit.d) > 0.06) return fallback;
  return fit;
}

function solve3(m: number[][], r: number[]): number[] | null {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  if (Math.abs(det) < 1e-9) return null;
  const inv = [
    [(e * i - f * h) / det, (c * h - b * i) / det, (b * f - c * e) / det],
    [(f * g - d * i) / det, (a * i - c * g) / det, (c * d - a * f) / det],
    [(d * h - e * g) / det, (b * g - a * h) / det, (a * e - b * d) / det],
  ];
  return inv.map((row) => row[0] * r[0] + row[1] * r[1] + row[2] * r[2]);
}

function fitAffine(pts: { x: number; y: number; u: number; v: number }[]): FrameTransform | null {
  // Centre for conditioning.
  const mx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
  const my = pts.reduce((s, p) => s + p.y, 0) / pts.length;
  let sxx = 0, sxy = 0, syy = 0, sx = 0, sy = 0;
  let sxu = 0, syu = 0, su = 0, sxv = 0, syv = 0, sv = 0;
  for (const p of pts) {
    const x = p.x - mx;
    const y = p.y - my;
    sxx += x * x; sxy += x * y; syy += y * y; sx += x; sy += y;
    sxu += x * p.u; syu += y * p.u; su += p.u;
    sxv += x * p.v; syv += y * p.v; sv += p.v;
  }
  const M = [[sxx, sxy, sx], [sxy, syy, sy], [sx, sy, pts.length]];
  const U = solve3(M, [sxu, syu, su]);
  const V = solve3(M, [sxv, syv, sv]);
  if (!U || !V) return null;
  // u = U0 (x - mx) + U1 (y - my) + U2
  return { a: U[0], b: U[1], c: U[2] - U[0] * mx - U[1] * my, d: V[0], e: V[1], f: V[2] - V[0] * mx - V[1] * my };
}

const apply = (t: FrameTransform, X: number, Y: number) => [t.a * X + t.b * Y + t.c, t.d * X + t.e * Y + t.f];

/** Largest inset (left, top, right, bottom) where every frame covers the reference rectangle. */
function coverCrop(transforms: FrameTransform[], W: number, H: number) {
  let L = 0, T = 0, R = 0, B = 0;
  for (let iter = 0; iter < 30; iter++) {
    let changed = false;
    for (const t of transforms) {
      const corners: [number, number, "l" | "r", "t" | "b"][] = [
        [L, T, "l", "t"], [W - 1 - R, T, "r", "t"], [L, H - 1 - B, "l", "b"], [W - 1 - R, H - 1 - B, "r", "b"],
      ];
      for (const [X, Y, sx, sy] of corners) {
        const [u, v] = apply(t, X, Y);
        if (u < 0 && sx === "l") { L += Math.ceil(-u); changed = true; }
        if (u > W - 1 && sx === "r") { R += Math.ceil(u - (W - 1)); changed = true; }
        if (v < 0 && sy === "t") { T += Math.ceil(-v); changed = true; }
        if (v > H - 1 && sy === "b") { B += Math.ceil(v - (H - 1)); changed = true; }
      }
    }
    if (!changed) break;
  }
  return { left: L, top: T, right: R, bottom: B };
}

// Float images: interleaved channels.
type FImg = { w: number; h: number; c: number; d: Float32Array };

function blurDown(src: FImg): FImg {
  // 5-tap binomial blur, then keep every second sample.
  const { w, h, c, d } = src;
  const k = [1 / 16, 4 / 16, 6 / 16, 4 / 16, 1 / 16];
  const tmp = new Float32Array(w * h * c);
  const clampX = (x: number) => (x < 0 ? 0 : x >= w ? w - 1 : x);
  const clampY = (y: number) => (y < 0 ? 0 : y >= h ? h - 1 : y);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      for (let ch = 0; ch < c; ch++) {
        let s = 0;
        for (let t = -2; t <= 2; t++) s += k[t + 2] * d[(y * w + clampX(x + t)) * c + ch];
        tmp[(y * w + x) * c + ch] = s;
      }
    }
  }
  const ow = Math.max(1, (w + 1) >> 1);
  const oh = Math.max(1, (h + 1) >> 1);
  const out = new Float32Array(ow * oh * c);
  for (let y = 0; y < oh; y++) {
    for (let x = 0; x < ow; x++) {
      for (let ch = 0; ch < c; ch++) {
        let s = 0;
        for (let t = -2; t <= 2; t++) s += k[t + 2] * tmp[(clampY(2 * y + t) * w + Math.min(w - 1, 2 * x)) * c + ch];
        out[(y * ow + x) * c + ch] = s;
      }
    }
  }
  return { w: ow, h: oh, c, d: out };
}

/** Bilinear resize (pixel-centre aligned). Used for both expand and reconstruct, so it's exact. */
function resize(src: FImg, tw: number, th: number): FImg {
  const { w, h, c, d } = src;
  const out = new Float32Array(tw * th * c);
  const sx = w / tw;
  const sy = h / th;
  for (let y = 0; y < th; y++) {
    const fy = Math.min(Math.max((y + 0.5) * sy - 0.5, 0), h - 1);
    const y0 = Math.floor(fy);
    const y1 = Math.min(h - 1, y0 + 1);
    const wy = fy - y0;
    for (let x = 0; x < tw; x++) {
      const fx = Math.min(Math.max((x + 0.5) * sx - 0.5, 0), w - 1);
      const x0 = Math.floor(fx);
      const x1 = Math.min(w - 1, x0 + 1);
      const wx = fx - x0;
      for (let ch = 0; ch < c; ch++) {
        const a = d[(y0 * w + x0) * c + ch];
        const b = d[(y0 * w + x1) * c + ch];
        const e = d[(y1 * w + x0) * c + ch];
        const f = d[(y1 * w + x1) * c + ch];
        out[(y * tw + x) * c + ch] = (a + (b - a) * wx) * (1 - wy) + (e + (f - e) * wx) * wy;
      }
    }
  }
  return { w: tw, h: th, c, d: out };
}

function gaussianPyramid(img: FImg, levels: number): FImg[] {
  const out = [img];
  for (let i = 1; i < levels; i++) out.push(blurDown(out[i - 1]));
  return out;
}

function laplacianPyramid(img: FImg, levels: number): FImg[] {
  const g = gaussianPyramid(img, levels);
  const out: FImg[] = [];
  for (let i = 0; i < levels - 1; i++) {
    const up = resize(g[i + 1], g[i].w, g[i].h);
    const d = new Float32Array(g[i].d.length);
    for (let j = 0; j < d.length; j++) d[j] = g[i].d[j] - up.d[j];
    out.push({ ...g[i], d });
  }
  out.push(g[levels - 1]);
  return out;
}

// ───────────────────────────────────────────────────────────────────────────── deghost

const GHOST_TOLERANCE = 0.07;
/** Reference values this close to black / white carry no detail to compare against. */
const GHOST_INFORMATIVE = [0.04, 0.94] as const;

function luminance(img: FImg): Float32Array {
  const n = img.w * img.h;
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) out[i] = 0.2126 * img.d[i * 3] + 0.7152 * img.d[i * 3 + 1] + 0.0722 * img.d[i * 3 + 2];
  return out;
}

/** Map `src` values onto `ref`'s tonal scale by matching their histograms (exposure + camera curve). */
function matchCurve(src: Float32Array, ref: Float32Array): Float32Array {
  const BINS = 256;
  const hs = new Float64Array(BINS);
  const hr = new Float64Array(BINS);
  for (let i = 0; i < src.length; i++) {
    hs[Math.min(BINS - 1, Math.max(0, Math.floor(src[i] * BINS)))]++;
    hr[Math.min(BINS - 1, Math.max(0, Math.floor(ref[i] * BINS)))]++;
  }
  for (let i = 1; i < BINS; i++) {
    hs[i] += hs[i - 1];
    hr[i] += hr[i - 1];
  }
  const lut = new Float32Array(BINS);
  let j = 0;
  for (let i = 0; i < BINS; i++) {
    while (j < BINS - 1 && hr[j] < hs[i]) j++;
    lut[i] = (j + 0.5) / BINS;
  }
  return lut;
}

function boxBlur(a: Float32Array, w: number, h: number, r: number): Float32Array {
  const tmp = new Float32Array(a.length);
  const out = new Float32Array(a.length);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let t = -r; t <= r; t++) {
        const xx = x + t;
        if (xx >= 0 && xx < w) { s += a[y * w + xx]; n++; }
      }
      tmp[y * w + x] = s / n;
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let t = -r; t <= r; t++) {
        const yy = y + t;
        if (yy >= 0 && yy < h) { s += tmp[yy * w + x]; n++; }
      }
      out[y * w + x] = s / n;
    }
  }
  return out;
}

/** Scale down each non-reference frame's weights where it disagrees with the reference. */
function applyDeghost(frames: FImg[], weights: FImg[], reference: number) {
  const { w, h } = frames[reference];
  const refLum = luminance(frames[reference]);
  for (let k = 0; k < frames.length; k++) {
    if (k === reference) continue;
    const lum = luminance(frames[k]);
    const lut = matchCurve(lum, refLum);
    const mismatch = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const r = refLum[i];
      const v = lum[i];
      // Only judge where both frames hold real detail; elsewhere the merge needs this frame.
      if (r < GHOST_INFORMATIVE[0] || r > GHOST_INFORMATIVE[1] || v < GHOST_INFORMATIVE[0] || v > GHOST_INFORMATIVE[1]) continue;
      mismatch[i] = Math.abs(lut[Math.min(255, Math.floor(v * 256))] - r);
    }
    // Grow and soften the ghost mask so edges of moved objects are covered too.
    const soft = boxBlur(boxBlur(mismatch, w, h, 2), w, h, 2);
    const wd = weights[k].d;
    for (let i = 0; i < w * h; i++) {
      const m = Math.max(mismatch[i], soft[i] * 2);
      wd[i] *= Math.exp(-((m / GHOST_TOLERANCE) ** 2));
    }
  }
}

// ───────────────────────────────────────────────────────────────────────────── merge

export function mergeExposures(frames: RgbaImage[], options: HdrMergeOptions = {}): HdrMergeResult {
  const { align = true, deghost = true, workingLongEdge = 1536, onProgress } = options;
  const K = frames.length;
  if (K < 2) throw new HdrMergeError("Choose at least two photos to merge.");
  const W = frames[0].width;
  const H = frames[0].height;
  for (const f of frames) {
    if (f.width !== W || f.height !== H) throw new HdrMergeError("These photos aren't the same size, so they can't be merged.");
  }

  // Reference: the frame with the median brightness (usually the "normal" exposure).
  onProgress?.("aligning", 0);
  const grays = frames.map(toGray);
  const means = grays.map(meanOf);
  const reference = means
    .map((m, i) => ({ m, i }))
    .sort((a, b) => a.m - b.m)[Math.floor((K - 1) / 2)].i;

  const transforms: FrameTransform[] = frames.map(() => ({ a: 1, b: 0, c: 0, d: 0, e: 1, f: 0 }));
  if (align) {
    const refLevels = mtbLevels(grays[reference], W, H);
    let done = 0;
    for (let k = 0; k < K; k++) {
      if (k === reference) continue;
      const imgLevels = mtbLevels(grays[k], W, H);
      transforms[k] = refineAffine(refLevels, imgLevels, mtbShift(refLevels, imgLevels));
      onProgress?.("aligning", ++done / (K - 1));
    }
  }
  grays.length = 0;
  const shifts = transforms.map((t) => ({ dx: Math.round(t.c), dy: Math.round(t.f) }));

  // Region every frame covers.
  const { left, top, right, bottom } = coverCrop(transforms, W, H);
  const OW = W - left - right;
  const OH = H - top - bottom;
  if (OW < W * 0.75 || OH < H * 0.75) {
    throw new HdrMergeError("These photos are too far apart to line up. Use frames shot from the same spot.");
  }

  // Working copies (box-averaged) of each aligned frame.
  onProgress?.("blending", 0);
  const scale = Math.min(1, workingLongEdge / Math.max(OW, OH));
  const lw = Math.max(8, Math.round(OW * scale));
  const lh = Math.max(8, Math.round(OH * scale));
  const lowFrames: FImg[] = frames.map((f, k) => {
    const sum = new Float32Array(lw * lh * 3);
    const cnt = new Float32Array(lw * lh);
    const colIdx = new Int32Array(OW);
    for (let x = 0; x < OW; x++) colIdx[x] = Math.min(lw - 1, Math.floor((x * lw) / OW));
    const t = transforms[k];
    for (let y = 0; y < OH; y++) {
      const ly = Math.min(lh - 1, Math.floor((y * lh) / OH));
      const Y = y + top;
      let u = t.a * left + t.b * Y + t.c;
      let v = t.d * left + t.e * Y + t.f;
      for (let x = 0; x < OW; x++, u += t.a, v += t.d) {
        const sxp = Math.min(W - 1, Math.max(0, Math.round(u)));
        const syp = Math.min(H - 1, Math.max(0, Math.round(v)));
        const s = (syp * W + sxp) * 4;
        const li = ly * lw + colIdx[x];
        sum[li * 3] += f.data[s];
        sum[li * 3 + 1] += f.data[s + 1];
        sum[li * 3 + 2] += f.data[s + 2];
        cnt[li]++;
      }
    }
    for (let i = 0; i < lw * lh; i++) {
      const n = cnt[i] * 255 || 255;
      sum[i * 3] /= n;
      sum[i * 3 + 1] /= n;
      sum[i * 3 + 2] /= n;
    }
    return { w: lw, h: lh, c: 3, d: sum };
  });

  // Mertens weights.
  const weights: FImg[] = lowFrames.map((img) => {
    const d = new Float32Array(lw * lh);
    const lum = new Float32Array(lw * lh);
    for (let i = 0; i < lw * lh; i++) lum[i] = 0.2126 * img.d[i * 3] + 0.7152 * img.d[i * 3 + 1] + 0.0722 * img.d[i * 3 + 2];
    const s2 = 2 * WELL_EXPOSED_SIGMA * WELL_EXPOSED_SIGMA;
    for (let y = 0; y < lh; y++) {
      for (let x = 0; x < lw; x++) {
        const i = y * lw + x;
        const l = lum[i];
        const lap = Math.abs(
          4 * l -
            lum[y * lw + Math.max(0, x - 1)] -
            lum[y * lw + Math.min(lw - 1, x + 1)] -
            lum[Math.max(0, y - 1) * lw + x] -
            lum[Math.min(lh - 1, y + 1) * lw + x]
        );
        const r = img.d[i * 3];
        const g = img.d[i * 3 + 1];
        const b = img.d[i * 3 + 2];
        const mu = (r + g + b) / 3;
        const sat = Math.sqrt(((r - mu) ** 2 + (g - mu) ** 2 + (b - mu) ** 2) / 3);
        const wellExposed =
          Math.exp(-((r - 0.5) ** 2) / s2) * Math.exp(-((g - 0.5) ** 2) / s2) * Math.exp(-((b - 0.5) ** 2) / s2);
        d[i] = (lap + CONTRAST_FLOOR) * (sat + SATURATION_FLOOR) * wellExposed + 1e-12;
      }
    }
    return { w: lw, h: lh, c: 1, d };
  });
  if (deghost) applyDeghost(lowFrames, weights, reference);
  for (let i = 0; i < lw * lh; i++) {
    let s = 0;
    for (let k = 0; k < K; k++) s += weights[k].d[i];
    for (let k = 0; k < K; k++) weights[k].d[i] /= s;
  }
  onProgress?.("blending", 0.3);

  // Laplacian-pyramid fusion of the working copies.
  const levels = Math.max(1, Math.min(9, Math.floor(Math.log2(Math.min(lw, lh))) - 2));
  let fused: FImg[] | null = null;
  for (let k = 0; k < K; k++) {
    const lap = laplacianPyramid(lowFrames[k], levels);
    const gw = gaussianPyramid(weights[k], levels);
    if (!fused) fused = lap.map((l) => ({ ...l, d: new Float32Array(l.d.length) }));
    for (let lv = 0; lv < levels; lv++) {
      const acc = fused[lv].d;
      const ld = lap[lv].d;
      const wd = gw[lv].d;
      for (let i = 0; i < wd.length; i++) {
        const w = wd[i];
        acc[i * 3] += w * ld[i * 3];
        acc[i * 3 + 1] += w * ld[i * 3 + 1];
        acc[i * 3 + 2] += w * ld[i * 3 + 2];
      }
    }
    onProgress?.("blending", 0.3 + (0.7 * (k + 1)) / K);
  }
  let base = fused![levels - 1];
  for (let lv = levels - 2; lv >= 0; lv--) {
    const up = resize(base, fused![lv].w, fused![lv].h);
    const d = fused![lv].d;
    for (let i = 0; i < d.length; i++) up.d[i] += d[i];
    base = up;
  }
  const fusedLow = base; // lw × lh × 3

  // Full-size composition: fused base + weighted per-frame detail.
  onProgress?.("composing", 0);
  const out = new Uint8ClampedArray(OW * OH * 4);
  const ux0 = new Int32Array(OW);
  const ux1 = new Int32Array(OW);
  const uwx = new Float32Array(OW);
  for (let x = 0; x < OW; x++) {
    const fx = Math.min(Math.max(((x + 0.5) * lw) / OW - 0.5, 0), lw - 1);
    ux0[x] = Math.floor(fx);
    ux1[x] = Math.min(lw - 1, ux0[x] + 1);
    uwx[x] = fx - ux0[x];
  }
  // Rows of the low-res planes interpolated vertically for the current output row.
  const rowF = new Float32Array(lw * 3);
  const rowB = lowFrames.map(() => new Float32Array(lw * 3));
  const rowW = weights.map(() => new Float32Array(lw));
  const lerpRow = (src: Float32Array, c: number, y0: number, y1: number, t: number, dst: Float32Array) => {
    const a = y0 * lw * c;
    const b = y1 * lw * c;
    for (let i = 0; i < lw * c; i++) dst[i] = src[a + i] + (src[b + i] - src[a + i]) * t;
  };
  const progressEvery = Math.max(1, Math.floor(OH / 20));
  for (let y = 0; y < OH; y++) {
    const fy = Math.min(Math.max(((y + 0.5) * lh) / OH - 0.5, 0), lh - 1);
    const y0 = Math.floor(fy);
    const y1 = Math.min(lh - 1, y0 + 1);
    const t = fy - y0;
    lerpRow(fusedLow.d, 3, y0, y1, t, rowF);
    for (let k = 0; k < K; k++) {
      lerpRow(lowFrames[k].d, 3, y0, y1, t, rowB[k]);
      lerpRow(weights[k].d, 1, y0, y1, t, rowW[k]);
    }
    const Y = y + top;
    const rowU = transforms.map((t) => t.a * left + t.b * Y + t.c);
    const rowV = transforms.map((t) => t.d * left + t.e * Y + t.f);
    const o = y * OW * 4;
    for (let x = 0; x < OW; x++) {
      const a = ux0[x];
      const b = ux1[x];
      const tx = uwx[x];
      let r = rowF[a * 3] + (rowF[b * 3] - rowF[a * 3]) * tx;
      let g = rowF[a * 3 + 1] + (rowF[b * 3 + 1] - rowF[a * 3 + 1]) * tx;
      let bl = rowF[a * 3 + 2] + (rowF[b * 3 + 2] - rowF[a * 3 + 2]) * tx;
      for (let k = 0; k < K; k++) {
        const wk = rowW[k][a] + (rowW[k][b] - rowW[k][a]) * tx;
        if (wk < 1e-4) continue;
        const bk = rowB[k];
        const tr = transforms[k];
        const u = Math.min(W - 1, Math.max(0, rowU[k] + tr.a * x));
        const v = Math.min(H - 1, Math.max(0, rowV[k] + tr.d * x));
        const x0 = u | 0;
        const y0 = v | 0;
        const fx = u - x0;
        const fy = v - y0;
        const x1 = x0 + 1 < W ? x0 + 1 : x0;
        const y1 = y0 + 1 < H ? y0 + 1 : y0;
        const d = frames[k].data;
        const p00 = (y0 * W + x0) * 4;
        const p01 = (y0 * W + x1) * 4;
        const p10 = (y1 * W + x0) * 4;
        const p11 = (y1 * W + x1) * 4;
        const w00 = (1 - fx) * (1 - fy);
        const w01 = fx * (1 - fy);
        const w10 = (1 - fx) * fy;
        const w11 = fx * fy;
        const sr = (d[p00] * w00 + d[p01] * w01 + d[p10] * w10 + d[p11] * w11) / 255;
        const sg = (d[p00 + 1] * w00 + d[p01 + 1] * w01 + d[p10 + 1] * w10 + d[p11 + 1] * w11) / 255;
        const sb = (d[p00 + 2] * w00 + d[p01 + 2] * w01 + d[p10 + 2] * w10 + d[p11 + 2] * w11) / 255;
        r += wk * (sr - (bk[a * 3] + (bk[b * 3] - bk[a * 3]) * tx));
        g += wk * (sg - (bk[a * 3 + 1] + (bk[b * 3 + 1] - bk[a * 3 + 1]) * tx));
        bl += wk * (sb - (bk[a * 3 + 2] + (bk[b * 3 + 2] - bk[a * 3 + 2]) * tx));
      }
      out[o + x * 4] = r * 255 + 0.5;
      out[o + x * 4 + 1] = g * 255 + 0.5;
      out[o + x * 4 + 2] = bl * 255 + 0.5;
      out[o + x * 4 + 3] = 255;
    }
    if (y % progressEvery === 0) onProgress?.("composing", y / OH);
  }
  onProgress?.("composing", 1);

  return { width: OW, height: OH, data: out, shifts, transforms, reference, crop: { left, top, right, bottom } };
}
