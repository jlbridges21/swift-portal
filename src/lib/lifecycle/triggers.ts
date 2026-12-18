/**
 * Who matches each sequence trigger right now, and when their trigger happened.
 *
 * The engine loads one TriggerSnapshot per run (a handful of bulk reads over active businesses
 * and partners) and asks each active sequence's trigger for candidates. `triggeredAt` is compared
 * with the sequence's activated_at: only subjects whose trigger happened after a sequence was
 * switched on enter automatically; older ones are offered as "Enroll existing".
 *
 * What each trigger reads:
 * - trial_started: businesses.subscription_status trialing + trial_ends_at, not comped, not paying.
 *   At: business_billing_journey.trial_started_at, else businesses.created_at.
 * - trial_activated: a trial_started business whose first delivery happened (email_events delivery
 *   send, else a delivered project) or that reached day 5 of its trial. At: the earlier of the two.
 * - trial_expired: trial_ends_at in the past (status trialing or trial_expired), never paid.
 *   At: trial_ends_at.
 * - dormant: trial_expired 90+ days ago, never paid, primary address not unsubscribed and tips on.
 *   At: trial_ends_at + 90 days.
 * - became_paying: first successful payment (billing_conversion_events, else
 *   platform_subscription_payments) and still active / past_due. At: that payment.
 * - paying_60_days: became_paying 60+ days ago. At: first payment + 60 days.
 * - payment_failed: status past_due. Cycle: date of the last subscription_payment_failed event
 *   (else period end). At: that event.
 * - card_expiring: needs the card's expiry from Stripe, which isn't read; never fires.
 * - subscription_canceled: cancel_at_period_end set, or status canceled. Cycle: period end date.
 *   At: billing journey updated_at (when the billing webhook last synced), else period end.
 * - low_usage: paying, and the latest admin sign-in (auth) and admin activity_logs entry are both
 *   21+ days old. Cycle: YYYY-MM. At: last activity + 21 days.
 * - business_signed_up: every active business (trial or "subscribe now"), not comped. At: created_at.
 * - partner_approved: partners status active with approved_at. At: approved_at.
 * - access_ended: the business has no access and is counting down to (or due for) the 90-day data
 *   purge (src/lib/retention/policy.ts): not exempt, protected, comped, suspended, suppressed or
 *   already purged. At: access_ended_at. Cycle: its UTC date. A fallback date (no source date
 *   known) only counts once the daily retention sync stored it, so the cycle key never drifts.
 *
 * Email-verification hold: a new self-serve signup whose owner hasn't clicked the confirmation
 * link (signup_email_verifications, v160) matches no business trigger, and referral notices about
 * it wait too, unless it has paid. Once confirmed it enters on the next run; at = its original
 * trigger time.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { getSubscriptionState } from "@/lib/subscription";
import { loadEmailPreferences } from "@/lib/lifecycle/store";
import type { LifecycleAudience, TriggerKey } from "@/lib/lifecycle/types";
import { DEFAULT_PRICE_SCHEDULE, isLockInWindow, type PriceSchedule } from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import { isHeld, loadHeldBusinessIds } from "@/lib/signup-email-verification";
import {
  assessRetention,
  loadRetentionBusinesses,
  loadRetentionFacts,
  loadRetentionRows,
  resolveAccessEnd,
  retentionCycleKey,
  type RetentionBusinessRow,
  type RetentionFacts,
  type RetentionRow,
} from "@/lib/retention/policy";

type RetentionInputs = { ready: boolean; businesses: Map<string, RetentionBusinessRow>; rows: Map<string, RetentionRow>; facts: Map<string, RetentionFacts> };
const retentionCache = new WeakMap<TriggerSnapshot, Promise<RetentionInputs>>();

/** Per-snapshot lazy loads for the growth triggers (one query each per engine run, only when a sequence uses it). */
const extraCache = new WeakMap<TriggerSnapshot, Map<string, Promise<unknown>>>();
function once<T>(snapshot: TriggerSnapshot, key: string, load: () => Promise<T>): Promise<T> {
  let m = extraCache.get(snapshot);
  if (!m) extraCache.set(snapshot, (m = new Map()));
  if (!m.has(key)) m.set(key, load());
  return m.get(key) as Promise<T>;
}

