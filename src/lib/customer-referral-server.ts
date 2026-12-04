/**
 * Customer referral program, server side (migration v150: businesses.referral_code,
 * businesses.referred_by_business_id, referral_rewards).
 *
 * Flow:
 *  1. Every business gets a referral_code lazily (ensureReferralCode) the first time a link is
 *     needed: the billing card, the "Delivered with ShootPortal" footer, or a lifecycle email.
 *  2. /r/<code>[?src=gallery] sets the signed sp_customer_ref cookie and lands on /signup.
 *  3. Signup (platform-onboard.ts) calls captureCustomerReferralAtSignup when no partner referral
 *     was attributed (partners win): referred_by_business_id + a referral_rewards row (signed_up)
 *     + milestone referred_signup.
 *  4. Checkout gives the referred business $25 off its first payment (resolveCustomerReferralDiscount).
 *  5. The billing webhook calls handleCustomerReferralPayment on the first paid invoice: the reward
 *     becomes paid, the referrer gets a Stripe customer balance credit equal to one month of their
 *     plan (idempotent by reward id), then applied.
 *
 * Everything is a silent no-op until v150 exists (missing column / table errors are swallowed).
 */

import type Stripe from "stripe";
import { createServiceClient } from "@/lib/supabase/server";
import { getStripe, getStripeMode } from "@/lib/stripe";
import { getPlatformApexOrigin } from "@/lib/portal-url";
import { recordMilestone } from "@/lib/lifecycle/milestones";
import {
  CUSTOMER_REF_COOKIE,
  CUSTOMER_REFERRAL_DISCOUNT_CENTS,
  customerRefCookieOptions,
  customerReferralCouponId,
  generateReferralCode,
  normalizeReferralCode,
  verifyCustomerRefCookie,
  type CustomerReferralSource,
} from "@/lib/customer-referral";
import type { BillingBusinessRow } from "@/lib/stripe-billing";

type DbError = { code?: string; message?: string } | null | undefined;

/** v150 not applied yet: missing table (42P01 / PGRST205) or column (42703 / PGRST204). */
export function isReferralSchemaMissing(error: DbError): boolean {
  const code = error?.code ?? "";
  return code === "42P01" || code === "PGRST205" || code === "42703" || code === "PGRST204";
}

function warn(where: string, err: unknown) {
  console.warn(`[customer-referral] ${where}`, err && typeof err === "object" && "message" in err ? (err as { message: string }).message : err);
}

// ---------------------------------------------------------------------------
// Codes and links
// ---------------------------------------------------------------------------

/** The business's code if it has one. null when none yet or v150 is missing. */
export async function getReferralCode(businessId: string): Promise<string | null> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db.from("businesses").select("referral_code").eq("id", businessId).maybeSingle();
    if (error) {
      if (!isReferralSchemaMissing(error)) warn("code read failed", error);
      return null;
    }
    return ((data as { referral_code?: string | null } | null)?.referral_code ?? null) || null;
  } catch (err) {
    warn("code read failed", err);
    return null;
  }
}

/** The business's code, creating one on first use. null when v150 is missing or on error. */
export async function ensureReferralCode(businessId: string): Promise<string | null> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("businesses")
      .select("slug, referral_code, deleted_at")
      .eq("id", businessId)
      .maybeSingle();
    if (error) {
      if (!isReferralSchemaMissing(error)) warn("code read failed", error);
      return null;
    }
    const row = data as { slug?: string | null; referral_code?: string | null; deleted_at?: string | null } | null;
    if (!row || row.deleted_at) return null;
    if (row.referral_code) return row.referral_code;

    for (let attempt = 0; attempt < 5; attempt += 1) {
      const code = generateReferralCode(row.slug);
      const { error: upErr } = await db
        .from("businesses")
        .update({ referral_code: code })
        .eq("id", businessId)
        .is("referral_code", null);
      if (!upErr) break;
      if (isReferralSchemaMissing(upErr)) return null;
      if (upErr.code !== "23505") {
        warn("code save failed", upErr);
        return null;
      }
      // 23505: another business already holds this code; try a new suffix.
    }
    // Re-read: a concurrent request may have won the race with its own code.
    const { data: after } = await db.from("businesses").select("referral_code").eq("id", businessId).maybeSingle();
    return ((after as { referral_code?: string | null } | null)?.referral_code ?? null) || null;
  } catch (err) {
    warn("ensure code failed", err);
    return null;
  }
}

