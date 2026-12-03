import { NextResponse } from "next/server";
import { markWebsiteDiscoveryDirty } from "@/lib/website/discovery/store";
import { requireAdminApi } from "@/lib/api-auth";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { invalidateBusinessServicesCache } from "@/lib/business-services";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { EntitlementError, requireEntitlement } from "@/lib/entitlements";

export async function PATCH(request: Request) {
  const auth = await requireAdminApi({ adminOnly: true });
  if (!auth.ok) return auth.response;
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(auth.profile.role);

  try {
    await requireEntitlement(tenant.businessId, "custom_services");
  } catch (error) {
    if (error instanceof EntitlementError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    throw error;
  }

  const body = (await request.json()) as { ids?: string[] };
  const ids = Array.isArray(body.ids) ? body.ids.map(String) : [];
  if (!ids.length) return NextResponse.json({ error: "ids required" }, { status: 400 });

  const db = await createTenantServiceClient(tenant.businessId);
  for (let i = 0; i < ids.length; i += 1) {
    const { error } = await db
      .from("business_services")
      .update({ display_order: i })
      .eq("id", ids[i]);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  }
  invalidateBusinessServicesCache(tenant.businessId);
  await markWebsiteDiscoveryDirty(tenant.businessId);
  return NextResponse.json({ ok: true });
}
