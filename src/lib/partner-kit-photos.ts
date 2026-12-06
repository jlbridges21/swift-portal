import { createServiceClient } from "@/lib/supabase/server";
import type { Profile } from "@/lib/types";
import { resolvePartnerAccess } from "@/lib/partner-dashboard";
import { getPartnerById, type PartnerRow } from "@/lib/partners";
import { getPartnerLandingByPartnerId } from "@/lib/partner-landing";
import { photoDisplaySource } from "@/lib/raw-photo";
import { staffCan } from "@/lib/staff-access";
import { TRANSFORM_MAX_SOURCE_BYTES } from "@/lib/media-signed-thumbs";

/**
 * Photos a partner can put behind their share graphics: their landing-page photo and the newest
 * photos in their own ShootPortal media library (when the partner also runs a business here).
 * Everything is served same-origin by /api/partner/kit/photo so the browser can export PNGs.
 */

export type KitPhotoOwner = { partner: PartnerRow; businessId: string | null };
export type KitPhoto = { id: string; label: string };

const MAX_PHOTOS = 60;

/** The partner (own, or ?partner= for super admins) and the business whose library may be used. */
export async function resolveKitPhotoOwner(profile: Profile, partnerParam: string | null): Promise<KitPhotoOwner | null> {
  const db = await createServiceClient();
  if (partnerParam && profile.role === "super_admin") {
    const partner = await getPartnerById(partnerParam);
    if (!partner) return null;
    if (!partner.user_id) return { partner, businessId: null };
    const { data } = await db.from("profiles").select("business_id").eq("id", partner.user_id).maybeSingle();
    return { partner, businessId: (data?.business_id as string | null) ?? null };
  }
  const access = await resolvePartnerAccess(profile.id);
  if (access.kind !== "active") return null;
  // Staff without media access don't get the business library.
  const businessId = profile.business_id && staffCan(profile, "area.media") ? profile.business_id : null;
  return { partner: access.partner, businessId };
}

export async function listKitPhotos(owner: KitPhotoOwner): Promise<KitPhoto[]> {
  const out: KitPhoto[] = [];
  const landing = await getPartnerLandingByPartnerId(owner.partner.id).catch(() => null);
  if (landing?.photo_url) out.push({ id: "landing", label: "Landing page photo" });
  if (!owner.businessId) return out;

  const db = await createServiceClient();
  const { data, error } = await db
    .from("media_assets")
    .select("id, project_id, file_name, created_at")
    .eq("business_id", owner.businessId)
    .eq("media_type", "photo")
    .order("created_at", { ascending: false })
    .limit(MAX_PHOTOS * 2);
  if (error || !data?.length) return out;

  const projectIds = [...new Set(data.map((r) => r.project_id as string | null).filter((v): v is string => Boolean(v)))];
  const trashed = new Set<string>();
  if (projectIds.length) {
    const { data: projects } = await db.from("projects").select("id, deleted_at").in("id", projectIds);
    for (const p of projects ?? []) if (p.deleted_at) trashed.add(p.id as string);
  }
  for (const r of data) {
    if (r.project_id && trashed.has(r.project_id as string)) continue;
    out.push({ id: r.id as string, label: (r.file_name as string | null) ?? "Photo" });
    if (out.length >= MAX_PHOTOS) break;
  }
  return out;
}

/** Bytes for one kit photo, resized to about `edge` px. Null when it isn't the owner's. */
export async function fetchKitPhoto(owner: KitPhotoOwner, id: string, edge: number): Promise<{ body: ArrayBuffer; type: string } | null> {
  const db = await createServiceClient();
  let url: string | null = null;

  if (id === "landing") {
    const landing = await getPartnerLandingByPartnerId(owner.partner.id).catch(() => null);
    url = landing?.photo_url ?? null;
  } else {
    if (!owner.businessId || !/^[0-9a-f-]{36}$/i.test(id)) return null;
    const { data: asset } = await db
      .from("media_assets")
      .select("id, business_id, media_type, file_path, thumbnail_url, file_size, mime_type, file_name")
      .eq("id", id)
      .maybeSingle();
    if (!asset || asset.business_id !== owner.businessId || asset.media_type !== "photo" || !asset.file_path) return null;
    const display = photoDisplaySource(asset as { file_path: string; file_size: number | null; mime_type: string | null; file_name: string | null });
    const canTransform = (display.size ?? 0) > 0 && (display.size ?? 0) <= TRANSFORM_MAX_SOURCE_BYTES;
    const path = canTransform ? display.path : ((asset.thumbnail_url as string | null) ?? display.path);
    const { data } = await db.storage
      .from("project-media")
      .createSignedUrl(path, 300, canTransform ? { transform: { width: edge, height: edge, resize: "contain", quality: 82 } } : undefined);
    url = data?.signedUrl ?? null;
  }
  if (!url) return null;
  const res = await fetch(url);
  if (!res.ok) return null;
  const type = res.headers.get("content-type") ?? "image/jpeg";
  if (!type.startsWith("image/")) return null;
  return { body: await res.arrayBuffer(), type };
}
