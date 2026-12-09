import { NextResponse } from "next/server";
import { getPublicHostContext } from "@/lib/host-resolution";
import { isClientVisibleMedia } from "@/lib/client-media";
import { PUBLIC_LINK_CACHE_HEADERS, requirePublicLinkContext } from "@/lib/public-link-api";
import { PUBLIC_LINK_SIGNED_TTL_SECONDS } from "@/lib/project-link-access";
import { parseThumbVariant, signMediaThumbnailUrl, type ThumbSignAsset } from "@/lib/media-signed-thumbs";
import { isPosterPathColumnMissing, notePosterColumnMissing, withPosterColumn } from "@/lib/video-poster";
import type { MediaAsset } from "@/lib/types";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const host = await getPublicHostContext();
  const gate = await requirePublicLinkContext(request, token, host.businessId);
  if ("error" in gate && gate.error) return gate.error;
  const { ctx } = gate;

  const body = (await request.json()) as { ids?: string[]; variant?: unknown };
  // `variant: "poster"` (big video players) signs the large poster from v154 when there is one.
  const variant = parseThumbVariant(body.variant);
  const ids = Array.isArray(body.ids) ? body.ids.slice(0, 48) : [];
  if (!ids.length) {
    return NextResponse.json({ urls: {} }, { headers: PUBLIC_LINK_CACHE_HEADERS });
  }

  const db = await createTenantServiceClient(ctx.businessId);
  const columns =
    "id, file_path, thumbnail_url, media_type, media_source, mime_type, file_name, file_size, business_id, project_id, visibility";
  const assetQuery = (cols: string) =>
    db.from("media_assets").select(cols).eq("project_id", ctx.projectId).in("id", ids);
  const loadAssets = async () => {
    const first = await assetQuery(variant === "poster" ? withPosterColumn(columns) : columns);
    if (!first.error || !isPosterPathColumnMissing(first.error)) return first;
    // v154 not applied yet: posters fall back to the grid thumbnail.
    notePosterColumnMissing();
    return assetQuery(columns);
  };
  const [{ data: assetRows }, { data: project }] = await Promise.all([
    loadAssets(),
    db
      .from("projects")
      .select(
        "client_section_photos, client_section_videos, client_section_tours, client_section_models, client_section_documents"
      )
      .eq("id", ctx.projectId)
      .maybeSingle(),
  ]);
  const { clientMayAccessMediaSection, mediaSectionsFromProject } = await import(
    "@/lib/project-media-sections"
  );
  const sections = mediaSectionsFromProject(project);
  const assets = assetRows as unknown as (ThumbSignAsset & { project_id: string | null; visibility?: MediaAsset["visibility"] })[] | null;

  const urls: Record<string, string | null> = {};
  for (const id of ids) {
    const asset = assets?.find((a) => a.id === id);
    if (
      !asset ||
      asset.project_id !== ctx.projectId ||
      !isClientVisibleMedia(asset as MediaAsset) ||
      !clientMayAccessMediaSection(sections, asset.media_type, false)
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const bucket = asset.media_type === "document" ? "project-documents" : "project-media";
    urls[id] = await signMediaThumbnailUrl(
      db.raw,
      bucket,
      asset as ThumbSignAsset,
      PUBLIC_LINK_SIGNED_TTL_SECONDS,
      variant
    );
  }

  return NextResponse.json({ urls }, { headers: PUBLIC_LINK_CACHE_HEADERS });
}
