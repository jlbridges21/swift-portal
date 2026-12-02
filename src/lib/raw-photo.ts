/**
 * Camera RAW photo support.
 *
 * Browsers can't draw RAW files, so a RAW upload keeps its original bytes untouched
 * (that's what downloads and ZIPs hand back) and the uploader extracts the JPEG
 * preview every camera embeds in the file. From it we store two siblings:
 *   <name>-thumb.webp    grid thumbnail (thumbnail_url, same as any photo)
 *   <name>-preview.jpg   full-screen view, Supabase transforms, MLS downloads
 * The preview path is derived from file_path, so no extra column is needed.
 *
 * Storage gets RAW bytes as application/octet-stream (already in the project-media
 * bucket allowlist); the real RAW MIME is kept on media_assets.mime_type.
 */

/** Every RAW extension we accept, mapped to the MIME we record for it. */
export const RAW_PHOTO_MIME_BY_EXTENSION: Readonly<Record<string, string>> = {
  "3fr": "image/x-hasselblad-3fr", // Hasselblad
  fff: "image/x-hasselblad-fff", // Hasselblad / Imacon
  ari: "image/x-arriraw", // ARRI
  arw: "image/x-sony-arw", // Sony
  srf: "image/x-sony-srf", // Sony
  sr2: "image/x-sony-sr2", // Sony
  bay: "image/x-casio-bay", // Casio
  cap: "image/x-phaseone-cap", // Phase One
  eip: "image/x-phaseone-eip", // Phase One
  iiq: "image/x-phaseone-iiq", // Phase One
  cr2: "image/x-canon-cr2", // Canon
  cr3: "image/x-canon-cr3", // Canon
  crw: "image/x-canon-crw", // Canon
  dcr: "image/x-kodak-dcr", // Kodak
  dcs: "image/x-kodak-dcs", // Kodak
  drf: "image/x-kodak-drf", // Kodak
  k25: "image/x-kodak-k25", // Kodak
  kdc: "image/x-kodak-kdc", // Kodak
  dng: "image/x-adobe-dng", // Adobe DNG (DJI, iPhone ProRAW, Leica, Pentax, Ricoh, Google…)
  erf: "image/x-epson-erf", // Epson
  gpr: "image/x-gopro-gpr", // GoPro
  mdc: "image/x-minolta-mdc", // Minolta
  mrw: "image/x-minolta-mrw", // Minolta / Konica Minolta
  mef: "image/x-mamiya-mef", // Mamiya
  mos: "image/x-leaf-mos", // Leaf
  nef: "image/x-nikon-nef", // Nikon
  nrw: "image/x-nikon-nrw", // Nikon
  orf: "image/x-olympus-orf", // Olympus / OM System
  ori: "image/x-olympus-ori", // Olympus / OM System
  pef: "image/x-pentax-pef", // Pentax
  ptx: "image/x-pentax-ptx", // Pentax
  raf: "image/x-fuji-raf", // Fujifilm
  raw: "image/x-panasonic-raw", // Panasonic / Leica / generic
  rw2: "image/x-panasonic-rw2", // Panasonic
  rwl: "image/x-leica-rwl", // Leica
  rwz: "image/x-rawzor", // Rawzor
  srw: "image/x-samsung-srw", // Samsung
  x3f: "image/x-sigma-x3f", // Sigma
};

export const RAW_PHOTO_EXTENSIONS: readonly string[] = Object.keys(RAW_PHOTO_MIME_BY_EXTENSION);
export const RAW_PHOTO_MIME_TYPES: readonly string[] = Array.from(
  new Set(Object.values(RAW_PHOTO_MIME_BY_EXTENSION))
);

/** MIME types browsers/OSes report for RAW files that aren't our canonical ones. */
const OTHER_RAW_MIME_TYPES = new Set([
  "image/x-dcraw",
  "image/x-raw",
  "image/raw",
  "image/dng",
  "image/x-dng",
  "image/x-canon-raw",
  "image/x-nikon-raw",
  "image/x-sony-raw",
  "image/x-fuji-raw",
  "image/x-fujifilm-raf",
  "image/x-olympus-raw",
  "image/x-panasonic-rw",
  "image/x-pentax-raw",
  "image/x-samsung-raw",
  "image/x-sigma-raw",
  "image/x-leica-raw",
]);

