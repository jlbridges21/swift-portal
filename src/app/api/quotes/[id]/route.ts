import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { createTenantServiceClient } from "@/lib/supabase/tenant-service";
import { canAccessProject } from "@/lib/project-access";
import { isOwnerAdmin, staffCan } from "@/lib/staff-access";
import { logProjectActivity } from "@/lib/activity";
import { quoteDeleteBlock, type LinkedPaymentStatus } from "@/lib/quote-delete";

/**
 * Delete a proposal from Estimates & Proposals (drafts, superseded and old sent ones).
 * Refused for an accepted proposal and for one with an open or paid invoice linked to it,
 * so payment records always keep the proposal they came from. The archived PDF of a sent
 * proposal stays in storage (write-once record); invoice drafts linked to it lose the link.
 */
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!(isOwnerAdmin(profile) || staffCan(profile, "money.create_send_estimates"))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);
  if (tenant.isSharedViewer) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  const db = await createTenantServiceClient(tenant.businessId);
  const { data: quote } = await db
    .from("project_quotes")
    .select("id, project_id, title, status, sent_at")
    .eq("id", id)
    .maybeSingle();
  if (!quote) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!(await canAccessProject(profile, quote.project_id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { data: payments, error: paymentsError } = await db.from("payments").select("status").eq("quote_id", id);
  if (paymentsError) {
    return NextResponse.json({ error: "The proposal couldn't be deleted. Try again." }, { status: 500 });
  }
  const block = quoteDeleteBlock(quote.status, (payments ?? []).map((p) => p.status as LinkedPaymentStatus));
  if (block) return NextResponse.json({ error: block, code: "delete_blocked" }, { status: 409 });

  const { error } = await db.from("project_quotes").delete().eq("id", id);
  if (error) {
    console.error("[quotes] delete failed", error.message);
    return NextResponse.json({ error: "The proposal couldn't be deleted. Try again." }, { status: 500 });
  }

  await logProjectActivity("quote_deleted", `Proposal deleted: "${quote.title || "Untitled proposal"}"`, {
    businessId: tenant.businessId,
    projectId: quote.project_id,
    userId: profile.id,
    visibility: "admin",
    metadata: { quoteId: id, status: quote.status, wasSent: Boolean(quote.sent_at) },
  });

  return NextResponse.json({ ok: true, id });
}
