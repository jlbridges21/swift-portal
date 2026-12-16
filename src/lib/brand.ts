import { SITE, SITE_ICONS } from "@/lib/site-metadata";
import { MAX_DOCUMENT_FILE_SIZE_BYTES, MAX_PHOTO_FILE_SIZE_BYTES, MAX_VIDEO_FILE_SIZE_BYTES } from "@/lib/upload/constants";

/**
 * Platform fallback identity only. Never render these values to a user when
 * `BrandProvider` / `getAppSettings(businessId)` is available — they exist so
 * imports of `BRAND` / `LOGO_URL` do not crash in code paths without a tenant.
 */
export const LOGO_URL = SITE_ICONS.logoPrimary;

export const BRAND = {
  name: SITE.name,
  portalName: SITE.name,
  logoUrl: LOGO_URL,
  faviconUrl: SITE_ICONS.icon192,
} as const;

/**
 * File size limits in bytes, for labels like "Upload up to 5 GB". Not brand data: these
 * re-export the limits the upload signer enforces (src/lib/upload/constants.ts), so the
 * screen can never promise a different size than the server accepts. The live
 * `project-media` storage bucket is set to 5 GB to match.
 */
export const FILE_SIZE_LIMITS = {
  photo: MAX_PHOTO_FILE_SIZE_BYTES,
  video: MAX_VIDEO_FILE_SIZE_BYTES,
  document: MAX_DOCUMENT_FILE_SIZE_BYTES,
} as const;

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Number((bytes / (1024 * 1024 * 1024)).toFixed(2))} GB`;
}
