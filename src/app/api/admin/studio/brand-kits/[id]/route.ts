import { NextResponse } from "next/server";
import { z } from "zod";
import { canManageStudioItem, studioRouteContext } from "@/lib/studio/route-context";
import { canAccessClient } from "@/lib/staff-access";
import { sanitizeKit } from "@/lib/studio/brand-kits";
import { cleanName, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

/** Kit must exist, be visible (agent kits: an accessible client) and be the caller's to change. */
async function kitAccessError(ctx: Extract<Awaited<ReturnType<typeof studioRouteContext>>, { ok: true }>, id: string) {
  const { data } = await ctx.db.from("studio_brand_kits").select("created_by, client_id").eq("id", id).is("deleted_at", null).maybeSingle();
  const kit = data as { created_by: string | null; client_id: string | null } | null;
  if (!kit || (kit.client_id && !(await canAccessClient(ctx.businessId, ctx.profile, kit.client_id)))) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  if (!canManageStudioItem(ctx.viewer, kit.created_by)) {
    return NextResponse.json({ error: "Only the account owner or the person who made this kit can change it." }, { status: 403 });
  }
  return null;
}

const patchSchema = z
  .object({
    name: z.string().min(1).max(200).optional(),
    clientId: z.string().uuid().nullable().optional(),
    kit: z.record(z.string(), z.unknown()).optional(),
  })
  .strict();

export async function PATCH(request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid brand kit." }, { status: 400 });
  const denied = await kitAccessError(ctx, id);
  if (denied) return denied;
  if (parsed.data.clientId && !(await canAccessClient(ctx.businessId, ctx.profile, parsed.data.clientId))) {
    return NextResponse.json({ error: "Unknown client." }, { status: 400 });
  }
  const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (parsed.data.name !== undefined) update.name = cleanName(parsed.data.name, "Brand kit", 120);
  if (parsed.data.clientId !== undefined) update.client_id = parsed.data.clientId;
  if (parsed.data.kit !== undefined) update.kit = sanitizeKit(parsed.data.kit, ctx.businessId);
  const { data, error } = await ctx.db.from("studio_brand_kits").update(update).eq("id", id).is("deleted_at", null).select("id").maybeSingle();
  if (error) {
    if (/tenant integrity/i.test(error.message)) return NextResponse.json({ error: "Unknown client." }, { status: 400 });
    return NextResponse.json({ error: "Could not save the brand kit." }, { status: 500 });
  }
  if (!data) return NextResponse.json({ error: "Not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return NextResponse.json({ error: "Not found." }, { status: 404 });
  const denied = await kitAccessError(ctx, id);
  if (denied) return denied;
  await ctx.db.from("studio_brand_kits").update({ deleted_at: new Date().toISOString() }).eq("id", id);
  return NextResponse.json({ ok: true });
}
