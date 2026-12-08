import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext, studioNotFound, studioSetupRequired, canUseShootPortalProject } from "@/lib/studio/route-context";
import { canSeeStudioProject, loadStudioProject, PROJECT_COLUMNS } from "@/lib/studio/server";
import { STUDIO_DOCUMENTS_BUCKET, cleanName, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  return NextResponse.json({ project: row });
}

const patchSchema = z
  .object({
    name: z.string().max(200).optional(),
    status: z.enum(["draft", "finished"]).optional(),
    archived: z.boolean().optional(),
    shootportalProjectId: z.string().uuid().nullable().optional(),
    brandKitId: z.string().uuid().nullable().optional(),
    settings: z.record(z.string(), z.unknown()).optional(),
    opened: z.boolean().optional(),
  })
  .strict();

/** PATCH — rename, finish/reopen, archive/restore, (re)associate, brand kit, small settings. */
export async function PATCH(request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();

  const input = parsed.data;
  const update: Record<string, unknown> = {};
  if (input.name !== undefined) update.name = cleanName(input.name, row.name);
  if (input.status !== undefined) update.status = input.status;
  if (input.archived !== undefined) update.archived_at = input.archived ? new Date().toISOString() : null;
  if (input.shootportalProjectId !== undefined) {
    if (!canUseShootPortalProject(ctx.viewer, input.shootportalProjectId)) {
      return NextResponse.json({ error: "You don't have access to that project." }, { status: 403 });
    }
    update.shootportal_project_id = input.shootportalProjectId;
  }
  if (input.brandKitId !== undefined) update.brand_kit_id = input.brandKitId;
  if (input.settings !== undefined) {
    const merged = { ...(row.settings ?? {}), ...input.settings };
    if (JSON.stringify(merged).length > 60_000) return NextResponse.json({ error: "Settings too large." }, { status: 413 });
    update.settings = merged;
  }
  if (input.opened) update.last_opened_at = new Date().toISOString();
  if (Object.keys(update).length === 0) return NextResponse.json({ project: row });
  if (!input.opened || Object.keys(update).length > 1) {
    update.updated_at = new Date().toISOString();
    update.updated_by = ctx.profile.id;
  }

  const { data, error } = await ctx.db.from("studio_projects").update(update).eq("id", id).select(PROJECT_COLUMNS).single();
  if (error) {
    if (/tenant integrity/i.test(error.message)) return NextResponse.json({ error: "Invalid project or brand kit." }, { status: 400 });
    return NextResponse.json({ error: "Could not update the video project." }, { status: 500 });
  }
  return NextResponse.json({ project: data });
}

/**
 * DELETE — permanently deletes the editing project, its saved versions and thumbnail.
 * Finished videos already saved to ShootPortal stay in the media library (they are
 * ordinary media). Footage on the user's computer is never touched.
 */
export async function DELETE(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();

  const { data: versions } = await ctx.db.from("studio_project_versions").select("document_path").eq("studio_project_id", id);
  const paths = [
    row.document_path,
    row.thumbnail_path,
    ...((versions ?? []) as Array<{ document_path: string }>).map((v) => v.document_path),
  ].filter((p): p is string => !!p && p.startsWith(`${ctx.businessId}/`));
  const { error } = await ctx.db.from("studio_projects").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Could not delete the video project." }, { status: 500 });
  if (paths.length) await ctx.db.raw.storage.from(STUDIO_DOCUMENTS_BUCKET).remove(paths).catch(() => undefined);
  return NextResponse.json({ ok: true });
}
