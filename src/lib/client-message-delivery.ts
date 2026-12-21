import { createServiceClient } from "@/lib/supabase/server";
import { createTenantServiceClient, type TenantServiceClient } from "@/lib/supabase/tenant-service";
import { notifyAdmins, notifyClient } from "@/lib/notifications";
import { sendBrandedEmail } from "@/lib/email";
import { getAppSettings } from "@/lib/app-settings";
import { ensureClientPortalLink } from "@/lib/client-portal-link";
import { clientEmailCtaUrl } from "@/lib/portal-activation-server";
import { clientPortalUserIds } from "@/lib/client-messaging";
import {
  UNSEND_WINDOW_SECONDS,
  heldEmailAction,
  isMissingSchemaError,
  recipientReadUserIds,
} from "@/lib/message-unsend";

/**
 * Sending side of client chat: insert with the email held for the unsend window, in-app
 * notifications right away, and the held email (or push, for studio recipients) later from
 * /api/cron/message-emails. State machine: src/lib/message-unsend.ts.
 */

export const CLIENT_MESSAGE_SELECT = "id, client_id, project_id, sender_user_id, sender_role, body, created_at";

export interface SentClientMessage {
  id: string;
  client_id: string;
  project_id: string | null;
  sender_user_id: string;
  sender_role: "admin" | "client";
  body: string;
  created_at: string;
}

export interface MessageClient {
  id: string;
  name: string;
  email: string | null;
}

/** In-app notification body; also how unsend finds those rows again. */
export function messagePreview(text: string): string {
  return text.length > 160 ? `${text.slice(0, 157)}…` : text;
}

/** In-app link for the recipient side (also used to find the rows on unsend). */
export function messageNotificationLink(senderRole: "admin" | "client", clientId: string): string {
  return senderRole === "admin" ? "/dashboard/messages" : `/admin/messages?client=${clientId}`;
}

/**
 * Insert a message with its email held for UNSEND_WINDOW_SECONDS. If the v156 columns are missing
 * it inserts the plain row and reports held=false, so the caller emails immediately like before.
 */
export async function insertClientMessage(
  db: TenantServiceClient,
  row: { client_id: string; project_id: string | null; sender_user_id: string; sender_role: "admin" | "client"; body: string }
): Promise<{ message: SentClientMessage | null; held: boolean; error?: string }> {
  const scheduled = new Date(Date.now() + UNSEND_WINDOW_SECONDS * 1000).toISOString();
  const first = await db
    .from("client_messages")
    .insert({ ...row, email_scheduled_at: scheduled })
    .select(CLIENT_MESSAGE_SELECT)
    .single();
  if (!first.error && first.data) return { message: first.data as SentClientMessage, held: true };
  if (!isMissingSchemaError(first.error)) return { message: null, held: false, error: first.error?.message };

  const plain = await db.from("client_messages").insert(row).select(CLIENT_MESSAGE_SELECT).single();
  if (plain.error || !plain.data) return { message: null, held: false, error: plain.error?.message };
  return { message: plain.data as SentClientMessage, held: false };
}

/**
 * Right after a send: in-app notification for the other side (instant, as today). When the email
 * is held, outbound email/push waits for the cron; when it isn't (migration missing), it goes now.
 */
export async function notifyNewClientMessage(input: {
  businessId: string;
  message: SentClientMessage;
  client: MessageClient;
  held: boolean;
}): Promise<void> {
  const { businessId, message, client, held } = input;
  const preview = messagePreview(message.body);

  if (message.sender_role === "admin") {
    await ensureClientPortalLink(client.id, businessId);
    await notifyClient({
      businessId,
      clientId: client.id,
      type: "project_message",
      eventKey: "project_message",
      title: "You have a new message",
      body: preview,
      link: messageNotificationLink("admin", client.id),
      projectId: message.project_id ?? undefined,
      sendEmail: false,
    });
    if (!held) void sendClientMessageEmail({ businessId, message, client });
    return;
  }

  // Client → studio. Held: in-app now, email + push from the cron (both carry the text).
  await notifyAdmins({
    businessId,
    type: "project_message",
    eventKey: "project_message",
    title: `Message from ${client.name}`,
    body: preview,
    link: messageNotificationLink("client", client.id),
    projectId: message.project_id ?? undefined,
    ...(held ? { sendEmail: false, sendPush: false } : {}),
  });
}