type ReferralRow = { referrer_business_id: string; referred_business_id: string; status: string; created_at: string; paid_at: string | null };

function referralRows(snapshot: TriggerSnapshot): Promise<Map<string, ReferralRow[]>> {
  return once(snapshot, "referrals", async () => {
    const db = await createServiceClient();
    const since = iso(snapshot.now.getTime() - 60 * DAY_MS);
    const rows = await safeRows<ReferralRow>(() =>
      db.from("referral_rewards").select("referrer_business_id, referred_business_id, status, created_at, paid_at").gte("created_at", iso(snapshot.now.getTime() - 400 * DAY_MS)).limit(5000)
    );
    const by = new Map<string, ReferralRow[]>();
    for (const r of rows) {
      if (r.status === "void") continue;
      if (r.created_at < since && (!r.paid_at || r.paid_at < since)) continue;
      by.set(r.referrer_business_id, [...(by.get(r.referrer_business_id) ?? []), r]);
    }
    return by;
  });
}

/** Latest NPS answer per business in the last 14 days (one-click answers are logged as "clicked" step events). */
function recentNpsAnswers(snapshot: TriggerSnapshot): Promise<Map<string, { score: number; at: string }>> {
  return once(snapshot, "nps", async () => {
    const db = await createServiceClient();
    const rows = await safeRows<{ subject_id: string; detail: Record<string, unknown> | null; created_at: string }>(() =>
      db
        .from("lifecycle_step_events")
        .select("subject_id, detail, created_at")
        .eq("kind", "clicked")
        .gte("created_at", iso(snapshot.now.getTime() - 14 * DAY_MS))
        .order("created_at", { ascending: false })
        .limit(5000)
    );
    const by = new Map<string, { score: number; at: string }>();
    for (const r of rows) {
      if (r.detail?.action !== "nps" || by.has(r.subject_id)) continue;
      const score = Number(r.detail.value);
      if (Number.isInteger(score) && score >= 0 && score <= 10) by.set(r.subject_id, { score, at: r.created_at });
    }
    return by;
  });
}

/** When the monthly update (U1) copy was saved this month, Central time; null when it hasn't been. */
function monthlyUpdateSavedAt(snapshot: TriggerSnapshot): Promise<string | null> {
  return once(snapshot, "monthly_update", async () => {
    const db = await createServiceClient();
    const rows = await safeRows<{ updated_at: string }>(() =>
      db.from("lifecycle_step_overrides").select("updated_at").eq("sequence_key", "monthly_update").eq("step_key", "u1_update").limit(1)
    );
    const at = rows[0]?.updated_at ?? null;
    return at && centralMonth(at) === centralMonth(snapshot.now.toISOString()) ? at : null;
  });
}

function centralMonth(isoString: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit" }).format(new Date(isoString));
}

/** Retention rows, cancel / failure facts and is_protected, loaded once per snapshot. */
function retentionInputs(snapshot: TriggerSnapshot): Promise<RetentionInputs> {
  let p = retentionCache.get(snapshot);
  if (!p) {
    p = (async () => {
      const [{ ready, rows }, facts, businesses] = await Promise.all([loadRetentionRows(), loadRetentionFacts(), loadRetentionBusinesses()]);
      return { ready, rows, facts, businesses: new Map(businesses.map((b) => [b.id, b])) };
    })();
    retentionCache.set(snapshot, p);
  }
  return p;
}

const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const DELIVERY_EMAIL_TYPES = ["deliverables_uploaded", "project_delivery"];
const FIRST_PAID_EVENTS = ["subscription_payment_succeeded", "trial_converted_to_paid", "immediate_subscription_activated"];

export type TriggerCandidate = {
  subjectType: LifecycleAudience;
  subjectId: string;
  cycleKey: string;
  triggeredAt: string;
};

export type SnapshotBusiness = {
  id: string;
  name: string | null;
  status: string | null;
  deleted_at: string | null;
  subscription_status: string | null;
  trial_ends_at: string | null;
  comped_until: string | null;
  comped_reason: string | null;
  subscription_current_period_end: string | null;
  subscription_cancel_at_period_end: boolean | null;
  billing_email: string | null;
  lifecycle_emails_suppressed: boolean | null;
  owner_user_id?: string | null;
  created_at: string | null;
};

