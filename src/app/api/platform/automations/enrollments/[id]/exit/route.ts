import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { exitEnrollment } from "@/lib/lifecycle/console-data";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * POST — take one account out of a sequence now (status "exited", reason "removed_by_admin").
 * Only active enrollments. It won't re-enter this cycle. Super admins only.
 */
export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const res = await exitEnrollment({ enrollmentId: id, actor: auth.profile.email || auth.profile.id });
  if (!res.ok) return NextResponse.json({ error: res.error ?? "Couldn't remove." }, { status: 409 });
  return NextResponse.json({ ok: true });
}
