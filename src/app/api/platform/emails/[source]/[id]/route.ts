import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { loadSentEmailPreview } from "@/lib/platform-email-log";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * GET — the exact email (subject + HTML) behind one row of /platform → Sent emails.
 * Super admins only.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ source: string; id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { source, id } = await params;
  if ((source !== "business" && source !== "partner") || !UUID.test(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const preview = await loadSentEmailPreview(source, id);
  if (!preview.ok) return NextResponse.json({ error: preview.error }, { status: preview.status });
  const { ok: _ok, ...body } = preview;
  return NextResponse.json(body, { headers: { "Cache-Control": "private, no-store" } });
}
