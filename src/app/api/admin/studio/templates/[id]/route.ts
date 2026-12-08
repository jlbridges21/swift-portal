import { NextResponse } from "next/server";
import { z } from "zod";
import { canManageStudioItem, studioRouteContext } from "@/lib/studio/route-context";
import { cleanName, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

/** Saved templates are shared with the team; the owner or the person who saved one may change it. */
async function templateAccessError(ctx: Extract<Awaited<ReturnType<typeof studioRouteContext>>, { ok: true }>, id: string) {
  const { data } = await ctx.db.from("studio_templates").select("created_by").eq("id", id).is("deleted_at", null).maybeSingle();
  if (!data) return NextResponse.json({ error: "Not found." }, { status: 404 });
  if (!canManageStudioItem(ctx.viewer, (data as { created_by: string | null }).created_by)) {
    return NextResponse.json({ error: "Only the account owner or the person who saved this template can change it." }, { status: 403 });
  }
  return null;
}

/** GET — one saved template's definition (used when starting a project from it). */
export async function GET(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const { data } = await ctx.db
    .from("studio_templates")
    .select("id, name, description, aspect, duration_seconds, definition")
    .eq("id", id)
    .is("deleted_at", null)
    .maybeSingle();
  if (!data) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ template: data });
}

const patchSchema = z.object({ name: z.string().min(1).max(200).optional(), description: z.string().max(600).nullable().optional() }).strict();

export async function PATCH(request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const denied = await templateAccessError(ctx, id);
  if (denied) return denied;
  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (parsed.data.name !== undefined) update.name = cleanName(parsed.data.name, "My template", 120);
  if (parsed.data.description !== undefined) update.description = parsed.data.description ? cleanName(parsed.data.description, "", 600) : null;
  const { data, error } = await ctx.db.from("studio_templates").update(update).eq("id", id).is("deleted_at", null).select("id, name, description").maybeSingle();
  if (error || !data) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ template: data });
}

export async function DELETE(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const denied = await templateAccessError(ctx, id);
  if (denied) return denied;
  await ctx.db.from("studio_templates").update({ deleted_at: new Date().toISOString() }).eq("id", id);
  return NextResponse.json({ ok: true });
}
