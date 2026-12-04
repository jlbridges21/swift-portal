import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { loadSubjectJourney } from "@/lib/lifecycle/console-data";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** GET — one account's journey across every sequence: enrollments and events in order. Read-only; super admins only. */
export async function GET(_request: Request, { params }: { params: Promise<{ subjectId: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { subjectId } = await params;
  if (!UUID.test(subjectId)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const journey = await loadSubjectJourney(subjectId);
  return NextResponse.json(journey, { headers: { "Cache-Control": "private, no-store" } });
}
