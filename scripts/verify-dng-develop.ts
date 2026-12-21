/**
 * Checks src/lib/photo-editor/dng-develop.ts against synthetic DNGs built from a real photo:
 * the photo is linearised, mosaicked to RGGB with a known white balance and black/white levels,
 * written as (a) uncompressed 16-bit strips and (b) lossless-JPEG tiles, then developed back.
 * The developed image must match the source closely (PSNR) and keep full resolution.
 *
 * Usage: npx tsx scripts/verify-dng-develop.ts [photo.jpg]
 */
import sharp from "sharp";
import { developDng, probeDng } from "../src/lib/photo-editor/dng-develop";

const XYZ_RGB = [
  [0.412453, 0.35758, 0.180423],
  [0.212671, 0.71516, 0.072169],
  [0.019334, 0.119193, 0.950227],
];
function inv3(m: number[][]) {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C;
  return [
    [A / det, -(b * i - c * h) / det, (b * f - c * e) / det],
    [B / det, (a * i - c * g) / det, -(a * f - c * d) / det],
    [C / det, -(a * h - b * g) / det, (a * e - b * d) / det],
  ];
}

class TiffWriter {
  parts: Buffer[] = [];
  size = 0;
  add(b: Buffer) {
    const at = this.size;
    this.parts.push(b);
    this.size += b.length;
    if (this.size % 2) this.add(Buffer.alloc(1));
    return at;
  }
}

type Entry = { tag: number; type: number; values: number[] | Buffer };

function buildDng(W: number, H: number, data: { strips?: Buffer; tiles?: { tw: number; th: number; list: Buffer[] } }, extra: Entry[]) {
  const w = new TiffWriter();
  w.add(Buffer.from([0x49, 0x49, 42, 0, 0, 0, 0, 0])); // header, IFD offset patched later
  let offsets: number[] = [];
  let counts: number[] = [];
  if (data.strips) {
    offsets = [w.add(data.strips)];
    counts = [data.strips.length];
  } else if (data.tiles) {
    for (const t of data.tiles.list) {
      offsets.push(w.add(t));
      counts.push(t.length);
    }
  }
  const camXyz = inv3(XYZ_RGB); // camera = linear sRGB, so camXyz·xyzRgb = I
  const rat = (v: number) => [Math.round(v * 10000), 10000];
  const entries: Entry[] = [
    { tag: 254, type: 4, values: [0] },
    { tag: 256, type: 4, values: [W] },
    { tag: 257, type: 4, values: [H] },
    { tag: 258, type: 3, values: [16] },
    { tag: 259, type: 3, values: [data.tiles ? 7 : 1] },
    { tag: 262, type: 3, values: [32803] },
    { tag: 277, type: 3, values: [1] },
    ...(data.strips
      ? [
          { tag: 273, type: 4, values: offsets },
          { tag: 278, type: 4, values: [H] },
          { tag: 279, type: 4, values: counts },
        ]
      : [
          { tag: 322, type: 4, values: [data.tiles!.tw] },
          { tag: 323, type: 4, values: [data.tiles!.th] },
          { tag: 324, type: 4, values: offsets },
          { tag: 325, type: 4, values: counts },
        ]),
    { tag: 33421, type: 3, values: [2, 2] },
    { tag: 33422, type: 1, values: [0, 1, 1, 2] },
    { tag: 50714, type: 4, values: [1024] },
    { tag: 50717, type: 4, values: [60000] },
    { tag: 50721, type: 10, values: camXyz.flat().flatMap(rat) },
    { tag: 50778, type: 3, values: [21] },
    ...extra,
  ].sort((a, b) => a.tag - b.tag);
  // IFD body
  const ifdSize = 2 + entries.length * 12 + 4;
  const valueBufs: { idx: number; buf: Buffer }[] = [];
  const ifd = Buffer.alloc(ifdSize);
  ifd.writeUInt16LE(entries.length, 0);
  const typeSize: Record<number, number> = { 1: 1, 3: 2, 4: 4, 5: 8, 10: 8, 7: 1, 12: 8 };
  entries.forEach((e, i) => {
    const o = 2 + i * 12;
    ifd.writeUInt16LE(e.tag, o);
    ifd.writeUInt16LE(e.type, o + 2);
    let buf: Buffer;
    if (Buffer.isBuffer(e.values)) buf = e.values;
    else {
      const vals = e.values;
      const sz = typeSize[e.type];
      buf = Buffer.alloc(vals.length * sz);
      vals.forEach((v, k) => {
        if (e.type === 1 || e.type === 7) buf.writeUInt8(v, k);
        else if (e.type === 3) buf.writeUInt16LE(v, k * 2);
        else if (e.type === 4 || e.type === 5) buf.writeUInt32LE(v >>> 0, k * 4);
        else if (e.type === 10) buf.writeInt32LE(v, k * 4);
        else if (e.type === 12) buf.writeDoubleLE(v, k * 8);
      });
    }
    const count = e.type === 5 || e.type === 10 ? (e.values as number[]).length / 2 : Buffer.isBuffer(e.values) ? e.values.length : e.values.length;
    ifd.writeUInt32LE(count, o + 4);
    if (buf.length <= 4) buf.copy(ifd, o + 8);
    else valueBufs.push({ idx: o + 8, buf });
  });
  const ifdAt = w.size;
  const tail = ifdAt + ifdSize + (ifdSize % 2);
  let cursor = tail;
  const blobs: Buffer[] = [];
  for (const v of valueBufs) {
    ifd.writeUInt32LE(cursor, v.idx);
    blobs.push(v.buf);
    cursor += v.buf.length + (v.buf.length % 2);
  }
  w.add(ifd);
  for (const b of blobs) w.add(b);
  const out = Buffer.concat(w.parts);
  out.writeUInt32LE(ifdAt, 4);
  return out.buffer.slice(out.byteOffset, out.byteOffset + out.length) as ArrayBuffer;
}

