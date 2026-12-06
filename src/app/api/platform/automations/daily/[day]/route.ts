import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { loadDaySends } from "@/lib/lifecycle/console-data";

/** GET — every automation email sent on one day (YYYY-MM-DD, CT) with who clicked. Read-only; super admins only. */
export async function GET(_request: Request, { params }: { params: Promise<{ day: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { day } = await params;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return NextResponse.json({ error: "Bad day." }, { status: 400 });
  const result = await loadDaySends(day);
  return NextResponse.json(result, { headers: { "Cache-Control": "private, no-store" } });
}
