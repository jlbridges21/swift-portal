/**
 * Pull the embedded JPEG preview out of a camera RAW file, in the browser.
 *
 * Nearly every RAW format carries a camera-rendered JPEG (often full resolution):
 *   - TIFF-based (CR2, NEF, NRW, ARW, SR2, SRF, DNG, PEF, ORF, RW2, RAW, RWL, 3FR,
 *     FFF, IIQ, ERF, KDC, DCR, MEF, MOS, SRW, GPR…): IFD chain + SubIFDs, JPEG via
 *     JPEGInterchangeFormat or JPEG-compressed strips; RW2 via tag 0x2E.
 *   - RAF: offset/length in the fixed header.
 *   - CR3 / everything else: scan for JPEG start markers and keep the largest
 *     decodable baseline/progressive JPEG (skips lossless-JPEG sensor data).
 * Only slices of the file are read, so 100MB+ RAWs don't get loaded into memory.
 */

type Candidate = {
  offset: number;
  length: number | null;
  /** JPEG XL preview (Lightroom / newer DNGs) — dimensions from the IFD; only some browsers decode it. */
  jxl?: { width: number; height: number };
};

type JpegInfo = { width: number; height: number; orientation: number | null };

export type RawPreview = {
  /** Oriented, resized JPEG preview. */
  blob: Blob;
  width: number;
  height: number;
};

/** Long edge of the stored full-screen preview. */
export const RAW_PREVIEW_LONG_EDGE = 2560;
const RAW_PREVIEW_JPEG_QUALITY = 0.86;
/** Ignore embedded thumbnails smaller than this (EXIF 160×120 etc.) unless nothing else exists. */
const MIN_GOOD_PREVIEW_EDGE = 640;
/** Cap on bytes scanned for JPEG markers when the structured parse finds nothing. */
const SCAN_LIMIT_BYTES = 64 * 1024 * 1024;
const SCAN_CHUNK_BYTES = 4 * 1024 * 1024;

async function readBytes(file: Blob, offset: number, length: number): Promise<Uint8Array> {
  const end = Math.min(file.size, offset + length);
  if (offset < 0 || offset >= end) return new Uint8Array(0);
  return new Uint8Array(await file.slice(offset, end).arrayBuffer());
}

// ── TIFF ────────────────────────────────────────────────────────────────────

type TiffEntry = { tag: number; type: number; count: number; valueOffset: number; inline: Uint8Array };

const TYPE_SIZES: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8, 13: 4 };

class TiffReader {
  constructor(
    private file: Blob,
    /** Absolute offset of the TIFF header (offsets in the TIFF are relative to it). */
    private base: number,
    private little: boolean
  ) {}