/**
 * The outbound email exactly as it was sent before the hold existed. Studio → client: the
 * branded email with the message text. Client → studio: notifyAdmins' email and push, without
 * creating the in-app rows again.
 */
export async function sendClientMessageEmail(input: {
  businessId: string;
  message: Pick<SentClientMessage, "client_id" | "project_id" | "sender_role" | "body">;
  client: MessageClient;
}): Promise<boolean> {
  const { businessId, message, client } = input;
  const projectId = message.project_id ?? null;

  if (message.sender_role === "admin") {
    if (!client.email) return false;
    const appSettings = await getAppSettings(businessId);
    const result = await sendBrandedEmail({
      businessId,
      to: client.email,
      subject: `You have a new message from ${appSettings.business.businessName}`,
      title: "You have a new message",
      body: `${appSettings.business.adminDisplayName || appSettings.business.businessName} sent you a message:\n\n"${message.body}"`,
      ctaLabel: "Open Conversation",
      // One-click link: signs the client in and opens Messages (no login page).
      ctaUrl: await clientEmailCtaUrl({ businessId, clientId: client.id, path: "/dashboard/messages", projectId }),
      emailType: "project_message",
      analytics: { projectId: projectId ?? undefined, emailType: "project_message" },
    });
    return result.sent;
  }

  const result = await notifyAdmins({
    businessId,
    type: "project_message",
    eventKey: "project_message",
    title: `Message from ${client.name}`,
    // No in-app row here (skipInApp), so the email carries the whole message, not the preview.
    body: `${client.name} sent you a message:\n\n"${message.body.trim()}"`,
    link: messageNotificationLink("client", client.id),
    projectId: projectId ?? undefined,
    skipInApp: true,
  });
  return result.emails.some((e) => e.sent);
}

/** Has the other side of the thread read this message (see recipientReadUserIds)? */
export async function recipientHasReadMessage(
  db: TenantServiceClient,
  message: { id: string; client_id: string; sender_user_id: string; sender_role: string }
): Promise<boolean> {
  const { data: reads } = await db
    .from("client_message_reads")
    .select("user_id")
    .eq("message_id", message.id)
    .neq("user_id", message.sender_user_id);
  const readers = ((reads ?? []) as { user_id: string }[]).map((r) => r.user_id);
  if (!readers.length) return false;
  const clientSide = new Set(await clientPortalUserIds(db.businessId, message.client_id));
  return recipientReadUserIds(message, readers, clientSide).length > 0;
}

/**
 * Remove the in-app notification rows created for a message that was just unsent.
 * notifications has no message reference, so rows are matched on what notifyClient/notifyAdmins
 * wrote for it: type project_message, the recipient-side link, the exact preview body, the same
 * project, created within a minute of the message, and not addressed to the sender. Two identical
 * texts sent in the same minute would both lose their notification; nothing else can match.
 */
export async function removeMessageNotifications(
  db: TenantServiceClient,
  message: { client_id: string; project_id: string | null; sender_user_id: string; sender_role: "admin" | "client"; body: string; created_at: string }
): Promise<number> {
  const at = new Date(message.created_at).getTime();
  let query = db
    .from("notifications")
    .delete()
    .eq("type", "project_message")
    .eq("link", messageNotificationLink(message.sender_role, message.client_id))
    .eq("body", messagePreview(message.body))
    .neq("user_id", message.sender_user_id)
    .gte("created_at", new Date(at - 5_000).toISOString())
    .lte("created_at", new Date(at + 60_000).toISOString());
  query = message.project_id ? query.eq("project_id", message.project_id) : query.is("project_id", null);
  const { data, error } = await query.select("id");
  if (error) {
    console.warn("[client-messages] unsend notification cleanup failed:", error.message);
    return 0;
  }
  return (data ?? []).length;
}

