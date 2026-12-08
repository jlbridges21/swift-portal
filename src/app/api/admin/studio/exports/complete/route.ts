import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import { canSeeStudioProject, loadStudioProject } from "@/lib/studio/server";
import { cleanVideoFileName } from "@/lib/studio/shared";
import { isTenantPrefixedStoragePath } from "@/lib/media-upload";
import { verifyStorageObject } from "@/lib/upload/storage-verify";
import { logProjectActivity } from "@/lib/activity";
import { notifyProjectClients } from "@/lib/notifications";
import { deliverablesClientNotifyEnabled, incidentalMediaNotificationKey } from "@/lib/client-notification-window";
import { canAccessProject } from "@/lib/project-access";
import { isOwnerAdmin } from "@/lib/staff-access";

const VIDEO_MIME = new Set(["video/mp4", "video/quicktime", "video/x-m4v"]);

const bodySchema = z.object({
  // Fields sent by uploadMediaFile() (same as /api/media/upload/complete)
  projectId: z.string().uuid().nullable().optional(),
  filePath: z.string().min(10).max(500),
  fileName: z.string().min(1).max(300),
  mimeType: z.string().max(100),
  fileSize: z.number().int().positive(),
  mediaType: z.literal("video"),
  displayOrder: z.number().int().optional(),
  title: z.string().max(300).optional(),
  description: z.string().max(2000).optional(),
  tags: z.array(z.string()).optional(),
  thumbnailPath: z.string().max(500).nullable().optional(),
  binaryUploaded: z.boolean().optional(),
  failedStep: z.string().optional(),
  // Studio fields
  studioProjectId: z.string().uuid(),
  destination: z.enum(["project", "library"]),
  visibility: z.enum(["client", "admin"]).default("admin"),
  clientToken: z.string().min(8).max(80),
  variantLabel: z.string().max(120).nullable().optional(),
  projectRevision: z.number().int().nonnegative().nullable().optional(),
  width: z.number().int().positive().max(8192).nullable().optional(),
  height: z.number().int().positive().max(8192).nullable().optional(),
  fps: z.number().positive().max(240).nullable().optional(),
  durationSeconds: z.number().nonnegative().max(86_400).nullable().optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
});

/**
 * POST /api/admin/studio/exports/complete — finalize a Studio export that the browser
 * uploaded straight to Storage (signed PUT or resumable TUS via /api/media/upload/sign).
 *
 * Unlike the generic upload completion, the media row is created with the visibility the
 * user chose (default: hidden from client) in the same insert, so a hidden export is never
 * briefly visible, and clients are only notified when the video is visible to them.
 * Idempotent on `clientToken` and on the storage path: a retried completion returns the
 * row created the first time instead of a duplicate.
 */
