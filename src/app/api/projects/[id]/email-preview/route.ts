import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { getEmailSnapshot } from "@/lib/email-snapshots";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET ?emailId={resend id} — the exact email (subject + HTML) sent to this project's
 * client, for "Preview email" in Project activity.
 */
export async function GET(request: Request, { params }: RouteParams) {
  try {
    const profile = await requireAdmin({ area: "projects" });
    const tenant = await getTenantContext();
    if (!tenant) return missingTenantResponse(profile.role);
    const { id } = await params;
    const emailId = new URL(request.url).searchParams.get("emailId")?.trim() ?? "";
    if (!emailId || emailId.length > 200) {
      return NextResponse.json({ error: "Missing email." }, { status: 400 });
    }
    const { canAccessProject } = await import("@/lib/project-access");
    if (!(await canAccessProject(profile, id))) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    // Only an email this project actually sent.
    const db = await createTenantServiceClient(tenant.businessId);
    const { data: event } = await db
      .from("email_events")
      .select("id")
      .eq("project_id", id)
      .eq("resend_email_id", emailId)
      .limit(1)
      .maybeSingle();
    if (!event) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const snapshot = await getEmailSnapshot(tenant.businessId, emailId);
    if (!snapshot) {
      return NextResponse.json(
        { error: "A copy of this email is no longer available. Emails sent from now on can always be previewed." },
        { status: 404 }
      );
    }
    return NextResponse.json(snapshot, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    const message = err instanceof Error ? err.message : "";
    if (message === "Forbidden") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
