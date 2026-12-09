import { NextResponse } from "next/server";
import { studioRouteContext } from "@/lib/studio/route-context";
import { canAccessMediaAsset, isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { isUuid } from "@/lib/studio/shared";

// Requested right before each download starts; an in-progress download is not cut off.
const SOURCE_TTL_SECONDS = 3600;

/**
 * GET — short-lived signed URL for an original file, so Studio can stream it into the
 * browser's local cache (Range requests supported by Storage). Authorization: same
 * business (tenant client) + staff project scope. Media is referenced, never copied in
 * ShootPortal storage. Staff also need `media.download_originals`.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ assetId: string }> }) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  // Editing needs the original file, so the same rule as downloading originals applies.
  if (!isOwnerAdmin(ctx.profile) && !staffCan(ctx.profile, "media.download_originals")) {
    return NextResponse.json(
      { error: "Your account can't open original files from the media library. Ask the account owner for access, or use footage from your computer." },
      { status: 403 }
    );
  }
  const { assetId } = await params;
  if (!isUuid(assetId)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const { data } = await ctx.db
    .from("media_assets")
    .select("id, project_id, file_path, storage_path, file_name, file_size, mime_type, media_type, media_source")
    .eq("id", assetId)
    .maybeSingle();
  const asset = data as {
    id: string;
    project_id: string | null;
    file_path: string | null;
    storage_path: string | null;
    file_name: string | null;
    file_size: number | null;
    mime_type: string | null;
    media_type: string;
    media_source: string | null;
  } | null;
  if (!asset || (asset.media_type !== "video" && asset.media_type !== "photo")) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  if (!(await canAccessMediaAsset(ctx.businessId, ctx.profile, asset.project_id))) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  const path = asset.storage_path || asset.file_path;
  if (!path || (asset.media_source && asset.media_source !== "upload")) {
    return NextResponse.json({ error: "This item is a link (YouTube/tour), not a file Studio can edit." }, { status: 422 });
  }
  const { data: signed, error } = await ctx.db.raw.storage.from("project-media").createSignedUrl(path, SOURCE_TTL_SECONDS);
  if (error || !signed?.signedUrl) return NextResponse.json({ error: "The file could not be opened." }, { status: 502 });
  return NextResponse.json({
    url: signed.signedUrl,
    fileName: asset.file_name || path.split("/").pop() || "media",
    fileSize: asset.file_size,
    mimeType: asset.mime_type,
  });
}
