import { NextResponse } from "next/server";
import { deleteProviderAssets } from "@/lib/video-stream/server";
import { isRawPhoto, rawPreviewStoragePath } from "@/lib/raw-photo";
import { versionStoragePathsForDelete } from "@/lib/photo-editor/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { requireAdminApi } from "@/lib/api-auth";
import { getYouTubeEmbedUrl } from "@/lib/youtube";
import { logMediaEvent } from "@/lib/media-library";
import { normalizeMediaTitle } from "@/lib/media-display-name";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { getVideoReviewVersionLink, removeVideoReviewVersionAndAsset } from "@/lib/video-reviews";
import { isPosterPathColumnMissing } from "@/lib/video-poster";
import { isValidPosterPathForAsset } from "@/lib/media-upload";

const ALLOWED_PATCH_FIELDS = [
  "title",
  "description",
  "alt_text",
  "notes",
  "youtube_url",
  "visibility",
  "downloadable",
  "captured_at",
  "camera_model",
  "orientation",
  "width",
  "height",
  "duration_seconds",
  "is_favorite",
  "thumbnail_url",
  "poster_path",
  "project_id",
  "folder_id",
] as const;

export async function PATCH(request: Request) {
  const auth = await requireAdminApi({ permission: 'media.organize' });
  if (!auth.ok) return auth.response;

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(auth.profile.role);

  const body = await request.json();
  const { id, ...rawUpdates } = body;

  if (!id) {
    return NextResponse.json({ error: "Media id required" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  for (const key of ALLOWED_PATCH_FIELDS) {
    if (key in rawUpdates) updates[key] = rawUpdates[key];
  }

  if ("title" in updates) {
    const normalized = normalizeMediaTitle(updates.title);
    if (!normalized.ok) {
      return NextResponse.json({ error: normalized.error }, { status: 400 });
    }
    updates.title = normalized.title;
  }

  const db = await createTenantServiceClient(tenant.businessId);

  if ("project_id" in updates) {
    const projectId = updates.project_id as string | null;
    if (projectId) {
      const { data: project } = await db
        .from("projects")
        .select("client_id, property_id")
        .eq("id", projectId)
        .single();
      updates.client_id = project?.client_id ?? null;
      updates.property_id = project?.property_id ?? null;
      if (!("folder_id" in updates)) {
        const { data: current } = await db
          .from("media_assets")
          .select("project_id")
          .eq("id", id)
          .maybeSingle();
        // Folders belong to one project; a reassigned photo can't keep the old folder.
        if (current && current.project_id !== projectId) updates.folder_id = null;
      }
    } else {
      updates.client_id = null;
      updates.property_id = null;
      updates.folder_id = null;
    }
  }

  if ("folder_id" in updates && updates.folder_id !== null) {
    const folderId = updates.folder_id as string;
    const { data: existing } = await db
      .from("media_assets")
      .select("project_id")
      .eq("id", id)
      .maybeSingle();
    const projectId = (updates.project_id as string | null | undefined) ?? existing?.project_id;
    if (!projectId) {
      return NextResponse.json({ error: "Cannot assign folder without a project" }, { status: 400 });
    }
    const { data: folder } = await db
      .from("media_folders")
      .select("id, project_id")
      .eq("id", folderId)
      .maybeSingle();
    if (!folder || folder.project_id !== projectId) {
      return NextResponse.json({ error: "Folder does not belong to this project" }, { status: 400 });
    }
  }

  if (updates.youtube_url) {
    const embedUrl = getYouTubeEmbedUrl(updates.youtube_url as string);
    if (!embedUrl) {
      return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
    }
    updates.embed_url = embedUrl;
  }

  const { data: existing } = await db
    .from("media_assets")
    .select("project_id, title, file_path, media_type")
    .eq("id", id)
    .single();
  if (!existing) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if ("poster_path" in updates && updates.poster_path !== null) {
    // Only the poster sibling of this asset's own video file is accepted (no traversal).
    if (existing.media_type !== "video" || !isValidPosterPathForAsset(updates.poster_path, existing.file_path)) {
      return NextResponse.json({ error: "Invalid poster path" }, { status: 400 });
    }
  }
  const { canAccessMediaAsset } = await import("@/lib/staff-access");
  if (!(await canAccessMediaAsset(tenant.businessId, auth.profile, existing.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if ("project_id" in updates && updates.project_id) {
    if (!(await canAccessMediaAsset(tenant.businessId, auth.profile, updates.project_id as string))) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  }

  let { data, error } = await db
    .from("media_assets")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error && "poster_path" in updates && isPosterPathColumnMissing(error)) {
    // v154 not applied yet: save everything else; the poster file is still in storage.
    const { poster_path: _skipped, ...rest } = updates;
    void _skipped;
    ({ data, error } = Object.keys(rest).length
      ? await db.from("media_assets").update(rest).eq("id", id).select().single()
      : await db.from("media_assets").select().eq("id", id).single());
  }

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (updates.title && updates.title !== existing?.title) {
    await logMediaEvent({
      businessId: tenant.businessId,
      mediaAssetId: id,
      projectId: existing?.project_id,
      userId: auth.profile?.id,
      eventType: "renamed",
      description: `Renamed to "${updates.title}"`,
    });
  }

  return NextResponse.json(data);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi({ permission: 'media.delete' });
  if (!auth.ok) return auth.response;

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(auth.profile.role);

  const { id } = await params;
  const db = await createTenantServiceClient(tenant.businessId);

  const { data: asset } = await db.from("media_assets").select("*").eq("id", id).single();

  if (!asset) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { canAccessMediaAsset } = await import("@/lib/staff-access");
  if (!(await canAccessMediaAsset(tenant.businessId, auth.profile, asset.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const versionLink = await getVideoReviewVersionLink(db, id);
  const forceRemove = new URL(_request.url).searchParams.get("remove_review_version") === "1";

  if (versionLink && !forceRemove) {
    return NextResponse.json(
      {
        error: `This video is version V${versionLink.versionNumber} of the review “${versionLink.reviewTitle}”. Remove it from the review before deleting the file.`,
        code: "video_review_version_linked",
        reviewId: versionLink.reviewId,
        versionId: versionLink.versionId,
        versionNumber: versionLink.versionNumber,
        reviewTitle: versionLink.reviewTitle,
        commentCount: versionLink.commentCount,
      },
      { status: 409 }
    );
  }

  if (versionLink && forceRemove) {
    await removeVideoReviewVersionAndAsset(db, versionLink.versionId, false);
  }

  // YouTube / external / kuula rows use sentinel file_path values — not Storage objects
  const hasStorageObject =
    Boolean(asset.file_path) &&
    asset.media_source !== "youtube" &&
    asset.media_source !== "kuula" &&
    asset.media_source !== "external";

  if (hasStorageObject) {
    const bucket = asset.media_type === "document" ? "project-documents" : "project-media";
    // Edited photos: also remove the preserved original and earlier edits (Photo Editor, v117).
    const versionPaths =
      asset.media_type === "photo" ? await versionStoragePathsForDelete(db, asset.id, asset.file_path) : [];
    // RAW photos also carry a JPEG preview sibling.
          // Large video poster (v154). select("*") above, so this is undefined before the migration.
          const posterPath = (asset as { poster_path?: string | null }).poster_path;
          const videoPoster =
            asset.media_type === "video" && isValidPosterPathForAsset(posterPath, asset.file_path) ? [posterPath as string] : [];
          const rawPreview = asset.media_type === "photo" && isRawPhoto(asset) ? [rawPreviewStoragePath(asset.file_path)] : [];
          await db.raw.storage.from(bucket).remove([asset.file_path, ...versionPaths, ...rawPreview, ...videoPoster]);
  }

  await db.from("media_assets").delete().eq("id", id);
  // Streaming copy at the video provider (v157; select("*") above, undefined before the migration).
  await deleteProviderAssets([asset]);

  return NextResponse.json({ success: true });
}
