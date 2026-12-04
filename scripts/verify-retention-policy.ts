/**
 * Unit tests for the 90-day data retention policy: eligibility, the access-end clock, the
 * deletion-date math, purge gates, sync row changes and the purge table lists. Pure: no database.
 * Run: npx tsx scripts/verify-retention-policy.ts
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  assessRetention,
  computeDeletionDueAt,
  daysUntil,
  hardPurgeRefusal,
  nextRetentionRow,
  projectedAccessEnd,
  purgeBlockers,
  resolveAccessEnd,
  retentionCycleKey,
  type RetentionBusiness,
  type RetentionRow,
} from "../src/lib/retention/policy";
import { PURGE_DELETE_SET, PURGE_DELETE_TABLES, PURGE_KEEP_SET, PURGE_STORAGE } from "../src/lib/retention/tables";

let passed = 0;
function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(`FAIL: ${msg}`);
  passed += 1;
}
function eq<T>(a: T, b: T, msg: string) {
  assert(a === b, `${msg} (got ${String(a)}, expected ${String(b)})`);
}

const DAY = 86_400_000;
const NOW = new Date("2026-12-04T18:00:00Z");
const at = (days: number) => new Date(NOW.getTime() + days * DAY).toISOString();

function biz(over: Partial<RetentionBusiness>): RetentionBusiness {
  return { id: "b1", status: "active", deleted_at: null, is_protected: false, lifecycle_emails_suppressed: false, subscription_status: "trialing", trial_ends_at: at(5), ...over };
}
function row(over: Partial<RetentionRow>): RetentionRow {
  return {
    business_id: "b1",
    reason: null,
    access_ended_at: null,
    deletion_due_at: null,
    first_notice_at: null,
    final_notice_at: null,
    exempt: false,
    exempt_note: null,
    purged_at: null,
    purge_summary: {},
    updated_at: null,
    ...over,
  };
}

// ── Who has access (never eligible) ──
eq(resolveAccessEnd(biz({}), {}, null, NOW), null, "running trial has access");
eq(resolveAccessEnd(biz({ subscription_status: "active" }), {}, null, NOW), null, "paying has access");
eq(resolveAccessEnd(biz({ subscription_status: "past_due" }), {}, null, NOW), null, "past_due still has access (clock not started)");
eq(resolveAccessEnd(biz({ subscription_status: "comped", comped_until: null }), {}, null, NOW), null, "permanent comp has access");
eq(
  resolveAccessEnd(biz({ subscription_status: "canceled", subscription_cancel_at_period_end: true, subscription_current_period_end: at(3) }), {}, null, NOW),
  null,
  "canceled at period end, period still open: access"
);
eq(assessRetention(biz({ subscription_status: "active" }), {}, null, NOW).status, "none", "paying assessed none");

// ── The clock ──
{
  const e = resolveAccessEnd(biz({ trial_ends_at: at(-10) }), {}, null, NOW)!;
  eq(e.reason, "trial_expired", "trial ended unpaid reason");
  eq(e.accessEndedAt, at(-10), "trial clock = trial_ends_at");
  assert(e.exact, "trial end is exact");
}
{
  const e = resolveAccessEnd(biz({ subscription_status: "trial_expired", trial_ends_at: at(-40) }), {}, null, NOW)!;
  eq(e.accessEndedAt, at(-40), "trial_expired status uses trial_ends_at");
}
{
  const e = resolveAccessEnd(biz({ subscription_status: "canceled", subscription_cancel_at_period_end: true, subscription_current_period_end: at(-2) }), { cancelAt: at(-20) }, null, NOW)!;
  eq(e.reason, "canceled", "voluntary cancel reason");
  eq(e.accessEndedAt, at(-2), "cancel at period end: clock = period end");
}
{
  // Stripe cancels on day 15 of failed payments; period end is still in the future.
  const e = resolveAccessEnd(
    biz({ subscription_status: "canceled", subscription_cancel_at_period_end: false, subscription_current_period_end: at(16) }),
    { cancelAt: at(-1), lastFailedAt: at(-15) },
    null,
    NOW
  )!;
  eq(e.reason, "unpaid", "cancel after failed payments = unpaid");
  eq(e.accessEndedAt, at(-1), "unpaid clock = cancel date");
}
{
  const e = resolveAccessEnd(biz({ subscription_status: "canceled", subscription_current_period_end: at(-5) }), { lastFailedAt: at(-200) }, null, NOW)!;
  eq(e.reason, "canceled", "old failure doesn't make it unpaid");
  eq(e.accessEndedAt, at(-5), "immediate cancel without event: period end if past");
}
{
  // No known date: first seen = now, then the stored date wins (no drift).
  const b = biz({ subscription_status: "canceled", subscription_current_period_end: at(10) });
  const first = resolveAccessEnd(b, {}, null, NOW)!;
  assert(!first.exact && first.accessEndedAt === NOW.toISOString(), "fallback is now and inexact");
  const later = resolveAccessEnd(b, {}, row({ access_ended_at: at(-3), reason: "canceled" }), new Date(NOW.getTime() + DAY))!;
  eq(later.accessEndedAt, at(-3), "fallback reuses the stored date");
}

// ── Deletion date math ──
eq(computeDeletionDueAt(at(-10), null), at(80), "access + 90 days");
eq(computeDeletionDueAt(at(-100), at(-5)), at(25), "first notice + 30 wins when later");
eq(computeDeletionDueAt(at(-10), at(-5)), at(80), "access + 90 wins when later");
eq(computeDeletionDueAt(at(-100), null, NOW.toISOString()), at(30), "assumed notice today => 30 days from now");
eq(computeDeletionDueAt(null, null), null, "no access end, no date");
eq(daysUntil(at(30), NOW), 30, "days until");
eq(daysUntil(at(-3), NOW), 0, "days until never negative");
eq(daysUntil(new Date(NOW.getTime() + 1.2 * DAY).toISOString(), NOW), 2, "partial day rounds up");
eq(retentionCycleKey("2026-12-04T23:59:00Z"), "2026-12-04", "cycle key is the UTC date");

// ── Projected dates (copy before the lock) ──
eq(projectedAccessEnd(biz({ trial_ends_at: at(3) }), {}, NOW), at(3), "running trial projects its end");
eq(projectedAccessEnd(biz({ subscription_status: "past_due" }), { lastFailedAt: at(-2) }, NOW), at(13), "past_due projects failure + 15 days");
eq(projectedAccessEnd(biz({ subscription_status: "active" }), {}, NOW), null, "paying, not canceling: none");
eq(projectedAccessEnd(biz({ subscription_status: "active", subscription_cancel_at_period_end: true, subscription_current_period_end: at(9) }), {}, NOW), at(9), "pending cancel projects period end");

// ── Assessment and exclusions ──
const expired = biz({ trial_ends_at: at(-100) });
{
  const a = assessRetention(expired, {}, null, NOW);
  eq(a.status, "due", "expired 100 days, no notice: due (provisional date passed)");
  eq(a.deletionDueAt, at(-10), "provisional date = access + 90");
}
eq(assessRetention(biz({ trial_ends_at: at(-10) }), {}, null, NOW).status, "counting_down", "expired 10 days: counting down");
eq(assessRetention(biz({ trial_ends_at: at(-10) }), {}, null, NOW).daysLeft, 80, "80 days left");
eq(assessRetention({ ...expired, is_protected: true }, {}, null, NOW).status, "excluded", "protected excluded");
eq(assessRetention({ ...expired, lifecycle_emails_suppressed: true }, {}, null, NOW).status, "excluded", "suppressed test account excluded");
eq(assessRetention({ ...expired, status: "suspended" }, {}, null, NOW).status, "excluded", "suspended excluded");
eq(assessRetention(biz({ subscription_status: "comped", comped_until: at(-30) }), {}, null, NOW).status, "excluded", "expired comp still excluded");
eq(assessRetention(expired, {}, row({ exempt: true }), NOW).status, "exempt", "exempt");
eq(
  assessRetention(expired, {}, row({ access_ended_at: at(-100), purged_at: at(-1) }), NOW).status,
  "purged",
  "purged this cycle"
);
eq(
  assessRetention(expired, {}, row({ access_ended_at: at(-400), purged_at: at(-300) }), NOW).status,
  "due",
  "a purge from an older cycle doesn't count"
);
{
  const a = assessRetention(expired, {}, row({ access_ended_at: at(-100), first_notice_at: at(-5) }), NOW);
  eq(a.deletionDueAt, at(25), "first notice 5 days ago pushes deletion to +25");
  eq(a.status, "counting_down", "not due until 30 days after first notice");
}

// ── Purge gates ──
{
  const r = row({ access_ended_at: at(-100), first_notice_at: at(-40), final_notice_at: at(-1) });
  const a = assessRetention(expired, {}, r, NOW);
  eq(a.status, "due", "due after notices");
  eq(purgeBlockers(a, r, true, NOW).length, 0, "policy on + due + 30 days + final notice: purge");
  assert(purgeBlockers(a, r, false, NOW).some((x) => x.includes("off")), "policy off blocks");
  const noFinal = row({ access_ended_at: at(-100), first_notice_at: at(-40) });
  assert(purgeBlockers(assessRetention(expired, {}, noFinal, NOW), noFinal, true, NOW).some((x) => x.includes("final notice")), "no final notice blocks");
  const noNotice = row({ access_ended_at: at(-100) });
  assert(purgeBlockers(assessRetention(expired, {}, noNotice, NOW), noNotice, true, NOW).some((x) => x.includes("No deletion notice")), "no notice blocks");
  const stale = row({ access_ended_at: at(-100), first_notice_at: at(-200), final_notice_at: at(-150) });
  const sa = assessRetention(expired, {}, stale, NOW);
  assert(purgeBlockers(sa, stale, true, NOW).length >= 2, "notices from an earlier cycle don't count");
}
eq(hardPurgeRefusal(biz({ subscription_status: "active" }), null, NOW) !== null, true, "never purge a paying business, even with override");
eq(hardPurgeRefusal({ ...expired, is_protected: true }, null, NOW) !== null, true, "never purge protected");
eq(hardPurgeRefusal(expired, row({ exempt: true }), NOW) !== null, true, "never purge exempt");
eq(hardPurgeRefusal({ ...expired, deleted_at: at(-1) }, null, NOW) !== null, true, "never purge deleted");
eq(hardPurgeRefusal(expired, null, NOW), null, "locked, unprotected business may be overridden");

// ── Sync row changes ──
{
  const a = assessRetention(biz({ trial_ends_at: at(-10) }), {}, null, NOW);
  const p = nextRetentionRow(null, a)!;
  eq(p.access_ended_at, at(-10), "new row starts the clock");
  eq(p.deletion_due_at, at(80), "new row due date");
  eq(nextRetentionRow(row({ access_ended_at: at(-10), reason: "trial_expired", deletion_due_at: at(80) }), a), null, "no change when in sync");
}
{
  // Regained access: clock cleared.
  const r = row({ access_ended_at: at(-30), reason: "trial_expired", first_notice_at: at(-1), deletion_due_at: at(60) });
  const p = nextRetentionRow(r, assessRetention(biz({ subscription_status: "active" }), {}, r, NOW))!;
  assert(p && p.access_ended_at === null && p.first_notice_at === null && p.purged_at === null, "paying again clears the clock");
}
{
  // New access end: new cycle, notices reset.
  const r = row({ access_ended_at: at(-300), reason: "trial_expired", first_notice_at: at(-280), final_notice_at: at(-215) });
  const a = assessRetention(biz({ subscription_status: "canceled", subscription_cancel_at_period_end: true, subscription_current_period_end: at(-3) }), {}, r, NOW);
  const p = nextRetentionRow(r, a)!;
  eq(p.access_ended_at, at(-3), "new cycle date");
  eq(p.first_notice_at, null, "new cycle resets first notice");
  eq(p.final_notice_at, null, "new cycle resets final notice");
}
{
  // Row created by the first notice before the sync: keeps the notice.
  const r = row({ first_notice_at: at(-1) });
  const p = nextRetentionRow(r, assessRetention(biz({ trial_ends_at: at(-10) }), {}, r, NOW))!;
  eq(p.access_ended_at, at(-10), "fills the clock in");
  assert(!("first_notice_at" in p), "keeps the notice already sent");
}

// ── Table lists ──
const onboard = readFileSync(join(__dirname, "../src/lib/platform-onboard.ts"), "utf8");
const m = /export const BUSINESS_TABLE_DELETE_ORDER = \[([\s\S]*?)\];/.exec(onboard);
assert(m, "found BUSINESS_TABLE_DELETE_ORDER");
const hardDeleteTables = [...m![1].matchAll(/"([a-z0-9_]+)"/g)].map((x) => x[1]);
for (const t of hardDeleteTables) assert(PURGE_DELETE_SET.has(t) || PURGE_KEEP_SET.has(t), `${t} (in hardDeleteBusiness) is classified keep or delete`);
for (const t of PURGE_DELETE_SET) assert(!PURGE_KEEP_SET.has(t), `${t} is not on both lists`);
eq(PURGE_DELETE_SET.size, PURGE_DELETE_TABLES.length, "no duplicate delete tables");
for (const keep of ["businesses", "profiles", "business_settings", "platform_subscription_payments", "partner_commissions", "platform_audit_log", "lifecycle_step_events", "platform_email_sends"]) {
  assert(PURGE_KEEP_SET.has(keep), `${keep} is kept`);
}
for (const del of ["clients", "projects", "media_assets", "leads"]) assert(PURGE_DELETE_SET.has(del), `${del} is deleted`);
const order = PURGE_DELETE_TABLES.map((t) => t.table);
assert(order.indexOf("video_review_versions") < order.indexOf("media_assets"), "video_review_versions (RESTRICT) before media_assets");
assert(order.indexOf("media_assets") < order.indexOf("projects"), "media before projects");
assert(order.indexOf("projects") < order.indexOf("clients"), "projects before clients");
eq(PURGE_STORAGE.find((s) => s.bucket === "business-logos")?.action, "keep", "logos bucket kept");
eq(PURGE_STORAGE.find((s) => s.bucket === "project-media")?.action, "wipe", "media bucket wiped");

console.log(`verify-retention-policy: ${passed} checks passed`);