export type TriggerSnapshot = {
  now: Date;
  businesses: SnapshotBusiness[];
  journey: Map<
    string,
    { trial_started_at: string | null; subscription_interval: string | null; updated_at: string | null; signup_path?: string | null; last_checkout_at?: string | null }
  >;
  firstPaidAt: Map<string, string>;
  lastFailedAt: Map<string, string>;
  /** Filled lazily: earliest delivery per business (null = none). */
  firstDelivery: Map<string, string | null>;
  partners: { id: string; status: string | null; approved_at: string | null; email: string | null }[];
  /** The price change schedule (its date is a super admin setting).  */
  priceSchedule: PriceSchedule;
  /**
   * New self-serve signups whose owner hasn't confirmed their email yet (signup_email_verifications,
   * v160), or "unknown" when that couldn't be read. Held businesses match no trigger, and nobody
   * gets a referral notice about them, until they confirm. Optional so test snapshots can omit it.
   */
  heldForVerification?: Set<string> | "unknown";
};

type Db = Awaited<ReturnType<typeof createServiceClient>>;

async function safeRows<T>(build: () => PromiseLike<{ data: unknown; error: unknown }>): Promise<T[]> {
  try {
    const { data, error } = await build();
    if (error || !Array.isArray(data)) return [];
    return data as T[];
  } catch {
    return [];
  }
}

const BUSINESS_COLUMNS =
  "id, name, status, deleted_at, subscription_status, trial_ends_at, comped_until, comped_reason, subscription_current_period_end, subscription_cancel_at_period_end, billing_email, lifecycle_emails_suppressed, owner_user_id, created_at";

export async function loadTriggerSnapshot(now: Date = new Date()): Promise<TriggerSnapshot> {
  const db = await createServiceClient();
  let businesses = await safeRows<SnapshotBusiness>(() =>
    db.from("businesses").select(BUSINESS_COLUMNS).eq("status", "active").is("deleted_at", null).limit(5000)
  );
  if (!businesses.length) {
    businesses = await safeRows<SnapshotBusiness>(() =>
      db.from("businesses").select(BUSINESS_COLUMNS.replace(", owner_user_id", "")).eq("status", "active").is("deleted_at", null).limit(5000)
    );
  }
  const [journeyRows, paidEvents, paidInvoices, failedEvents, partners] = await Promise.all([
    safeRows<{
      business_id: string;
      trial_started_at: string | null;
      subscription_interval: string | null;
      updated_at: string | null;
      signup_path: string | null;
      last_checkout_at: string | null;
    }>(() => db.from("business_billing_journey").select("business_id, trial_started_at, subscription_interval, updated_at, signup_path, last_checkout_at").limit(5000)),
    safeRows<{ business_id: string; occurred_at: string }>(() =>
      db.from("billing_conversion_events").select("business_id, occurred_at").in("event_type", FIRST_PAID_EVENTS).order("occurred_at", { ascending: true }).limit(20000)
    ),
    safeRows<{ business_id: string; paid_at: string }>(() =>
      db.from("platform_subscription_payments").select("business_id, paid_at").gt("amount_paid_cents", 0).order("paid_at", { ascending: true }).limit(20000)
    ),
    safeRows<{ business_id: string; occurred_at: string }>(() =>
      db.from("billing_conversion_events").select("business_id, occurred_at").eq("event_type", "subscription_payment_failed").order("occurred_at", { ascending: false }).limit(5000)
    ),
    safeRows<{ id: string; status: string | null; approved_at: string | null; email: string | null }>(() =>
      db.from("partners").select("id, status, approved_at, email").limit(5000)
    ),
  ]);

  const firstPaidAt = new Map<string, string>();
  for (const r of [...paidEvents.map((e) => ({ id: e.business_id, at: e.occurred_at })), ...paidInvoices.map((p) => ({ id: p.business_id, at: p.paid_at }))]) {
    if (!r.id || !r.at) continue;
    const prev = firstPaidAt.get(r.id);
    if (!prev || new Date(r.at).getTime() < new Date(prev).getTime()) firstPaidAt.set(r.id, r.at);
  }
  const lastFailedAt = new Map<string, string>();
  for (const e of failedEvents) if (e.business_id && !lastFailedAt.has(e.business_id)) lastFailedAt.set(e.business_id, e.occurred_at);

  return {
    now,
    businesses,
    journey: new Map(
      journeyRows.map((j) => [
        j.business_id,
        {
          trial_started_at: j.trial_started_at,
          subscription_interval: j.subscription_interval,
          updated_at: j.updated_at,
          signup_path: j.signup_path ?? null,
          last_checkout_at: j.last_checkout_at ?? null,
        },
      ])
    ),
    firstPaidAt,
    lastFailedAt,
    firstDelivery: new Map(),
    partners,
    priceSchedule: await loadPriceSchedule().catch(() => DEFAULT_PRICE_SCHEDULE),
    heldForVerification: await loadHeldBusinessIds(),
  };
}

