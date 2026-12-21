import { NextResponse } from "next/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getProfile } from "@/lib/auth";
import { isOwnerAdmin } from "@/lib/staff-access";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { getAppSettings, saveAppSettings } from "@/lib/app-settings";
import { EntitlementError, requireEntitlement } from "@/lib/entitlements";
import { preparePartnerLandingImage } from "@/lib/partner-landing-image";
import { measureLogoLuminance } from "@/lib/logo-luminance";

const LOGO_BUCKET = "business-logos";
/** Stay under Vercel’s 4.5MB serverless body cap so the route actually runs. */
const MAX_BYTES = 4 * 1024 * 1024;

export const BRAND_ASSET_KINDS = ["logo", "emailLogo", "documentLogo", "favicon", "heroImage", "howItWorksImage", "landingLogo"] as const;
export type BrandAssetKind = (typeof BRAND_ASSET_KINDS)[number];

const KIND_CONFIG: Record<
  BrandAssetKind,
  {
    pathBase: string;
    field: "logoUrl" | "emailLogoUrl" | "documentLogoUrl" | "faviconUrl" | null;
    types: Set<string>;
    exts: string[];
    resize: boolean;
    /** When true, path includes a unique segment so repeated uploads do not clobber. */
    uniquePath?: boolean;
  }
> = {
  logo: {
    pathBase: "logo",
    field: "logoUrl",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    exts: ["jpg", "jpeg", "png", "webp"],
    resize: false,
  },
  emailLogo: {
    pathBase: "email-logo",
    field: "emailLogoUrl",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    exts: ["jpg", "jpeg", "png", "webp"],
    resize: false,
  },
  documentLogo: {
    pathBase: "document-logo",
    field: "documentLogoUrl",
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    exts: ["jpg", "jpeg", "png", "webp"],
    resize: false,
    // Saved proposal PDFs keep the URL they were rendered with; a fresh path per upload means
    // replacing the logo never changes what an earlier document links to.
    uniquePath: true,
  },
  favicon: {
    pathBase: "favicon",
    field: "faviconUrl",
    types: new Set([
      "image/png",
      "image/x-icon",
      "image/vnd.microsoft.icon",
      "image/svg+xml",
      "image/webp",
    ]),
    exts: ["png", "ico", "svg", "webp"],
    resize: false,
  },
  heroImage: {
    pathBase: "landing-hero",
    field: null,
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    exts: ["jpg", "jpeg", "png", "webp"],
    resize: true,
    // The website hero, every service-area city photo, the About photo and the portal landing
    // hero all upload as this kind. A fixed path made each upload overwrite the others' file.
    uniquePath: true,
  },
  howItWorksImage: {
    pathBase: "landing-how-it-works",
    field: null,
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    exts: ["jpg", "jpeg", "png", "webp"],
    resize: true,
    uniquePath: true,
  },
  landingLogo: {
    pathBase: "landing-logo",
    field: null,
    types: new Set(["image/png", "image/jpeg", "image/webp"]),
    exts: ["jpg", "jpeg", "png", "webp"],
    resize: false,
    uniquePath: true,
  },
};

function parseKind(value: FormDataEntryValue | null): BrandAssetKind {
  if (
    value === "emailLogo" ||
    value === "documentLogo" ||
    value === "favicon" ||
    value === "logo" ||
    value === "heroImage" ||
    value === "howItWorksImage" ||
    value === "landingLogo"
  ) {
    return value;
  }
  return "logo";
}

export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile || !isOwnerAdmin(profile)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  try {
    await requireEntitlement(tenant.businessId, "custom_branding");
  } catch (error) {
    if (error instanceof EntitlementError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    throw error;
  }

  const formData = await request.formData();
  const file = formData.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "No file" }, { status: 400 });

  const kind = parseKind(formData.get("kind"));
  const config = KIND_CONFIG[kind];

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image must be under 4MB" }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || (kind === "favicon" ? "png" : "png");
  const typeOk = config.types.has(file.type) || (kind === "favicon" && config.exts.includes(ext));
  if (!typeOk) {
    const message =
      kind === "favicon"
        ? "Favicon must be a PNG, ICO, or SVG file."
        : "File must be a PNG, JPEG, or WebP image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const db = await createTenantServiceClient(tenant.businessId);
  let buffer: Buffer = Buffer.from(await file.arrayBuffer());
  let contentType = file.type || "application/octet-stream";
  let safeExt = config.exts.includes(ext) ? ext : kind === "favicon" ? "png" : "png";

  if (config.resize) {
    try {
      const prepared = await preparePartnerLandingImage({
        kind: "photo",
        buffer,
        contentType,
        ext: safeExt,
      });
      buffer = Buffer.from(prepared.buffer);
      contentType = prepared.contentType;
      safeExt = prepared.ext;
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Invalid image" },
        { status: 400 }
      );
    }
  }

  const path = config.uniquePath
    ? `${tenant.businessId}/${config.pathBase}/${crypto.randomUUID()}.${safeExt}`
    : `${tenant.businessId}/${config.pathBase}.${safeExt}`;
  const { error: uploadError } = await db.raw.storage
    .from(LOGO_BUCKET)
    .upload(path, buffer, { upsert: true, contentType });

  if (uploadError) {
    console.error("[business-logo] upload failed:", uploadError.message);
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) {
    return NextResponse.json({ error: "Storage URL not configured" }, { status: 500 });
  }

  const assetUrl = `${supabaseUrl}/storage/v1/object/public/${LOGO_BUCKET}/${path}?v=${Date.now()}`;

  // Hero / how-it-works images: upload only — caller stores URL in draft settings JSON.
  if (kind === "heroImage" || kind === "howItWorksImage" || !config.field) {
    return NextResponse.json({ kind, url: assetUrl });
  }

  const current = await getAppSettings(tenant.businessId);
  const businessPatch = { ...current.business, [config.field]: assetUrl };
  let logoLuminance: number | null = null;
  if (kind === "logo") {
    const measured = await measureLogoLuminance(buffer);
    logoLuminance = measured.logoLuminance;
    businessPatch.logoLuminance = measured.logoLuminance;
  }
  const emailLogo = (current.business.emailLogoUrl || "").trim();
  if (
    kind === "logo" &&
    (!emailLogo || emailLogo.startsWith("/") || emailLogo === current.business.logoUrl)
  ) {
    businessPatch.emailLogoUrl = assetUrl;
  }

  const saved = await saveAppSettings({ business: businessPatch }, profile.id, tenant.businessId);

  return NextResponse.json({
    kind,
    url: assetUrl,
    logoUrl: kind === "logo" ? assetUrl : saved.business.logoUrl,
    logoLuminance: kind === "logo" ? logoLuminance : saved.business.logoLuminance,
    settings: saved,
  });
}