/** Lossless JPEG (predictor 1, one component) with a fixed table covering ssss 0..16. */
function encodeLjpeg(samples: Uint16Array, w: number, h: number): Buffer {
  // Code lengths: ssss k gets a 5-bit code (17 symbols ≤ 32 codes).
  const counts = new Array(16).fill(0);
  counts[4] = 17; // 17 codes of length 5
  const symbols = Array.from({ length: 17 }, (_, i) => i);
  const codes: number[] = symbols.map((_, i) => i);
  const bytes: number[] = [0xff, 0xd8];
  const seg = (m: number, body: number[]) => bytes.push(0xff, m, (body.length + 2) >> 8, (body.length + 2) & 255, ...body);
  seg(0xc3, [16, h >> 8, h & 255, w >> 8, w & 255, 1, 1, 0x11, 0]);
  seg(0xc4, [0x00, ...counts, ...symbols]);
  seg(0xda, [1, 1, 0x00, 1, 0, 0]);
  let acc = 0;
  let n = 0;
  const put = (v: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      acc = (acc << 1) | ((v >> i) & 1);
      n++;
      if (n === 8) {
        bytes.push(acc);
        if (acc === 0xff) bytes.push(0);
        acc = 0;
        n = 0;
      }
    }
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const pred = y === 0 && x === 0 ? 1 << 15 : x === 0 ? samples[i - w] : samples[i - 1];
      let d = (samples[i] - pred) | 0;
      if (d > 32767) d -= 65536;
      if (d < -32768) d += 65536;
      let ssss = 0;
      let mag = Math.abs(d);
      while (mag) {
        ssss++;
        mag >>= 1;
      }
      if (d === -32768) ssss = 16;
      put(codes[ssss], 5);
      if (ssss && ssss < 16) put(d < 0 ? d + (1 << ssss) - 1 : d, ssss);
    }
  }
  if (n) put(0x7f, 8 - n);
  bytes.push(0xff, 0xd9);
  return Buffer.from(bytes);
}

function psnr(a: Uint8ClampedArray | Buffer, b: Uint8ClampedArray, channelsA: number) {
  let se = 0;
  let cnt = 0;
  const px = b.length / 4;
  for (let i = 0; i < px; i++) {
    for (let c = 0; c < 3; c++) {
      const d = a[i * channelsA + c] - b[i * 4 + c];
      se += d * d;
      cnt++;
    }
  }
  return 10 * Math.log10((255 * 255) / (se / cnt));
}

