import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { decideHeldEmail } from "@/lib/held-emails";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/** POST { action: "send" | "discard" } — send the held email exactly as previewed, or drop it. */
export async function POST(request: Request, { params }: RouteParams) {
  const profile = await getProfile();
  if (!profile || !["admin", "staff", "super_admin"].includes(profile.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  const { id } = await params;
  const body = (await request.json().catch(() => null)) as { action?: unknown } | null;
  const action = body?.action === "send" ? "send" : body?.action === "discard" ? "discard" : null;
  if (!action || !/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  const result = await decideHeldEmail(tenant.businessId, profile.id, id, action);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ ok: true, sent: result.sent });
}
