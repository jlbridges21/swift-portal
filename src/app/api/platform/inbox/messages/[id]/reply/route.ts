import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSupportMessage, replyToSupportMessage } from "@/lib/support-inbox";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** POST { body }: email the sender from ShootPortal (their reply comes back to support@). Super admins only. */
export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const { body } = (await request.json().catch(() => ({}))) as { body?: unknown };
  const text = typeof body === "string" ? body.trim() : "";
  if (!text) return NextResponse.json({ error: "Write a reply first." }, { status: 400 });
  if (text.length > 10000) return NextResponse.json({ error: "That reply is too long." }, { status: 400 });

  const current = await getSupportMessage(id);
  if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    const message = await replyToSupportMessage(current, text);
    console.info("[platform/inbox] reply sent", { by: auth.profile.email, message: id });
    return NextResponse.json({ ok: true, message });
  } catch (err) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "The reply didn't send." }, { status: 502 });
  }
}
