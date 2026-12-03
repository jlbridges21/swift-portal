import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { PaymentImportNotReadyError, deleteImportBatch } from "@/lib/payment-history-server";

export const dynamic = "force-dynamic";

/** DELETE → removes one import and every payment it added. Owner admins only. */
export async function DELETE(_request: Request, { params }: { params: Promise<{ batchId: string }> }) {
  let profile;
  try {
    profile = await requireAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const tenant = await getTenantContext();
  if (!tenant) return missingTenantResponse(profile.role);

  const { batchId } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(batchId)) return NextResponse.json({ error: "Not found." }, { status: 404 });

  try {
    const removed = await deleteImportBatch(tenant.businessId, batchId);
    if (!removed) return NextResponse.json({ error: "Not found." }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    if (err instanceof PaymentImportNotReadyError) {
      return NextResponse.json({ error: err.message, notReady: true }, { status: 503 });
    }
    const message = err instanceof Error ? err.message : String(err);
    if (/Impersonation is read-only/.test(message)) return NextResponse.json({ error: message }, { status: 403 });
    console.error("[api/admin/payment-history/[batchId]] DELETE", err);
    return NextResponse.json({ error: "Could not remove this import." }, { status: 500 });
  }
}