  u16(b: Uint8Array, i: number) {
    return this.little ? b[i] | (b[i + 1] << 8) : (b[i] << 8) | b[i + 1];
  }
  u32(b: Uint8Array, i: number) {
    return this.little
      ? (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0
      : ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
  }

  async readIfd(offset: number): Promise<{ entries: Map<number, TiffEntry>; next: number } | null> {
    const abs = this.base + offset;
    if (offset <= 0 || abs + 2 > this.file.size) return null;
    const head = await readBytes(this.file, abs, 2);
    const count = this.u16(head, 0);
    if (count === 0 || count > 1000) return null;
    const body = await readBytes(this.file, abs + 2, count * 12 + 4);
    if (body.length < count * 12) return null;
    const entries = new Map<number, TiffEntry>();
    for (let i = 0; i < count; i++) {
      const p = i * 12;
      const tag = this.u16(body, p);
      const type = this.u16(body, p + 2);
      const n = this.u32(body, p + 4);
      entries.set(tag, { tag, type, count: n, valueOffset: this.u32(body, p + 8), inline: body.subarray(p + 8, p + 12) });
    }
    const next = body.length >= count * 12 + 4 ? this.u32(body, count * 12) : 0;
    return { entries, next };
  }

  /** Numeric values of an entry (SHORT/LONG), reading out-of-line data when needed. */
  async values(e: TiffEntry | undefined, max = 64): Promise<number[]> {
    if (!e) return [];
    const size = TYPE_SIZES[e.type] ?? 1;
    const n = Math.min(e.count, max);
    const bytes = size * e.count <= 4 ? e.inline : await readBytes(this.file, this.base + e.valueOffset, size * n);
    const out: number[] = [];
    for (let i = 0; i < n; i++) {
      if (e.type === 3 || e.type === 8) out.push(this.u16(bytes, i * 2));
      else if (e.type === 4 || e.type === 9 || e.type === 13) out.push(this.u32(bytes, i * 4));
      else if (e.type === 1 || e.type === 7 || e.type === 6) out.push(bytes[i]);
      else return out;
    }
    return out;
  }

  abs(offset: number) {
    return this.base + offset;
  }
}

function tiffByteOrder(b: Uint8Array): boolean | null {
  if (b.length < 4) return null;
  // II / MM, then 42 (TIFF), 0x4F52 / 0x5352 (Olympus ORF), 0x55 (Panasonic RW2).
  if (b[0] === 0x49 && b[1] === 0x49) {
    const magic = b[2] | (b[3] << 8);
    return magic === 42 || magic === 0x4f52 || magic === 0x5352 || magic === 0x55 ? true : null;
  }
  if (b[0] === 0x4d && b[1] === 0x4d) {
    const magic = (b[2] << 8) | b[3];
    return magic === 42 || magic === 0x4f52 || magic === 0x5352 ? false : null;
  }
  return null;
}

/** Orientation (0x0112) from a TIFF structure at `base`, if any. */
async function tiffOrientation(file: Blob, base: number): Promise<number | null> {
  const head = await readBytes(file, base, 8);
  const little = tiffByteOrder(head);
  if (little === null) return null;
  const r = new TiffReader(file, base, little);
  const ifd0 = await r.readIfd(r.u32(head, 4));
  const v = (await r.values(ifd0?.entries.get(0x0112), 1))[0];
  return v && v >= 1 && v <= 8 ? v : null;
}

async function tiffCandidates(file: Blob, base: number): Promise<{ candidates: Candidate[]; orientation: number | null } | null> {
  const head = await readBytes(file, base, 8);
  const little = tiffByteOrder(head);
  if (little === null) return null;
  const r = new TiffReader(file, base, little);

  const candidates: Candidate[] = [];
  let orientation: number | null = null;
  const seen = new Set<number>();
  const queue: number[] = [r.u32(head, 4)];
  let first = true;

  while (queue.length && seen.size < 32) {
    const off = queue.shift()!;
    if (!off || seen.has(off)) continue;
    seen.add(off);
    const ifd = await r.readIfd(off);
    if (!ifd) continue;
    const { entries } = ifd;

    if (first) {
      const o = (await r.values(entries.get(0x0112), 1))[0];
      if (o && o >= 1 && o <= 8) orientation = o;
      first = false;
    }

    // JPEGInterchangeFormat / Length
    const jOff = (await r.values(entries.get(0x0201), 1))[0];
    const jLen = (await r.values(entries.get(0x0202), 1))[0];
    if (jOff && jLen) candidates.push({ offset: r.abs(jOff), length: jLen });

    // JPEG-compressed single strip (CR2 IFD0, DNG previews). Lossless sensor data is
    // filtered later by the SOF check.
    const compression = (await r.values(entries.get(0x0103), 1))[0];
    if (compression === 6 || compression === 7 || compression === 99) {
      const offs = await r.values(entries.get(0x0111), 2);
      const lens = await r.values(entries.get(0x0117), 2);
      if (offs.length === 1 && lens.length === 1 && lens[0] > 0) {
        candidates.push({ offset: r.abs(offs[0]), length: lens[0] });
      }
    }

    // JPEG XL RGB/YCbCr preview strip (DNG 1.7). Not sensor data (that's CFA/LinearRaw).
    if (compression === 52546) {
      const photometric = (await r.values(entries.get(0x0106), 1))[0];
      const offs = await r.values(entries.get(0x0111), 2);
      const lens = await r.values(entries.get(0x0117), 2);
      const width = (await r.values(entries.get(0x0100), 1))[0];
      const height = (await r.values(entries.get(0x0101), 1))[0];
      if ((photometric === 2 || photometric === 6) && offs.length === 1 && lens.length === 1 && width && height) {
        candidates.push({ offset: r.abs(offs[0]), length: lens[0], jxl: { width, height } });
      }
    }

    // Panasonic RW2 JpgFromRaw (UNDEFINED blob).
    const rw2 = entries.get(0x002e);
    if (rw2 && rw2.count > 1024) candidates.push({ offset: r.abs(rw2.valueOffset), length: rw2.count });

    // SubIFDs (NEF, DNG, ARW…) and the chain.
    for (const sub of await r.values(entries.get(0x014a), 16)) queue.push(sub);
    if (ifd.next) queue.push(ifd.next);
  }

  return { candidates, orientation };
}

// ── RAF / CR3 ───────────────────────────────────────────────────────────────

async function rafCandidates(file: Blob): Promise<{ candidates: Candidate[]; orientation: number | null } | null> {
  const head = await readBytes(file, 0, 100);
  const magic = new TextDecoder().decode(head.subarray(0, 15));
  if (magic !== "FUJIFILMCCD-RAW") return null;
  const dv = new DataView(head.buffer, head.byteOffset, head.byteLength);
  const offset = dv.getUint32(84, false);
  const length = dv.getUint32(88, false);
  return { candidates: offset && length ? [{ offset, length }] : [], orientation: null };
}

/** Canon CR3 (ISO BMFF): orientation lives in the CMT1 TIFF; previews are found by scan. */
async function cr3Orientation(file: Blob): Promise<number | null> {
  const head = await readBytes(file, 0, 128 * 1024);
  if (new TextDecoder().decode(head.subarray(4, 12)) !== "ftypcrx ") return null;
  for (let i = 0; i + 8 < head.length; i++) {
    if (head[i] === 0x43 && head[i + 1] === 0x4d && head[i + 2] === 0x54 && head[i + 3] === 0x31) {
      return tiffOrientation(file, i + 4);
    }
  }
  return null;
}

// ── JPEG inspection ─────────────────────────────────────────────────────────

/**
 * Walk JPEG header segments up to SOS: dimensions from a baseline/progressive SOF,
 * plus EXIF orientation. Null for non-JPEG or lossless/hierarchical JPEG (raw data).
 */
async function inspectJpeg(file: Blob, offset: number): Promise<JpegInfo | null> {
  const buf = await readBytes(file, offset, 256 * 1024);
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  let orientation: number | null = null;
  while (i + 4 <= buf.length) {
    if (buf[i] !== 0xff) return null;
    const marker = buf[i + 1];
    if (marker === 0xff) {
      i++;
      continue;
    }
    const len = (buf[i + 2] << 8) | buf[i + 3];
    if (len < 2) return null;
    // SOF0 baseline, SOF1 extended, SOF2 progressive — browser-decodable.
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      if (i + 9 > buf.length) return null;
      const height = (buf[i + 5] << 8) | buf[i + 6];
      const width = (buf[i + 7] << 8) | buf[i + 8];
      return width > 0 && height > 0 ? { width, height, orientation } : null;
    }
    // Any other SOF (lossless SOF3 etc.) is sensor data, not a preview.
    if (marker >= 0xc3 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) return null;
    if (marker === 0xda) return null;
    // APP1 Exif → orientation.
    if (marker === 0xe1 && i + 10 + 8 <= buf.length) {
      const id = String.fromCharCode(buf[i + 4], buf[i + 5], buf[i + 6], buf[i + 7]);
      if (id === "Exif") {
        const tiffStart = i + 10;
        const little = tiffByteOrder(buf.subarray(tiffStart, tiffStart + 4));
        if (little !== null) {
          const o = await tiffOrientation(file, offset + tiffStart);
          if (o) orientation = o;
        }
      }
    }
    i += 2 + len;
  }
  return null;
}

