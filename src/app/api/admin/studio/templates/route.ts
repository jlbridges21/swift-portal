import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext, studioSetupRequired } from "@/lib/studio/route-context";
import { isStudioSchemaMissing, signedDocumentUrls } from "@/lib/studio/server";
import { cleanName } from "@/lib/studio/shared";
import { sanitizeTemplateDefinition } from "@/lib/studio/template-definition";

/** GET — this business's saved templates. */
export async function GET() {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { data, error } = await ctx.db
    .from("studio_templates")
    .select("id, name, description, aspect, duration_seconds, thumbnail_path, updated_at")
    .is("deleted_at", null)
    .order("updated_at", { ascending: false })
    .limit(200);
  if (error) {
    if (isStudioSchemaMissing(error)) return studioSetupRequired();
    return NextResponse.json({ error: "Could not load templates." }, { status: 500 });
  }
  const rows = (data ?? []) as Array<{ id: string; name: string; description: string | null; aspect: string; duration_seconds: number | string | null; thumbnail_path: string | null; updated_at: string }>;
  const thumbs = await signedDocumentUrls(ctx.db, rows.map((r) => r.thumbnail_path ?? "").filter(Boolean));
  return NextResponse.json({
    templates: rows.map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      aspect: r.aspect,
      durationSeconds: r.duration_seconds === null ? null : Number(r.duration_seconds),
      thumbnailUrl: r.thumbnail_path ? thumbs.get(r.thumbnail_path) ?? null : null,
      updatedAt: r.updated_at,
    })),
  });
}

const createSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(600).optional(),
  aspect: z.enum(["16:9", "9:16", "1:1", "4:5"]),
  durationSeconds: z.number().nonnegative().max(3600).optional(),
  sourceStudioProjectId: z.string().uuid().optional(),
  definition: z.record(z.string(), z.unknown()),
});

/**
 * POST — save a reusable business template. The definition is re-validated server-side:
 * only structure (slots, timing, graphics with placeholder text, transitions, effects,
 * music track id) is kept — never media ids, file names or client text.
 */
export async function POST(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid template." }, { status: 400 });
  const definition = sanitizeTemplateDefinition(parsed.data.definition);
  if (!definition) return NextResponse.json({ error: "This project has no shots to turn into a template." }, { status: 400 });
  const { data, error } = await ctx.db
    .from("studio_templates")
    .insert({
      name: cleanName(parsed.data.name, "My template", 120),
      description: parsed.data.description ? cleanName(parsed.data.description, "", 600) || null : null,
      aspect: parsed.data.aspect,
      duration_seconds: parsed.data.durationSeconds ?? null,
      definition,
      source_studio_project_id: parsed.data.sourceStudioProjectId ?? null,
      created_by: ctx.profile.id,
    })
    .select("id, name")
    .single();
  if (error) {
    if (isStudioSchemaMissing(error)) return studioSetupRequired();
    return NextResponse.json({ error: "Could not save the template." }, { status: 500 });
  }
  return NextResponse.json({ template: data }, { status: 201 });
}
