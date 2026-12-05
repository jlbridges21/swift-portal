/**
 * The price change date as a super admin setting: platform_flags "price_schedule" = { effectiveAt }.
 * Missing or unreadable falls back to DEFAULT_PRICE_SCHEDULE (January 30, 2027).
 *
 * Moving the date (/platform/plans) moves everything that reads loadPriceSchedule(): the switch
 * (pricing-schedule-server.ts), the lock-in campaign (its trigger window, its dated waits, which the
 * engine re-checks on wake, and its end), every {{priceChangeDate}} / {{lockInLastDay}} in an email,
 * and the lock-in notes on the site (revalidated on save).
 *
 * Rules: the new date must be at least tomorrow (Central) and the change must not have run yet.
 */
import { revalidatePath } from "next/cache";
import { createServiceClient } from "@/lib/supabase/server";
import {
  DEFAULT_PRICE_SCHEDULE,
  PRICE_TIME_ZONE,
  centralMidnightIso,
  withChangeDate,
  type PriceSchedule,
} from "@/lib/pricing-schedule";

const SETTING_KEY = "price_schedule";
const CACHE_MS = 30_000;

let cache: { at: number; schedule: PriceSchedule } | null = null;

export async function loadPriceSchedule(): Promise<PriceSchedule> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.schedule;
  let schedule = DEFAULT_PRICE_SCHEDULE;
  try {
    const db = await createServiceClient();
    const { data, error } = await db.from("platform_flags").select("value").eq("key", SETTING_KEY).maybeSingle();
    const v = (data?.value ?? null) as { effectiveAt?: unknown } | null;
    if (!error && typeof v?.effectiveAt === "string" && Number.isFinite(new Date(v.effectiveAt).getTime())) {
      schedule = withChangeDate(new Date(v.effectiveAt).toISOString());
    }
  } catch {
    /* default */
  }
  cache = { at: Date.now(), schedule };
  return schedule;
}

/** platform_flags key that records the switch ran, per Stripe mode (shared with pricing-schedule-server.ts). */
export function appliedFlagKey(mode: "live" | "test", s: PriceSchedule = DEFAULT_PRICE_SCHEDULE): string {
  return `price_change:${s.key}:${mode}`;
}

export async function loadAppliedAt(): Promise<string | null> {
  try {
    const db = await createServiceClient();
    const { data } = await db
      .from("platform_flags")
      .select("key, updated_at")
      .in("key", [appliedFlagKey("live"), appliedFlagKey("test")]);
    const live = data?.find((r) => r.key === appliedFlagKey("live"));
    return (live ?? data?.[0])?.updated_at ?? null;
  } catch {
    return null;
  }
}

export class PriceScheduleError extends Error {}

/** Set the change date ("YYYY-MM-DD", 12:00 AM Central). Throws PriceScheduleError with a readable message. */
export async function setPriceChangeDate(date: string, actor: string): Promise<PriceSchedule> {
  const iso = centralMidnightIso(date);
  if (!iso) throw new PriceScheduleError("Pick a valid date.");
  const tomorrow = Date.now() + 24 * 60 * 60 * 1000;
  if (new Date(iso).getTime() < tomorrow - 6 * 60 * 60 * 1000) {
    throw new PriceScheduleError("The new date has to be tomorrow or later.");
  }
  if (await loadAppliedAt()) {
    throw new PriceScheduleError("The new price already took effect, so the date can't change anymore.");
  }
  const db = await createServiceClient();
  const { error } = await db.from("platform_flags").upsert({
    key: SETTING_KEY,
    value: { effectiveAt: iso, timeZone: PRICE_TIME_ZONE },
    updated_by: actor,
    updated_at: new Date().toISOString(),
  });
  if (error) throw new PriceScheduleError(`Couldn't save the date: ${error.message}`);
  cache = null;
  try {
    // Lock-in notes and anything else rendered with the date.
    revalidatePath("/", "layout");
  } catch {
    /* not in a request context (scripts) */
  }
  return withChangeDate(iso);
}
