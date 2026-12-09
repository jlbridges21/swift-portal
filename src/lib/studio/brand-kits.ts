import "server-only";
import type { TenantServiceClient } from "@/lib/supabase/tenant-service";
import { getAppSettings } from "@/lib/app-settings";
import { getPortalBrandFromSettings } from "@/lib/portal-brand";
import { STUDIO_DOCUMENTS_BUCKET, cleanName } from "./shared";

/** Brand kit contents (stored in studio_brand_kits.kit). Images are paths in studio-documents. */
export interface StudioBrandKitData {
  businessName?: string;
  agentName?: string;
  brokerage?: string;
  phone?: string;
  email?: string;
  website?: string;
  social?: string;
  cta?: string;
  primaryColor?: string;
  accentColor?: string;
  fontFamily?: string;
  logoPath?: string | null;
  brokerageLogoPath?: string | null;
  headshotPath?: string | null;
  watermark?: boolean;
  introText?: string;
  outroText?: string;
}

export interface StudioBrandKitView {
  id: string;
  kind: "business" | "agent";
  name: string;
  clientId: string | null;
  isDefault: boolean;
  kit: StudioBrandKitData;
  /** Signed, short-lived URLs for the kit's images. */
  images: { logoUrl: string | null; brokerageLogoUrl: string | null; headshotUrl: string | null };
}

const TEXT_KEYS = ["businessName", "agentName", "brokerage", "phone", "email", "website", "social", "cta", "fontFamily", "introText", "outroText"] as const;
const COLOR_RE = /^#[0-9a-f]{6}$/i;

/** Validate + sanitize a kit coming from the browser. Image paths must be this business's brand folder. */
export function sanitizeKit(raw: unknown, businessId: string): StudioBrandKitData {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const out: StudioBrandKitData = {};
  for (const key of TEXT_KEYS) {
    const v = input[key];
    if (typeof v === "string") out[key] = cleanName(v, "", key === "cta" || key === "introText" || key === "outroText" ? 140 : 120);
  }
  for (const key of ["primaryColor", "accentColor"] as const) {
    const v = input[key];
    if (typeof v === "string" && COLOR_RE.test(v)) out[key] = v.toLowerCase();
  }
  for (const key of ["logoPath", "brokerageLogoPath", "headshotPath"] as const) {
    const v = input[key];
    if (v === null) out[key] = null;
    else if (typeof v === "string" && v.startsWith(businessId + "/brand/") && !v.includes("..") && v.length < 300) out[key] = v;
  }
  if (typeof input.watermark === "boolean") out.watermark = input.watermark;
  return out;
}

async function signImages(db: TenantServiceClient, kit: StudioBrandKitData) {
  const paths = [kit.logoPath, kit.brokerageLogoPath, kit.headshotPath].filter((p): p is string => !!p);
  const map = new Map<string, string>();
  if (paths.length) {
    const { data } = await db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).createSignedUrls(paths, 3600);
    for (const e of data ?? []) if (e.path && e.signedUrl) map.set(e.path, e.signedUrl);
  }
  return {
    logoUrl: kit.logoPath ? map.get(kit.logoPath) ?? null : null,
    brokerageLogoUrl: kit.brokerageLogoPath ? map.get(kit.brokerageLogoPath) ?? null : null,
    headshotUrl: kit.headshotPath ? map.get(kit.headshotPath) ?? null : null,
  };
}

/** The business's own branding from Settings, as a read-only kit. */
export async function businessDefaultKit(businessId: string): Promise<{ kit: StudioBrandKitData; logoUrl: string | null }> {
  const brand = getPortalBrandFromSettings(await getAppSettings(businessId));
  return {
    kit: {
      businessName: brand.name,
      phone: brand.phoneNumber || undefined,
      email: brand.contactEmail || undefined,
      website: brand.websiteUrl || undefined,
      primaryColor: COLOR_RE.test(brand.primaryColor) ? brand.primaryColor : undefined,
      accentColor: brand.accentColor && COLOR_RE.test(brand.accentColor) ? brand.accentColor : undefined,
      watermark: false,
    },
    logoUrl: brand.logoUrl || null,
  };
}

/**
 * Saved kits for this business. `visibleClients` limits agent kits tied to a client to the
 * clients a staff member can access (their contact details are client data).
 */
export async function listBrandKits(db: TenantServiceClient, visibleClients: "all" | string[] = "all"): Promise<StudioBrandKitView[]> {
  const { data } = await db
    .from("studio_brand_kits")
    .select("id, kind, name, client_id, is_default, kit")
    .is("deleted_at", null)
    .order("updated_at", { ascending: false })
    .limit(200);
  const all = (data ?? []) as Array<{ id: string; kind: "business" | "agent"; name: string; client_id: string | null; is_default: boolean; kit: StudioBrandKitData }>;
  const rows = visibleClients === "all" ? all : all.filter((r) => !r.client_id || visibleClients.includes(r.client_id));
  return Promise.all(
    rows.map(async (r) => ({
      id: r.id,
      kind: r.kind,
      name: r.name,
      clientId: r.client_id,
      isDefault: r.is_default,
      kit: r.kit ?? {},
      images: await signImages(db, r.kit ?? {}),
    }))
  );
}

const IMAGE_SIGNATURES: Array<{ type: string; ext: string; test: (b: Uint8Array) => boolean }> = [
  { type: "image/png", ext: "png", test: (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 },
  { type: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  {
    type: "image/webp",
    ext: "webp",
    test: (b) => String.fromCharCode(b[0]!, b[1]!, b[2]!, b[3]!) === "RIFF" && String.fromCharCode(b[8]!, b[9]!, b[10]!, b[11]!) === "WEBP",
  },
];

/**
 * Raster images only, identified by magic bytes (never by the declared type or name).
 * SVG and HTML are refused outright: they can carry script.
 */
export function detectBrandImage(bytes: Uint8Array): { type: string; ext: string } | null {
  if (bytes.length < 16) return null;
  return IMAGE_SIGNATURES.find((s) => s.test(bytes)) ?? null;
}
