import { NextResponse } from "next/server";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { requireAdminApi } from "@/lib/api-auth";
import { FILE_SIZE_LIMITS } from "@/lib/brand";
import { buildStoragePath, validateMediaFile } from "@/lib/media-upload";
import { storageContentTypeFor } from "@/lib/raw-photo";
import { logProjectActivity } from "@/lib/activity";
import { logMediaEvent } from "@/lib/media-library";
import { notifyProjectClients } from "@/lib/notifications";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";

export async function POST(request: Request) {
  const auth = await requireAdminApi({ permission: 'media.upload' });
  if (!auth.ok) return auth.response;

  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(auth.profile.role);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart form data." }, { status: 400 });
  }
  const projectId = formData.get("projectId") as string;
  const mediaType = formData.get("mediaType") as string;
  const files = formData.getAll("files") as File[];

  if (!projectId || !files.length) {
    return NextResponse.json({ error: "Missing project or files" }, { status: 400 });
  }

  const { canAccessProject } = await import("@/lib/project-access");
  if (!(await canAccessProject(auth.profile, projectId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const db = await createTenantServiceClient(tenant.businessId);
  const uploaded: unknown[] = [];
  const errors: string[] = [];

  const sizeLimit =
    mediaType === "photo"
      ? FILE_SIZE_LIMITS.photo
      : mediaType === "video"
        ? FILE_SIZE_LIMITS.video
        : FILE_SIZE_LIMITS.document;

  const { data: existing } = await db
    .from("media_assets")
    .select("display_order")
    .eq("project_id", projectId)
    .eq("media_type", mediaType)
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  let nextOrder = (existing?.display_order ?? -1) + 1;

  for (const file of files) {
    const validation = validateMediaFile(file, mediaType, sizeLimit);
    if (!validation.ok) {
      errors.push(validation.error);
      continue;
    }

    const bucket = mediaType === "document" ? "project-documents" : "project-media";
    const filePath = buildStoragePath({
      businessId: tenant.businessId,
      projectId,
      fileName: file.name,
    });

    const { error: uploadError } = await db.raw.storage
      .from(bucket)
      .upload(filePath, file, { contentType: storageContentTypeFor(validation.mimeType), upsert: false });

    if (uploadError) {
      errors.push(`${file.name}: ${uploadError.message}`);
      continue;
    }

    const { data: asset, error: dbError } = await db
      .from("media_assets")
      .insert({
        project_id: projectId,
        file_name: file.name,
        file_path: filePath,
        storage_path: filePath,
        file_size: file.size,
        mime_type: validation.mimeType,
        media_type: mediaType,
        media_source: "upload",
        display_order: nextOrder++,
        title: file.name,
      })
      .select()
      .single();

    if (dbError) {
      errors.push(`${file.name}: Could not save file record — ${dbError.message}`);
      continue;
    }

    const { data: projectRow } = await db
      .from("projects")
      .select("client_id, property_id, cover_image_id")
      .eq("id", projectId)
      .single();

    if (projectRow?.client_id || projectRow?.property_id) {
      await db
        .from("media_assets")
        .update({
          client_id: projectRow.client_id,
          property_id: projectRow.property_id,
        })
        .eq("id", asset.id);
    }

    uploaded.push(asset);

    if (mediaType === "photo") {
      if (!projectRow?.cover_image_id) {
        await db.from("projects").update({ cover_image_id: asset.id }).eq("id", projectId);
      }
    }
  }

  if (uploaded.length > 0) {
    for (const item of uploaded as { id: string }[]) {
      await logMediaEvent({
        businessId: tenant.businessId,
        mediaAssetId: item.id,
        projectId,
        userId: auth.profile.id,
        eventType: "uploaded",
        description: `Uploaded ${mediaType}`,
      });
    }
    const count = uploaded.length;
    const activityType =
      mediaType === "photo"
        ? "photos_uploaded"
        : mediaType === "video"
          ? "videos_uploaded"
          : "documents_uploaded";
    const label =
      mediaType === "photo"
        ? `${count} photo${count > 1 ? "s" : ""} uploaded`
        : mediaType === "video"
          ? `${count} video${count > 1 ? "s" : ""} uploaded`
          : `${count} document${count > 1 ? "s" : ""} uploaded`;

    await logProjectActivity(activityType, label, {
      businessId: tenant.businessId,
      projectId,
      metadata: { count, mediaType },
    });

    await notifyProjectClients({
      type: "deliverables_uploaded",
      eventKey: "deliverables_ready",
      title: "Media in Production",
      body: `${label} View progress in your portal.`,
      link: `/dashboard/projects/${projectId}#deliverables`,
      projectId,
    });
  }

  if (uploaded.length === 0 && errors.length > 0) {
    const friendly = errors.some((e) => e.includes("exceeds") || e.includes("size"))
      ? "One or more files exceed the size limit. Try a smaller file or use direct upload for large videos."
      : errors.join("; ");
    return NextResponse.json(
      { error: friendly, errors, uploaded: [] },
      { status: 400 }
    );
  }

  return NextResponse.json({ uploaded, errors });
}
