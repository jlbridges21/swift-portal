/**
 * Founder alerts: sequences O1 (new signup) and O2 (new paying customer) email the founder, not the
 * business. The engine swaps the subject's context for founderAlertContext() before rendering, so the
 * email goes to LIFECYCLE_OWNER_ALERT_EMAIL (default jackson@shootportal.app) with the signup and
 * billing facts filled in, and skips preferences, send caps and suppression.
 *
 * Facts come from the same tables the billing webhook writes:
 * - signup path: business_billing_journey.signup_path ("trial" / "subscribe"), else trial_ends_at.
 * - interval and recurring price: business_billing_journey.subscription_interval and
 *   subscription_amount_cents (the Stripe price's unit amount, before any coupon).
 * - first charge: the earliest billing_conversion_events subscription_payment_succeeded
 *   (properties.amount_cents), else the earliest platform_subscription_payments row.
 * - how they converted: immediate_subscription_activated (paid at signup) or
 *   trial_converted_to_paid (properties.timing), else worked out from the trial dates.
 */
import { createServiceClient } from "@/lib/supabase/server";
import { formatLongDate, formatMoney, type LifecycleContext } from "@/lib/lifecycle/context";
import type { LifecycleVariable } from "@/lib/lifecycle/types";
import { DEFAULT_FOUNDER_ALERT_EMAIL } from "@/lib/lifecycle/sequences/founder-alerts";

const DAY_MS = 86_400_000;
const ALERT_TIME_ZONE = "America/Chicago";

/** Where founder alerts go. */
export function founderAlertRecipient(): string {
  const raw = process.env.LIFECYCLE_OWNER_ALERT_EMAIL?.trim() || DEFAULT_FOUNDER_ALERT_EMAIL;
  return raw.toLowerCase();
}

export type FounderAlertFacts = {
  businessName: string;
  ownerName: string | null;
  ownerEmail: string | null;
  createdAt: string | null;
  trialStartedAt: string | null;
  trialEndsAt: string | null;
  signupPath: "trial" | "subscribe" | null;
  partnerReferred: boolean;
  customerReferred: boolean;
  interval: "monthly" | "annual" | null;
  recurringCents: number | null;
  firstChargeCents: number | null;
  firstPaidAt: string | null;
  /** immediate_subscription_activated was recorded: subscribed at signup, no trial. */
  paidAtSignup: boolean;
  /** trial_converted_to_paid properties.timing: started_early / during_trial / scheduled_during_trial / after_expiry. */
  conversionTiming: string | null;
};

function ms(iso: string | null | undefined): number {
  return iso ? new Date(iso).getTime() : NaN;
}

/** "December 6, 2026 at 2:14 PM CT". */
function dateTimeCt(iso: string | null): string {
  const t = ms(iso);
  if (!Number.isFinite(t)) return "";
  const date = formatLongDate(iso, ALERT_TIME_ZONE);
  const time = new Intl.DateTimeFormat("en-US", { timeZone: ALERT_TIME_ZONE, hour: "numeric", minute: "2-digit" }).format(new Date(t));
  return `${date} at ${time} CT`;
}

