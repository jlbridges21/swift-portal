import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { isOwnerAdmin } from "@/lib/staff-access";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { loadDiscoveryStatus } from "@/lib/website/discovery/store";

export const dynamic = "force-dynamic";

/** Settings → Business Website → Search Engine Discovery (read-only status). */
export async function GET() {
  const profile = await getProfile();
  if (!profile || !isOwnerAdmin(profile)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const status = await loadDiscoveryStatus(tenant.businessId);
  return NextResponse.json(status, { headers: { "Cache-Control": "no-store" } });
}
