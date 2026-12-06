import { NextResponse } from "next/server";
import { requireSuperAdminApi } from "@/lib/api-auth";
import { getSupportMessage, updateSupportMessage } from "@/lib/support-inbox";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ACTIONS = ["read", "unread", "archive", "unarchive"] as const;

/** PATCH { action: "read" | "unread" | "archive" | "unarchive" }. Super admins only. */
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireSuperAdminApi();
  if (!auth.ok) return auth.response;
  const { id } = await params;
  if (!UUID.test(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const { action } = (await request.json().catch(() => ({}))) as { action?: string };
  if (!ACTIONS.includes(action as (typeof ACTIONS)[number])) return NextResponse.json({ error: "Unknown action" }, { status: 400 });

  const current = await getSupportMessage(id);
  if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const now = new Date().toISOString();
  const patch =
    action === "read"
      ? { read_at: current.read_at ?? now }
      : action === "unread"
        ? { read_at: null }
        : action === "archive"
          ? { archived_at: now, read_at: current.read_at ?? now }
          : { archived_at: null };
  const message = await updateSupportMessage(id, patch);
  return NextResponse.json({ ok: true, message });
}