function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/** The alert variables. Pure, so the copy can be checked without a database. Never empty strings. */
export function founderAlertVars(f: FounderAlertFacts): Partial<Record<LifecycleVariable, string>> {
  const path: "trial" | "subscribe" = f.signupPath ?? (f.trialEndsAt ? "trial" : "subscribe");
  const trialStart = ms(f.trialStartedAt ?? f.createdAt);
  const trialEnd = ms(f.trialEndsAt);
  const trialDays = Number.isFinite(trialStart) && Number.isFinite(trialEnd) ? Math.max(1, Math.round((trialEnd - trialStart) / DAY_MS)) : 14;

  const signupPath =
    path === "trial"
      ? `Started the ${trialDays}-day free trial${f.trialEndsAt ? ` (ends ${formatLongDate(f.trialEndsAt, ALERT_TIME_ZONE)})` : ""}`
      : "Chose to pay now and skip the free trial";

  const referredBy = f.partnerReferred ? "A partner referral" : f.customerReferred ? "A customer referral" : "Direct signup";

  const billingInterval = f.interval === "annual" ? "Annual" : f.interval === "monthly" ? "Monthly" : "Plan not known yet";

  let recurringPrice = "Not known yet (check Stripe)";
  if (f.recurringCents != null && f.recurringCents > 0) {
    if (f.interval === "annual") recurringPrice = `${formatMoney(f.recurringCents)} a year (${formatMoney(Math.round(f.recurringCents / 12))} a month)`;
    else if (f.interval === "monthly") recurringPrice = `${formatMoney(f.recurringCents)} a month`;
    else recurringPrice = formatMoney(f.recurringCents);
  }

  let firstCharge = "Not recorded yet";
  if (f.firstChargeCents != null && f.firstChargeCents > 0) {
    const when = f.firstPaidAt ? ` on ${formatLongDate(f.firstPaidAt, ALERT_TIME_ZONE)}` : "";
    const discounted = f.recurringCents != null && f.firstChargeCents < f.recurringCents ? " (a discount or offer was applied)" : "";
    firstCharge = `${formatMoney(f.firstChargeCents)}${when}${discounted}`;
  }

  let conversionPath: string;
  const paid = ms(f.firstPaidAt);
  const trialDay = Number.isFinite(paid) && Number.isFinite(trialStart) ? Math.max(1, Math.floor((paid - trialStart) / DAY_MS) + 1) : null;
  if (f.paidAtSignup || path === "subscribe" || !f.trialEndsAt) {
    conversionPath = "Paid right away at signup, no free trial";
  } else if (f.conversionTiming === "after_expiry" || (Number.isFinite(paid) && paid > trialEnd + DAY_MS)) {
    const after = Number.isFinite(paid) ? Math.max(1, Math.floor((paid - trialEnd) / DAY_MS)) : null;
    conversionPath = after ? `Came back and paid ${plural(after, "day")} after the trial ended` : "Came back and paid after the trial ended";
  } else if (f.conversionTiming === "started_early") {
    conversionPath = trialDay ? `Converted from the free trial early, on day ${trialDay}` : "Converted from the free trial early";
  } else {
    conversionPath = trialDay ? `Converted from the free trial on day ${trialDay}` : "Converted from the free trial";
  }

  const accountEmail = f.ownerEmail || "No owner email on file";
  return {
    businessName: f.businessName || f.ownerEmail || "A new business",
    accountName: f.ownerName || f.ownerEmail || "Unknown owner",
    accountEmail,
    signupDate: dateTimeCt(f.createdAt) || "Unknown",
    signupPath,
    referredBy,
    billingInterval,
    recurringPrice,
    firstCharge,
    conversionPath,
  };
}

async function rows<T>(build: () => PromiseLike<{ data: unknown; error: unknown }>): Promise<T[]> {
  try {
    const { data, error } = await build();
    return !error && Array.isArray(data) ? (data as T[]) : [];
  } catch {
    return [];
  }
}

