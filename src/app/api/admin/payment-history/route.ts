import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getTenantContext, missingTenantResponse } from "@/lib/tenant";
import { IMPORT_CHUNK_ROWS } from "@/lib/payment-history-import";
import {
  PaymentImportNotReadyError,
  getPaymentHistorySummary,
  importPaymentChunk,
} from "@/lib/payment-history-server";

export const dynamic = "force-dynamic";

/**
 * Past payments imported from a CSV (Settings → Payments → Past payments).
 *   GET  → what has been imported so far.
 *   POST { batchId: string | null, fileName, source: "stripe" | "csv", rows: ImportRow[] }
 *        → stores one chunk (≤ IMPORT_CHUNK_ROWS rows). The first chunk creates the batch;
 *          later chunks pass the returned batchId.
 * Owner admins only; the business always comes from the session.
 */

async function auth() {
  let profile;
  try {
    profile = await requireAdmin();
  } catch {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  const tenant = await getTenantContext();
  if (!tenant) return { error: missingTenantResponse(profile.role) };
  return { profile, tenant };
}

function errorResponse(err: unknown, label: string) {
  if (err instanceof PaymentImportNotReadyError) {
    return NextResponse.json({ error: err.message, notReady: true }, { status: 503 });
  }
  const message = err instanceof Error ? err.message : String(err);
  if (/Impersonation is read-only/.test(message)) return NextResponse.json({ error: message }, { status: 403 });
  if (/was removed/.test(message)) return NextResponse.json({ error: message }, { status: 409 });
  console.error(`[api/admin/payment-history] ${label}`, err);
  return NextResponse.json({ error: "Could not import payments. Try again." }, { status: 500 });
}

export async function GET() {
  const a = await auth();
  if ("error" in a) return a.error;
  try {
    const summary = await getPaymentHistorySummary(a.tenant.businessId);
    return NextResponse.json(summary, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    return errorResponse(err, "GET");
  }
}

export async function POST(request: Request) {
  const a = await auth();
  if ("error" in a) return a.error;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const rows = Array.isArray(body.rows) ? body.rows : null;
  if (!rows || rows.length === 0) return NextResponse.json({ error: "No rows to import." }, { status: 400 });
  if (rows.length > IMPORT_CHUNK_ROWS) {
    return NextResponse.json({ error: `Send at most ${IMPORT_CHUNK_ROWS} rows per request.` }, { status: 400 });
  }
  const batchId = typeof body.batchId === "string" && /^[0-9a-f-]{36}$/i.test(body.batchId) ? body.batchId : null;
  const fileName = typeof body.fileName === "string" ? body.fileName : "";
  const source = body.source === "stripe" ? "stripe" : "csv";

  try {
    const result = await importPaymentChunk(a.tenant.businessId, a.profile.id, { batchId, fileName, source, rows });
    return NextResponse.json(result);
  } catch (err) {
    return errorResponse(err, "POST");
  }
}
