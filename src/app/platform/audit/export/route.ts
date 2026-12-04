import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { consoleDateTime } from "@/lib/platform-time";
import { auditActionLabel, auditMetaSummary } from "@/components/platform/businesses/audit-actions";
import { loadAudit, type AuditSearchParams } from "../audit-query";

export const dynamic = "force-dynamic";

const MAX_ROWS = 5000;

/** CSV of the audit log with the same filters as the page (up to 5,000 rows). */
export async function GET(request: Request) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const sp = Object.fromEntries(new URL(request.url).searchParams.entries()) as AuditSearchParams;
  try {
    const { rows, names } = await loadAudit(sp, Date.now(), { limit: MAX_ROWS, offset: 0 });
    const header = ["When (Central)", "When (UTC)", "What happened", "Action code", "Business", "Business ID", "By", "Summary", "Details (JSON)"];
    const lines = rows.map((r) =>
      [
        consoleDateTime(r.created_at),
        r.created_at,
        auditActionLabel(r.action),
        r.action,
        r.target_business_id ? names.get(r.target_business_id) ?? "Deleted business" : "",
        r.target_business_id ?? "",
        r.actor_email ?? "",
        auditMetaSummary(r.metadata, 10),
        r.metadata ? JSON.stringify(r.metadata) : "",
      ]
        .map(csvCell)
        .join(",")
    );
    const body = [header.map(csvCell).join(","), ...lines].join("\n");
    return new NextResponse(body, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="audit-log.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Export failed" }, { status: 500 });
  }
}

function csvCell(s: string): string {
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
