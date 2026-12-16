import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext } from "@/lib/tenant";
import { canAccessProjectAsAssignedClientOrAdmin } from "@/lib/project-access";
import { signDb, signUrlFor } from "@/lib/esign/server";
import { isMissingSignaturesTable, type SignRequestRow } from "@/lib/esign/shared";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * GET — documents waiting for this project's client to sign, with their signing links. Shown
 * in the client portal whatever the Documents section setting is, so a request is never hidden.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const tenant = await getTenantContext();
  if (!tenant) return NextResponse.json({ requests: [] });
  const { id } = await params;
  if (!(await canAccessProjectAsAssignedClientOrAdmin(profile, id))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const db = await signDb(tenant.businessId);
  const { data, error } = await db
    .from("document_signature_requests")
    .select("id, business_id, title, status, sent_at, client_signed_at")
    .eq("project_id", id)
    .eq("status", "sent")
    .is("client_signed_at", null)
    .order("sent_at", { ascending: true });
  if (isMissingSignaturesTable(error) || error) return NextResponse.json({ requests: [] });
  const rows = (data ?? []) as Pick<SignRequestRow, "id" | "business_id" | "title" | "sent_at">[];
  const requests = await Promise.all(
    rows.map(async (r) => ({ id: r.id, title: r.title, sentAt: r.sent_at, signUrl: await signUrlFor(r) }))
  );
  return NextResponse.json({ requests }, { headers: { "Cache-Control": "private, no-store" } });
}
