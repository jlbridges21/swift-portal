import { NextResponse } from "next/server";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import { canSeeStudioProject, loadStudioProject } from "@/lib/studio/server";
import { MAX_THUMBNAIL_BYTES, STUDIO_DOCUMENTS_BUCKET, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

function isJpegOrWebp(bytes: Uint8Array): "image/jpeg" | "image/webp" | null {
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length > 12 && String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP") {
    return "image/webp";
  }
  return null;
}

/** PUT — replace the project card thumbnail (JPEG/WebP, ≤ 400 KB, checked by magic bytes). */
export async function PUT(request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_THUMBNAIL_BYTES) {
    return NextResponse.json({ error: "Thumbnail must be under 400 KB." }, { status: 413 });
  }
  const type = isJpegOrWebp(bytes);
  if (!type) return NextResponse.json({ error: "Thumbnail must be a JPEG or WebP image." }, { status: 415 });
  const path = `${ctx.businessId}/${id}/thumb-${Date.now().toString(36)}.${type === "image/webp" ? "webp" : "jpg"}`;
  const upload = await ctx.db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).upload(path, bytes, { contentType: type, upsert: false });
  if (upload.error) return NextResponse.json({ error: "Could not save the thumbnail." }, { status: 500 });
  await ctx.db.from("studio_projects").update({ thumbnail_path: path }).eq("id", id);
  if (row.thumbnail_path && row.thumbnail_path !== path) {
    await ctx.db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).remove([row.thumbnail_path]).catch(() => undefined);
  }
  return NextResponse.json({ ok: true });
}
