import { NextResponse } from "next/server";
import { studioRouteContext, canUseShootPortalProject } from "@/lib/studio/route-context";
import { loadStudioPropertyInfo } from "@/lib/studio/property-info";
import { isUuid } from "@/lib/studio/shared";

/** GET ?projectId= — address, specs and agent details to pre-fill titles (read-only). */
export async function GET(request: Request) {
  const ctx = await studioRouteContext("view");
  if (!ctx.ok) return ctx.response;
  const projectId = new URL(request.url).searchParams.get("projectId");
  if (!isUuid(projectId) || !canUseShootPortalProject(ctx.viewer, projectId)) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  try {
    const info = await loadStudioPropertyInfo(ctx.db, projectId);
    if (!info) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    return NextResponse.json({ info });
  } catch {
    return NextResponse.json({ info: null });
  }
}
