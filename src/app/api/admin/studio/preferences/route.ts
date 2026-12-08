import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext } from "@/lib/studio/route-context";
import { isStudioSchemaMissing } from "@/lib/studio/server";

const prefsSchema = z
  .object({
    favoriteTemplates: z.array(z.string().max(90)).max(100),
    favoriteMusic: z.array(z.string().max(90)).max(200),
    performance: z.enum(["auto", "best-performance", "balanced", "best-quality"]),
    onboardingSeen: z.array(z.string().max(60)).max(50),
    lastBrandKitId: z.string().uuid().nullable(),
  })
  .partial()
  .strict();

/** GET — this user's Studio preferences. */
export async function GET() {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { data, error } = await ctx.db.from("studio_user_preferences").select("prefs").eq("user_id", ctx.profile.id).maybeSingle();
  if (error && !isStudioSchemaMissing(error)) return NextResponse.json({ error: "Could not load preferences." }, { status: 500 });
  return NextResponse.json({ prefs: (data as { prefs?: Record<string, unknown> } | null)?.prefs ?? {} });
}

/** PATCH — merge preference keys (validated). */
export async function PATCH(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const parsed = prefsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid preferences." }, { status: 400 });
  const { data: existing } = await ctx.db.from("studio_user_preferences").select("prefs").eq("user_id", ctx.profile.id).maybeSingle();
  const prefs = { ...((existing as { prefs?: Record<string, unknown> } | null)?.prefs ?? {}), ...parsed.data };
  const { error } = await ctx.db
    .from("studio_user_preferences")
    .upsert({ user_id: ctx.profile.id, prefs, updated_at: new Date().toISOString() }, { onConflict: "business_id,user_id" });
  if (error) {
    if (isStudioSchemaMissing(error)) return NextResponse.json({ prefs }, { status: 200 });
    return NextResponse.json({ error: "Could not save preferences." }, { status: 500 });
  }
  return NextResponse.json({ prefs });
}