export function referralUrlForCode(code: string, src?: CustomerReferralSource): string {
  const base = `${getPlatformApexOrigin()}/r/${encodeURIComponent(code)}`;
  return src === "gallery" ? `${base}?src=gallery` : base;
}

/** Link for the business's referral card / lifecycle emails. Creates the code on first use. */
export async function referralUrlForBusiness(businessId: string): Promise<string | null> {
  const code = await ensureReferralCode(businessId);
  return code ? referralUrlForCode(code) : null;
}

/**
 * "Delivered with ShootPortal" footer link for client-facing pages and emails, or null when the
 * business turned it off (settings.deliveredWith.enabled === false) or v150 is missing.
 */
export async function deliveredWithUrlForBusiness(
  businessId: string,
  settings?: { deliveredWith?: { enabled?: boolean } | null } | null
): Promise<string | null> {
  if (settings?.deliveredWith?.enabled === false) return null;
  const code = await ensureReferralCode(businessId);
  return code ? referralUrlForCode(code, "gallery") : null;
}

export type ReferrerBusiness = { id: string; name: string; slug: string; referral_code: string };

/** Live business that owns this code, or null. */
export async function lookupReferrerByCode(rawCode: string): Promise<ReferrerBusiness | null> {
  const code = normalizeReferralCode(rawCode);
  if (!code) return null;
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("businesses")
      .select("id, name, slug, referral_code, status, deleted_at")
      .eq("referral_code", code)
      .maybeSingle();
    if (error) {
      if (!isReferralSchemaMissing(error)) warn("code lookup failed", error);
      return null;
    }
    const row = data as (ReferrerBusiness & { status?: string | null; deleted_at?: string | null }) | null;
    if (!row || row.deleted_at || (row.status && row.status !== "active")) return null;
    return { id: row.id, name: row.name, slug: row.slug, referral_code: row.referral_code };
  } catch (err) {
    warn("code lookup failed", err);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Signup capture
// ---------------------------------------------------------------------------

async function clearCustomerRefCookieBestEffort() {
  try {
    const { cookies } = await import("next/headers");
    const jar = await cookies();
    jar.set(CUSTOMER_REF_COOKIE, "", { ...customerRefCookieOptions(0), maxAge: 0 });
  } catch {
    /* read-only cookie store */
  }
}

/** The signup email belongs to an admin of the referring business (no self-referral rewards). */
async function isSelfCustomerReferral(referrerId: string, signupEmail: string): Promise<boolean> {
  const email = signupEmail.trim().toLowerCase();
  if (!email) return false;
  try {
    const db = await createServiceClient();
    const [{ data: profiles }, { data: biz }] = await Promise.all([
      db.from("profiles").select("email").eq("business_id", referrerId).in("role", ["admin", "staff"]),
      db.from("businesses").select("billing_email").eq("id", referrerId).maybeSingle(),
    ]);
    const emails = new Set<string>();
    for (const p of (profiles ?? []) as { email?: string | null }[]) if (p.email) emails.add(p.email.trim().toLowerCase());
    const billing = (biz as { billing_email?: string | null } | null)?.billing_email;
    if (billing) emails.add(billing.trim().toLowerCase());
    return emails.has(email);
  } catch {
    // Unknown: treat as self-referral so we never pay a reward we can't justify.
    return true;
  }
}

/**
 * Signup only, after partner attribution came back false (partners win). Reads the signed
 * sp_customer_ref cookie and records the referral. Never throws; never blocks signup.
 */
export async function captureCustomerReferralAtSignup(args: {
  businessId: string;
  adminEmail: string;
}): Promise<boolean> {
  try {
    let raw: string | undefined;
    try {
      const { cookies } = await import("next/headers");
      raw = (await cookies()).get(CUSTOMER_REF_COOKIE)?.value;
    } catch {
      raw = undefined;
    }
    const claims = verifyCustomerRefCookie(raw);
    if (!claims) return false;
    const referrer = await lookupReferrerByCode(claims.code);
    if (!referrer || referrer.id === args.businessId) return false;
    if (await isSelfCustomerReferral(referrer.id, args.adminEmail)) {
      console.info("[customer-referral] self-referral ignored", { businessId: args.businessId, referrerId: referrer.id });
      await clearCustomerRefCookieBestEffort();
      return false;
    }

    const db = await createServiceClient();
    const { data: updated, error: upErr } = await db
      .from("businesses")
      .update({ referred_by_business_id: referrer.id })
      .eq("id", args.businessId)
      .is("referred_by_business_id", null)
      .select("id");
    if (upErr) {
      if (!isReferralSchemaMissing(upErr)) warn("referred_by save failed", upErr);
      return false;
    }
    if (!updated?.length) return false;

    const { error: rewardErr } = await db.from("referral_rewards").insert({
      referrer_business_id: referrer.id,
      referred_business_id: args.businessId,
      status: "signed_up",
      source: claims.src,
    });
    if (rewardErr && rewardErr.code !== "23505" && !isReferralSchemaMissing(rewardErr)) {
      warn("reward row failed", rewardErr);
    }
    await recordMilestone({
      businessId: args.businessId,
      kind: "referred_signup",
      source: "signup",
      detail: { referrer_business_id: referrer.id, source: claims.src, code: claims.code },
    });
    await clearCustomerRefCookieBestEffort();
    console.info("[customer-referral] signup attributed", {
      businessId: args.businessId,
      referrerId: referrer.id,
      source: claims.src,
    });
    return true;
  } catch (err) {
    console.error("[customer-referral] capture failed (signup continues)", {
      businessId: args.businessId,
      detail: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}

// ---------------------------------------------------------------------------
// $25 off the referred business's first payment
// ---------------------------------------------------------------------------

/**
 * The business signed up through a customer referral and hasn't paid yet (reward still
 * signed_up). DB only; checkout re-checks paid invoices on Stripe. false when v150 is missing.
 */
export async function hasPendingCustomerReferral(businessId: string): Promise<boolean> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("referral_rewards")
      .select("status")
      .eq("referred_business_id", businessId)
      .maybeSingle();
    if (error) {
      if (!isReferralSchemaMissing(error)) warn("pending lookup failed", error);
      return false;
    }
    return (data as { status?: string } | null)?.status === "signed_up";
  } catch {
    return false;
  }
}

export type CustomerReferralDiscountDecision =
  | { eligible: true; couponId: string }
  | { eligible: false; reason: "not_referred" | "paid_before" | "unknown_history" | "coupon_unavailable" };

/**
 * Checkout: $25 off once for a referred business that never paid. Caller has already handled
 * partner referral discounts (they win). Authoritative: counts paid invoices on Stripe too.
 */
export async function resolveCustomerReferralDiscount(business: BillingBusinessRow): Promise<CustomerReferralDiscountDecision> {
  if (!(await hasPendingCustomerReferral(business.id))) return { eligible: false, reason: "not_referred" };
  const { ledgerPaidInvoiceCount, stripePaidInvoiceCount } = await import("@/lib/intro-offer-server");
  const [ledger, stripeCount] = await Promise.all([ledgerPaidInvoiceCount(business.id), stripePaidInvoiceCount(business)]);
  if (ledger == null || stripeCount == null) return { eligible: false, reason: "unknown_history" };
  if (Math.max(ledger, stripeCount) > 0) return { eligible: false, reason: "paid_before" };
  const couponId = await ensureCustomerReferralCoupon();
  if (!couponId) return { eligible: false, reason: "coupon_unavailable" };
  return { eligible: true, couponId };
}

/** Stripe coupon for the referral discount, created on first use (per Stripe mode). */
export async function ensureCustomerReferralCoupon(): Promise<string | null> {
  const id = customerReferralCouponId();
  const { stripe } = getStripe();
  const matches = (c: Stripe.Coupon) =>
    c.valid && c.amount_off === CUSTOMER_REFERRAL_DISCOUNT_CENTS && (c.currency ?? "").toLowerCase() === "usd" && c.duration === "once";
  try {
    const existing = await stripe.coupons.retrieve(id);
    if (matches(existing)) return id;
    console.error("[customer-referral] ALERT coupon exists but does not match terms — discount disabled", {
      id,
      mode: getStripeMode(),
    });
    return null;
  } catch (err) {
    if ((err as { code?: string }).code !== "resource_missing") {
      warn("coupon retrieve failed", err);
      return null;
    }
  }
  try {
    const created = await stripe.coupons.create(
      {
        id,
        name: "Referred by a friend",
        amount_off: CUSTOMER_REFERRAL_DISCOUNT_CENTS,
        currency: "usd",
        duration: "once",
        metadata: { shootportal_customer_referral: "v1" },
      },
      { idempotencyKey: `sp-friend-coupon-${id}` }
    );
    return matches(created) ? id : null;
  } catch (err) {
    try {
      const again = await stripe.coupons.retrieve(id);
      return matches(again) ? id : null;
    } catch {
      warn("coupon create failed", err);
      return null;
    }
  }
}

// ---------------------------------------------------------------------------
// Rewards: referred business paid → referrer gets one month of credit
// ---------------------------------------------------------------------------

type RewardRow = {
  id: string;
  referrer_business_id: string;
  referred_business_id: string;
  status: "signed_up" | "paid" | "applied" | "void";
};

/**
 * invoice.paid (amount > 0) for a ShootPortal subscription. Marks the referred business's reward
 * paid (once) and credits the referrer. Never throws.
 */
export async function handleCustomerReferralPayment(input: { businessId: string; amountPaidCents: number }): Promise<void> {
  if (input.amountPaidCents <= 0) return;
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("referral_rewards")
      .update({ status: "paid", paid_at: new Date().toISOString() })
      .eq("referred_business_id", input.businessId)
      .eq("status", "signed_up")
      .select("id, referrer_business_id, referred_business_id, status");
    if (error) {
      if (!isReferralSchemaMissing(error)) warn("reward paid update failed", error);
      return;
    }
    const reward = (data as RewardRow[] | null)?.[0];
    if (!reward) {
      // Already paid earlier (credit may still be pending after a failure): retry the credit.
      const { data: existing } = await db
        .from("referral_rewards")
        .select("id, referrer_business_id, referred_business_id, status")
        .eq("referred_business_id", input.businessId)
        .eq("status", "paid")
        .maybeSingle();
      if (existing) await applyReferrerCredit(existing as RewardRow);
      return;
    }
    console.info("[customer-referral] referred business paid", { rewardId: reward.id, referrerId: reward.referrer_business_id });
    await applyReferrerCredit(reward);
  } catch (err) {
    console.error("[customer-referral] payment handling failed (non-fatal)", {
      businessId: input.businessId,
      detail: err instanceof Error ? err.message : String(err),
    });
  }
}

/** One month at the referrer's plan's monthly price (plans.price_monthly_cents). */
async function referrerMonthlyCents(planKey: string | null | undefined): Promise<number | null> {
  const db = await createServiceClient();
  const { data } = await db.from("plans").select("price_monthly_cents").eq("key", planKey || "studio").maybeSingle();
  const cents = Number((data as { price_monthly_cents?: number | null } | null)?.price_monthly_cents);
  return Number.isFinite(cents) && cents > 0 ? cents : null;
}

/**
 * Credit the referrer one free month as a Stripe customer balance credit, then mark the reward
 * applied. Idempotent by reward id twice over: an existing balance transaction carrying this
 * reward id is reused, and the create call uses an idempotency key. Leaves the reward `paid`
 * (to retry later) when the referrer has no Stripe customer yet or anything fails.
 */
export async function applyReferrerCredit(reward: RewardRow): Promise<boolean> {
  if (reward.status !== "paid") return false;
  try {
    const { loadBillingBusiness, customerIdForMode, ensureStripeCustomer } = await import("@/lib/stripe-billing");
    const referrer = await loadBillingBusiness(reward.referrer_business_id);
    if (!referrer) return false;
    // Comped referrers pay nothing, so a credit has nothing to apply to. Keep it pending.
    if (referrer.subscription_status === "comped") return false;
    let customerId = customerIdForMode(referrer);
    if (!customerId && referrer.billing_email) {
      customerId = await ensureStripeCustomer(referrer, referrer.billing_email);
    }
    if (!customerId) return false;
    const cents = await referrerMonthlyCents(referrer.plan);
    if (!cents) return false;

    const { stripe } = getStripe();
    const existing = await stripe.customers.listBalanceTransactions(customerId, { limit: 100 });
    const already = existing.data.some((t) => t.metadata?.referral_reward_id === reward.id);
    if (!already) {
      await stripe.customers.createBalanceTransaction(
        customerId,
        {
          amount: -cents,
          currency: "usd",
          description: "Referral reward: one free month of ShootPortal",
          metadata: {
            referral_reward_id: reward.id,
            referred_business_id: reward.referred_business_id,
            shootportal_billing: "true",
          },
        },
        { idempotencyKey: `sp-referral-credit-${reward.id}` }
      );
    }
    const db = await createServiceClient();
    const { error } = await db
      .from("referral_rewards")
      .update({ status: "applied", applied_at: new Date().toISOString() })
      .eq("id", reward.id)
      .eq("status", "paid");
    if (error) warn("reward applied update failed", error);
    console.info("[customer-referral] referrer credited", {
      rewardId: reward.id,
      referrerId: reward.referrer_business_id,
      cents,
      reused: already,
      mode: getStripeMode(),
    });
    return true;
  } catch (err) {
    console.error("[customer-referral] referrer credit failed (reward stays paid, will retry)", {
      rewardId: reward.id,
      detail: err instanceof Error ? err.message : String(err),
    });
    return false;
  }
}

/** Retry credits stuck at `paid` (for a cron). Returns how many were applied. */
export async function applyPendingReferralCredits(limit = 20): Promise<number> {
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("referral_rewards")
      .select("id, referrer_business_id, referred_business_id, status")
      .eq("status", "paid")
      .order("paid_at", { ascending: true })
      .limit(limit);
    if (error) return 0;
    let applied = 0;
    for (const row of (data ?? []) as RewardRow[]) if (await applyReferrerCredit(row)) applied += 1;
    return applied;
  } catch {
    return 0;
  }
}

// ---------------------------------------------------------------------------
// Billing page card
// ---------------------------------------------------------------------------

export type ReferralSummary = {
  url: string;
  code: string;
  signups: number;
  paid: number;
  monthsEarned: number;
};

/** Link + counts for the in-app referral card. null when v150 is missing. */
export async function loadReferralSummary(businessId: string): Promise<ReferralSummary | null> {
  const code = await ensureReferralCode(businessId);
  if (!code) return null;
  try {
    const db = await createServiceClient();
    const { data, error } = await db
      .from("referral_rewards")
      .select("status")
      .eq("referrer_business_id", businessId)
      .neq("status", "void")
      .limit(1000);
    const rows = error ? [] : ((data ?? []) as { status: string }[]);
    return {
      url: referralUrlForCode(code),
      code,
      signups: rows.length,
      paid: rows.filter((r) => r.status === "paid" || r.status === "applied").length,
      monthsEarned: rows.filter((r) => r.status === "applied").length,
    };
  } catch {
    return { url: referralUrlForCode(code), code, signups: 0, paid: 0, monthsEarned: 0 };
  }
}
