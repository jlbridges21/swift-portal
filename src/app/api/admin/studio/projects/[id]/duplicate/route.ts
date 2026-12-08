import { NextResponse } from "next/server";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import { canSeeStudioProject, downloadDocument, loadStudioProject, PROJECT_COLUMNS } from "@/lib/studio/server";
import { STUDIO_DOCUMENTS_BUCKET, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

/** POST — duplicate an editing project (current document copied; history and exports are not). */
export async function POST(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();

  const { data: created, error } = await ctx.db
    .from("studio_projects")
    .insert({
      name: `${row.name} (copy)`.slice(0, 160),
      creation_mode: "blank",
      template_id: row.template_id,
      shootportal_project_id: row.shootportal_project_id,
      brand_kit_id: row.brand_kit_id,
      width: row.width,
      height: row.height,
      fps: row.fps,
      duration_seconds: row.duration_seconds,
      settings: row.settings ?? {},
      created_by: ctx.profile.id,
      updated_by: ctx.profile.id,
    })
    .select(PROJECT_COLUMNS)
    .single();
  if (error || !created) return NextResponse.json({ error: "Could not duplicate the project." }, { status: 500 });
  const copy = created as { id: string };

  if (row.document_path) {
    const gzip = await downloadDocument(ctx.db, row.document_path);
    if (gzip) {
      const path = `${ctx.businessId}/${copy.id}/r1.json.gz`;
      const up = await ctx.db.raw.storage
        .from(STUDIO_DOCUMENTS_BUCKET)
        .upload(path, gzip, { contentType: "application/gzip", upsert: true });
      if (!up.error) {
        await ctx.db
          .from("studio_projects")
          .update({ document_path: path, document_bytes: row.document_bytes, revision: 1, media_count: row.media_count })
          .eq("id", copy.id);
      }
    }
  }
  return NextResponse.json({ project: { ...created, revision: row.document_path ? 1 : 0 } }, { status: 201 });
}
