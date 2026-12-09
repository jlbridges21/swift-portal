/**
 * Pure checks for message unsend + email hold + reactions (src/lib/message-unsend.ts).
 * No database, no network: safe to run anywhere.
 *
 *   npx tsx scripts/verify-message-unsend.ts
 */
import assert from "node:assert/strict";
import {
  UNSEND_CLOCK_GRACE_SECONDS,
  UNSEND_WINDOW_SECONDS,
  aggregateReactions,
  canUnsend,
  formatUnsendCountdown,
  heldEmailAction,
  isMissingSchemaError,
  nextReaction,
  normalizeReactionEmoji,
  recipientReadUserIds,
  selectDueHeldEmails,
  toggleMyReaction,
  unsendBlockedCopy,
} from "../src/lib/message-unsend";

let passed = 0;
function check(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`ok  ${name}`);
}

const T0 = Date.parse("2026-12-08T15:00:00Z");
const sentAt = new Date(T0).toISOString();
const due = new Date(T0 + UNSEND_WINDOW_SECONDS * 1000).toISOString();
const held = { sender_user_id: "studio-1", created_at: sentAt, email_scheduled_at: due, email_sent_at: null, unsent_at: null };

check("window is 2 to 5 minutes", () => {
  assert.ok(UNSEND_WINDOW_SECONDS >= 120 && UNSEND_WINDOW_SECONDS <= 300);
  assert.equal(UNSEND_WINDOW_SECONDS, 180);
});

check("sender can unsend inside the window, with seconds left", () => {
  const d = canUnsend(held, "studio-1", false, T0 + 19_000);
  assert.deepEqual(d, { ok: true, secondsLeft: UNSEND_WINDOW_SECONDS - 19 });
  assert.equal(formatUnsendCountdown(161), "2:41");
  assert.equal(formatUnsendCountdown(0), "0:00");
});

check("only the sender", () => {
  assert.deepEqual(canUnsend(held, "client-1", false, T0), { ok: false, reason: "not_sender" });
});

check("refused once emailed", () => {
  const emailed = { ...held, email_sent_at: new Date(T0 + 181_000).toISOString() };
  assert.deepEqual(canUnsend(emailed, "studio-1", false, T0 + 60_000), { ok: false, reason: "emailed" });
});

check("refused once read by the other side (read wins over emailed)", () => {
  assert.deepEqual(canUnsend(held, "studio-1", true, T0 + 5_000), { ok: false, reason: "read" });
  const emailed = { ...held, email_sent_at: sentAt };
  assert.deepEqual(canUnsend(emailed, "studio-1", true, T0 + 5_000), { ok: false, reason: "read" });
});

check("refused after the window plus grace even before the cron ran", () => {
  const justAfter = T0 + (UNSEND_WINDOW_SECONDS + 1) * 1000;
  assert.equal(canUnsend(held, "studio-1", false, justAfter).ok, true, "inside clock grace");
  const later = T0 + (UNSEND_WINDOW_SECONDS + UNSEND_CLOCK_GRACE_SECONDS) * 1000;
  assert.deepEqual(canUnsend(held, "studio-1", false, later), { ok: false, reason: "emailed" });
});

check("already unsent, legacy and not-held rows", () => {
  assert.deepEqual(canUnsend({ ...held, unsent_at: sentAt }, "studio-1", false, T0), { ok: false, reason: "unsent" });
  // Pre-v156 rows are backfilled email_sent_at = created_at.
  assert.deepEqual(canUnsend({ ...held, email_scheduled_at: null, email_sent_at: sentAt }, "studio-1", false, T0), { ok: false, reason: "emailed" });
  // Sent while the migration was missing (emailed immediately, nothing held).
  assert.deepEqual(canUnsend({ ...held, email_scheduled_at: null }, "studio-1", false, T0), { ok: false, reason: "unavailable" });
});

check("recipient-side reads: studio → client counts client users only", () => {
  const clientSide = new Set(["client-1", "client-2"]);
  const studioMsg = { sender_user_id: "studio-1", sender_role: "admin" };
  assert.deepEqual(recipientReadUserIds(studioMsg, ["studio-1", "studio-2"], clientSide), [], "teammate reads don't count");
  assert.deepEqual(recipientReadUserIds(studioMsg, ["studio-2", "client-2"], clientSide), ["client-2"]);
});

check("recipient-side reads: client → studio counts any studio user", () => {
  const clientSide = new Set(["client-1", "client-2"]);
  const clientMsg = { sender_user_id: "client-1", sender_role: "client" };
  assert.deepEqual(recipientReadUserIds(clientMsg, ["client-1", "client-2"], clientSide), [], "own + co-client reads don't count");
  assert.deepEqual(recipientReadUserIds(clientMsg, ["studio-9"], clientSide), ["studio-9"]);
});

