/**
 * Applies the scheduled price change (src/lib/pricing-schedule.ts) exactly once, as soon as its
 * moment has passed. Called from the lifecycle cron (every 10 minutes) and from checkout, so the
 * first new subscriber after midnight already gets the new price.
 *
 * What it does, the same as editing the plan's price in /platform:
 * 1. Updates the plan catalog row (plans.price_monthly_cents / price_annual_cents).
 * 2. Remaps the Stripe Prices for the current Stripe mode (syncPlanStripePricesAfterCatalogChange
 *    creates or reuses the $39 / $390 Price on the same product). Existing subscriptions keep the
 *    Price they were created with, so every current subscriber keeps their price.
 * 3. Refreshes every statically rendered page (revalidatePath("/", "layout")).
 *
 * A platform_flags row (key "price_change:<key>:<stripe mode>") records that it ran, so a price someone edits by
 * hand later is never overwritten. If the catalog no longer shows the "before" price when the moment
 * comes (it was already changed by hand), it only records the flag.
 */
import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/server";
import { catalogCents, isPriceChangeInEffect, type PriceSchedule } from "@/lib/pricing-schedule";
import { appliedFlagKey, loadPriceSchedule } from "@/lib/pricing-schedule-store";

export type PriceChangeOutcome =
  | { status: "not_yet" }
  | { status: "already_applied" }
  | { status: "applied"; stripe: string }
  | { status: "skipped"; reason: string }
  | { status: "failed"; error: string };

/** Per Stripe mode: a preview or local run on test keys must never mark the live remap as done. */
function flagKey(): string {
  return appliedFlagKey((process.env.STRIPE_SECRET_KEY ?? "").startsWith("sk_live_") ? "live" : "test");
}

// One process only needs to find out once that it already ran.
let appliedInProcess = false;
let inFlight: Promise<PriceChangeOutcome> | null = null;

export async function applyScheduledPriceChange(now: Date = new Date()): Promise<PriceChangeOutcome> {
  // The date is a super admin setting (/platform/plans); loadPriceSchedule caches it for 30 seconds.
  const schedule = await loadPriceSchedule();
  if (!isPriceChangeInEffect(now, schedule)) return { status: "not_yet" };
  if (appliedInProcess) return { status: "already_applied" };
  inFlight ??= run(schedule).finally(() => {
    inFlight = null;
  });
  return inFlight;
}

async function run(schedule: PriceSchedule): Promise<PriceChangeOutcome> {
  try {
    const db = await createServiceClient();
    const flag = await db.from("platform_flags").select("key").eq("key", flagKey()).maybeSingle();
    if (flag.error) return { status: "failed", error: `platform_flags: ${flag.error.message}` };
    if (flag.data) {
      appliedInProcess = true;
      return { status: "already_applied" };
    }

    const { data: plan, error } = await db
      .from("plans")
      .select("id, key, price_monthly_cents, price_annual_cents")
      .eq("key", schedule.planKey)
      .maybeSingle();
    if (error || !plan) return { status: "failed", error: error?.message ?? `plan ${schedule.planKey} not found` };

    const before = catalogCents(schedule.before);
    const after = catalogCents(schedule.after);
    const isBefore = plan.price_monthly_cents === before.price_monthly_cents && plan.price_annual_cents === before.price_annual_cents;
    const isAfter = plan.price_monthly_cents === after.price_monthly_cents && plan.price_annual_cents === after.price_annual_cents;

    let outcome: PriceChangeOutcome;
    if (isBefore || isAfter) {
      if (isBefore) {
        const upd = await db.from("plans").update(after).eq("id", plan.id).eq("price_monthly_cents", before.price_monthly_cents);
        if (upd.error) return { status: "failed", error: `plans update: ${upd.error.message}` };
      }
      // Remap Stripe even when the catalog already shows the new price (a retry after a Stripe error).
      const { syncPlanStripePricesAfterCatalogChange } = await import("@/lib/sync-plan-stripe-prices");
      const sync = await syncPlanStripePricesAfterCatalogChange(plan.id);
      await db
        .from("plans")
        .update({
          stripe_price_sync_ok: sync.ok,
          stripe_price_sync_message: `Scheduled price change ${schedule.key}: ${sync.message}`,
          stripe_price_sync_at: new Date().toISOString(),
          stripe_price_sync_mode: sync.mode,
        })
        .eq("id", plan.id);
      if (!sync.ok) return { status: "failed", error: sync.message };
      outcome = { status: "applied", stripe: sync.message };
    } else {
      outcome = {
        status: "skipped",
        reason: `catalog shows ${plan.price_monthly_cents}/${plan.price_annual_cents}, not the scheduled before or after price; left as is`,
      };
    }

    const mark = await db
      .from("platform_flags")
      .upsert({ key: flagKey(), value: { ...outcome, at: new Date().toISOString() }, updated_by: "price-schedule", updated_at: new Date().toISOString() });
    if (mark.error) console.error("[price-schedule] flag write failed", mark.error.message);
    appliedInProcess = true;

    try {
      revalidatePath("/", "layout");
    } catch (err) {
      console.warn("[price-schedule] revalidate failed", err instanceof Error ? err.message : err);
    }
    console.info("[price-schedule]", schedule.key, outcome);
    return outcome;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[price-schedule] failed", message);
    return { status: "failed", error: message };
  }
}
