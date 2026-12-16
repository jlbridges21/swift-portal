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
  SUPPORT_ATTACHMENTS_BUCKET,
  SUPPORT_ATTACHMENT_MAX_FILES,
  SUPPORT_ATTACHMENT_PATH,
  isPreviewableImage,
  supportAttachmentBlocked,
  type PlatformNote,
  type SupportAttachment,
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

const BASE_MESSAGE_COLUMNS =
  "id, kind, body, profile_id, business_id, sender_name, sender_email, sender_role, business_name, page_path, read_at, archived_at, replied_at, created_at";
/** v152 adds `attachments`; until it's applied every read falls back to the base columns. */
const MESSAGE_COLUMNS = `${BASE_MESSAGE_COLUMNS}, attachments`;

export class SupportAttachmentsNotReady extends Error {
  constructor() {
    super("Support attachments are missing (apply supabase/migration-v152-support-attachments.sql).");
  }
}

function isMissingAttachmentsColumn(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  return (error.code === "42703" || error.code === "PGRST204" || /column/i.test(error.message ?? "")) && /attachments/i.test(error.message ?? "");
}

/** Runs a select with the attachments column, retrying without it before v152. */
async function withAttachmentsFallback<T extends { error: { code?: string; message?: string } | null }>(
  run: (columns: string) => PromiseLike<T>
): Promise<T> {
  const first = await run(MESSAGE_COLUMNS);
  if (!isMissingAttachmentsColumn(first.error)) return first;
  return run(BASE_MESSAGE_COLUMNS);
}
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

export type InboxData = {
  ready: boolean;
  messages: SupportMessage[];
  archived: SupportMessage[];
  notes: PlatformNote[];
  /** Total stored attachment bytes across every message (for the inbox footer). */
  attachmentBytes: number;
};

/** How long inbox links to attachments work. The page is dynamic, so a reload mints fresh ones. */
const ATTACHMENT_URL_TTL = 60 * 60 * 6;

function downloadName(name: string) {
  return name.replace(/[^\w.\- ()]+/g, "_").slice(0, 120) || "attachment";
}

/** Adds signed view + download URLs to every attachment, in one storage call. */
export async function signSupportAttachments(messages: SupportMessage[]): Promise<void> {
  const all = messages.flatMap((m) => m.attachments ?? []);
  if (!all.length) return;
  const db = await createServiceClient();
  const { data, error } = await db.storage
    .from(SUPPORT_ATTACHMENTS_BUCKET)
    .createSignedUrls([...new Set(all.map((a) => a.path))], ATTACHMENT_URL_TTL);
  if (error || !data) {
    console.error("[support-inbox] signing attachments failed", error?.message);
    return;
  }
  const byPath = new Map(data.filter((d) => d.signedUrl).map((d) => [d.path, d.signedUrl]));
  for (const a of all) {
    const url = byPath.get(a.path) ?? null;
    a.url = url;
    a.downloadUrl = url ? `${url}&download=${encodeURIComponent(downloadName(a.name))}` : null;
  }
}

