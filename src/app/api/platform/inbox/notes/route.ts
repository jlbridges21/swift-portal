import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { createPlatformNote, getSupportMessage, SupportInboxNotReady } from "@/lib/support-inbox";
import { PLATFORM_NOTE_MAX } from "@/lib/support-inbox.shared";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** POST { body, pinned?, sourceMessageId? }: add a note (optionally from a user's message). Super admins only. */
export async function POST(request: Request) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const raw = (await request.json().catch(() => ({}))) as { body?: unknown; pinned?: unknown; sourceMessageId?: unknown };
  const body = typeof raw.body === "string" ? raw.body.trim() : "";
  if (!body) return NextResponse.json({ error: "Write something first." }, { status: 400 });
  if (body.length > PLATFORM_NOTE_MAX) return NextResponse.json({ error: "That note is too long." }, { status: 400 });
  let sourceMessageId: string | null = null;
  if (typeof raw.sourceMessageId === "string" && UUID.test(raw.sourceMessageId)) {
    sourceMessageId = (await getSupportMessage(raw.sourceMessageId))?.id ?? null;
  }
  try {
    const note = await createPlatformNote({ body, pinned: raw.pinned === true, sourceMessageId, createdBy: auth.profile.id });
    return NextResponse.json({ ok: true, note });
  } catch (err) {
    if (err instanceof SupportInboxNotReady) return NextResponse.json({ error: "Apply migration v151 first." }, { status: 503 });
    throw err;
  }
}
