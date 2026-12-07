import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { deleteSupportAttachment } from "@/lib/support-inbox";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** DELETE { path } — removes one attachment from storage and from the message. Super admins only. */
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const { path } = (await request.json().catch(() => ({}))) as { path?: unknown };
  if (typeof path !== "string" || !path) return NextResponse.json({ error: "Missing file." }, { status: 400 });
  try {
    const attachments = await deleteSupportAttachment(id, path);
    if (!attachments) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true, attachments });
  } catch (err) {
    console.error("[platform/inbox] delete attachment failed", err);
    return NextResponse.json({ error: "The file couldn't be deleted." }, { status: 500 });
  }
}
