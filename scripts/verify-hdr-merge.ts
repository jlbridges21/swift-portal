/**
 * Checks the Photo Editor's HDR merge core (src/lib/photo-editor/hdr-merge-core.ts) on synthetic
 * brackets: a dim room with a bright window shot at −2 / 0 / +2 EV, offset like handheld frames.
 * Pure computation — touches no database or storage.
 *
 *   npx tsx scripts/verify-hdr-merge.ts
 */
import assert from "node:assert/strict";
import { mergeExposures, type RgbaImage } from "../src/lib/photo-editor/hdr-merge-core";

function scene(W: number, H: number) {
  let seed = 12345;
  const rnd = () => (seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296;
  const rad = new Float32Array(W * H * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      const g = 0.03 + 0.03 * (x / W) + 0.02 * (y / H);
      rad[i] = g;
      rad[i + 1] = g * 0.9;
      rad[i + 2] = g * 0.8;
    }
  }
  const box = (x0: number, y0: number, x1: number, y1: number, v: number[]) => {
    for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) {
      for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) {
        const i = (y * W + x) * 3;
        rad[i] = v[0];
        rad[i + 1] = v[1];
        rad[i + 2] = v[2];
      }
    }
  };
  for (let n = 0; n < 120; n++) {
    const w = 20 + rnd() * W * 0.15, h = 20 + rnd() * H * 0.15, x = rnd() * W, y = rnd() * H, b = 0.01 + rnd() * 0.12;
    box(Math.round(x), Math.round(y), Math.round(x + w), Math.round(y + h), [b * (0.7 + rnd() * 0.6), b, b * (0.7 + rnd() * 0.6)]);
  }
  const wx0 = Math.round(W * 0.55), wx1 = Math.round(W * 0.85), wy0 = Math.round(H * 0.15), wy1 = Math.round(H * 0.55);
  box(wx0, wy0, wx1, wy1, [0.9, 1.0, 1.2]);
  for (let n = 0; n < 40; n++) {
    const x = wx0 + rnd() * (wx1 - wx0) * 0.9, y = wy0 + rnd() * (wy1 - wy0) * 0.9, b = 0.4 + rnd() * 1.2;
    box(Math.round(x), Math.round(y), Math.round(x + (wx1 - wx0) * 0.12), Math.round(y + (wy1 - wy0) * 0.1), [b * 0.8, b, b * 1.1]);
  }
  return rad;
}

/** A frame at `ev` stops, rotated/zoomed about the centre and shifted: frame(A·ref + t) = ref. */
function shoot(rad: Float32Array, W: number, H: number, ev: number, ang = 0, sc = 1, tx = 0, ty = 0): RgbaImage {
  const data = new Uint8ClampedArray(W * H * 4);
  const k = 2 ** ev * 2.5;
  const ca = Math.cos(ang) * sc, sa = Math.sin(ang) * sc, det = ca * ca + sa * sa, cx = W / 2, cy = H / 2;
  for (let v = 0; v < H; v++) {
    for (let u = 0; u < W; u++) {
      const du = u - cx - tx, dv = v - cy - ty;
      const X = Math.min(W - 1, Math.max(0, Math.round((ca * du + sa * dv) / det + cx)));
      const Y = Math.min(H - 1, Math.max(0, Math.round((-sa * du + ca * dv) / det + cy)));
      const i = (Y * W + X) * 3, o = (v * W + u) * 4;
      for (let c = 0; c < 3; c++) data[o + c] = 255 * Math.min(1, Math.pow(Math.min(1, rad[i + c] * k), 1 / 2.2));
      data[o + 3] = 255;
    }
  }
  return { width: W, height: H, data };
}

function green(img: RgbaImage, x0: number, y0: number, x1: number, y1: number) {
  let s = 0, sq = 0, n = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const v = img.data[(y * img.width + x) * 4 + 1];
      s += v;
      sq += v * v;
      n++;
    }
  }
  const mean = s / n;
  return { mean, std: Math.sqrt(sq / n - mean * mean) };
}

// 1. Handheld shifts: exact recovery, window detail kept, room lifted.
{
  const W = 1200, H = 800, rad = scene(W, H);
  const frames = [shoot(rad, W, H, -2, 0, 1, 5, -3), shoot(rad, W, H, 0), shoot(rad, W, H, 2, 0, 1, -7, 4)];
  const out = mergeExposures(frames);
  assert.equal(out.reference, 1, "the middle exposure is the reference");
  assert.deepEqual(out.shifts, [{ dx: 5, dy: -3 }, { dx: 0, dy: 0 }, { dx: -7, dy: 4 }]);
  const win = (img: RgbaImage, ox = 0, oy = 0) => green(img, 720 - ox, 160 - oy, 960 - ox, 400 - oy);
  const room = (img: RgbaImage, ox = 0, oy = 0) => green(img, 70 - ox, 400 - oy, 300 - ox, 700 - oy);
  const w = win(out, out.crop.left, out.crop.top);
  assert.ok(win(frames[1]).std < 1, "normal frame's window is blown out");
  assert.ok(w.mean < 240 && w.std > 10, `merged window keeps detail (${w.mean.toFixed(0)} ± ${w.std.toFixed(0)})`);
  assert.ok(room(out, out.crop.left, out.crop.top).mean > room(frames[1]).mean + 8, "merged room is brighter than normal");
  console.log("✓ shifted brackets");
}

// 2. Rotation + zoom between frames: affine alignment recovers it.
{
  const W = 3000, H = 2000, rad = scene(W, H);
  const frames = [shoot(rad, W, H, -2, 0.015, 1.01, 60, -20), shoot(rad, W, H, 0), shoot(rad, W, H, 2, -0.01, 0.995, -40, 25)];
  const out = mergeExposures(frames);
  const t = out.transforms[0];
  assert.ok(Math.abs(t.a - 1.01 * Math.cos(0.015)) < 0.003, `scale·cos recovered (${t.a})`);
  assert.ok(Math.abs(t.b + 1.01 * Math.sin(0.015)) < 0.003, `rotation recovered (${t.b})`);
  assert.ok(Math.abs(out.transforms[2].b - 0.995 * Math.sin(0.01)) < 0.003, "second frame's rotation recovered");
  console.log("✓ rotated / zoomed brackets");
}

// 3. Mismatched shapes are refused with a clear message.
{
  const a = { width: 10, height: 10, data: new Uint8ClampedArray(400) };
  const b = { width: 12, height: 10, data: new Uint8ClampedArray(480) };
  assert.throws(() => mergeExposures([a, b]), /same size/);
  console.log("✓ size mismatch rejected");
}

console.log("HDR merge checks passed.");
