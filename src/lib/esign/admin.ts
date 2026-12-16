import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext } from "@/lib/tenant";
import type { Profile } from "@/lib/types";

/** Who may prepare and send documents for signature: the owner, or staff with Media access. */
export async function signActor(): Promise<
  { ok: true; profile: Profile; businessId: string } | { ok: false; response: NextResponse }
> {
  let profile: Profile;
  try {
    profile = await requireAdmin({ permission: "area.media" });
  } catch (err) {
    const forbidden = err instanceof Error && err.message === "Forbidden";
    return {
      ok: false,
      response: NextResponse.json({ error: forbidden ? "Forbidden" : "Unauthorized" }, { status: forbidden ? 403 : 401 }),
    };
  }
  const tenant = await getTenantContext();
  if (!tenant) return { ok: false, response: NextResponse.json({ error: "No business" }, { status: 400 }) };
  return { ok: true, profile, businessId: tenant.businessId };
}

export async function canAccessSignProject(profile: Profile, projectId: unknown): Promise<boolean> {
  if (typeof projectId !== "string" || !projectId) return false;
  const { canAccessProject } = await import("@/lib/project-access");
  return canAccessProject(profile, projectId);
}
