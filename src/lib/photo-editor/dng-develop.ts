/**
 * Minimal DNG developer: turns the sensor data of a Bayer DNG into full-resolution 8-bit sRGB.
 *
 * Why: LightCraft's browser build can't develop RAW, so the editor used the JPEG preview the camera
 * embedded in the file. Drones (DJI) embed a tiny preview (~1 MP) inside a 48 MP DNG, so edits and
 * HDR merges of DJI DNGs came out at preview size (a 438 KB "HDR" from three 95 MB brackets).
 *
 * Supported: Bayer CFA (2×2), uncompressed (8/10/12/14/16-bit) or lossless-JPEG (compression 7)
 * strips or tiles, black/white levels, LinearizationTable, AsShotNeutral white balance, ColorMatrix
 * colour, BaselineExposure, ActiveArea/DefaultCrop, Orientation, and the GainMap (vignetting) and
 * WarpRectilinear (lens distortion) opcodes. Anything else (X-Trans, linear/float DNGs, lossy DNG)
 * returns null so callers fall back to the embedded preview.
 *
 * Pure TypeScript with no DOM: runs in a Web Worker (see dng-develop.worker.ts) and in Node tests.
 */

export interface DevelopedImage {
  width: number;
  height: number;
  /** RGBA, 8 bits per channel, sRGB, already rotated upright. */
  data: Uint8ClampedArray;
}

export class DngUnsupportedError extends Error {}

type TagValue = { type: number; count: number; offset: number };
type Ifd = Map<number, TagValue>;

const TYPE_SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8, 13: 4 };

class Tiff {
  readonly view: DataView;
  readonly le: boolean;
  constructor(readonly buffer: ArrayBuffer) {
    this.view = new DataView(buffer);
    const order = this.view.getUint16(0, false);
    if (order !== 0x4949 && order !== 0x4d4d) throw new DngUnsupportedError("not a TIFF/DNG file");
    this.le = order === 0x4949;
    if (this.u16(2) !== 42) throw new DngUnsupportedError("not a TIFF/DNG file");
  }
  u16(o: number) {
    return this.view.getUint16(o, this.le);
  }
  u32(o: number) {
    return this.view.getUint32(o, this.le);
  }
  readIfd(offset: number): { ifd: Ifd; next: number } {
    const ifd: Ifd = new Map();
    const n = this.u16(offset);
    for (let i = 0; i < n; i++) {
      const e = offset + 2 + i * 12;
      const tag = this.u16(e);
      const type = this.u16(e + 2);
      const count = this.u32(e + 4);
      const size = (TYPE_SIZE[type] ?? 1) * count;
      ifd.set(tag, { type, count, offset: size <= 4 ? e + 8 : this.u32(e + 8) });
    }
    return { ifd, next: this.u32(offset + 2 + n * 12) };
  }
  /** All values of a tag as numbers. */
  nums(t: TagValue | undefined): number[] {
    if (!t) return [];
    const out: number[] = [];
    const v = this.view;
    for (let i = 0; i < t.count; i++) {
      switch (t.type) {
        case 1:
        case 7:
          out.push(v.getUint8(t.offset + i));
          break;
        case 6:
          out.push(v.getInt8(t.offset + i));
          break;
        case 3:
          out.push(this.u16(t.offset + i * 2));
          break;
        case 8:
          out.push(v.getInt16(t.offset + i * 2, this.le));
          break;
        case 4:
        case 13:
          out.push(this.u32(t.offset + i * 4));
          break;
        case 9:
          out.push(v.getInt32(t.offset + i * 4, this.le));
          break;
        case 5: {
          const d = this.u32(t.offset + i * 8 + 4);
          out.push(d ? this.u32(t.offset + i * 8) / d : 0);
          break;
        }
        case 10: {
          const d = v.getInt32(t.offset + i * 8 + 4, this.le);
          out.push(d ? v.getInt32(t.offset + i * 8, this.le) / d : 0);
          break;
        }
        case 11:
          out.push(v.getFloat32(t.offset + i * 4, this.le));
          break;
        case 12:
          out.push(v.getFloat64(t.offset + i * 8, this.le));
          break;
        default:
          return out;
      }
    }
    return out;
  }
  num(t: TagValue | undefined, fallback: number): number {
    const v = this.nums(t);
    return v.length ? v[0] : fallback;
  }
  bytes(t: TagValue | undefined): Uint8Array | null {
    if (!t) return null;
    return new Uint8Array(this.buffer, t.offset, (TYPE_SIZE[t.type] ?? 1) * t.count);
  }
}