/** Reads the facts for one business. Best effort: anything missing reads as unknown. */
export async function loadFounderAlertFacts(ctx: LifecycleContext): Promise<FounderAlertFacts> {
  const db = await createServiceClient();
  const id = ctx.subjectId;
  const [biz, journeyRows, events, subPayments, referrals] = await Promise.all([
    rows<{ owner_user_id: string | null; created_at: string | null; trial_ends_at: string | null }>(() =>
      db.from("businesses").select("owner_user_id, created_at, trial_ends_at").eq("id", id).limit(1)
    ),
    rows<{ signup_path: string | null; trial_started_at: string | null; subscription_interval: string | null; subscription_amount_cents: number | null }>(() =>
      db.from("business_billing_journey").select("signup_path, trial_started_at, subscription_interval, subscription_amount_cents").eq("business_id", id).limit(1)
    ),
    rows<{ event_type: string; occurred_at: string; properties: Record<string, unknown> | null }>(() =>
      db
        .from("billing_conversion_events")
        .select("event_type, occurred_at, properties")
        .eq("business_id", id)
        .in("event_type", ["subscription_payment_succeeded", "trial_converted_to_paid", "immediate_subscription_activated"])
        .order("occurred_at", { ascending: true })
        .limit(20)
    ),
    rows<{ amount_paid_cents: number | null; paid_at: string | null }>(() =>
      db.from("platform_subscription_payments").select("amount_paid_cents, paid_at").eq("business_id", id).gt("amount_paid_cents", 0).order("paid_at", { ascending: true }).limit(1)
    ),
    rows<{ referred_business_id: string }>(() => db.from("referral_rewards").select("referred_business_id").eq("referred_business_id", id).neq("status", "void").limit(1)),
  ]);

  const b = biz[0] ?? null;
  let ownerName: string | null = null;
  let ownerEmail: string | null = ctx.recipients[0] ?? null;
  if (b?.owner_user_id) {
    const owner = await rows<{ full_name: string | null; email: string | null }>(() => db.from("profiles").select("full_name, email").eq("id", b.owner_user_id!).limit(1));
    ownerName = owner[0]?.full_name?.trim() || null;
    ownerEmail = owner[0]?.email?.trim().toLowerCase() || ownerEmail;
  }

  const j = journeyRows[0] ?? null;
  const firstPayment = events.find((e) => e.event_type === "subscription_payment_succeeded" && Number(e.properties?.amount_cents) > 0) ?? null;
  const converted = events.find((e) => e.event_type === "trial_converted_to_paid") ?? null;
  const interval =
    j?.subscription_interval === "annual" || j?.subscription_interval === "monthly"
      ? j.subscription_interval
      : firstPayment?.properties?.interval === "annual" || firstPayment?.properties?.interval === "monthly"
        ? (firstPayment.properties.interval as "monthly" | "annual")
        : ctx.meta?.interval ?? null;

  return {
    businessName: ctx.vars.businessName,
    ownerName,
    ownerEmail,
    createdAt: b?.created_at ?? ctx.meta?.createdAt ?? null,
    trialStartedAt: j?.trial_started_at ?? ctx.meta?.trialStartedAt ?? null,
    trialEndsAt: b?.trial_ends_at ?? ctx.dates.trialEndsAt ?? null,
    signupPath: j?.signup_path === "trial" || j?.signup_path === "subscribe" ? j.signup_path : null,
    partnerReferred: Boolean(ctx.meta?.partnerReferred),
    customerReferred: referrals.length > 0,
    interval,
    recurringCents: typeof j?.subscription_amount_cents === "number" ? j.subscription_amount_cents : null,
    firstChargeCents: firstPayment ? Number(firstPayment.properties?.amount_cents) : subPayments[0]?.amount_paid_cents ?? null,
    firstPaidAt: firstPayment?.occurred_at ?? subPayments[0]?.paid_at ?? ctx.dates.firstPaidAt ?? null,
    paidAtSignup: events.some((e) => e.event_type === "immediate_subscription_activated"),
    conversionTiming: typeof converted?.properties?.timing === "string" ? converted.properties.timing : null,
  };
}

/**
 * A copy of the subject's context for a founder alert: sent to the founder, with the alert
 * variables filled in. Never mutates `ctx` (the engine caches it for the subject's own emails).
 */
export async function founderAlertContext(ctx: LifecycleContext): Promise<LifecycleContext> {
  const facts = ctx.meta?.isSample ? sampleFounderAlertFacts(ctx) : await loadFounderAlertFacts(ctx).catch(() => sampleFallback(ctx));
  return {
    ...ctx,
    recipients: [founderAlertRecipient()],
    vars: { ...ctx.vars, ...founderAlertVars(facts) },
    meta: ctx.meta ? { ...ctx.meta, founderAlert: true } : ctx.meta,
  };
}

function sampleFallback(ctx: LifecycleContext): FounderAlertFacts {
  return {
    businessName: ctx.vars.businessName,
    ownerName: null,
    ownerEmail: ctx.recipients[0] ?? null,
    createdAt: ctx.meta?.createdAt ?? null,
    trialStartedAt: ctx.meta?.trialStartedAt ?? null,
    trialEndsAt: ctx.dates.trialEndsAt,
    signupPath: null,
    partnerReferred: Boolean(ctx.meta?.partnerReferred),
    customerReferred: false,
    interval: ctx.meta?.interval ?? null,
    recurringCents: null,
    firstChargeCents: null,
    firstPaidAt: ctx.dates.firstPaidAt,
    paidAtSignup: false,
    conversionTiming: null,
  };
}

/** Coastal Light Media, converting to monthly on day 9 with the intro discount (console previews). */
export function sampleFounderAlertFacts(ctx: LifecycleContext, now: Date = new Date()): FounderAlertFacts {
  const created = new Date(now.getTime() - 8 * DAY_MS - 3 * 3_600_000).toISOString();
  return {
    businessName: ctx.vars.businessName || "Coastal Light Media",
    ownerName: "Maya Torres",
    ownerEmail: ctx.recipients[0] ?? "maya@coastallightmedia.com",
    createdAt: created,
    trialStartedAt: created,
    trialEndsAt: new Date(new Date(created).getTime() + 14 * DAY_MS).toISOString(),
    signupPath: "trial",
    partnerReferred: false,
    customerReferred: false,
    interval: "monthly",
    recurringCents: 2900,
    firstChargeCents: 2400,
    firstPaidAt: now.toISOString(),
    paidAtSignup: false,
    conversionTiming: "during_trial",
  };
}