export async function loadInbox(): Promise<InboxData> {
  const db = await createServiceClient();
  const [active, archived, notes] = await Promise.all([
    withAttachmentsFallback((cols) =>
      db.from("support_messages").select(cols).is("archived_at", null).order("created_at", { ascending: false }).limit(300)
    ),
    withAttachmentsFallback((cols) =>
      db.from("support_messages").select(cols).not("archived_at", "is", null).order("archived_at", { ascending: false }).limit(200)
    ),
    db.from("platform_notes").select(NOTE_COLUMNS).order("pinned", { ascending: false }).order("updated_at", { ascending: false }).limit(500),
  ]);
  if (isMissingTable(active.error) || isMissingTable(notes.error)) {
    return { ready: false, messages: [], archived: [], notes: [], attachmentBytes: 0 };
  }
  if (active.error) throw new Error(active.error.message);
  const messages = (active.data ?? []) as unknown as SupportMessage[];
  const archivedList = (archived.data ?? []) as unknown as SupportMessage[];
  await signSupportAttachments([...messages, ...archivedList]);
  const attachmentBytes = [...messages, ...archivedList].reduce(
    (sum, m) => sum + (m.attachments ?? []).reduce((s, a) => s + (Number(a.size) || 0), 0),
    0
  );
  return {
    ready: true,
    messages,
    archived: archivedList,
    notes: (notes.data ?? []) as PlatformNote[],
    attachmentBytes,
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
  /** Paths the sender uploaded through /api/support/attachments (checked here). */
  attachments?: SupportAttachment[];
};

/**
 * Keeps only attachments the sender really uploaded: the path must sit in their own folder and
 * the object must exist. Size and type come from storage, not the browser.
 */
async function verifyAttachments(profileId: string, list: SupportAttachment[]): Promise<SupportAttachment[]> {
  const db = await createServiceClient();
  const out: SupportAttachment[] = [];
  for (const a of list.slice(0, SUPPORT_ATTACHMENT_MAX_FILES)) {
    const match = typeof a?.path === "string" ? a.path.match(SUPPORT_ATTACHMENT_PATH) : null;
    if (!match || match[1].toLowerCase() !== profileId.toLowerCase()) continue;
    const file = a.path.slice(a.path.indexOf("/") + 1);
    const { data, error } = await db.storage.from(SUPPORT_ATTACHMENTS_BUCKET).list(match[1], { search: match[2], limit: 5 });
    if (error) {
      if (/not.?found|bucket/i.test(error.message)) throw new SupportAttachmentsNotReady();
      throw new Error(error.message);
    }
    const obj = data?.find((o) => o.name === file);
    if (!obj) continue;
    const meta = (obj.metadata ?? {}) as { size?: number; mimetype?: string };
    const name = (typeof a.name === "string" && a.name.trim() ? a.name.trim() : file).slice(0, 200);
    const type = meta.mimetype || (typeof a.type === "string" ? a.type : "application/octet-stream");
    if (supportAttachmentBlocked(name, type)) continue;
    const dim = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v > 0 && v < 100000 ? Math.round(v) : null);
    out.push({ path: a.path, name, type, size: Number(meta.size ?? a.size) || 0, width: dim(a.width), height: dim(a.height) });
  }
  return out;
}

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

  const attachments = input.attachments?.length ? await verifyAttachments(input.profileId, input.attachments) : [];

  const { data, error } = await db
    .from("support_messages")
    .insert({
      ...(attachments.length ? { attachments: attachments.map(({ url: _u, downloadUrl: _d, ...a }) => a) } : {}),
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
    .select(attachments.length ? MESSAGE_COLUMNS : BASE_MESSAGE_COLUMNS)
    .single();
  if (isMissingTable(error)) throw new SupportInboxNotReady();
  if (isMissingAttachmentsColumn(error)) throw new SupportAttachmentsNotReady();
  if (error || !data) throw new Error(error?.message ?? "Insert failed");
  const message = data as unknown as SupportMessage;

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
    secondaryInfo: [
      where,
      attachmentSummary(m.attachments),
      m.sender_email ? `Reply to this email to answer ${m.sender_email} directly.` : null,
    ]
      .filter(Boolean)
      .join("\n"),
    ctaLabel: "Open the inbox",
    ctaUrl: `${getSiteUrl()}/platform/inbox?m=${m.id}`,
    replyTo: m.sender_email ?? undefined,
    keepCopy: false,
  });
}

function attachmentSummary(list: SupportAttachment[] | undefined): string | null {
  if (!list?.length) return null;
  const images = list.filter((a) => isPreviewableImage(a.type)).length;
  const files = list.length - images;
  const parts = [images ? `${images} screenshot${images === 1 ? "" : "s"}` : null, files ? `${files} file${files === 1 ? "" : "s"}` : null];
  return `Attached: ${parts.filter(Boolean).join(" and ")} (open the inbox to view).`;
}

export async function getSupportMessage(id: string): Promise<SupportMessage | null> {
  const db = await createServiceClient();
  const { data } = await withAttachmentsFallback((cols) => db.from("support_messages").select(cols).eq("id", id).maybeSingle());
  return (data as unknown as SupportMessage | null) ?? null;
}

/** Super admin: deletes one attachment from storage and from the message. Returns the updated list. */
export async function deleteSupportAttachment(messageId: string, path: string): Promise<SupportAttachment[] | null> {
  const message = await getSupportMessage(messageId);
  if (!message) return null;
  const list = message.attachments ?? [];
  if (!list.some((a) => a.path === path)) return null;
  const db = await createServiceClient();
  const removed = await db.storage.from(SUPPORT_ATTACHMENTS_BUCKET).remove([path]);
  if (removed.error) throw new Error(removed.error.message);
  const next = list.filter((a) => a.path !== path);
  const { error } = await db.from("support_messages").update({ attachments: next }).eq("id", messageId);
  if (error) throw new Error(error.message);
  return next;
}


export async function updateSupportMessage(
  id: string,
  patch: Partial<Pick<SupportMessage, "read_at" | "archived_at" | "replied_at">>
): Promise<SupportMessage | null> {
  const db = await createServiceClient();
  const { data, error } = await withAttachmentsFallback((cols) =>
    db.from("support_messages").update(patch).eq("id", id).select(cols).maybeSingle()
  );
  if (error) throw new Error(error.message);
  const message = (data as unknown as SupportMessage | null) ?? null;
  if (message) await signSupportAttachments([message]);
  return message;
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
    quote: { label: "You wrote:", text: quoted },
    bodyLabel: "ShootPortal reply:",
    body: reply,
    secondaryInfo: "Just reply to this email to keep the conversation going.",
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