const T = {
  NewSubFileType: 254,
  Width: 256,
  Height: 257,
  BitsPerSample: 258,
  Compression: 259,
  Photometric: 262,
  StripOffsets: 273,
  Orientation: 274,
  SamplesPerPixel: 277,
  RowsPerStrip: 278,
  StripByteCounts: 279,
  TileWidth: 322,
  TileLength: 323,
  TileOffsets: 324,
  TileByteCounts: 325,
  SubIFDs: 330,
  CFARepeatPatternDim: 33421,
  CFAPattern: 33422,
  LinearizationTable: 50712,
  BlackLevelRepeatDim: 50713,
  BlackLevel: 50714,
  BlackLevelDeltaH: 50715,
  BlackLevelDeltaV: 50716,
  WhiteLevel: 50717,
  DefaultCropOrigin: 50719,
  DefaultCropSize: 50720,
  ColorMatrix1: 50721,
  ColorMatrix2: 50722,
  AnalogBalance: 50727,
  AsShotNeutral: 50728,
  BaselineExposure: 50730,
  CalibrationIlluminant1: 50778,
  CalibrationIlluminant2: 50779,
  ActiveArea: 50829,
  OpcodeList2: 51009,
  OpcodeList3: 51022,
} as const;

function collectIfds(tiff: Tiff): Ifd[] {
  const out: Ifd[] = [];
  const seen = new Set<number>();
  const visit = (offset: number, depth: number) => {
    if (!offset || seen.has(offset) || depth > 4 || offset + 2 > tiff.buffer.byteLength) return;
    seen.add(offset);
    const { ifd, next } = tiff.readIfd(offset);
    out.push(ifd);
    for (const sub of tiff.nums(ifd.get(T.SubIFDs))) visit(sub, depth + 1);
    if (depth === 0) visit(next, 0);
  };
  visit(tiff.u32(4), 0);
  return out;
}

// ---------------------------------------------------------------- lossless JPEG (ITU T.81 process 14)

