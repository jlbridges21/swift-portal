import { NextResponse } from "next/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { requireAdminApi } from "@/lib/api-auth";
import { logProjectActivity } from "@/lib/activity";
import { notifyProjectClients } from "@/lib/notifications";
import {
  deliverablesClientNotifyEnabled,
  incidentalMediaNotificationKey,
} from "@/lib/client-notification-window";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { logUploadStep } from "@/lib/upload/logger";
import { verifyStorageObject } from "@/lib/upload/storage-verify";
import { setMediaTags } from "@/lib/media-library";
import { isTenantPrefixedStoragePath } from "@/lib/media-upload";
import { isVideoStreamingEnabled } from "@/lib/video-stream/config";
import { scheduleVideoStreamIngest } from "@/lib/video-stream/server";

export async function POST(request: Request) {
  try {
  const auth = await requireAdminApi({ permission: 'media.upload' });
  if (!auth.ok) return auth.response;

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(auth.profile.role);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch (parseErr) {
    logUploadStep("error", {
      step: "validate_request",
      providerMessage: "Invalid JSON body",
      details: String(parseErr),
    });
    return NextResponse.json(
      { success: false, error: "Invalid request body.", step: "validate_request" },
      { status: 400 }
    );
  }

  const {
    projectId,
    filePath,
    fileName,
    mimeType,
    fileSize,
    mediaType,
    displayOrder,
    title,
    description,
    tags,
    thumbnailPath,
  } = body as {
    projectId?: string | null;
    filePath?: string;
    fileName?: string;
    mimeType?: string;
    fileSize?: number;
    mediaType?: string;
    displayOrder?: number;
    title?: string;
    description?: string;
    tags?: string[];
    thumbnailPath?: string | null;
  };

  const logContext = {
    projectId: projectId ?? null,
    fileName,
    fileSize,
    fileType: mimeType,
    filePath,
  };

  if (!filePath || !fileName || !mimeType || !mediaType) {
    logUploadStep("error", { step: "validate_request", ...logContext, details: body });
    return NextResponse.json(
      { success: false, error: "Missing required fields.", step: "validate_request" },
      { status: 400 }
    );
  }

  if (!isTenantPrefixedStoragePath(filePath, tenant.businessId)) {
    logUploadStep("error", {
      step: "validate_request",
      ...logContext,
      providerMessage: "filePath is not prefixed with this business",
    });
    return NextResponse.json(
      { success: false, error: "Invalid storage path.", step: "validate_request" },
      { status: 400 }
    );
  }
  if (
    typeof thumbnailPath === "string" &&
    thumbnailPath &&
    !isTenantPrefixedStoragePath(thumbnailPath, tenant.businessId)
  ) {
    return NextResponse.json(
      { success: false, error: "Invalid thumbnail path.", step: "validate_request" },
      { status: 400 }
    );
  }

  const validated = {
    projectId: projectId ?? null,
    filePath,
    fileName,
    mimeType,
    fileSize,
    mediaType,
    displayOrder,
    title,
    description,
    tags,
    thumbnailPath,
  };

  if (validated.projectId) {
    const { canAccessProject } = await import("@/lib/project-access");
    if (!(await canAccessProject(auth.profile, validated.projectId))) {
      return NextResponse.json(
        { success: false, error: "Not found", step: "authorize" },
        { status: 404 }
      );
    }
  } else {
    const { isOwnerAdmin } = await import("@/lib/staff-access");
    if (!isOwnerAdmin(auth.profile)) {
      return NextResponse.json(
        { success: false, error: "Not found", step: "authorize" },
        { status: 404 }
      );
    }
  }

  const logContextValidated = {
    projectId: validated.projectId,
    fileName: validated.fileName,
    fileSize: validated.fileSize,
    fileType: validated.mimeType,
    filePath: validated.filePath,
  };

  const db = await createTenantServiceClient(tenant.businessId);
  const bucket = validated.mediaType === "document" ? "project-documents" : "project-media";

  // Always prove the object exists before any insert. Client cannot skip this.
  const verify = await verifyStorageObject(db.raw, bucket, validated.filePath, {
    ...logContextValidated,
    mediaType: validated.mediaType,
  });
  if (!verify.ok) {
    logUploadStep("error", {
      step: "storage_verify",
      ...logContextValidated,
      providerMessage: verify.error,
      details: verify.details,
    });
    return NextResponse.json(
      { success: false, error: verify.error, step: "storage_verify", details: verify.details },
      { status: 400 }
    );
  }

  // file_path is unique per business after v30 (idx_media_assets_business_file_path).
  // Tenant from() already eq(business_id); keep .eq("file_path") for that composite index.
  const { data: existingAsset, error: existingError } = await db
    .from("media_assets")
    .select("*")
    .eq("file_path", validated.filePath)
    .maybeSingle();

  if (existingError) {
    logUploadStep("error", {
      step: "database_lookup",
      ...logContextValidated,
      providerMessage: existingError.message,
    });
    return NextResponse.json(
      { success: false, error: existingError.message, step: "database_lookup" },
      { status: 500 }
    );
  }

  if (existingAsset) {
    logUploadStep("info", {
      step: "database_idempotent_hit",
      ...logContextValidated,
      details: { assetId: existingAsset.id },
    });
    return NextResponse.json({ success: true, media: existingAsset });
  }

  const { data: asset, error: dbError } = await db
    .from("media_assets")
    .insert({
      project_id: validated.projectId,
      file_name: validated.fileName,
      file_path: validated.filePath,
      storage_path: validated.filePath,
      file_size: validated.fileSize || null,
      mime_type: validated.mimeType,
      media_type: validated.mediaType,
      media_source: "upload",
      display_order: validated.displayOrder ?? 0,
      title: validated.title?.trim() || validated.fileName,
      description: validated.description?.trim() || null,
      thumbnail_url: validated.thumbnailPath || null,
    })
    .select()
    .single();

  if (dbError) {
    if (dbError.code === "23505") {
      const { data: raced } = await db
        .from("media_assets")
        .select("*")
        .eq("file_path", validated.filePath)
        .maybeSingle();
      if (raced) {
        return NextResponse.json({ success: true, media: raced });
      }
    }

    logUploadStep("error", {
      step: "database_insert",
      ...logContextValidated,
      providerMessage: dbError.message,
      details: { code: dbError.code, hint: dbError.hint },
    });
    return NextResponse.json(
      {
        success: false,
        error: dbError.message,
        step: "database_insert",
        details: { code: dbError.code, hint: dbError.hint },
      },
      { status: 500 }
    );
  }

  if (Array.isArray(validated.tags) && validated.tags.length) {
    try {
      await setMediaTags(tenant.businessId, asset.id, validated.tags);
    } catch (tagErr) {
      logUploadStep("warn", {
        step: "tags_save",
        ...logContextValidated,
        details: { assetId: asset.id, error: String(tagErr) },
      });
    }
  }

  logUploadStep("info", { step: "save_complete", ...logContextValidated, details: { assetId: asset.id } });

  try {
    if (validated.projectId && validated.mediaType === "photo") {
      const { data: project } = await db
        .from("projects")
        .select("cover_image_id")
        .eq("id", validated.projectId)
        .single();

      if (!project?.cover_image_id) {
        await db.from("projects").update({ cover_image_id: asset.id }).eq("id", validated.projectId);
      }
    }

    if (validated.projectId) {
      const activityType =
        validated.mediaType === "photo"
          ? "photos_uploaded"
          : validated.mediaType === "video"
            ? "videos_uploaded"
            : "documents_uploaded";
      const label =
        validated.mediaType === "photo"
          ? "Photo uploaded"
          : validated.mediaType === "video"
            ? "Video uploaded"
            : "Document uploaded";

      await logProjectActivity(activityType, label, {
        businessId: tenant.businessId,
        projectId: validated.projectId,
        metadata: { mediaType: validated.mediaType, assetId: asset.id },
      });

      if (
        validated.mediaType !== "document" &&
        (await deliverablesClientNotifyEnabled(tenant.businessId))
      ) {
        await notifyProjectClients({
          type: "deliverables_uploaded",
          eventKey: "deliverables_ready",
          title: "Media in Production",
          body:
            validated.mediaType === "video"
              ? "A new video has been added to your project."
              : "New photos have been added to your project.",
          link: `/dashboard/projects/${validated.projectId}#deliverables`,
          projectId: validated.projectId,
          idempotencyKey: incidentalMediaNotificationKey(validated.projectId),
        });
      }
    }

    // Fast playback (VIDEO_STREAMING_ENABLED only): a client-visible project video goes to the
    // video provider after this response. Library uploads and hidden videos are skipped (they are
    // picked up on first client/public playback if they become visible later).
    if (validated.projectId && validated.mediaType === "video" && isVideoStreamingEnabled()) {
      const { data: sections } = await db
        .from("projects")
        .select("client_section_videos")
        .eq("id", validated.projectId)
        .maybeSingle();
      scheduleVideoStreamIngest(db, asset, { project: sections ?? null });
    }
  } catch (postErr) {
    logUploadStep("warn", {
      step: "post_insert_side_effects",
      ...logContextValidated,
      details: { assetId: asset.id, error: String(postErr) },
    });
  }

  return NextResponse.json({ success: true, media: asset });
  } catch (err) {
    logUploadStep("error", {
      step: "saving_metadata",
      providerMessage: err instanceof Error ? err.message : String(err),
    });
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : "Unexpected error while saving upload.",
        step: "saving_metadata",
      },
      { status: 500 }
    );
  }
}
