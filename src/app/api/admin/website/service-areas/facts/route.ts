import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { isOwnerAdmin } from "@/lib/staff-access";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { placeFactsFor } from "@/lib/geo/place-facts";

export const dynamic = "force-dynamic";

/**
 * Settings → Business Website → Service Areas: Census-derived place facts for the editor's live
 * preview (the public pages read the same shared file server-side). GET ?ids=1264175,1207950
 * Public reference data only — nothing tenant-specific is read.
 */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile || !isOwnerAdmin(profile)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const ids = (new URL(request.url).searchParams.get("ids") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter((s) => /^\d{7}$/.test(s))
    .slice(0, 400);
  return NextResponse.json({ facts: placeFactsFor(ids) }, { headers: { "Cache-Control": "private, max-age=3600" } });
}