/** Display label used in upload hints, e.g. "RAW (CR2, CR3, NEF, ARW, DNG, RAF…)". */
export const RAW_PHOTO_LABEL = "RAW (CR2, CR3, NEF, ARW, DNG, RAF, ORF, RW2 and more)";

/** Extensions in `accept` form: ".cr2,.CR2,…" (some pickers match case-sensitively). */
export const RAW_PHOTO_ACCEPT = RAW_PHOTO_EXTENSIONS.flatMap((ext) => [
  `.${ext}`,
  `.${ext.toUpperCase()}`,
]).join(",");

/** Storage content type for RAW bytes (allowed by the project-media bucket). */
export const RAW_STORAGE_CONTENT_TYPE = "application/octet-stream";

function extensionOf(name: string | null | undefined): string {
  if (!name) return "";
  const clean = name.split(/[?#]/)[0];
  const dot = clean.lastIndexOf(".");
  return dot >= 0 ? clean.slice(dot + 1).toLowerCase() : "";
}

export function rawMimeForFileName(name: string | null | undefined): string | null {
  return RAW_PHOTO_MIME_BY_EXTENSION[extensionOf(name)] ?? null;
}

export function isRawPhotoMimeType(mime: string | null | undefined): boolean {
  const m = mime?.trim().toLowerCase();
  if (!m) return false;
  return RAW_PHOTO_MIME_TYPES.includes(m) || OTHER_RAW_MIME_TYPES.has(m);
}

export function isRawPhotoFileName(name: string | null | undefined): boolean {
  return rawMimeForFileName(name) !== null;
}

/** True for a RAW photo by MIME or by file name / storage path extension. */
export function isRawPhoto(item: {
  mime_type?: string | null;
  file_name?: string | null;
  file_path?: string | null;
}): boolean {
  return (
    isRawPhotoMimeType(item.mime_type) ||
    isRawPhotoFileName(item.file_name) ||
    isRawPhotoFileName(item.file_path)
  );
}

/** Content type to send to Storage for a file of this MIME. */
export function storageContentTypeFor(mime: string): string {
  return isRawPhotoMimeType(mime) ? RAW_STORAGE_CONTENT_TYPE : mime;
}

/** Sibling object key for a RAW photo's full-size JPEG preview. */
export function rawPreviewStoragePath(filePath: string): string {
  const slash = filePath.lastIndexOf("/");
  const dot = filePath.lastIndexOf(".");
  const base = dot > slash ? filePath.slice(0, dot) : filePath;
  return `${base}-preview.jpg`;
}

/**
 * The object to show on screen (or transform) for a photo: the JPEG preview for RAW
 * photos, the original for everything else. Downloads of originals keep file_path.
 */
export function photoDisplayPath(item: {
  file_path: string;
  mime_type?: string | null;
  file_name?: string | null;
}): string {
  return isRawPhoto(item) ? rawPreviewStoragePath(item.file_path) : item.file_path;
}

/** Rough size used for transform eligibility when signing a RAW preview (≤ a few MB). */
export const RAW_PREVIEW_NOMINAL_BYTES = 4 * 1024 * 1024;

/**
 * Path + size to sign/transform when showing a photo on screen. For RAW that is the
 * JPEG preview (small enough to transform); for anything else, the original.
 */
export function photoDisplaySource(item: {
  file_path: string;
  file_size?: number | null;
  mime_type?: string | null;
  file_name?: string | null;
}): { path: string; size: number | null; isRaw: boolean } {
  if (isRawPhoto(item)) {
    return { path: rawPreviewStoragePath(item.file_path), size: RAW_PREVIEW_NOMINAL_BYTES, isRaw: true };
  }
  return { path: item.file_path, size: item.file_size ?? null, isRaw: false };
}
