import { NextResponse } from "next/server";
import { deleteProviderAssets } from "@/lib/video-stream/server";
import { isRawPhoto, rawPreviewStoragePath } from "@/lib/raw-photo";
import { versionStoragePathsForDelete } from "@/lib/photo-editor/server";
import { requireAdmin } from "@/lib/auth";
import { canAccessMediaAsset, staffCan } from "@/lib/staff-access";
import { downloadFileName } from "@/lib/media-display-name";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { logMediaEvent, setMediaTags } from "@/lib/media-library";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { canAccessProject } from "@/lib/project-access";

export async function PATCH(request: Request) {
  try {
    const profile = await requireAdmin({ permission: ['media.delete', 'media.organize'] });
    const tenant = await getTenantContext();
    if (!tenant) return missingTenantResponse(profile.role);

    const body = await request.json();
    const { action, ids, kind = "media" } = body as {
      action: string;
      ids: string[];
      kind?: string;
      tags?: string[];
      visibility?: string;
      downloadable?: boolean;
      project_id?: string;
      cover_asset_id?: string;
    };

    if (!action || !ids?.length) {
      return NextResponse.json({ error: "action and ids required" }, { status: 400 });
    }

    if (action === "delete") {
      if (!staffCan(profile, "media.delete")) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    } else if (action === "download_urls") {
      if (!staffCan(profile, "media.download_originals") && profile.role === "staff") {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    } else if (profile.role === "staff" && !staffCan(profile, "media.organize")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const db = await createTenantServiceClient(tenant.businessId);

    // Resolve each id → project, then enforce assignment before any mutate/sign.
    const scopedIds: string[] = [];
    for (const id of ids) {
      if (kind === "tour") {
        const { data: tour } = await db
          .from("tours")
          .select("id, project_id")
          .eq("id", id)
          .maybeSingle();
        if (!tour) continue;
        // Detached tours (project deleted, media kept) follow the unassigned-media rule.
        if (tour.project_id ? !(await canAccessProject(profile, tour.project_id)) : !(await canAccessMediaAsset(tenant.businessId, profile, null))) continue;
        scopedIds.push(id);
      } else {
        const { data: asset } = await db
          .from("media_assets")
          .select("id, project_id")
          .eq("id", id)
          .maybeSingle();
        if (!asset) continue;
        if (!(await canAccessMediaAsset(tenant.businessId, profile, asset.project_id))) {
          continue;
        }
        scopedIds.push(id);
      }
    }

    if (scopedIds.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    if (action === "delete") {
      for (const id of scopedIds) {
        const { data: asset } = await db.from("media_assets").select("*").eq("id", id).maybeSingle();
        const hasStorageObject =
          Boolean(asset?.file_path) &&
          asset?.media_source !== "youtube" &&
          asset?.media_source !== "kuula" &&
          asset?.media_source !== "external";
        if (hasStorageObject && asset?.file_path) {
          const bucket = asset.media_type === "document" ? "project-documents" : "project-media";
          const versionPaths =
            asset.media_type === "photo" ? await versionStoragePathsForDelete(db, asset.id, asset.file_path) : [];
          // RAW photos also carry a JPEG preview sibling.
          const rawPreview = asset.media_type === "photo" && isRawPhoto(asset) ? [rawPreviewStoragePath(asset.file_path)] : [];
          await db.raw.storage.from(bucket).remove([asset.file_path, ...versionPaths, ...rawPreview]);
        }
        await logMediaEvent({
          businessId: tenant.businessId,
          mediaAssetId: id,
          projectId: asset?.project_id,
          userId: profile.id,
          eventType: "deleted",
          description: "Asset deleted",
        });
        await db.from("media_assets").delete().eq("id", id);
        await deleteProviderAssets([asset]);
      }
      return NextResponse.json({ success: true, deleted: scopedIds.length });
    }

    if (action === "favorite") {
      const table = kind === "tour" ? "tours" : "media_assets";
      await db.from(table).update({ is_favorite: true }).in("id", scopedIds);
      return NextResponse.json({ success: true });
    }

    if (action === "unfavorite") {
      const table = kind === "tour" ? "tours" : "media_assets";
      await db.from(table).update({ is_favorite: false }).in("id", scopedIds);
      return NextResponse.json({ success: true });
    }

    if (action === "set_tags" && body.tags) {
      for (const id of scopedIds) {
        await setMediaTags(tenant.businessId, id, body.tags);
        await logMediaEvent({
          businessId: tenant.businessId,
          mediaAssetId: id,
          userId: profile.id,
          eventType: "tags_updated",
          description: `Tags updated: ${body.tags.join(", ")}`,
        });
      }
      return NextResponse.json({ success: true });
    }

    if (action === "set_visibility" && body.visibility !== undefined) {
      await db
        .from("media_assets")
        .update({ visibility: body.visibility })
        .in("id", scopedIds);
      return NextResponse.json({ success: true });
    }

    if (action === "set_downloadable" && body.downloadable !== undefined) {
      await db
        .from("media_assets")
        .update({ downloadable: body.downloadable })
        .in("id", scopedIds);
      return NextResponse.json({ success: true });
    }

    if (action === "set_cover" && body.project_id && body.cover_asset_id) {
      if (!(await canAccessProject(profile, body.project_id))) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      if (!scopedIds.includes(body.cover_asset_id)) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      await db
        .from("projects")
        .update({ cover_image_id: body.cover_asset_id })
        .eq("id", body.project_id);
      await logMediaEvent({
        businessId: tenant.businessId,
        mediaAssetId: body.cover_asset_id,
        projectId: body.project_id,
        userId: profile.id,
        eventType: "cover_set",
        description: "Set as project cover image",
      });
      return NextResponse.json({ success: true });
    }

    if (action === "download_urls") {
      const urls: { id: string; url: string; file_name: string }[] = [];
      for (const id of scopedIds) {
        const { data: asset } = await db.from("media_assets").select("*").eq("id", id).maybeSingle();
        if (!asset?.file_path) continue;
        if (asset.business_id !== tenant.businessId) continue;
        const bucket = asset.media_type === "document" ? "project-documents" : "project-media";
        const { data } = await db.raw.storage.from(bucket).createSignedUrl(asset.file_path, 3600);
        if (data?.signedUrl) {
          urls.push({ id, url: data.signedUrl, file_name: downloadFileName(asset) });
        }
      }
      return NextResponse.json({ urls });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
