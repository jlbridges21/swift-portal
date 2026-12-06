import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { deletePlatformNote, updatePlatformNote } from "@/lib/support-inbox";
import { PLATFORM_NOTE_MAX } from "@/lib/support-inbox.shared";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** PATCH { body?, pinned? }. Super admins only. */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const raw = (await request.json().catch(() => ({}))) as { body?: unknown; pinned?: unknown };
  const patch: { body?: string; pinned?: boolean } = {};
  if (typeof raw.body === "string") {
    const body = raw.body.trim();
    if (!body) return NextResponse.json({ error: "A note can't be empty. Delete it instead." }, { status: 400 });
    if (body.length > PLATFORM_NOTE_MAX) return NextResponse.json({ error: "That note is too long." }, { status: 400 });
    patch.body = body;
  }
  if (typeof raw.pinned === "boolean") patch.pinned = raw.pinned;
  const note = await updatePlatformNote(id, patch);
  if (!note) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, note });
}

/** DELETE. Super admins only. */
export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await deletePlatformNote(id);
  return NextResponse.json({ ok: true });
}
