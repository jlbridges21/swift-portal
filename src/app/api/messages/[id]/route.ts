import { NextResponse } from "next/server";
import { loadMessageForViewer } from "@/lib/client-message-access";
import { recipientHasReadMessage, removeMessageNotifications } from "@/lib/client-message-delivery";
import { canUnsend, unsendBlockedCopy } from "@/lib/message-unsend";

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * Unsend: DELETE /api/messages/{id}. Only the original sender, only while the notification email
 * is still held and nobody on the other side has read it. Blanks the body server-side, so the text
 * can't be fetched again, and removes the recipient's in-app notification. The email cron skips
 * the row from then on (its claim requires unsent_at is null).
 */
export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const loaded = await loadMessageForViewer(id);
  if (!loaded.ok) return loaded.response;
  const { profile, db, message, unsendColumns } = loaded;

  if (!unsendColumns) {
    return NextResponse.json({ error: "Unsend isn't available yet." }, { status: 409 });
  }
  if (message.sender_user_id !== profile.id) {
    return NextResponse.json({ error: "Only the person who sent this message can unsend it." }, { status: 403 });
  }

  const hasRead = await recipientHasReadMessage(db, message);
  const decision = canUnsend(message, profile.id, hasRead);
  if (!decision.ok) {
    const reason = decision.reason === "read" ? "read" : "emailed";
    return NextResponse.json({ error: unsendBlockedCopy(reason), reason }, { status: 409 });
  }

  // Conditional on the email not being claimed, so it races safely with the cron.
  const { data: updated, error } = await db
    .from("client_messages")
    .update({ unsent_at: new Date().toISOString(), unsent_by: profile.id, body: "" })
    .eq("id", message.id)
    .eq("sender_user_id", profile.id)
    .is("email_sent_at", null)
    .is("unsent_at", null)
    .select("id");
  if (error) {
    console.error("[client-messages] unsend failed", error.message);
    return NextResponse.json({ error: "Couldn't unsend. Try again." }, { status: 500 });
  }
  if (!(updated ?? []).length) {
    return NextResponse.json({ error: unsendBlockedCopy("emailed"), reason: "emailed" }, { status: 409 });
  }

  const removedNotifications = await removeMessageNotifications(db, message);
  // Tapbacks on an unsent message would only point at nothing.
  await db.from("client_message_reactions").delete().eq("message_id", message.id);

  return NextResponse.json({ success: true, unsent: true, removedNotifications });
}