function decodeLosslessJpeg(src: Uint8Array): { width: number; height: number; comps: number; samples: Uint16Array } {
  let p = 0;
  const u16 = () => (src[p] << 8) | src[p + 1];
  if (src[0] !== 0xff || src[1] !== 0xd8) throw new DngUnsupportedError("bad lossless JPEG");
  p = 2;
  type Huff = { lookup: Map<number, number>[] };
  const tables: Huff[] = [];
  let width = 0;
  let height = 0;
  let precision = 16;
  let comps = 0;
  const compIds: number[] = [];
  let compTables: number[] = [];
  let predictor = 1;
  let pointTransform = 0;
  for (;;) {
    if (src[p] !== 0xff) throw new DngUnsupportedError("bad lossless JPEG marker");
    const marker = src[p + 1];
    p += 2;
    if (marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    const len = u16();
    const seg = p + 2;
    if (marker === 0xc3) {
      precision = src[seg];
      height = (src[seg + 1] << 8) | src[seg + 2];
      width = (src[seg + 3] << 8) | src[seg + 4];
      comps = src[seg + 5];
      for (let i = 0; i < comps; i++) compIds.push(src[seg + 6 + i * 3]);
    } else if (marker === 0xc4) {
      let q = seg;
      while (q < p + len) {
        const id = src[q] & 0x0f;
        const counts = src.subarray(q + 1, q + 17);
        let v = q + 17;
        const lookup: Map<number, number>[] = [];
        let code = 0;
        for (let l = 1; l <= 16; l++) {
          const m = new Map<number, number>();
          for (let i = 0; i < counts[l - 1]; i++) m.set(code++, src[v++]);
          lookup[l] = m;
          code <<= 1;
        }
        tables[id] = { lookup };
        q = v;
      }
    } else if (marker === 0xda) {
      const ns = src[seg];
      compTables = [];
      for (let i = 0; i < ns; i++) {
        const cid = src[seg + 1 + i * 2];
        const idx = Math.max(0, compIds.indexOf(cid));
        compTables[idx] = src[seg + 2 + i * 2] >> 4;
      }
      predictor = src[seg + 1 + ns * 2];
      pointTransform = src[seg + 3 + ns * 2] & 0x0f;
      p += len;
      break;
    } else if (marker === 0xd9) {
      throw new DngUnsupportedError("lossless JPEG without scan");
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xcc) {
      throw new DngUnsupportedError("lossy DNG compression isn't supported");
    }
    p += len;
  }

  // Bit reader over entropy-coded data (0xFF00 stuffing; stops at a marker).
  let bitBuf = 0;
  let bitCnt = 0;
  const fill = () => {
    while (bitCnt <= 24) {
      let b = 0;
      if (p < src.length) {
        b = src[p];
        if (b === 0xff) {
          const nx = src[p + 1];
          if (nx === 0x00) p += 2;
          else if (nx >= 0xd0 && nx <= 0xd7) {
            b = 0; // restart markers aren't used by DNG writers; treat as padding
          } else b = 0;
        } else p += 1;
      }
      bitBuf = (bitBuf << 8) | b;
      bitCnt += 8;
    }
  };
  const getBits = (n: number) => {
    if (n === 0) return 0;
    fill();
    const v = (bitBuf >>> (bitCnt - n)) & ((1 << n) - 1);
    bitCnt -= n;
    return v;
  };
  const decodeHuff = (h: Huff) => {
    let code = 0;
    for (let l = 1; l <= 16; l++) {
      code = (code << 1) | getBits(1);
      const v = h.lookup[l].get(code);
      if (v !== undefined) return v;
    }
    throw new DngUnsupportedError("corrupt lossless JPEG");
  };
  const diff = (h: Huff) => {
    const s = decodeHuff(h);
    if (s === 0) return 0;
    if (s === 16) return 32768;
    const v = getBits(s);
    return v < 1 << (s - 1) ? v - (1 << s) + 1 : v;
  };

  const samples = new Uint16Array(width * height * comps);
  const rowLen = width * comps;
  const initial = 1 << (precision - pointTransform - 1);
  const huffs = compTables.map((t) => tables[t]);
  for (let y = 0; y < height; y++) {
    const row = y * rowLen;
    for (let x = 0; x < width; x++) {
      for (let c = 0; c < comps; c++) {
        const i = row + x * comps + c;
        let pred: number;
        if (y === 0 && x === 0) pred = initial;
        else if (y === 0) pred = samples[i - comps];
        else if (x === 0) pred = samples[i - rowLen];
        else {
          const a = samples[i - comps];
          const b = samples[i - rowLen];
          const cc = samples[i - rowLen - comps];
          switch (predictor) {
            case 1: pred = a; break;
            case 2: pred = b; break;
            case 3: pred = cc; break;
            case 4: pred = a + b - cc; break;
            case 5: pred = a + ((b - cc) >> 1); break;
            case 6: pred = b + ((a - cc) >> 1); break;
            case 7: pred = (a + b) >> 1; break;
            default: pred = a;
          }
        }
        samples[i] = (pred + diff(huffs[c])) & 0xffff;
      }
    }
  }
  return { width, height, comps, samples };
}

// ---------------------------------------------------------------- raw plane

function readRawPlane(tiff: Tiff, ifd: Ifd, W: number, H: number): Uint16Array {
  const bps = tiff.num(ifd.get(T.BitsPerSample), 16);
  const compression = tiff.num(ifd.get(T.Compression), 1);
  if (compression !== 1 && compression !== 7) throw new DngUnsupportedError(`DNG compression ${compression} isn't supported`);
  const plane = new Uint16Array(W * H);
  const tiled = ifd.has(T.TileOffsets);
  const tw = tiled ? tiff.num(ifd.get(T.TileWidth), W) : W;
  const th = tiled ? tiff.num(ifd.get(T.TileLength), H) : tiff.num(ifd.get(T.RowsPerStrip), H);
  const offsets = tiff.nums(ifd.get(tiled ? T.TileOffsets : T.StripOffsets));
  const counts = tiff.nums(ifd.get(tiled ? T.TileByteCounts : T.StripByteCounts));
  const across = tiled ? Math.ceil(W / tw) : 1;
  for (let t = 0; t < offsets.length; t++) {
    const x0 = (t % across) * tw;
    const y0 = Math.floor(t / across) * th;
    const bytes = new Uint8Array(tiff.buffer, offsets[t], Math.min(counts[t], tiff.buffer.byteLength - offsets[t]));
    const put = (k: number, v: number) => {
      const x = x0 + (k % tw);
      const y = y0 + Math.floor(k / tw);
      if (x < W && y < H) plane[y * W + x] = v;
    };
    if (compression === 7) {
      const { samples } = decodeLosslessJpeg(bytes);
      for (let k = 0; k < samples.length && k < tw * th; k++) put(k, samples[k]);
    } else if (bps === 16) {
      const n = Math.min(tw * th, bytes.length >> 1);
      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (!tiled && x0 === 0 && tw === W) {
        const base = y0 * W;
        const lim = Math.min(n, plane.length - base);
        for (let k = 0; k < lim; k++) plane[base + k] = dv.getUint16(k * 2, tiff.le);
      } else for (let k = 0; k < n; k++) put(k, dv.getUint16(k * 2, tiff.le));
    } else if (bps === 8) {
      for (let k = 0; k < Math.min(tw * th, bytes.length); k++) put(k, bytes[k]);
    } else {
      // Packed big-endian bits, each row starting on a byte boundary.
      const rowBytes = Math.ceil((tw * bps) / 8);
      for (let r = 0; r < th; r++) {
        let bit = r * rowBytes * 8;
        for (let c = 0; c < tw; c++, bit += bps) {
          let v = 0;
          for (let b = 0; b < bps; b++) {
            const pos = bit + b;
            v = (v << 1) | ((bytes[pos >> 3] >> (7 - (pos & 7))) & 1);
          }
          put(r * tw + c, v);
        }
      }
    }
  }
  return plane;
}

// ---------------------------------------------------------------- opcodes

type GainMap = {
  top: number; left: number; bottom: number; right: number; plane: number; planes: number;
  rowPitch: number; colPitch: number; pointsV: number; pointsH: number;
  spacingV: number; spacingH: number; originV: number; originH: number; mapPlanes: number; gains: Float32Array;
};
type Warp = { planes: number; coeffs: number[][]; cx: number; cy: number };

function parseOpcodes(bytes: Uint8Array | null): { gainMaps: GainMap[]; warp: Warp | null } {
  const gainMaps: GainMap[] = [];
  let warp: Warp | null = null;
  if (!bytes || bytes.length < 4) return { gainMaps, warp };
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const n = dv.getUint32(0, false);
  let o = 4;
  for (let i = 0; i < n && o + 16 <= bytes.length; i++) {
    const id = dv.getUint32(o, false);
    const size = dv.getUint32(o + 12, false);
    const p = o + 16;
    if (id === 9) {
      const u = (k: number) => dv.getUint32(p + k * 4, false);
      const f = (k: number) => dv.getFloat64(p + 40 + k * 8, false);
      const pointsV = u(8);
      const pointsH = u(9);
      const mapPlanes = dv.getUint32(p + 72, false);
      const gains = new Float32Array(pointsV * pointsH * mapPlanes);
      for (let k = 0; k < gains.length; k++) gains[k] = dv.getFloat32(p + 76 + k * 4, false);
      gainMaps.push({
        top: u(0), left: u(1), bottom: u(2), right: u(3), plane: u(4), planes: u(5), rowPitch: u(6), colPitch: u(7),
        pointsV, pointsH, spacingV: f(0), spacingH: f(1), originV: f(2), originH: f(3), mapPlanes, gains,
      });
    } else if (id === 1) {
      const planes = dv.getUint32(p, false);
      const coeffs: number[][] = [];
      for (let k = 0; k < planes; k++) {
        const c: number[] = [];
        for (let j = 0; j < 6; j++) c.push(dv.getFloat64(p + 4 + (k * 6 + j) * 8, false));
        coeffs.push(c);
      }
      const cBase = p + 4 + planes * 48;
      warp = { planes, coeffs, cx: dv.getFloat64(cBase, false), cy: dv.getFloat64(cBase + 8, false) };
    }
    o = p + size;
  }
  return { gainMaps, warp };
}

// ---------------------------------------------------------------- colour

const XYZ_RGB = [
  [0.412453, 0.35758, 0.180423],
  [0.212671, 0.71516, 0.072169],
  [0.019334, 0.119193, 0.950227],
];

function mul3(a: number[][], b: number[][]): number[][] {
  return a.map((row) => [0, 1, 2].map((j) => row[0] * b[0][j] + row[1] * b[1][j] + row[2] * b[2][j]));
}

function inv3(m: number[][]): number[][] {
  const [[a, b, c], [d, e, f], [g, h, i]] = m;
  const A = e * i - f * h;
  const B = -(d * i - f * g);
  const C = d * h - e * g;
  const det = a * A + b * B + c * C;
  if (!det) throw new DngUnsupportedError("singular colour matrix");
  return [
    [A / det, -(b * i - c * h) / det, (b * f - c * e) / det],
    [B / det, (a * i - c * g) / det, -(a * f - c * d) / det],
    [C / det, -(a * h - b * g) / det, (a * e - b * d) / det],
  ];
}

/** Linear (scene) → display 8-bit: sRGB transfer with a gentle filmic shoulder and contrast. */
function buildToneLut(size: number, maxIn: number): Uint8Array {
  const lut = new Uint8Array(size);
  for (let i = 0; i < size; i++) {
    let x = (i / (size - 1)) * maxIn;
    // Soft shoulder from 0.75 up, so highlights roll off instead of clipping hard.
    if (x > 0.75) x = 0.75 + 0.25 * (1 - Math.exp(-(x - 0.75) / 0.25));
    let y = x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
    const s = y * y * (3 - 2 * y);
    y = y + (s - y) * 0.22;
    lut[i] = Math.max(0, Math.min(255, Math.round(y * 255)));
  }
  return lut;
}

// ---------------------------------------------------------------- develop

export interface DngInfo {
  width: number;
  height: number;
}

/** Full-size dimensions the DNG would develop to (after crop/rotation), or null if unsupported. */
export function probeDng(buffer: ArrayBuffer): DngInfo | null {
  try {
    const { cropW, cropH, orientation } = locate(new Tiff(buffer));
    const swap = orientation >= 5;
    return { width: swap ? cropH : cropW, height: swap ? cropW : cropH };
  } catch {
    return null;
  }
}

function locate(tiff: Tiff) {
  const ifds = collectIfds(tiff);
  const ifd0 = ifds[0];
  const raw = ifds.find(
    (ifd) => tiff.num(ifd.get(T.Photometric), 0) === 32803 && (tiff.num(ifd.get(T.NewSubFileType), 0) & 1) === 0
  );
  if (!raw) throw new DngUnsupportedError("no Bayer sensor data (linear or X-Trans DNGs aren't supported)");
  if (tiff.num(raw.get(T.SamplesPerPixel), 1) !== 1) throw new DngUnsupportedError("unsupported sample layout");
  const dim = tiff.nums(raw.get(T.CFARepeatPatternDim));
  if (dim.length && (dim[0] !== 2 || dim[1] !== 2)) throw new DngUnsupportedError("non-Bayer CFA isn't supported");
  const W = tiff.num(raw.get(T.Width), 0);
  const H = tiff.num(raw.get(T.Height), 0);
  const area = tiff.nums(raw.get(T.ActiveArea));
  const [aTop, aLeft, aBottom, aRight] = area.length === 4 ? area : [0, 0, H, W];
  const origin = tiff.nums(raw.get(T.DefaultCropOrigin));
  const size = tiff.nums(raw.get(T.DefaultCropSize));
  const cropX = Math.round(aLeft + (origin[0] ?? 0));
  const cropY = Math.round(aTop + (origin[1] ?? 0));
  const cropW = Math.min(Math.round(size[0] ?? aRight - aLeft), W - cropX);
  const cropH = Math.min(Math.round(size[1] ?? aBottom - aTop), H - cropY);
  const orientation = tiff.num(ifd0.get(T.Orientation), 1);
  return { ifds, ifd0, raw, W, H, aTop, aLeft, activeW: aRight - aLeft, activeH: aBottom - aTop, cropX, cropY, cropW, cropH, orientation };
}

export function developDng(buffer: ArrayBuffer, onProgress?: (fraction: number) => void): DevelopedImage {
  const tiff = new Tiff(buffer);
  const { ifd0, raw, W, H, aTop, aLeft, activeW, activeH, cropX, cropY, cropW, cropH, orientation } = locate(tiff);
  const tag = (t: number) => raw.get(t) ?? ifd0.get(t);

  // CFA pattern relative to the image origin (DNG defines it relative to ActiveArea).
  const pat = tiff.nums(raw.get(T.CFAPattern));
  const cfa = pat.length >= 4 ? pat.slice(0, 4) : [0, 1, 1, 2];
  if (cfa.some((c) => c > 2)) throw new DngUnsupportedError("unsupported CFA colours");
  const colorAt = (y: number, x: number) => cfa[(((y - aTop) & 1) << 1) | ((x - aLeft) & 1)];

  const plane = readRawPlane(tiff, raw, W, H);
  onProgress?.(0.25);

  // Levels.
  const lin = tiff.nums(raw.get(T.LinearizationTable));
  const bDim = tiff.nums(raw.get(T.BlackLevelRepeatDim));
  const bh = bDim[0] || 1;
  const bw = bDim[1] || 1;
  const black = tiff.nums(raw.get(T.BlackLevel));
  const blackAt = (y: number, x: number) => {
    if (!black.length) return 0;
    const i = ((((y - aTop) % bh) + bh) % bh * bw + ((((x - aLeft) % bw) + bw) % bw)) % black.length;
    return black[i] ?? black[0];
  };
  const dH = tiff.nums(raw.get(T.BlackLevelDeltaH));
  const dV = tiff.nums(raw.get(T.BlackLevelDeltaV));
  const white = tiff.num(raw.get(T.WhiteLevel), (1 << tiff.num(raw.get(T.BitsPerSample), 16)) - 1);

  // White balance (camera neutral → equal channels), normalised so the smallest gain is 1.
  const neutral = tiff.nums(tag(T.AsShotNeutral));
  const analog = tiff.nums(tag(T.AnalogBalance));
  let wb = neutral.length === 3 ? neutral.map((n, i) => (n > 0 ? (analog[i] || 1) / n : 1)) : [2, 1, 1.5];
  const wbMin = Math.min(...wb);
  wb = wb.map((g) => g / wbMin);

  // Normalised, white-balanced, clipped samples in 0..65535.
  const { gainMaps, warp } = parseOpcodes(tiff.bytes(raw.get(T.OpcodeList2)));
  const parsed3 = parseOpcodes(tiff.bytes(raw.get(T.OpcodeList3)));
  const range = 65535;
  for (let y = cropY - 2 < 0 ? 0 : cropY - 2; y < Math.min(H, cropY + cropH + 2); y++) {
    const dv = dV[y - aTop] ?? 0;
    for (let x = Math.max(0, cropX - 2); x < Math.min(W, cropX + cropW + 2); x++) {
      const i = y * W + x;
      let v = plane[i];
      if (lin.length) v = lin[Math.min(lin.length - 1, v)];
      const b = blackAt(y, x) + (dH[x - aLeft] ?? 0) + dv;
      let n = (v - b) / (white - b);
      if (n < 0) n = 0;
      n *= wb[colorAt(y, x)];
      plane[i] = n >= 1 ? range : n * range;
    }
  }
  // Vignetting correction (GainMap, applied to the normalised CFA data).
  for (const g of gainMaps) {
    // Gain-map rectangles and map coordinates are relative to the active area.
    for (let y = aTop + g.top; y < Math.min(aTop + g.bottom, H); y += g.rowPitch || 1) {
      const vy = ((y - aTop) / Math.max(1, activeH) - g.originV) / (g.spacingV || 1);
      const iy = Math.max(0, Math.min(g.pointsV - 1, vy));
      const y0 = Math.floor(iy);
      const y1 = Math.min(g.pointsV - 1, y0 + 1);
      const fy = iy - y0;
      for (let x = aLeft + g.left; x < Math.min(aLeft + g.right, W); x += g.colPitch || 1) {
        const vx = ((x - aLeft) / Math.max(1, activeW) - g.originH) / (g.spacingH || 1);
        const ix = Math.max(0, Math.min(g.pointsH - 1, vx));
        const x0 = Math.floor(ix);
        const x1 = Math.min(g.pointsH - 1, x0 + 1);
        const fx = ix - x0;
        const mp = g.mapPlanes;
        const at = (r: number, c: number) => g.gains[(r * g.pointsH + c) * mp];
        const gain = (at(y0, x0) * (1 - fx) + at(y0, x1) * fx) * (1 - fy) + (at(y1, x0) * (1 - fx) + at(y1, x1) * fx) * fy;
        const i = y * W + x;
        plane[i] = Math.min(range, plane[i] * gain);
      }
    }
  }
  onProgress?.(0.4);

  // Colour: camera (white-balanced) → linear sRGB.
  const ill1 = tiff.num(tag(T.CalibrationIlluminant1), 0);
  const ill2 = tiff.num(tag(T.CalibrationIlluminant2), 0);
  const cm1 = tiff.nums(tag(T.ColorMatrix1));
  const cm2 = tiff.nums(tag(T.ColorMatrix2));
  const cmFlat = cm2.length === 9 && (ill2 === 21 || ill2 === 23 || ill1 !== 21) ? cm2 : cm1;
  let rgbCam: number[][];
  if (cmFlat.length === 9) {
    const camXyz = [cmFlat.slice(0, 3), cmFlat.slice(3, 6), cmFlat.slice(6, 9)];
    const camRgb = mul3(camXyz, XYZ_RGB).map((row) => {
      const s = row[0] + row[1] + row[2];
      return s ? row.map((v) => v / s) : row;
    });
    rgbCam = inv3(camRgb);
  } else {
    rgbCam = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
  }
  const exposure = Math.pow(2, tiff.num(tag(T.BaselineExposure), 0));
  const M = rgbCam.map((row) => row.map((v) => (v * exposure) / range));
  const LUT_SIZE = 16384;
  const LUT_MAX = 2;
  const lut = buildToneLut(LUT_SIZE, LUT_MAX);
  const lutScale = (LUT_SIZE - 1) / LUT_MAX;

  // Demosaic (Malvar–He–Cutler gradient-corrected bilinear) + colour + tone, row by row.
  const out = new Uint8ClampedArray(cropW * cropH * 4);
  const P = (y: number, x: number) => {
    const yy = y < 0 ? -y : y >= H ? 2 * H - y - 2 : y;
    const xx = x < 0 ? -x : x >= W ? 2 * W - x - 2 : x;
    return plane[yy * W + xx];
  };
  const progressEvery = Math.max(1, Math.floor(cropH / 30));
  for (let oy = 0; oy < cropH; oy++) {
    const y = oy + cropY;
    for (let ox = 0; ox < cropW; ox++) {
      const x = ox + cropX;
      const c = colorAt(y, x);
      const v = P(y, x);
      let r: number, g: number, b: number;
      if (c === 1) {
        // Green pixel: R/B from the row or column neighbours.
        const rowIsRed = colorAt(y, x + 1) === 0;
        const g8 = 5 * v - P(y - 1, x - 1) - P(y - 1, x + 1) - P(y + 1, x - 1) - P(y + 1, x + 1);
        const horiz = (8 * (P(y, x - 1) + P(y, x + 1)) + g8 + 0.5 * (P(y - 2, x) + P(y + 2, x)) - (P(y, x - 2) + P(y, x + 2))) / 16;
        const vert = (8 * (P(y - 1, x) + P(y + 1, x)) + g8 + 0.5 * (P(y, x - 2) + P(y, x + 2)) - (P(y - 2, x) + P(y + 2, x))) / 16;
        g = v;
        if (rowIsRed) {
          r = horiz;
          b = vert;
        } else {
          r = vert;
          b = horiz;
        }
      } else {
        const cross = P(y - 2, x) + P(y + 2, x) + P(y, x - 2) + P(y, x + 2);
        g = (4 * v + 2 * (P(y - 1, x) + P(y + 1, x) + P(y, x - 1) + P(y, x + 1)) - cross) / 8;
        const other = (6 * v + 2 * (P(y - 1, x - 1) + P(y - 1, x + 1) + P(y + 1, x - 1) + P(y + 1, x + 1)) - 1.5 * cross) / 8;
        if (c === 0) {
          r = v;
          b = other;
        } else {
          b = v;
          r = other;
        }
      }
      const o = (oy * cropW + ox) * 4;
      const R = M[0][0] * r + M[0][1] * g + M[0][2] * b;
      const G = M[1][0] * r + M[1][1] * g + M[1][2] * b;
      const B = M[2][0] * r + M[2][1] * g + M[2][2] * b;
      out[o] = lut[R <= 0 ? 0 : R >= LUT_MAX ? LUT_SIZE - 1 : (R * lutScale) | 0];
      out[o + 1] = lut[G <= 0 ? 0 : G >= LUT_MAX ? LUT_SIZE - 1 : (G * lutScale) | 0];
      out[o + 2] = lut[B <= 0 ? 0 : B >= LUT_MAX ? LUT_SIZE - 1 : (B * lutScale) | 0];
      out[o + 3] = 255;
    }
    if (oy % progressEvery === 0) onProgress?.(0.4 + 0.45 * (oy / cropH));
  }

  let image: DevelopedImage = { width: cropW, height: cropH, data: out };
  const lens = parsed3.warp ?? warp;
  if (lens) image = applyWarp(image, lens);
  onProgress?.(0.95);
  return orient(image, orientation);
}

/** DNG WarpRectilinear: corrects lens distortion (coordinates normalised to the image). */
function applyWarp(img: DevelopedImage, warp: Warp): DevelopedImage {
  const { width: w, height: h, data } = img;
  const out = new Uint8ClampedArray(data.length);
  const cx = warp.cx * (w - 1);
  const cy = warp.cy * (h - 1);
  const mx = Math.max(cx, w - 1 - cx);
  const my = Math.max(cy, h - 1 - cy);
  const m = Math.sqrt(mx * mx + my * my) || 1;
  const k = warp.coeffs[0];
  if (!k) return img;
  const [kr0, kr1, kr2, kr3, kt0, kt1] = k;
  for (let y = 0; y < h; y++) {
    const dy = (y - cy) / m;
    for (let x = 0; x < w; x++) {
      const dx = (x - cx) / m;
      const r2 = dx * dx + dy * dy;
      const f = kr0 + r2 * (kr1 + r2 * (kr2 + r2 * kr3));
      const sx = cx + m * (dx * f + 2 * kt0 * dx * dy + kt1 * (r2 + 2 * dx * dx));
      const sy = cy + m * (dy * f + kt0 * (r2 + 2 * dy * dy) + 2 * kt1 * dx * dy);
      const o = (y * w + x) * 4;
      if (sx < 0 || sy < 0 || sx > w - 1 || sy > h - 1) {
        out[o + 3] = 255;
        continue;
      }
      const x0 = sx | 0;
      const y0 = sy | 0;
      const x1 = x0 + 1 < w ? x0 + 1 : x0;
      const y1 = y0 + 1 < h ? y0 + 1 : y0;
      const fx = sx - x0;
      const fy = sy - y0;
      const p00 = (y0 * w + x0) * 4;
      const p01 = (y0 * w + x1) * 4;
      const p10 = (y1 * w + x0) * 4;
      const p11 = (y1 * w + x1) * 4;
      for (let c = 0; c < 3; c++) {
        out[o + c] =
          (data[p00 + c] * (1 - fx) + data[p01 + c] * fx) * (1 - fy) + (data[p10 + c] * (1 - fx) + data[p11 + c] * fx) * fy;
      }
      out[o + 3] = 255;
    }
  }
  return { width: w, height: h, data: out };
}

function orient(img: DevelopedImage, orientation: number): DevelopedImage {
  if (orientation === 1 || orientation < 1 || orientation > 8) return img;
  const { width: w, height: h, data } = img;
  const swap = orientation >= 5;
  const ow = swap ? h : w;
  const oh = swap ? w : h;
  const out = new Uint8ClampedArray(data.length);
  const src32 = new Uint32Array(data.buffer, data.byteOffset, w * h);
  const dst32 = new Uint32Array(out.buffer);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let nx: number, ny: number;
      switch (orientation) {
        case 2: nx = w - 1 - x; ny = y; break;
        case 3: nx = w - 1 - x; ny = h - 1 - y; break;
        case 4: nx = x; ny = h - 1 - y; break;
        case 5: nx = y; ny = x; break;
        case 6: nx = h - 1 - y; ny = x; break;
        case 7: nx = h - 1 - y; ny = w - 1 - x; break;
        case 8: nx = y; ny = w - 1 - x; break;
        default: nx = x; ny = y;
      }
      dst32[ny * ow + nx] = src32[y * w + x];
    }
  }
  return { width: ow, height: oh, data: out };
}