check("cron action per row", () => {
  assert.equal(heldEmailAction(held, false, T0 + 60_000), "wait");
  assert.equal(heldEmailAction(held, false, T0 + UNSEND_WINDOW_SECONDS * 1000), "send");
  assert.equal(heldEmailAction(held, true, T0 + UNSEND_WINDOW_SECONDS * 1000), "skip_read");
  assert.equal(heldEmailAction({ ...held, unsent_at: sentAt }, false, T0 + 999_000), "ignore");
  assert.equal(heldEmailAction({ ...held, email_sent_at: sentAt }, false, T0 + 999_000), "ignore");
  assert.equal(heldEmailAction({ ...held, email_scheduled_at: null }, false, T0 + 999_000), "ignore", "skipped-as-read rows stay skipped");
});

check("due selection: held, past due, not sent, not unsent, oldest first, limited", () => {
  const rows = [
    { id: "late", ...held, email_scheduled_at: new Date(T0 + 200_000).toISOString() },
    { id: "a", ...held, email_scheduled_at: new Date(T0 - 2_000).toISOString() },
    { id: "b", ...held, email_scheduled_at: new Date(T0 - 9_000).toISOString() },
    { id: "unsent", ...held, email_scheduled_at: new Date(T0 - 9_000).toISOString(), unsent_at: sentAt },
    { id: "sent", ...held, email_scheduled_at: new Date(T0 - 9_000).toISOString(), email_sent_at: sentAt },
    { id: "skipped", ...held, email_scheduled_at: null },
  ];
  assert.deepEqual(selectDueHeldEmails(rows, T0, 10).map((r) => r.id), ["b", "a"]);
  assert.deepEqual(selectDueHeldEmails(rows, T0, 1).map((r) => r.id), ["b"]);
});

check("emoji normalization", () => {
  assert.equal(normalizeReactionEmoji("❤"), "❤️");
  assert.equal(normalizeReactionEmoji("❤️"), "❤️");
  assert.equal(normalizeReactionEmoji(" 👍 "), "👍");
  assert.equal(normalizeReactionEmoji("🔥"), null);
  assert.equal(normalizeReactionEmoji(42), null);
});

check("same emoji again removes, another replaces", () => {
  assert.equal(nextReaction(null, "👍"), "👍");
  assert.equal(nextReaction("👍", "👍"), null);
  assert.equal(nextReaction("❤", "❤️"), null);
  assert.equal(nextReaction("👍", "😂"), "😂");
});

check("aggregate reactions per message in bar order", () => {
  const map = aggregateReactions(
    [
      { message_id: "m1", user_id: "u1", emoji: "😂" },
      { message_id: "m1", user_id: "u2", emoji: "❤️" },
      { message_id: "m1", user_id: "me", emoji: "❤️" },
      { message_id: "m2", user_id: "u1", emoji: "nope" },
    ],
    "me"
  );
  assert.deepEqual(map.get("m1"), [
    { emoji: "❤️", count: 2, mine: true },
    { emoji: "😂", count: 1, mine: false },
  ]);
  assert.equal(map.get("m2"), undefined, "unknown emoji ignored");
});

check("optimistic toggle matches server rules", () => {
  const start = [
    { emoji: "❤️", count: 2, mine: true },
    { emoji: "😂", count: 1, mine: false },
  ];
  assert.deepEqual(toggleMyReaction(start, "❤️"), [
    { emoji: "❤️", count: 1, mine: false },
    { emoji: "😂", count: 1, mine: false },
  ]);
  assert.deepEqual(toggleMyReaction(start, "😂"), [
    { emoji: "❤️", count: 1, mine: false },
    { emoji: "😂", count: 2, mine: true },
  ]);
  assert.deepEqual(toggleMyReaction([], "👍"), [{ emoji: "👍", count: 1, mine: true }]);
});

check("missing-migration detection", () => {
  assert.ok(isMissingSchemaError({ code: "42703", message: "column client_messages.unsent_at does not exist" }));
  assert.ok(isMissingSchemaError({ code: "PGRST204", message: "Could not find the 'email_scheduled_at' column" }));
  assert.ok(isMissingSchemaError({ code: "PGRST205", message: "Could not find the table 'public.client_message_reactions'" }));
  assert.ok(!isMissingSchemaError({ code: "23505", message: "duplicate key" }));
  assert.ok(!isMissingSchemaError(null));
});

check("copy has no em dashes", () => {
  for (const text of [unsendBlockedCopy("read"), unsendBlockedCopy("emailed")]) assert.ok(!text.includes("—"), text);
  assert.equal(unsendBlockedCopy("read"), "Read, can't unsend");
  assert.equal(unsendBlockedCopy("emailed"), "Already emailed, can't unsend");
});

console.log(`\n${passed} checks passed`);
