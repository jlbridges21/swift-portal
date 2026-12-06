import "server-only";

import { createServiceClient } from "@/lib/supabase/server";
import { sendPlatformEmail } from "@/lib/platform-email";
import { lifecycleSendingAllowed } from "@/lib/lifecycle/send";
import { MARKETING_SUPPORT_EMAIL } from "@/lib/marketing";
import { getSiteUrl } from "@/lib/site-metadata";
import {
  SUPPORT_KIND_COPY,
  SUPPORT_MESSAGE_MAX,
  PLATFORM_NOTE_MAX,
  type PlatformNote,
  type SupportMessage,
  type SupportMessageKind,
} from "@/lib/support-inbox.shared";

/**
 * Support inbox (v151): messages users send from the ? menu, and the super admin's notes.
 * Both tables are service-role only; callers do the auth check.
 */

export class SupportInboxNotReady extends Error {
  constructor() {
    super("Support inbox tables are missing (apply supabase/migration-v151-support-inbox.sql).");
  }
}

function isMissingTable(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return error.code === "42P01" || error.code === "PGRST205" || /does not exist|schema cache/i.test(error.message ?? "");
}

const MESSAGE_COLUMNS =
  "id, kind, body, profile_id, business_id, sender_name, sender_email, sender_role, business_name, page_path, read_at, archived_at, replied_at, created_at";
const NOTE_COLUMNS = "id, body, pinned, source_message_id, created_at, updated_at";

export function supportInboxAddress(): string {
  return process.env.PLATFORM_SUPPORT_EMAIL?.trim() || MARKETING_SUPPORT_EMAIL;
}

/** Unread, not archived. 0 when the migration hasn't run. Feeds the /platform sidebar badge. */
export async function countUnreadSupportMessages(): Promise<number> {
  try {
    const db = await createServiceClient();
    const { count, error } = await db
      .from("support_messages")
      .select("id", { count: "exact", head: true })
      .is("read_at", null)
      .is("archived_at", null);
    if (error) return 0;
    return count ?? 0;
  } catch {
    return 0;
  }
}

/** True once v151 has been applied (the ? menu shows the message box only then). */
export async function supportInboxReady(): Promise<boolean> {
  const db = await createServiceClient();
  const { error } = await db.from("support_messages").select("id", { head: true, count: "exact" }).limit(1);
  return !isMissingTable(error);
}

export type InboxData = { ready: boolean; messages: SupportMessage[]; archived: SupportMessage[]; notes: PlatformNote[] };

export async function loadInbox(): Promise<InboxData> {
  const db = await createServiceClient();
  const [active, archived, notes] = await Promise.all([
    db.from("support_messages").select(MESSAGE_COLUMNS).is("archived_at", null).order("created_at", { ascending: false }).limit(300),
    db.from("support_messages").select(MESSAGE_COLUMNS).not("archived_at", "is", null).order("archived_at", { ascending: false }).limit(200),
    db.from("platform_notes").select(NOTE_COLUMNS).order("pinned", { ascending: false }).order("updated_at", { ascending: false }).limit(500),
  ]);
  if (isMissingTable(active.error) || isMissingTable(notes.error)) return { ready: false, messages: [], archived: [], notes: [] };
  if (active.error) throw new Error(active.error.message);
  return {
    ready: true,
    messages: (active.data ?? []) as SupportMessage[],
    archived: (archived.data ?? []) as SupportMessage[],
    notes: (notes.data ?? []) as PlatformNote[],
  };
}

export type NewSupportMessage = {
  kind: SupportMessageKind;
  body: string;
  profileId: string;
  businessId: string | null;
  senderName: string | null;
  senderEmail: string | null;
  senderRole: string | null;
  businessName: string | null;
  pagePath: string | null;
  userAgent: string | null;
};

/** Saves the message, then emails the support inbox (live site only). The email never blocks the save. */
export async function createSupportMessage(input: NewSupportMessage): Promise<SupportMessage> {
  const db = await createServiceClient();

  // Light flood guard: 10 messages per person per hour is far more than anyone needs.
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const recent = await db
    .from("support_messages")
    .select("id", { count: "exact", head: true })
    .eq("profile_id", input.profileId)
    .gte("created_at", since);
  if (isMissingTable(recent.error)) throw new SupportInboxNotReady();
  if ((recent.count ?? 0) >= 10) throw new Error("rate_limited");

  const { data, error } = await db
    .from("support_messages")
    .insert({
      kind: input.kind,
      body: input.body.slice(0, SUPPORT_MESSAGE_MAX),
      profile_id: input.profileId,
      business_id: input.businessId,
      sender_name: input.senderName,
      sender_email: input.senderEmail,
      sender_role: input.senderRole,
      business_name: input.businessName,
      page_path: input.pagePath?.slice(0, 500) ?? null,
      user_agent: input.userAgent?.slice(0, 500) ?? null,
    })
    .select(MESSAGE_COLUMNS)
    .single();
  if (isMissingTable(error)) throw new SupportInboxNotReady();
  if (error || !data) throw new Error(error?.message ?? "Insert failed");
  const message = data as SupportMessage;

  try {
    await sendSupportAlert(message);
  } catch (err) {
    console.error("[support-inbox] alert email failed", err);
  }
  return message;
}

