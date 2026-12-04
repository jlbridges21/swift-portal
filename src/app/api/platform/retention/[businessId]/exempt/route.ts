import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { writePlatformAudit } from "@/lib/platform-audit";
import { RetentionNotReadyError, setRetentionExemption } from "@/lib/retention/store";

/**
 * POST { exempt: boolean, note?: string } — keep a business's data forever (or undo that).
 * An exempt business gets no deletion notices and is never purged. Super admins only.
 */
export async function POST(request: Request, { params }: { params: Promise<{ businessId: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { businessId } = await params;
  const body = (await request.json().catch(() => ({}))) as { exempt?: unknown; note?: unknown };
  if (typeof body.exempt !== "boolean") return NextResponse.json({ error: "exempt must be true or false." }, { status: 400 });
  const note = typeof body.note === "string" ? body.note.slice(0, 500) : null;
  if (body.exempt && !note?.trim()) return NextResponse.json({ error: "Add a note saying why this business is exempt." }, { status: 400 });
  try {
    await setRetentionExemption({ businessId, exempt: body.exempt, note: body.exempt ? note : note?.trim() ? note : null });
    await writePlatformAudit({
      actorUserId: auth.profile.id,
      actorEmail: auth.profile.email ?? null,
      action: "business.retention_exempt",
      targetBusinessId: businessId,
      targetType: "business",
      targetId: businessId,
      metadata: { exempt: body.exempt, note },
    });
    return NextResponse.json({ ok: true, exempt: body.exempt });
  } catch (err) {
    const status = err instanceof RetentionNotReadyError ? 409 : 500;
    return NextResponse.json({ error: err instanceof Error ? err.message : "Couldn't save the exemption." }, { status });
  }
}
