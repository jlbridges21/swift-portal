import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { describeHeldEmailRecipients, listHeldEmails } from "@/lib/held-emails";

/** GET: automated emails waiting for this business user to confirm (preview HTML included). */
export async function GET() {
  const profile = await getProfile();
  if (!profile || !["admin", "staff", "super_admin"].includes(profile.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const emails = await listHeldEmails(tenant.businessId, profile.id);
  // Names + the project's other clients for the recipient picker (who gets this email).
  const { names, projectClients } = await describeHeldEmailRecipients(tenant.businessId, emails);
  return NextResponse.json({ emails, names, projectClients }, { headers: { "Cache-Control": "private, no-store" } });
}
