import { NextResponse } from "next/server";
import { studioRouteContext, studioNotFound, studioSetupRequired } from "@/lib/studio/route-context";
import { canSeeStudioProject, listExports, loadStudioProject } from "@/lib/studio/server";
import { isUuid } from "@/lib/studio/shared";

type Params = { params: Promise<{ id: string }> };

/** GET — export history for one editing project. */
export async function GET(_request: Request, { params }: Params) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const { id } = await params;
  if (!isUuid(id)) return studioNotFound();
  const { row, schemaMissing } = await loadStudioProject(ctx.db, id);
  if (schemaMissing) return studioSetupRequired();
  if (!row || !canSeeStudioProject(row, ctx.viewer)) return studioNotFound();
  return NextResponse.json({ exports: await listExports(ctx.db, id, ctx.viewer.visibleProjects) });
}
