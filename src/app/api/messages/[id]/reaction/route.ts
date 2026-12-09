import { NextResponse } from "next/server";
import { loadMessageForViewer } from "@/lib/client-message-access";
import { messageNotificationLink, messagePreview } from "@/lib/client-message-delivery";
import {
  aggregateReactions,
  isMissingSchemaError,
  nextReaction,
  normalizeReactionEmoji,
  type ReactionRow,
} from "@/lib/message-unsend";
import type { TenantServiceClient } from "@/lib/supabase/tenant-service";

interface RouteParams {
  params: Promise<{ id: string }>;
}

const UNAVAILABLE = () => NextResponse.json({ error: "Reactions aren't available yet." }, { status: 409 });

async function reactionsFor(db: TenantServiceClient, messageId: string, viewerUserId: string) {
  const { data } = await db
    .from("client_message_reactions")
    .select("message_id, user_id, emoji")
    .eq("message_id", messageId);
  return aggregateReactions((data ?? []) as ReactionRow[], viewerUserId).get(messageId) ?? [];
}

/**
 * Tapback: PUT /api/messages/{id}/reaction { emoji } adds or replaces your reaction; picking the
 * same emoji again removes it. Same access as reading the thread. The message's sender gets an
 * in-app notification (never an email). Reacting means you've seen it, so it also counts as read.
 */
export async function PUT(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const loaded = await loadMessageForViewer(id);
  if (!loaded.ok) return loaded.response;
  const { profile, db, message } = loaded;

  const body = (await request.json().catch(() => ({}))) as { emoji?: unknown };
  const emoji = normalizeReactionEmoji(body.emoji);
  if (!emoji) return NextResponse.json({ error: "Pick one of the reactions." }, { status: 400 });

  const { data: current, error: currentError } = await db
    .from("client_message_reactions")
    .select("emoji")
    .eq("message_id", message.id)
    .eq("user_id", profile.id)
    .maybeSingle();
  if (currentError) {
    if (isMissingSchemaError(currentError)) return UNAVAILABLE();
    return NextResponse.json({ error: "Couldn't save your reaction." }, { status: 500 });
  }

  const next = nextReaction((current as { emoji?: string } | null)?.emoji ?? null, emoji);
  if (!next) {
    await db.from("client_message_reactions").delete().eq("message_id", message.id).eq("user_id", profile.id);
  } else {
    const { error } = await db.from("client_message_reactions").upsert(
      { message_id: message.id, user_id: profile.id, emoji: next, created_at: new Date().toISOString() },
      { onConflict: "message_id,user_id" }
    );
    if (error) {
      if (isMissingSchemaError(error)) return UNAVAILABLE();
      console.error("[client-messages] reaction failed", error.message);
      return NextResponse.json({ error: "Couldn't save your reaction." }, { status: 500 });
    }

    if (message.sender_user_id !== profile.id) {
      await db.from("client_message_reads").upsert(
        { message_id: message.id, user_id: profile.id, read_at: new Date().toISOString() },
        { onConflict: "message_id,user_id", ignoreDuplicates: true }
      );
      await notifySenderOfReaction(db, {
        senderUserId: message.sender_user_id,
        senderRole: message.sender_role,
        clientId: message.client_id,
        projectId: message.project_id,
        body: message.body,
        reactorName: profile.full_name?.trim().split(/\s+/)[0] || "Someone",
        emoji: next,
      });
    }
  }

  return NextResponse.json({ reaction: next, reactions: await reactionsFor(db, message.id, profile.id) });
}

export async function DELETE(_request: Request, { params }: RouteParams) {
  const { id } = await params;
  const loaded = await loadMessageForViewer(id);
  if (!loaded.ok) return loaded.response;
  const { profile, db, message } = loaded;

  const { error } = await db
    .from("client_message_reactions")
    .delete()
    .eq("message_id", message.id)
    .eq("user_id", profile.id);
  if (error) {
    if (isMissingSchemaError(error)) return UNAVAILABLE();
    return NextResponse.json({ error: "Couldn't remove your reaction." }, { status: 500 });
  }
  return NextResponse.json({ reaction: null, reactions: await reactionsFor(db, message.id, profile.id) });
}

/** In-app only: "Peter reacted ❤️ to your message". Honors the sender's in-app switch. */
async function notifySenderOfReaction(
  db: TenantServiceClient,
  input: {
    senderUserId: string;
    senderRole: "admin" | "client";
    clientId: string;
    projectId: string | null;
    body: string;
    reactorName: string;
    emoji: string;
  }
) {
  try {
    const { data: sender } = await db.raw
      .from("profiles")
      .select("id, disabled_at, in_app_notifications_enabled")
      .eq("id", input.senderUserId)
      .maybeSingle();
    const row = sender as { disabled_at?: string | null; in_app_notifications_enabled?: boolean | null } | null;
    if (!row || row.disabled_at || row.in_app_notifications_enabled === false) return;
    await db.from("notifications").insert({
      user_id: input.senderUserId,
      type: "project_message",
      title: `${input.reactorName} reacted ${input.emoji} to your message`,
      body: messagePreview(input.body),
      // The sender's own side of the thread.
      link: messageNotificationLink(input.senderRole === "admin" ? "client" : "admin", input.clientId),
      project_id: input.projectId,
    });
  } catch (err) {
    console.warn("[client-messages] reaction notification failed", err instanceof Error ? err.message : err);
  }
}
