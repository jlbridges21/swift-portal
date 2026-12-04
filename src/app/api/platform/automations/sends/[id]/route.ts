import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { loadSentEmailPreview } from "@/lib/platform-email-log";

/**
 * GET — the exact copy of one automation email (lifecycle_step_events kind "sent"), found in
 * platform_email_snapshots by its resend_email_id. Super admins only.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!/^\d{1,18}$/.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const preview = await loadSentEmailPreview("automation", id);
  if (!preview.ok) return NextResponse.json({ error: preview.error }, { status: preview.status });
  const { ok: _ok, ...body } = preview;
  return NextResponse.json(body, { headers: { "Cache-Control": "private, no-store" } });
}