async function main() {
  const path = process.argv[2] ?? "public/solutions/booking/booking-workflow-demo-poster.webp";
  const { data: rgb, info } = await sharp(path).removeAlpha().resize({ width: 1200, withoutEnlargement: true }).raw().toBuffer({ resolveWithObject: true });
  const W = info.width & ~1;
  const H = info.height & ~1;
  const toLin = (v: number) => {
    const x = v / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  };
  const neutral = [0.5, 1, 0.7]; // camera sees R at half, B at 0.7 of green for a white object
  const black = 1024;
  const white = 60000;
  const mosaic = new Uint16Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const c = [[0, 1], [1, 2]][y & 1][x & 1];
      // Scene linear value; leave headroom so the 0.75 shoulder isn't hit hard.
      const lin = toLin(rgb[(y * info.width + x) * 3 + c]) * 0.7;
      mosaic[y * W + x] = Math.round(black + lin * neutral[c] * (white - black));
    }
  const extra: Entry[] = [
    { tag: 50728, type: 5, values: neutral.flatMap((v) => [Math.round(v * 10000), 10000]) },
  ];

  // (a) uncompressed strips
  const stripBuf = Buffer.from(mosaic.buffer.slice(0));
  const dngA = buildDng(W, H, { strips: stripBuf }, extra);
  // (b) lossless JPEG tiles
  const tw = 256;
  const th = 256;
  const tiles: Buffer[] = [];
  for (let ty = 0; ty < H; ty += th)
    for (let tx = 0; tx < W; tx += tw) {
      const t = new Uint16Array(tw * th);
      for (let y = 0; y < th; y++)
        for (let x = 0; x < tw; x++) t[y * tw + x] = mosaic[Math.min(H - 1, ty + y) * W + Math.min(W - 1, tx + x)];
      tiles.push(encodeLjpeg(t, tw, th));
    }
  const dngB = buildDng(W, H, { tiles: { tw, th, list: tiles } }, extra);
  if (process.env.DNG_OUT) {
    const { writeFileSync } = await import("node:fs");
    writeFileSync(process.env.DNG_OUT, Buffer.from(dngB));
    console.log(`wrote ${process.env.DNG_OUT}`);
  }

  let failed = false;
  for (const [label, dng] of [["uncompressed", dngA], ["lossless JPEG tiles", dngB]] as const) {
    const probe = probeDng(dng);
    const t0 = Date.now();
    const img = developDng(dng);
    const ms = Date.now() - t0;
    const sizeOk = img.width === W && img.height === H && probe?.width === W && probe?.height === H;
    // Compare structure, not tone: re-tone the source with the developer's own curve is overkill,
    // so compare against the source after matching mean brightness per channel.
    const src = new Uint8ClampedArray(W * H * 3);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) src[(y * W + x) * 3 + c] = rgb[(y * info.width + x) * 3 + c];
    const meanA = [0, 0, 0];
    const meanB = [0, 0, 0];
    for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) {
      meanA[c] += src[i * 3 + c];
      meanB[c] += img.data[i * 4 + c];
    }
    const ratio = meanB.map((m, c) => m / meanA[c]);
    const balance = Math.max(...ratio) / Math.min(...ratio);
    const adjusted = new Uint8ClampedArray(img.data.length);
    for (let i = 0; i < W * H; i++) for (let c = 0; c < 3; c++) adjusted[i * 4 + c] = img.data[i * 4 + c] / ratio[c];
    const quality = psnr(src, adjusted, 3);
    const ok = sizeOk && balance < 1.12 && quality > 24;
    failed ||= !ok;
    console.log(
      `${ok ? "PASS" : "FAIL"} ${label}: ${img.width}×${img.height} (expected ${W}×${H}) in ${ms} ms, colour balance ${balance.toFixed(3)} (white balance ok < 1.12), PSNR ${quality.toFixed(1)} dB`
    );
    if (label === "uncompressed") await sharp(Buffer.from(img.data.buffer), { raw: { width: img.width, height: img.height, channels: 4 } }).jpeg().toFile("/tmp/dng-develop-check.jpg").catch(() => undefined);
  }
  if (failed) process.exit(1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
