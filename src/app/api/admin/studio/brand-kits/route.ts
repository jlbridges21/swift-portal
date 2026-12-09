import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext, studioSetupRequired } from "@/lib/studio/route-context";
import { isStudioSchemaMissing } from "@/lib/studio/server";
import { businessDefaultKit, listBrandKits, sanitizeKit } from "@/lib/studio/brand-kits";
import { cleanName } from "@/lib/studio/shared";
import { canAccessClient, visibleClientIdsFor } from "@/lib/staff-access";

/** GET — business branding (from Settings) + saved business/agent kits. */
export async function GET() {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const business = await businessDefaultKit(ctx.businessId);
  let kits: Awaited<ReturnType<typeof listBrandKits>> = [];
  try {
    kits = await listBrandKits(ctx.db, ctx.viewer.isOwner ? "all" : await visibleClientIdsFor(ctx.businessId, ctx.profile));
  } catch {
    kits = [];
  }
  return NextResponse.json({ business, kits });
}

const createSchema = z.object({
  kind: z.enum(["business", "agent"]),
  name: z.string().min(1).max(200),
  clientId: z.string().uuid().nullable().optional(),
  kit: z.record(z.string(), z.unknown()),
});

export async function POST(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid brand kit." }, { status: 400 });
  if (parsed.data.clientId && !(await canAccessClient(ctx.businessId, ctx.profile, parsed.data.clientId))) {
    return NextResponse.json({ error: "Unknown client." }, { status: 400 });
  }
  const { data, error } = await ctx.db
    .from("studio_brand_kits")
    .insert({
      kind: parsed.data.kind,
      name: cleanName(parsed.data.name, "Brand kit", 120),
      client_id: parsed.data.clientId ?? null,
      kit: sanitizeKit(parsed.data.kit, ctx.businessId),
      created_by: ctx.profile.id,
    })
    .select("id")
    .single();
  if (error) {
    if (isStudioSchemaMissing(error)) return studioSetupRequired();
    if (/tenant integrity/i.test(error.message)) return NextResponse.json({ error: "Unknown client." }, { status: 400 });
    return NextResponse.json({ error: "Could not save the brand kit." }, { status: 500 });
  }
  return NextResponse.json({ id: (data as { id: string }).id }, { status: 201 });
}
