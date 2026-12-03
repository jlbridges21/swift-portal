/**
 * Route guard for SEO & Visibility APIs: signed-in owner admin of the current tenant only
 * (Sites is owner-only; staff never reach these). The business id always comes from the
 * server-resolved tenant, never from the request body or query string.
 */
import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { isOwnerAdmin } from "@/lib/staff-access";
import type { Profile } from "@/lib/types";

export type SeoAuth = { ok: true; profile: Profile; businessId: string } | { ok: false; response: NextResponse };

export async function requireSeoOwner(): Promise<SeoAuth> {
  const profile = await requireAdmin({ adminOnly: true }).catch(() => null);
  if (!profile || !isOwnerAdmin(profile)) {
    return { ok: false, response: NextResponse.json({ error: "Only the business owner can manage SEO & Visibility." }, { status: 403 }) };
  }
  const tenant = await getTenantContext();
  if (!tenant) return { ok: false, response: missingTenantResponse(profile.role) };
  if (profile.role !== "super_admin" && profile.business_id && profile.business_id !== tenant.businessId) {
    return { ok: false, response: NextResponse.json({ error: "Wrong business." }, { status: 403 }) };
  }
  return { ok: true, profile, businessId: tenant.businessId };
}

export function noStore(res: NextResponse): NextResponse {
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}
