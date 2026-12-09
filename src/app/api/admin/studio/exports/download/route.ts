import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import { canSeeStudioProject, loadStudioProject } from "@/lib/studio/server";
import { cleanVideoFileName } from "@/lib/studio/shared";

const bodySchema = z.object({
  studioProjectId: z.string().uuid(),
  clientToken: z.string().min(8).max(80),
  fileName: z.string().min(1).max(300),
  fileSize: z.number().int().nonnegative(),
  variantLabel: z.string().max(120).nullable().optional(),
  projectRevision: z.number().int().nonnegative().nullable().optional(),
  width: z.number().int().positive().max(8192).nullable().optional(),
  height: z.number().int().positive().max(8192).nullable().optional(),
  fps: z.number().positive().max(240).nullable().optional(),
  durationSeconds: z.number().nonnegative().max(86_400).nullable().optional(),
  settings: z.record(z.string(), z.unknown()).optional(),
});

/**
 * POST — record a "download to this computer" export in the project's export history.
 * Metadata only: no file is uploaded and no media row is created, so it uses no cloud storage.
 */
export async function POST(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const input = parsed.data;
  const { row, schemaMissing } = await loadStudioProject(ctx.db, input.studioProjectId);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  const { data: existing } = await ctx.db.from("studio_exports").select("id").eq("client_token", input.clientToken).maybeSingle();
  if (existing) return NextResponse.json({ exportId: (existing as { id: string }).id });
  const { data, error } = await ctx.db
    .from("studio_exports")
    .insert({
      studio_project_id: row.id,
      project_revision: input.projectRevision ?? row.revision,
      destination: "download",
      client_token: input.clientToken,
      variant_label: input.variantLabel ?? null,
      file_name: cleanVideoFileName(input.fileName),
      file_size: input.fileSize,
      width: input.width ?? null,
      height: input.height ?? null,
      fps: input.fps ?? null,
      duration_seconds: input.durationSeconds ?? null,
      settings: input.settings ?? {},
      status: "completed",
      created_by: ctx.profile.id,
      completed_at: new Date().toISOString(),
    })
    .select("id")
    .single();
  if (error) return NextResponse.json({ error: "Could not record the export." }, { status: 500 });
  return NextResponse.json({ exportId: (data as { id: string }).id }, { status: 201 });
}
