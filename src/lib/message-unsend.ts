/**
 * Unsend + tapback rules for client chat messages. Pure (no server imports), so the API routes,
 * the email cron, the chat UI and scripts/verify-message-unsend.ts all share one definition.
 *
 * Email hold ("Undo send"), per message row in client_messages (migration v156):
 *
 *   sent        email_scheduled_at = created_at + UNSEND_WINDOW_SECONDS, email_sent_at null
 *               In-portal message and in-app notification appear right away; the email waits.
 *   unsent      sender unsent inside the window: unsent_at/unsent_by set, body cleared. The cron
 *               never picks it up (unsent_at is not null), so the email never goes.
 *   read        a recipient-side read row exists before the email went out: unsend is refused,
 *               and the cron skips the email by clearing email_scheduled_at (email_sent_at stays
 *               null). "Scheduled null + sent null" therefore always means "skipped, already read".
 *   emailed     the cron claimed the row (email_sent_at set where it was null and unsent_at null)
 *               and sent the email. Unsend is refused from then on.
 *   legacy      rows from before v156 are backfilled with email_sent_at = created_at (emailed).
 *
 * If the v156 columns are missing, messages are emailed immediately (today's behavior) and the
 * API reports no unsend state, so the UI hides Unsend.
 */

/** How long the notification email is held so the sender can unsend. Tune between 120 and 300. */
export const UNSEND_WINDOW_SECONDS = 180;

/** Server tolerance after the window for a click that left the browser just before 0:00. */
export const UNSEND_CLOCK_GRACE_SECONDS = 10;

/** iMessage tapbacks, in bar order. Stored exactly as written here (❤️ includes U+FE0F). */
export const REACTION_EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "👎"] as const;
export type ReactionEmoji = (typeof REACTION_EMOJIS)[number];

/** Accepts an emoji with or without the variation selector; null if it isn't a tapback. */
export function normalizeReactionEmoji(input: unknown): ReactionEmoji | null {
  if (typeof input !== "string") return null;
  const bare = input.trim().replace(/️/g, "");
  for (const emoji of REACTION_EMOJIS) {
    if (emoji.replace(/️/g, "") === bare) return emoji;
  }
  return null;
}

export interface MessageEmailState {
  sender_user_id: string;
  created_at: string;
  unsent_at?: string | null;
  email_scheduled_at?: string | null;
  email_sent_at?: string | null;
}

export type UnsendBlockReason = "emailed" | "read" | "unsent" | "not_sender" | "unavailable";

export type UnsendDecision =
  | { ok: true; secondsLeft: number }
  | { ok: false; reason: UnsendBlockReason };

/**
 * Can `viewerUserId` unsend this message right now?
 * `recipientHasRead`: a read row exists from the other side of the thread (see
 * recipientReadUserIds). Order matters: "read" wins over "emailed" (both are true for a message
 * that was emailed and then opened, and "read" is the reason that never changes), and over a
 * window that simply ran out before the cron ran.
 */
export function canUnsend(
  message: MessageEmailState,
  viewerUserId: string,
  recipientHasRead: boolean,
  now: number = Date.now()
): UnsendDecision {
  if (message.sender_user_id !== viewerUserId) return { ok: false, reason: "not_sender" };
  if (message.unsent_at) return { ok: false, reason: "unsent" };
  if (recipientHasRead) return { ok: false, reason: "read" };
  if (message.email_sent_at) return { ok: false, reason: "emailed" };
  if (!message.email_scheduled_at) {
    // Not held (migration missing when it was sent) — or skipped because it was read.
    return { ok: false, reason: "unavailable" };
  }
  const deadline = new Date(message.email_scheduled_at).getTime();
  const secondsLeft = Math.floor((deadline - now) / 1000);
  if (secondsLeft + UNSEND_CLOCK_GRACE_SECONDS <= 0) return { ok: false, reason: "emailed" };
  return { ok: true, secondsLeft: Math.max(0, secondsLeft) };
}

/** What the cron should do with a held row it found. */
export type HeldEmailAction = "wait" | "send" | "skip_read" | "ignore";

export function heldEmailAction(
  message: MessageEmailState,
  recipientHasRead: boolean,
  now: number = Date.now()
): HeldEmailAction {
  if (message.unsent_at || message.email_sent_at || !message.email_scheduled_at) return "ignore";
  if (new Date(message.email_scheduled_at).getTime() > now) return "wait";
  return recipientHasRead ? "skip_read" : "send";
}