/** Earliest delivery for a business (email_events delivery send, else a delivered project). Cached in the snapshot. */
export async function firstDeliveryFor(snapshot: TriggerSnapshot, businessId: string, db?: Db): Promise<string | null> {
  if (snapshot.firstDelivery.has(businessId)) return snapshot.firstDelivery.get(businessId) ?? null;
  const client = db ?? (await createServiceClient());
  const sent = await safeRows<{ occurred_at: string }>(() =>
    client.from("email_events").select("occurred_at").eq("business_id", businessId).eq("event_type", "sent").in("email_type", DELIVERY_EMAIL_TYPES).order("occurred_at", { ascending: true }).limit(1)
  );
  let at: string | null = sent[0]?.occurred_at ?? null;
  if (!at) {
    const delivered = await safeRows<{ delivery_date: string | null; updated_at: string | null }>(() =>
      client.from("projects").select("delivery_date, updated_at").eq("business_id", businessId).eq("status", "delivered").is("deleted_at", null).order("delivery_date", { ascending: true, nullsFirst: false }).limit(1)
    );
    const d = delivered[0];
    at = d?.delivery_date ? new Date(`${d.delivery_date}T12:00:00Z`).toISOString() : d?.updated_at ?? null;
  }
  snapshot.firstDelivery.set(businessId, at);
  return at;
}

function ms(iso: string | null | undefined): number {
  if (!iso) return NaN;
  return new Date(iso).getTime();
}

function iso(t: number): string {
  return new Date(t).toISOString();
}

function dateKey(isoString: string | null | undefined): string {
  if (!isoString) return "";
  const t = ms(isoString);
  return Number.isFinite(t) ? new Date(t).toISOString().slice(0, 10) : "";
}

/** Basic facts about a snapshot business. */
export function businessFacts(b: SnapshotBusiness, snapshot: TriggerSnapshot) {
  const now = snapshot.now;
  const sub = getSubscriptionState(b, now);
  const status = b.subscription_status ?? "";
  const firstPaid = snapshot.firstPaidAt.get(b.id) ?? null;
  const paying = !sub.isComped && (status === "active" || status === "past_due");
  const trialEnd = ms(b.trial_ends_at);
  const everPaid = Boolean(firstPaid) || paying;
  const trialStartedAt = snapshot.journey.get(b.id)?.trial_started_at ?? b.created_at ?? null;
  return { sub, status, firstPaid, paying, trialEnd, everPaid, trialStartedAt, comped: sub.isComped };
}

async function lastAdminActivity(db: Db, b: SnapshotBusiness): Promise<number> {
  const admins = await safeRows<{ id: string }>(() => db.from("profiles").select("id").eq("business_id", b.id).eq("role", "admin").limit(20));
  const ids = admins.map((a) => a.id);
  let latest = NaN;
  const bump = (t: number) => {
    if (Number.isFinite(t) && (!Number.isFinite(latest) || t > latest)) latest = t;
  };
  if (ids.length) {
    const logs = await safeRows<{ created_at: string }>(() =>
      db.from("activity_logs").select("created_at").eq("business_id", b.id).in("user_id", ids).order("created_at", { ascending: false }).limit(1)
    );
    bump(ms(logs[0]?.created_at));
    for (const id of ids.slice(0, 5)) {
      try {
        const { data } = await db.auth.admin.getUserById(id);
        bump(ms(data?.user?.last_sign_in_at ?? null));
      } catch {
        // ignore
      }
    }
  }
  return latest;
}