/** Offsets of every JPEG SOI (FF D8 FF) in the first SCAN_LIMIT_BYTES. */
async function scanForJpegStarts(file: Blob): Promise<number[]> {
  const limit = Math.min(file.size, SCAN_LIMIT_BYTES);
  const hits: number[] = [];
  for (let start = 0; start < limit; start += SCAN_CHUNK_BYTES) {
    // Overlap by 2 bytes so a marker split across chunks is still found.
    const chunk = await readBytes(file, start, Math.min(SCAN_CHUNK_BYTES + 2, limit - start));
    for (let i = 0; i + 2 < chunk.length; i++) {
      if (chunk[i] === 0xff && chunk[i + 1] === 0xd8 && chunk[i + 2] === 0xff) {
        hits.push(start + i);
        if (hits.length > 64) return hits;
      }
    }
  }
  return hits;
}

// ── Decode + render ─────────────────────────────────────────────────────────

async function decode(blob: Blob): Promise<ImageBitmap | null> {
  try {
    return await createImageBitmap(blob);
  } catch {
    return null;
  }
}

/** Draw with an EXIF orientation applied (the bitmap itself is unrotated). */
function drawOriented(bitmap: ImageBitmap, orientation: number, maxLongEdge: number): HTMLCanvasElement | null {
  const swap = orientation >= 5 && orientation <= 8;
  const srcW = bitmap.width;
  const srcH = bitmap.height;
  const scale = Math.min(1, maxLongEdge / Math.max(srcW, srcH));
  const w = Math.max(1, Math.round(srcW * scale));
  const h = Math.max(1, Math.round(srcH * scale));
  const canvas = document.createElement("canvas");
  canvas.width = swap ? h : w;
  canvas.height = swap ? w : h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  switch (orientation) {
    case 2: ctx.transform(-1, 0, 0, 1, w, 0); break;
    case 3: ctx.transform(-1, 0, 0, -1, w, h); break;
    case 4: ctx.transform(1, 0, 0, -1, 0, h); break;
    case 5: ctx.transform(0, 1, 1, 0, 0, 0); break;
    case 6: ctx.transform(0, 1, -1, 0, h, 0); break;
    case 7: ctx.transform(0, -1, -1, 0, h, w); break;
    case 8: ctx.transform(0, -1, 1, 0, 0, w); break;
    default: break;
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  return canvas;
}

/**
 * Extract a web-ready JPEG preview from a RAW file. Returns null when the file has
 * no decodable embedded preview (e.g. ARRIRAW) — the upload still succeeds, the
 * photo just shows a placeholder tile.
 */
export async function extractRawPreview(file: Blob, maxLongEdge = RAW_PREVIEW_LONG_EDGE): Promise<RawPreview | null> {
  if (typeof window === "undefined" || typeof createImageBitmap !== "function") return null;

  for (const c of await findEmbeddedJpegs(file)) {
    const bitmap = await decode(c.jpeg);
    if (!bitmap) continue;
    const canvas = drawOriented(bitmap, c.orientation, maxLongEdge);
    bitmap.close();
    if (!canvas) continue;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", RAW_PREVIEW_JPEG_QUALITY));
    if (blob && blob.size > 0) return { blob, width: canvas.width, height: canvas.height };
  }
  return null;
}

export type RawEditSource = RawPreview & {
  /** Long edge of the camera JPEG we found (some cameras only embed ~1600 px). */
  longEdge: number;
};

/**
 * The camera's largest embedded JPEG, oriented, at full size: what the Photo Editor edits
 * for a RAW photo (its engine can't develop sensor data in the browser). Re-encoded at
 * high quality so orientation is baked in and the bytes end cleanly at EOI.
 */
export async function extractRawEditSource(file: Blob): Promise<RawEditSource | null> {
  if (typeof window === "undefined" || typeof createImageBitmap !== "function") return null;
  for (const c of await findEmbeddedJpegs(file)) {
    const bitmap = await decode(c.jpeg);
    if (!bitmap) continue;
    const canvas = drawOriented(bitmap, c.orientation, Number.POSITIVE_INFINITY);
    bitmap.close();
    if (!canvas) continue;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.95));
    const size = { width: canvas.width, height: canvas.height };
    canvas.width = canvas.height = 0; // release the full-size backing store now
    if (blob && blob.size > 0) return { blob, ...size, longEdge: Math.max(size.width, size.height) };
  }
  return null;
}