/** Due rows for one cron pass, oldest first (mirrors the partial index + query in the cron). */
export function selectDueHeldEmails<T extends MessageEmailState>(rows: T[], now: number, limit: number): T[] {
  return rows
    .filter((r) => !r.unsent_at && !r.email_sent_at && r.email_scheduled_at && new Date(r.email_scheduled_at).getTime() <= now)
    .sort((a, b) => new Date(a.email_scheduled_at!).getTime() - new Date(b.email_scheduled_at!).getTime())
    .slice(0, limit);
}

/**
 * Read rows that count as "the other side saw it". Studio → client: a portal user of that
 * client. Client → studio: anyone who isn't on the client side (owner or staff). The sender's
 * own read row never counts, and neither does a teammate's read of a studio message.
 */
export function recipientReadUserIds(
  message: { sender_user_id: string; sender_role: "admin" | "client" | string },
  readerUserIds: string[],
  clientSideUserIds: ReadonlySet<string>
): string[] {
  return readerUserIds.filter((userId) => {
    if (userId === message.sender_user_id) return false;
    const isClientSide = clientSideUserIds.has(userId);
    return message.sender_role === "admin" ? isClientSide : !isClientSide;
  });
}

export interface ReactionRow {
  message_id: string;
  user_id: string;
  emoji: string;
}

export interface AggregatedReaction {
  emoji: ReactionEmoji;
  count: number;
  mine: boolean;
}

/** [{emoji,count,mine}] per message, in tapback-bar order. */
export function aggregateReactions(rows: ReactionRow[], viewerUserId: string): Map<string, AggregatedReaction[]> {
  const byMessage = new Map<string, Map<ReactionEmoji, AggregatedReaction>>();
  for (const row of rows) {
    const emoji = normalizeReactionEmoji(row.emoji);
    if (!emoji) continue;
    const forMessage = byMessage.get(row.message_id) ?? new Map<ReactionEmoji, AggregatedReaction>();
    const entry = forMessage.get(emoji) ?? { emoji, count: 0, mine: false };
    entry.count += 1;
    if (row.user_id === viewerUserId) entry.mine = true;
    forMessage.set(emoji, entry);
    byMessage.set(row.message_id, forMessage);
  }
  const out = new Map<string, AggregatedReaction[]>();
  for (const [messageId, entries] of byMessage) {
    out.set(
      messageId,
      REACTION_EMOJIS.flatMap((e) => (entries.has(e) ? [entries.get(e)!] : []))
    );
  }
  return out;
}

/** Same emoji again removes it; a different one replaces it (one reaction per person). */
export function nextReaction(current: string | null, picked: ReactionEmoji): ReactionEmoji | null {
  return current && normalizeReactionEmoji(current) === picked ? null : picked;
}

/** Postgres / PostgREST "column or table doesn't exist yet" (migration not applied). */
export function isMissingSchemaError(error: { code?: string | null; message?: string | null } | null | undefined): boolean {
  if (!error) return false;
  if (error.code === "42703" || error.code === "PGRST204" || error.code === "42P01" || error.code === "PGRST205") return true;
  return /does not exist|could not find the .* (column|table)|schema cache/i.test(error.message ?? "");
}

/** "2:41" */
export function formatUnsendCountdown(secondsLeft: number): string {
  const s = Math.max(0, Math.floor(secondsLeft));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Shown when the Unsend option is gone. */
export function unsendBlockedCopy(reason: "emailed" | "read"): string {
  return reason === "read" ? "Read, can't unsend" : "Already emailed, can't unsend";
}

/**
 * Optimistic local update for the viewer picking `emoji` (same rules as the server: same emoji
 * removes, another replaces). Returns the list in tapback-bar order.
 */
export function toggleMyReaction(
  reactions: AggregatedReaction[] | { emoji: string; count: number; mine: boolean }[],
  emoji: ReactionEmoji
): AggregatedReaction[] {
  const current = reactions.find((r) => r.mine);
  const currentEmoji = current ? normalizeReactionEmoji(current.emoji) : null;
  const next = nextReaction(currentEmoji, emoji);
  const counts = new Map<ReactionEmoji, AggregatedReaction>();
  for (const r of reactions) {
    const e = normalizeReactionEmoji(r.emoji);
    if (!e) continue;
    const count = r.mine ? r.count - 1 : r.count;
    if (count > 0) counts.set(e, { emoji: e, count, mine: false });
  }
  if (next) {
    const entry = counts.get(next) ?? { emoji: next, count: 0, mine: false };
    counts.set(next, { emoji: next, count: entry.count + 1, mine: true });
  }
  return REACTION_EMOJIS.flatMap((e) => (counts.has(e) ? [counts.get(e)!] : []));
}
