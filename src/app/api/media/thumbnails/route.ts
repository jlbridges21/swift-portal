import { NextResponse } from "next/server";
import type { MediaAsset } from "@/lib/types";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getProfile } from "@/lib/auth";
import { isClientVisibleMedia } from "@/lib/client-media";
import { assertMediaAssetProjectAccess } from "@/lib/media-asset-access";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import {
  parseThumbVariant,
  signMediaThumbnailUrl,
  THUMB_SIGNED_TTL_SECONDS,
  type ThumbSignAsset,
} from "@/lib/media-signed-thumbs";
import { isPosterPathColumnMissing, notePosterColumnMissing, withPosterColumn } from "@/lib/video-poster";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";

const BATCH_MAX = 48;

/**
 * Batch-sign thumbnail URLs for a page of visible assets.
 * POST { ids: string[] } → { urls: Record<id, string | null> }
 */
export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  const body = await request.json().catch(() => ({}));
  const rawIds = Array.isArray(body.ids) ? (body.ids as unknown[]) : [];
  const ids: string[] = [];
  const seen = new Set<string>();
  for (const raw of rawIds) {
    if (typeof raw !== "string" || !raw || seen.has(raw)) continue;
    seen.add(raw);
    ids.push(raw);
    if (ids.length >= BATCH_MAX) break;
  }

  if (!ids.length) {
    return NextResponse.json({ error: "ids required" }, { status: 400 });
  }

  // `variant: "poster"` (big video players) signs the large poster from v154 when there is one.
  const variant = parseThumbVariant(body.variant);
  const columns =
    "id, file_path, thumbnail_url, media_type, media_source, mime_type, file_name, file_size, business_id, project_id, visibility";

  const db = await createTenantServiceClient(tenant.businessId);
  const query = (cols: string) => db.from("media_assets").select(cols).in("id", ids);
  let { data: rowsData, error } = await query(variant === "poster" ? withPosterColumn(columns) : columns);
  if (error && isPosterPathColumnMissing(error)) {
    // v154 not applied yet: posters fall back to the grid thumbnail.
    notePosterColumnMissing();
    ({ data: rowsData, error } = await query(columns));
  }
  const rows = rowsData as unknown as
    | (ThumbSignAsset & {
        business_id: string;
        project_id: string | null;
        visibility?: MediaAsset["visibility"];
      })[]
    | null;

  if (error) {
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }

  const byId = new Map((rows ?? []).map((r) => [r.id, r]));
  const isTeam = isOwnerAdmin(profile) || staffCan(profile, "area.media");

  const projectIds = [
    ...new Set(
      [...byId.values()]
        .map((a) => a.project_id as string | null)
        .filter((id): id is string => Boolean(id))
    ),
  ];
  const sectionByProject = new Map<
    string,
    ReturnType<typeof import("@/lib/project-media-sections").mediaSectionsFromProject>
  >();
  if (projectIds.length && !isTeam) {
    const { data: projects } = await db
      .from("projects")
      .select(
        "id, client_section_photos, client_section_videos, client_section_tours, client_section_models, client_section_documents"
      )
      .in("id", projectIds);
    const { mediaSectionsFromProject } = await import("@/lib/project-media-sections");
    for (const p of projects ?? []) {
      sectionByProject.set(p.id as string, mediaSectionsFromProject(p));
    }
  }
  const { clientMayAccessMediaSection, DEFAULT_PROJECT_MEDIA_SECTIONS } = await import(
    "@/lib/project-media-sections"
  );

  // Each id is checked on its own: an asset the caller may not see gets `null` (placeholder),
  // never a signed URL. Failing the whole batch would blank every tile on the page — e.g. the
  // library lists photos of a project in the trash, which resolveProjectAccess denies.
  const allowed: string[] = [];
  const urls: Record<string, string | null> = {};
  for (const id of ids) {
    urls[id] = null;
    const asset = byId.get(id);
    if (!asset || asset.business_id !== tenant.businessId) continue;
    const access = await assertMediaAssetProjectAccess(profile, tenant, asset);
    if (!access.ok) continue;
    if (!isTeam) {
      if (!isClientVisibleMedia(asset)) continue;
      const sections =
        (asset.project_id && sectionByProject.get(asset.project_id as string)) ||
        DEFAULT_PROJECT_MEDIA_SECTIONS;
      if (!clientMayAccessMediaSection(sections, asset.media_type, false)) continue;
    }
    allowed.push(id);
  }

  // Storage signing uses service role after access checks — share viewers have no tenant storage JWT.
  const storageClient = db.raw;

  await Promise.all(
    allowed.map(async (id) => {
      const asset = byId.get(id)!;
      const bucket = asset.media_type === "document" ? "project-documents" : "project-media";
      urls[id] = await signMediaThumbnailUrl(
        storageClient,
        bucket,
        asset as ThumbSignAsset,
        THUMB_SIGNED_TTL_SECONDS,
        variant
      );
    })
  );

  return NextResponse.json({ urls });
}