async function primaryEmailFor(db: Db, b: SnapshotBusiness): Promise<string | null> {
  const admins = await safeRows<{ id: string; email: string | null }>(() =>
    db.from("profiles").select("id, email").eq("business_id", b.id).eq("role", "admin").order("created_at", { ascending: true }).limit(20)
  );
  const owner = admins.find((a) => a.id === b.owner_user_id) ?? admins[0];
  const email = (owner?.email ?? b.billing_email ?? "").trim().toLowerCase();
  return email.includes("@") ? email : null;
}

/** Subjects that match `trigger` right now. Comped, suspended and deleted businesses never match. */
export async function findTriggerCandidates(
  trigger: TriggerKey,
  snapshot: TriggerSnapshot,
  opts?: { /** Lets the caller skip the slower checks for subjects already enrolled in this cycle. */ alreadyEnrolled?: (subjectId: string, cycleKey: string) => boolean }
): Promise<TriggerCandidate[]> {
  const enrolled = opts?.alreadyEnrolled ?? (() => false);
  const now = snapshot.now;
  const nowMs = now.getTime();
  const out: TriggerCandidate[] = [];
  const add = (subjectId: string, triggeredAt: number | string | null, cycleKey = "", subjectType: LifecycleAudience = "business") => {
    const at = typeof triggeredAt === "number" ? (Number.isFinite(triggeredAt) ? iso(triggeredAt) : iso(nowMs)) : triggeredAt ?? iso(nowMs);
    out.push({ subjectType, subjectId, cycleKey, triggeredAt: at });
  };

  if (trigger === "partner_approved") {
    for (const p of snapshot.partners) {
      if (p.status === "active" && p.approved_at) add(p.id, p.approved_at, "", "partner");
    }
    return out;
  }
  if (trigger === "partner_quarter") {
    // From day 200 (after the six monthly reports), once a quarter, a week into it.
    const qIndex = Math.floor(now.getUTCMonth() / 3);
    const qStart = Date.UTC(now.getUTCFullYear(), qIndex * 3, 1) + 7 * DAY_MS;
    if (nowMs < qStart) return out;
    for (const p of snapshot.partners) {
      if (p.status !== "active" || !p.approved_at) continue;
      if (ms(p.approved_at) + 200 * DAY_MS > nowMs) continue;
      add(p.id, qStart, `${now.getUTCFullYear()}-Q${qIndex + 1}`, "partner");
    }
    return out;
  }
  if (trigger === "card_expiring") {
    // One Stripe pass an hour a day (15:00 to 16:00 UTC); the cycle (card expiry month) keeps it to one email per card.
    if (now.getUTCHours() !== 15) return out;
    try {
      const { findCardsExpiringBeforeRenewal } = await import("@/lib/lifecycle/card-on-file");
      for (const c of await findCardsExpiringBeforeRenewal(now, 30)) {
        if (enrolled(c.businessId, `${c.expYear}-${String(c.expMonth).padStart(2, "0")}`)) continue;
        add(c.businessId, nowMs, `${c.expYear}-${String(c.expMonth).padStart(2, "0")}`);
      }
    } catch (err) {
      console.warn("[lifecycle] card expiry scan failed", err instanceof Error ? err.message : err);
    }
    return out;
  }

  let db: Db | null = null;
  const getDb = async () => (db ??= await createServiceClient());

  const held = snapshot.heldForVerification ?? new Set<string>();
  const createdAt = new Map(snapshot.businesses.map((x) => [x.id, x.created_at]));
  const isHeldId = (id: string) => isHeld(held, { id, created_at: createdAt.get(id) ?? null }, nowMs);

  for (const b of snapshot.businesses) {
    if (b.status !== "active" || b.deleted_at) continue;
    const f = businessFacts(b, snapshot);
    if (f.comped) continue;
    // Email not confirmed yet (new self-serve signup): no automated email, founder alert included.
    // Anyone who has paid is real, so a paying account is never held.
    if (!f.everPaid && isHeldId(b.id)) continue;

    switch (trigger) {
      case "business_signed_up": {
        if (b.created_at) add(b.id, b.created_at);
        break;
      }
      case "trial_started": {
        if (f.status === "trialing" && b.trial_ends_at && !f.paying && f.trialEnd > nowMs) add(b.id, f.trialStartedAt);
        break;
      }
      case "trial_activated": {
        if (f.status !== "trialing" || !b.trial_ends_at || f.paying || !(f.trialEnd > nowMs)) break;
        if (enrolled(b.id, "")) break;
        const day5 = ms(f.trialStartedAt) + 5 * DAY_MS;
        const delivered = await firstDeliveryFor(snapshot, b.id, await getDb());
        const deliveredMs = ms(delivered);
        if (Number.isFinite(deliveredMs) || (Number.isFinite(day5) && day5 <= nowMs)) {
          const at = Math.min(Number.isFinite(deliveredMs) ? deliveredMs : Infinity, Number.isFinite(day5) ? day5 : Infinity);
          add(b.id, Number.isFinite(at) ? at : nowMs);
        }
        break;
      }
      case "trial_expired": {
        if ((f.status === "trialing" || f.status === "trial_expired") && Number.isFinite(f.trialEnd) && f.trialEnd <= nowMs && !f.everPaid) {
          add(b.id, f.trialEnd);
        }
        break;
      }
      case "dormant": {
        if (f.status !== "trial_expired" && f.status !== "trialing") break;
        if (!Number.isFinite(f.trialEnd) || f.trialEnd + 90 * DAY_MS > nowMs || f.everPaid) break;
        if (b.lifecycle_emails_suppressed || enrolled(b.id, "")) break;
        const email = await primaryEmailFor(await getDb(), b);
        if (!email) break;
        const pref = (await loadEmailPreferences([email])).get(email);
        if (pref?.unsubscribed_at || pref?.tips === false) break;
        add(b.id, f.trialEnd + 90 * DAY_MS);
        break;
      }
      case "became_paying": {
        if (f.paying && f.firstPaid) add(b.id, f.firstPaid);
        break;
      }
      case "paying_60_days": {
        const t = ms(f.firstPaid);
        if (f.paying && Number.isFinite(t) && t + 60 * DAY_MS <= nowMs) add(b.id, t + 60 * DAY_MS);
        break;
      }
      case "payment_failed": {
        if (f.status !== "past_due") break;
        const failed = snapshot.lastFailedAt.get(b.id) ?? null;
        const cycle = dateKey(failed) || dateKey(b.subscription_current_period_end) || "open";
        add(b.id, failed ?? b.subscription_current_period_end ?? iso(nowMs), cycle);
        break;
      }
      case "subscription_canceled": {
        const pending = Boolean(b.subscription_cancel_at_period_end) && (f.status === "active" || f.status === "past_due");
        if (!pending && f.status !== "canceled") break;
        const cycle = dateKey(b.subscription_current_period_end) || "none";
        const at = pending ? snapshot.journey.get(b.id)?.updated_at ?? iso(nowMs) : b.subscription_current_period_end ?? iso(nowMs);
        add(b.id, at, cycle);
        break;
      }
      case "access_ended": {
        if (b.lifecycle_emails_suppressed) break;
        const r = await retentionInputs(snapshot);
        if (!r.ready) break;
        const rb = r.businesses.get(b.id);
        if (!rb) break;
        const row = r.rows.get(b.id) ?? null;
        const facts = r.facts.get(b.id) ?? {};
        const a = assessRetention(rb, facts, row, now);
        if ((a.status !== "counting_down" && a.status !== "due") || !a.accessEndedAt) break;
        const end = resolveAccessEnd(rb, facts, row, now);
        if (!end || (!end.exact && !row?.access_ended_at)) break;
        add(b.id, a.accessEndedAt, retentionCycleKey(a.accessEndedAt));
        break;
      }
      case "price_lock_in_window": {
        // Everyone who isn't paying yet, while the current price can still be locked in.
        const ps = snapshot.priceSchedule;
        if (!isLockInWindow(now, ps) || f.paying || b.lifecycle_emails_suppressed) break;
        if (f.status !== "trialing" && f.status !== "trial_expired" && f.status !== "canceled") break;
        const start = ms(ps.campaignStartsAt);
        const started = ms(f.trialStartedAt);
        add(b.id, Number.isFinite(started) && started > start ? started : start, ps.key);
        break;
      }
      case "checkout_abandoned": {
        // Started Stripe checkout (or signed up on the "subscribe now" path) 2 hours to 14 days ago, never paid.
        if (f.paying || f.everPaid || b.lifecycle_emails_suppressed) break;
        if (f.status === "active" || f.status === "past_due") break;
        const j = snapshot.journey.get(b.id);
        const started = ms(j?.last_checkout_at);
        const signedUp = j?.signup_path === "subscribe" && !b.trial_ends_at ? ms(b.created_at) : NaN;
        const at = Number.isFinite(started) ? started : signedUp;
        if (!Number.isFinite(at) || at > nowMs - 2 * HOUR_MS || at < nowMs - 14 * DAY_MS) break;
        add(b.id, at + 2 * HOUR_MS, dateKey(iso(at)));
        break;
      }
      case "annual_renewal_upcoming": {
        if (!f.paying || b.subscription_cancel_at_period_end) break;
        if (snapshot.journey.get(b.id)?.subscription_interval !== "annual") break;
        const end = ms(b.subscription_current_period_end);
        if (!Number.isFinite(end) || end <= nowMs || end - nowMs > 35 * DAY_MS) break;
        // Year one's renewal is covered by F (customer_growth).
        const fp = ms(f.firstPaid);
        if (!Number.isFinite(fp) || nowMs - fp < 400 * DAY_MS) break;
        add(b.id, end - 35 * DAY_MS, dateKey(b.subscription_current_period_end));
        break;
      }
      case "paying_anniversary": {
        if (!f.paying) break;
        const fp = ms(f.firstPaid);
        if (!Number.isFinite(fp)) break;
        const years = Math.floor((nowMs - fp) / (365 * DAY_MS));
        if (years < 1) break;
        const at = fp + years * 365 * DAY_MS;
        if (nowMs - at > 30 * DAY_MS) break;
        add(b.id, at, `year-${years}`);
        break;
      }
      case "nps_low": {
        const answer = (await recentNpsAnswers(snapshot)).get(b.id);
        if (!answer || answer.score > 8) break;
        add(b.id, answer.at, dateKey(answer.at));
        break;
      }
      case "referral_signed_up":
      case "referral_paid": {
        const since = nowMs - 30 * DAY_MS;
        for (const r of (await referralRows(snapshot)).get(b.id) ?? []) {
          if (trigger === "referral_signed_up" && ms(r.created_at) >= since && !isHeldId(r.referred_business_id)) add(b.id, r.created_at, r.referred_business_id);
          if (trigger === "referral_paid" && (r.status === "paid" || r.status === "applied") && ms(r.paid_at) >= since) add(b.id, r.paid_at, r.referred_business_id);
        }
        break;
      }
      case "monthly_update": {
        const savedAt = await monthlyUpdateSavedAt(snapshot);
        if (!savedAt || b.lifecycle_emails_suppressed) break;
        // Customers, live trials, and accounts that ended in the last year (marketing preferences still apply).
        const recentEnd = Number.isFinite(f.trialEnd) && f.trialEnd > nowMs - 365 * DAY_MS;
        if (!f.paying && f.status !== "trialing" && f.status !== "canceled" && !recentEnd) break;
        add(b.id, savedAt, centralMonth(savedAt));
        break;
      }
      case "low_usage": {
        if (!f.paying || enrolled(b.id, now.toISOString().slice(0, 7))) break;
        const last = await lastAdminActivity(await getDb(), b);
        if (!Number.isFinite(last) || last + 21 * DAY_MS > nowMs) break;
        add(b.id, last + 21 * DAY_MS, now.toISOString().slice(0, 7));
        break;
      }
      default:
        break;
    }
  }
  return out;
}
