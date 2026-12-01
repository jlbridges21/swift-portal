import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { listHeldEmails } from "@/lib/held-emails";

/** GET: automated emails waiting for this business user to confirm (preview HTML included). */
export async function GET() {
  const profile = await getProfile();
  if (!profile || !["admin", "staff", "super_admin"].includes(profile.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const emails = await listHeldEmails(tenant.businessId, profile.id);
  return NextResponse.json({ emails }, { headers: { "Cache-Control": "private, no-store" } });
}