export async function POST(request: Request) {
  const ctx = await studioRouteContext("upload");
  if (!ctx.ok) return ctx.response;
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ success: false, error: "Invalid request.", step: "validate_request" }, { status: 400 });
  const input = parsed.data;
  const { db, businessId, profile } = ctx;

  if (!VIDEO_MIME.has(input.mimeType)) {
    return NextResponse.json({ success: false, error: "Only MP4 or MOV videos can be saved to ShootPortal.", step: "validate_request" }, { status: 415 });
  }
  if (!isTenantPrefixedStoragePath(input.filePath, businessId)) {
    return NextResponse.json({ success: false, error: "Invalid storage path.", step: "validate_request" }, { status: 400 });
  }
  if (input.thumbnailPath && !isTenantPrefixedStoragePath(input.thumbnailPath, businessId)) {
    return NextResponse.json({ success: false, error: "Invalid thumbnail path.", step: "validate_request" }, { status: 400 });
  }
  const projectId = input.destination === "project" ? input.projectId ?? null : null;
  if (input.destination === "project" && !projectId) {
    return NextResponse.json({ success: false, error: "Choose a project.", step: "validate_request" }, { status: 400 });
  }
  // The upload was signed for exactly this destination: {business}/{project}/… or {business}/library/….
  const expectedPrefix = `${businessId}/${projectId ?? "library"}/`;
  if (!input.filePath.startsWith(expectedPrefix) || (input.thumbnailPath && !input.thumbnailPath.startsWith(expectedPrefix))) {
    return NextResponse.json({ success: false, error: "Invalid storage path.", step: "validate_request" }, { status: 400 });
  }
  if (projectId) {
    if (!(await canAccessProject(profile, projectId))) {
      return NextResponse.json({ success: false, error: "Not found", step: "authorize" }, { status: 404 });
    }
  } else if (!isOwnerAdmin(profile)) {
    // Same rule as the media library: only owners file media outside a project.
    return NextResponse.json({ success: false, error: "Only the account owner can save to the general library.", step: "authorize" }, { status: 403 });
  }

  const { row, schemaMissing } = await loadStudioProject(db, input.studioProjectId);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();

  // Idempotency: same token → same result, only for this project and this user's own retries.
  const { data: existingExport } = await db
    .from("studio_exports")
    .select("id, media_asset_id, status")
    .eq("client_token", input.clientToken)
    .eq("studio_project_id", row.id)
    .eq("created_by", profile.id)
    .maybeSingle();
  const prior = existingExport as { id: string; media_asset_id: string | null; status: string } | null;
  if (prior?.media_asset_id && prior.status === "completed") {
    const { data: media } = await db.from("media_assets").select("*").eq("id", prior.media_asset_id).maybeSingle();
    if (media) return NextResponse.json({ success: true, media, exportId: prior.id });
  }

  const verify = await verifyStorageObject(db.raw, "project-media", input.filePath, {
    projectId,
    fileName: input.fileName,
    fileSize: input.fileSize,
    fileType: input.mimeType,
    mediaType: "video",
  });
  if (!verify.ok) {
    return NextResponse.json({ success: false, error: verify.error, step: "storage_verify", details: verify.details }, { status: 400 });
  }

  const fileName = cleanVideoFileName(input.fileName);
  const visibility = input.destination === "project" ? input.visibility : "admin";
  let asset: Record<string, unknown> | null = null;
  const { data: sameFile } = await db.from("media_assets").select("*").eq("file_path", input.filePath).maybeSingle();
  if (sameFile) {
    asset = sameFile as Record<string, unknown>;
  } else {
    const { data: inserted, error } = await db
      .from("media_assets")
      .insert({
        project_id: projectId,
        file_name: fileName,
        file_path: input.filePath,
        storage_path: input.filePath,
        file_size: input.fileSize,
        mime_type: input.mimeType,
        media_type: "video",
        media_source: "upload",
        display_order: input.displayOrder ?? 0,
        title: (input.title?.trim() || fileName).slice(0, 300),
        description: input.description?.trim() || null,
        thumbnail_url: input.thumbnailPath || null,
        visibility,
        width: input.width ?? null,
        height: input.height ?? null,
        duration_seconds: input.durationSeconds != null ? Math.round(input.durationSeconds) : null,
      })
      .select()
      .single();
    if (error || !inserted) {
      if (error?.code === "23505") {
        const { data: raced } = await db.from("media_assets").select("*").eq("file_path", input.filePath).maybeSingle();
        asset = (raced as Record<string, unknown> | null) ?? null;
      }
      if (!asset) {
        return NextResponse.json({ success: false, error: "Could not save the video record.", step: "database_insert" }, { status: 500 });
      }
    } else {
      asset = inserted as Record<string, unknown>;
    }
  }
  const assetId = String(asset.id);

  const exportRow = {
    studio_project_id: row.id,
    project_revision: input.projectRevision ?? row.revision,
    destination: input.destination,
    visibility: input.destination === "project" ? visibility : null,
    project_id: projectId,
    media_asset_id: assetId,
    client_token: input.clientToken,
    variant_label: input.variantLabel ?? null,
    file_name: fileName,
    file_size: input.fileSize,
    width: input.width ?? null,
    height: input.height ?? null,
    fps: input.fps ?? null,
    duration_seconds: input.durationSeconds ?? null,
    settings: input.settings ?? {},
    status: "completed",
    created_by: profile.id,
    completed_at: new Date().toISOString(),
  };
  const exportRes = prior
    ? await db.from("studio_exports").update(exportRow).eq("id", prior.id).select("id").single()
    : await db.from("studio_exports").insert(exportRow).select("id").single();
  const exportId = (exportRes.data as { id: string } | null)?.id ?? null;
  await db.from("studio_projects").update({ status: "finished", updated_at: new Date().toISOString() }).eq("id", row.id);

  if (projectId && !sameFile) {
    try {
      await logProjectActivity("videos_uploaded", "Video saved from Studio", {
        businessId,
        projectId,
        metadata: { mediaType: "video", assetId, source: "studio", visibility },
      });
      if (visibility === "client" && (await deliverablesClientNotifyEnabled(businessId))) {
        await notifyProjectClients({
          type: "deliverables_uploaded",
          eventKey: "deliverables_ready",
          title: "Media in Production",
          body: "A new video has been added to your project.",
          link: `/dashboard/projects/${projectId}#deliverables`,
          projectId,
          idempotencyKey: incidentalMediaNotificationKey(projectId),
        });
      }
    } catch {
      /* side effects never fail the save */
    }
  }
  return NextResponse.json({ success: true, media: asset, exportId });
}
