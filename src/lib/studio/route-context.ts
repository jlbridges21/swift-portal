import "server-only";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { createTenantServiceClient, type TenantServiceClient } from "@/lib/supabase/tenant-service";
import { isOwnerAdmin, staffCan, visibleProjectIdsFor } from "@/lib/staff-access";
import type { Profile } from "@/lib/types";
import { studioEnabledFor } from "./config";
import { STUDIO_SETUP_MESSAGE } from "./server";

export interface StudioViewer {
  id: string;
  isOwner: boolean;
  visibleProjects: "all" | string[];
}

export type StudioRouteContext =
  | { ok: true; profile: Profile; businessId: string; db: TenantServiceClient; viewer: StudioViewer }
  | { ok: false; response: NextResponse };

/**
 * Auth for every /api/admin/studio route:
 *  - signed-in owner, or staff with the Media area ("view"); "upload" (anything that creates
 *    media rows in ShootPortal: exports to a project/library, footage backups) also needs media.upload;
 *  - the business must have Studio enabled (server-side rollout gate);
 *  - returns a tenant-scoped service client + the staff project scope for row checks.
 */
export async function studioRouteContext(mode: "view" | "upload" = "view"): Promise<StudioRouteContext> {
  const auth = await requireAdminApi(mode === "upload" ? { permission: "media.upload" } : { area: "media" });
  if (!auth.ok) return { ok: false, response: auth.response };
  // Upload actions are Studio actions too: staff also need the Media area, not just media.upload.
  if (mode === "upload" && !isOwnerAdmin(auth.profile) && !staffCan(auth.profile, "area.media")) {
    return { ok: false, response: NextResponse.json({ error: "You don't have access to Studio." }, { status: 403 }) };
  }
  const tenant = await getTenantContext();
  if (!tenant) return { ok: false, response: missingTenantResponse(auth.profile.role) };
  if (!studioEnabledFor(tenant.businessId)) {
    return { ok: false, response: NextResponse.json({ error: "Studio is not available for this account yet." }, { status: 404 }) };
  }
  const db = await createTenantServiceClient(tenant.businessId);
  const isOwner = isOwnerAdmin(auth.profile);
  const visibleProjects = isOwner ? ("all" as const) : await visibleProjectIdsFor(tenant.businessId, auth.profile);
  return {
    ok: true,
    profile: auth.profile,
    businessId: tenant.businessId,
    db,
    viewer: { id: auth.profile.id, isOwner, visibleProjects },
  };
}

export function studioNotFound(message = "Studio project not found.") {
  return NextResponse.json({ error: message }, { status: 404 });
}

export function studioSetupRequired() {
  return NextResponse.json({ error: STUDIO_SETUP_MESSAGE, setupRequired: true }, { status: 503 });
}

export function canUseShootPortalProject(viewer: StudioViewer, projectId: string | null): boolean {
  if (!projectId) return true;
  return viewer.visibleProjects === "all" || viewer.visibleProjects.includes(projectId);
}

/** Owners manage everything; staff manage the shared Studio items (kits, templates) they created. */
export function canManageStudioItem(viewer: StudioViewer, createdBy: string | null | undefined): boolean {
  return viewer.isOwner || (!!createdBy && createdBy === viewer.id);
}
