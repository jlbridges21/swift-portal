import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { getAppSettings } from "@/lib/app-settings";
import { previewProposalEmail, type ProposalSendPath } from "@/lib/proposal-delivery";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET ?project_id&quote_id&path=official|draft&title — the proposal email exactly as
 * Send Estimate will deliver it, and who gets it, for the confirm-before-send dialog.
 * Reads only: nothing is sent, held or saved.
 */
export async function GET(request: Request) {
  const profile = await getProfile();
  if (!profile || !(isOwnerAdmin(profile) || staffCan(profile, "money.create_send_estimates"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  const params = new URL(request.url).searchParams;
  const projectId = params.get("project_id") ?? "";
  const quoteId = params.get("quote_id") ?? "";
  const path: ProposalSendPath = params.get("path") === "draft" ? "draft" : "official";
  const quoteTitle = (params.get("title") ?? "").slice(0, 300);
  if (!UUID_RE.test(projectId) || !UUID_RE.test(quoteId)) {
    return NextResponse.json({ error: "Missing project or proposal." }, { status: 400 });
  }

  const { canAccessProject } = await import("@/lib/project-access");
  if (!(await canAccessProject(profile, projectId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const preview = await previewProposalEmail({
      businessId: tenant.businessId,
      projectId,
      quoteId,
      quoteTitle,
      path,
      appSettings: await getAppSettings(tenant.businessId),
    });
    return NextResponse.json(preview, { headers: { "Cache-Control": "private, no-store" } });
  } catch (error) {
    console.error("[quotes] proposal email preview failed", { projectId, error });
    return NextResponse.json({ error: "The email preview couldn't be loaded." }, { status: 500 });
  }
}
