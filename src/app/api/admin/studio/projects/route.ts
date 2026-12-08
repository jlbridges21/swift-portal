import { NextResponse } from "next/server";
import { z } from "zod";
import { studioRouteContext, studioSetupRequired, canUseShootPortalProject } from "@/lib/studio/route-context";
import { isStudioSchemaMissing, listStudioProjects, PROJECT_COLUMNS } from "@/lib/studio/server";
import { STUDIO_ASPECTS, cleanName } from "@/lib/studio/shared";
import { isBuiltInTemplateId } from "@/lib/studio/catalog/templates";
import { parseTemplateRef } from "@/lib/studio/catalog/custom-template";

/** GET /api/admin/studio/projects — every Studio project this viewer may open. */
export async function GET() {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { projects, schemaMissing } = await listStudioProjects(ctx.db, ctx.viewer);
  if (schemaMissing) return studioSetupRequired();
  return NextResponse.json({ projects });
}

const createSchema = z.object({
  name: z.string().max(200).optional(),
  creationMode: z.enum(["quick", "template", "blank"]).default("blank"),
  templateId: z.string().max(80).nullable().optional(),
  aspect: z.enum(["16:9", "9:16", "1:1", "4:5"]).default("16:9"),
  fps: z.union([z.literal(24), z.literal(25), z.literal(30), z.literal(50), z.literal(60)]).default(30),
  shootportalProjectId: z.string().uuid().nullable().optional(),
  brandKitId: z.string().uuid().nullable().optional(),
});

/** POST /api/admin/studio/projects — create an (empty) editing project. The editor fills it. */
export async function POST(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const input = parsed.data;

  const spProjectId = input.shootportalProjectId ?? null;
  if (!canUseShootPortalProject(ctx.viewer, spProjectId)) {
    return NextResponse.json({ error: "You don't have access to that project." }, { status: 403 });
  }
  // Built-in template id, or "custom:<uuid>" for one of this business's saved templates.
  let templateId: string | null = null;
  const ref = parseTemplateRef(input.templateId);
  if (ref?.kind === "built-in" && isBuiltInTemplateId(ref.id)) templateId = ref.id;
  else if (ref?.kind === "custom") {
    const { data: custom } = await ctx.db.from("studio_templates").select("id").eq("id", ref.id).is("deleted_at", null).maybeSingle();
    if (custom) templateId = `custom:${ref.id}`;
  }
  let name = cleanName(input.name, "");
  if (!name && spProjectId) {
    const { data: sp } = await ctx.db.from("projects").select("project_name, property_address").eq("id", spProjectId).maybeSingle();
    const row = sp as { project_name?: string | null; property_address?: string | null } | null;
    name = cleanName(row?.property_address || row?.project_name, "");
  }
  if (!name) name = `Untitled video — ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

  const size = STUDIO_ASPECTS[input.aspect];
  const { data, error } = await ctx.db
    .from("studio_projects")
    .insert({
      name,
      creation_mode: input.creationMode,
      template_id: templateId,
      shootportal_project_id: spProjectId,
      brand_kit_id: input.brandKitId ?? null,
      width: size.width,
      height: size.height,
      fps: input.fps,
      created_by: ctx.profile.id,
      updated_by: ctx.profile.id,
    })
    .select(PROJECT_COLUMNS)
    .single();
  if (error) {
    if (isStudioSchemaMissing(error)) return studioSetupRequired();
    if (/tenant integrity/i.test(error.message)) return NextResponse.json({ error: "Invalid project or brand kit." }, { status: 400 });
    return NextResponse.json({ error: "Could not create the video project." }, { status: 500 });
  }
  return NextResponse.json({ project: data }, { status: 201 });
}
