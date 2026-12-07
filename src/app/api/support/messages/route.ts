import { NextResponse } from "next/server";
import { getProfile } from "@/lib/auth";
import { getTenantContext } from "@/lib/tenant";
import { createSupportMessage, SupportAttachmentsNotReady, SupportInboxNotReady } from "@/lib/support-inbox";
import { isSupportMessageKind, SUPPORT_MESSAGE_MAX, type SupportAttachment } from "@/lib/support-inbox.shared";

export const dynamic = "force-dynamic";

/**
 * POST { kind, body, pagePath, attachments? } from the ? menu's "Send us a message" box.
 * Any signed-in business user (owner, staff, or a super admin) may send. Clients can't see the ? menu.
 */
export async function POST(request: Request) {
  const profile = await getProfile();
  if (!profile) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (!["admin", "staff", "super_admin"].includes(profile.role)) {
    return NextResponse.json({ error: "Not available." }, { status: 403 });
  }

  const raw = (await request.json().catch(() => ({}))) as { kind?: unknown; body?: unknown; pagePath?: unknown; attachments?: unknown };
  if (!isSupportMessageKind(raw.kind)) return NextResponse.json({ error: "Pick what this is about." }, { status: 400 });
  const attachments = Array.isArray(raw.attachments) ? (raw.attachments as SupportAttachment[]) : [];
  let body = typeof raw.body === "string" ? raw.body.trim() : "";
  // A screenshot on its own is a fine message.
  if (!body && attachments.length) body = attachments.length === 1 ? "(Sent an attachment)" : "(Sent attachments)";
  if (!body) return NextResponse.json({ error: "Write a message first." }, { status: 400 });
  if (body.length > SUPPORT_MESSAGE_MAX) {
    return NextResponse.json({ error: `Keep it under ${SUPPORT_MESSAGE_MAX.toLocaleString()} characters.` }, { status: 400 });
  }
  const pagePath = typeof raw.pagePath === "string" && raw.pagePath.startsWith("/") ? raw.pagePath : null;

  const tenant = await getTenantContext().catch(() => null);
  try {
    const message = await createSupportMessage({
      kind: raw.kind,
      body,
      profileId: profile.id,
      businessId: tenant?.businessId ?? profile.business_id ?? null,
      businessName: tenant?.business.name ?? null,
      senderName: profile.full_name,
      senderEmail: profile.email,
      senderRole: profile.role,
      pagePath,
      userAgent: request.headers.get("user-agent"),
      attachments,
    });
    return NextResponse.json({ ok: true, id: message.id });
  } catch (err) {
    if (err instanceof SupportInboxNotReady) {
      return NextResponse.json({ error: "not_ready" }, { status: 503 });
    }
    if (err instanceof SupportAttachmentsNotReady) {
      return NextResponse.json({ error: "attachments_not_ready" }, { status: 503 });
    }
    if (err instanceof Error && err.message === "rate_limited") {
      return NextResponse.json({ error: "You've sent a lot of messages in the last hour. Try again a little later, or email us." }, { status: 429 });
    }
    console.error("[support/messages] send failed", err);
    return NextResponse.json({ error: "Your message didn't send. Try again in a moment." }, { status: 500 });
  }
}