export type EmbeddedJpeg = {
  /** Slice of the RAW file holding the JPEG (or JPEG XL; may run past EOI — decoders stop there). */
  jpeg: Blob;
  width: number;
  height: number;
  /** Orientation still to apply after decoding (the JPEG's own EXIF is applied by the browser). */
  orientation: number;
};

/** Embedded JPEG previews in a RAW file, best (largest) first, at most four. */
export async function findEmbeddedJpegs(file: Blob): Promise<EmbeddedJpeg[]> {
  let candidates: Candidate[] = [];
  let rawOrientation: number | null = null;

  try {
    const structured = (await rafCandidates(file)) ?? (await tiffCandidates(file, 0));
    if (structured) {
      candidates = structured.candidates;
      rawOrientation = structured.orientation;
    } else {
      rawOrientation = await cr3Orientation(file);
    }
  } catch {
    // Fall through to the scan.
  }

  type Inspected = Candidate & JpegInfo;
  const inspectAll = async (list: Candidate[]) => {
    const out: Inspected[] = [];
    for (const c of list) {
      if (c.offset < 0 || c.offset >= file.size) continue;
      if (c.jxl) {
        out.push({ ...c, width: c.jxl.width, height: c.jxl.height, orientation: null });
        continue;
      }
      const info = await inspectJpeg(file, c.offset).catch(() => null);
      if (info) out.push({ ...c, ...info });
    }
    return out;
  };

  let found = await inspectAll(candidates);
  // JPEG XL doesn't count toward "good enough" — most browsers can't decode it.
  const best = () => found.filter((f) => !f.jxl).reduce<Inspected | null>((a, b) => (!a || b.width * b.height > a.width * a.height ? b : a), null);

  if (!best() || Math.max(best()!.width, best()!.height) < MIN_GOOD_PREVIEW_EDGE) {
    const scanned = await scanForJpegStarts(file).catch(() => [] as number[]);
    const known = new Set(found.map((f) => f.offset));
    found = found.concat(await inspectAll(scanned.filter((o) => !known.has(o)).map((offset) => ({ offset, length: null }))));
  }

  // Largest first; the caller falls back to smaller ones if a decode fails.
  const ordered = found.sort((a, b) => b.width * b.height - a.width * a.height);
  return ordered.slice(0, 6).map((c) => {
    // Unknown length: an upper bound is plenty — decoders stop at EOI.
    const length = c.length ?? Math.min(file.size - c.offset, c.width * c.height * 3 + 1024 * 1024);
    return {
      jpeg: file.slice(c.offset, c.offset + length, c.jxl ? "image/jxl" : "image/jpeg"),
      width: c.width,
      height: c.height,
      // The browser already applies the JPEG's own EXIF orientation; otherwise use the RAW's.
      orientation: c.orientation && c.orientation !== 1 ? 1 : rawOrientation ?? 1,
    };
  });
}