export interface FlushHeldEmailsResult {
  scanned: number;
  sent: number;
  skippedRead: number;
  lostClaim: number;
  errors: number;
  skipped?: "migration_not_applied";
}

type HeldRow = SentClientMessage & {
  business_id: string;
  unsent_at: string | null;
  email_scheduled_at: string | null;
  email_sent_at: string | null;
};

/**
 * Cron pass: held emails whose window has ended. Each row is claimed with a conditional update
 * (email_sent_at is null AND unsent_at is null) before anything is sent, so a row is never
 * emailed twice and never after an unsend. Rows the recipient already read are skipped by
 * clearing email_scheduled_at (no email; the read row is what the UI shows).
 */
export async function flushHeldMessageEmails(opts: { dryRun: boolean; limit?: number }): Promise<FlushHeldEmailsResult> {
  const result: FlushHeldEmailsResult = { scanned: 0, sent: 0, skippedRead: 0, lostClaim: 0, errors: 0 };
  const raw = await createServiceClient();
  const nowIso = new Date().toISOString();

  // Served by idx_client_messages_email_due (partial: held, unsent null, sent null).
  const { data, error } = await raw
    .from("client_messages")
    .select(`${CLIENT_MESSAGE_SELECT}, business_id, unsent_at, email_scheduled_at, email_sent_at`)
    .is("email_sent_at", null)
    .is("unsent_at", null)
    .not("email_scheduled_at", "is", null)
    .lte("email_scheduled_at", nowIso)
    .order("email_scheduled_at", { ascending: true })
    .limit(opts.limit ?? 100);
  if (error) {
    if (isMissingSchemaError(error)) return { ...result, skipped: "migration_not_applied" };
    throw new Error(error.message);
  }

  const rows = (data ?? []) as HeldRow[];
  result.scanned = rows.length;
  const tenants = new Map<string, TenantServiceClient>();

  for (const row of rows) {
    try {
      let db = tenants.get(row.business_id);
      if (!db) {
        db = await createTenantServiceClient(row.business_id);
        tenants.set(row.business_id, db);
      }
      const hasRead = await recipientHasReadMessage(db, row);
      const action = heldEmailAction(row, hasRead, Date.now());
      if (action === "wait" || action === "ignore") continue;

      if (action === "skip_read") {
        if (opts.dryRun) {
          result.skippedRead += 1;
          continue;
        }
        const { data: skipped } = await db
          .from("client_messages")
          .update({ email_scheduled_at: null })
          .eq("id", row.id)
          .is("email_sent_at", null)
          .is("unsent_at", null)
          .select("id");
        if ((skipped ?? []).length) result.skippedRead += 1;
        else result.lostClaim += 1;
        continue;
      }

      if (opts.dryRun) {
        result.sent += 1;
        continue;
      }

      const { data: claimed } = await db
        .from("client_messages")
        .update({ email_sent_at: new Date().toISOString() })
        .eq("id", row.id)
        .is("email_sent_at", null)
        .is("unsent_at", null)
        .select("id");
      if (!(claimed ?? []).length) {
        result.lostClaim += 1;
        continue;
      }

      const { data: client } = await db
        .from("clients")
        .select("id, name, email")
        .eq("id", row.client_id)
        .maybeSingle();
      if (!client) continue;
      // Claimed first: a failed send is logged, never retried (retrying could double-send).
      await sendClientMessageEmail({ businessId: row.business_id, message: row, client: client as MessageClient });
      result.sent += 1;
    } catch (err) {
      result.errors += 1;
      console.error("[message-emails] row failed", row.id, err instanceof Error ? err.message : err);
    }
  }

  return result;
}
