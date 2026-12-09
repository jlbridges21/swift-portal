import "server-only";
import type { TenantServiceClient } from "@/lib/supabase/tenant-service";
import { getAppSettings } from "@/lib/app-settings";
import { buildDefaults, type BrandProfile } from "@/lib/marketing/defaults";
import { mergeContent, sanitizeOverrides, type AssetRef } from "@/lib/marketing/model";
import { businessLogoFromSettings, loadProjectRow } from "@/lib/marketing/server";

export interface StudioPropertyInfo {
  address: string;
  locality: string;
  price: string | null;
  beds: string | null;
  baths: string | null;
  sqft: string | null;
  lotSize: string | null;
  status: string | null;
  agent: {
    name: string;
    phone: string;
    email: string;
    website: string;
    brokerage: string;
    headshotUrl: string | null;
    brokerageLogoUrl: string | null;
  } | null;
  clientId: string | null;
}

async function signAsset(db: TenantServiceClient, ref: AssetRef | null | undefined): Promise<string | null> {
  if (!ref) return null;
  if (ref.kind === "upload") {
    if (!ref.path.startsWith(db.businessId + "/")) return null;
    const { data } = await db.raw.storage.from("project-media").createSignedUrl(ref.path, 3600);
    return data?.signedUrl ?? null;
  }
  if (ref.kind === "media") {
    const { data } = await db.from("media_assets").select("file_path").eq("id", ref.id).maybeSingle();
    const path = (data as { file_path?: string | null } | null)?.file_path;
    if (!path) return null;
    const signed = await db.raw.storage.from("project-media").createSignedUrl(path, 3600);
    return signed.data?.signedUrl ?? null;
  }
  return null;
}

/**
 * Property + agent details for titles, read-only: the project, its Marketing Kit (if one
 * was ever opened — never created here) and the client's saved marketing brand profile.
 */
export async function loadStudioPropertyInfo(db: TenantServiceClient, projectId: string): Promise<StudioPropertyInfo | null> {
  const project = await loadProjectRow(db, projectId);
  if (!project) return null;
  const [appSettings, profileRes, kitRes] = await Promise.all([
    getAppSettings(db.businessId),
    project.client_id
      ? db.from("marketing_brand_profiles").select("profile").eq("client_id", project.client_id).maybeSingle()
      : Promise.resolve({ data: null }),
    db.from("marketing_kits").select("content").eq("project_id", projectId).maybeSingle(),
  ]);
  const brandProfile = ((profileRes.data as { profile?: BrandProfile } | null)?.profile ?? null) as BrandProfile | null;
  const defaults = buildDefaults({
    project: { property_address: project.property_address, cover_image_id: project.cover_image_id },
    property: project.properties ?? null,
    client: project.clients ?? null,
    business: {
      name: appSettings.business.businessName || "",
      primaryColor: appSettings.business.brandPrimaryColor,
      accentColor: appSettings.business.brandAccentColor,
      hasLogo: Boolean(businessLogoFromSettings(appSettings)),
    },
    brandProfile,
    settings: {
      defaultTemplate: appSettings.marketingKit.defaultTemplate,
      photographerCredit: appSettings.marketingKit.photographerCredit,
      poweredBy: appSettings.marketingKit.poweredBy,
    },
    media: [],
  });
  const overrides = sanitizeOverrides((kitRes.data as { content?: unknown } | null)?.content ?? {}, db.businessId + "/marketing/");
  const content = mergeContent(defaults, overrides);
  const p = content.property;
  const a = content.agent;
  const hasAgent = Boolean(a.name || a.phone || a.email);
  return {
    address: p.address,
    locality: p.locality,
    price: p.price ? "$" + p.price.toLocaleString("en-US") : null,
    beds: p.beds != null ? String(p.beds) : null,
    baths: p.baths != null ? String(p.baths) : null,
    sqft: p.sqft != null ? p.sqft.toLocaleString("en-US") : null,
    lotSize: p.lotSize || null,
    status: p.status ?? null,
    agent: hasAgent
      ? {
          name: a.name,
          phone: a.phone,
          email: a.email,
          website: a.website,
          brokerage: a.brokerage,
          headshotUrl: await signAsset(db, a.headshot),
          brokerageLogoUrl: await signAsset(db, a.brokerageLogo),
        }
      : null,
    clientId: project.client_id ?? null,
  };
}