async function sendSupportAlert(m: SupportMessage) {
  if (!lifecycleSendingAllowed()) {
    console.info("[support-inbox] alert email skipped (sending is off in this environment)", m.id);
    return;
  }
  const label = SUPPORT_KIND_COPY[m.kind].label;
  const who = m.sender_name || m.sender_email || "A user";
  const where = [m.business_name, m.page_path ? `on ${m.page_path}` : null].filter(Boolean).join(" · ");
  await sendPlatformEmail({
    to: supportInboxAddress(),
    subject: `${label} from ${who}${m.business_name ? ` (${m.business_name})` : ""}`,
    title: `New ${label.toLowerCase()} from ${who}`,
    body: m.body,
    secondaryInfo: [where, m.sender_email ? `Reply to this email to answer ${m.sender_email} directly.` : null].filter(Boolean).join("\n"),
    ctaLabel: "Open the inbox",
    ctaUrl: `${getSiteUrl()}/platform/inbox?m=${m.id}`,
    replyTo: m.sender_email ?? undefined,
    keepCopy: false,
  });
}

export async function getSupportMessage(id: string): Promise<SupportMessage | null> {
  const db = await createServiceClient();
  const { data } = await db.from("support_messages").select(MESSAGE_COLUMNS).eq("id", id).maybeSingle();
  return (data as SupportMessage | null) ?? null;
}

export async function updateSupportMessage(
  id: string,
  patch: Partial<Pick<SupportMessage, "read_at" | "archived_at" | "replied_at">>
): Promise<SupportMessage | null> {
  const db = await createServiceClient();
  const { data, error } = await db.from("support_messages").update(patch).eq("id", id).select(MESSAGE_COLUMNS).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as SupportMessage | null) ?? null;
}

export async function markAllSupportMessagesRead(): Promise<void> {
  const db = await createServiceClient();
  const { error } = await db.from("support_messages").update({ read_at: new Date().toISOString() }).is("read_at", null);
  if (error) throw new Error(error.message);
}

/** Emails the user from ShootPortal; replies to it land in the support mailbox. */
export async function replyToSupportMessage(m: SupportMessage, reply: string) {
  if (!m.sender_email) throw new Error("This message has no email address to reply to.");
  if (!lifecycleSendingAllowed()) throw new Error("Sending only works on the live site (sending is off in this environment).");
  const firstName = (m.sender_name ?? "").trim().split(/\s+/)[0];
  const quoted = m.body.length > 600 ? `${m.body.slice(0, 600)}…` : m.body;
  const res = await sendPlatformEmail({
    to: m.sender_email,
    subject: `Re: your ${SUPPORT_KIND_COPY[m.kind].label.toLowerCase()}`,
    title: firstName ? `Hi ${firstName},` : "Hi there,",
    body: reply,
    secondaryInfo: `You wrote:\n${quoted}\n\nJust reply to this email to keep the conversation going.`,
    replyTo: supportInboxAddress(),
  });
  if (!res.sent) throw new Error(res.error ?? "The email didn't send.");
  return updateSupportMessage(m.id, { replied_at: res.at, read_at: m.read_at ?? res.at });
}

export async function createPlatformNote(input: { body: string; createdBy: string; sourceMessageId?: string | null; pinned?: boolean }) {
  const db = await createServiceClient();
  const { data, error } = await db
    .from("platform_notes")
    .insert({
      body: input.body.slice(0, PLATFORM_NOTE_MAX),
      created_by: input.createdBy,
      source_message_id: input.sourceMessageId ?? null,
      pinned: Boolean(input.pinned),
    })
    .select(NOTE_COLUMNS)
    .single();
  if (isMissingTable(error)) throw new SupportInboxNotReady();
  if (error || !data) throw new Error(error?.message ?? "Insert failed");
  return data as PlatformNote;
}

export async function updatePlatformNote(id: string, patch: { body?: string; pinned?: boolean }) {
  const db = await createServiceClient();
  const row: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (typeof patch.body === "string") row.body = patch.body.slice(0, PLATFORM_NOTE_MAX);
  if (typeof patch.pinned === "boolean") {
    row.pinned = patch.pinned;
    // Pinning shouldn't reorder by "recently edited".
    if (typeof patch.body !== "string") delete row.updated_at;
  }
  const { data, error } = await db.from("platform_notes").update(row).eq("id", id).select(NOTE_COLUMNS).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as PlatformNote | null) ?? null;
}

export async function deletePlatformNote(id: string) {
  const db = await createServiceClient();
  const { error } = await db.from("platform_notes").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
