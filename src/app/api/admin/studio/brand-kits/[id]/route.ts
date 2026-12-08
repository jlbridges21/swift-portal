import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext } from "@/lib/studio/route-context";
import { sanitizeKit } from "@/lib/studio/brand-kits";
import { cleanName, isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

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
  await ctx.db.from("studio_brand_kits").update({ deleted_at: new Date().toISOString() }).eq("id", id);
  return NextResponse.json({ ok: true });
}
