/**
 * Photography travel fee calculator. Pure: no React, no network.
 *
 * The fee itself comes from ShootPortal's own pricing function, `priceTravel` in
 * src/lib/booking/travel-pricing.ts (what the request form's estimate uses with Google Routes
 * driving miles), so the free tool and the product always agree. This file only converts the
 * calculator's dollar inputs into those settings and writes the client-facing policy text.
 *
 * Miles are ONE-WAY driving miles. Tiers are picked by one-way miles (from <= miles < to).
 * Per mile: (miles - free miles) x rate, doubled when "charge the round trip" is on.
 * Maximum: above it no fee is added and the trip is quoted by hand (0 = no maximum).
 */

import { priceTravel, type TravelQuote } from "@/lib/booking/travel-pricing";
import { travelTiersError, type TravelFeeTier, type TravelPricingSettings } from "@/lib/booking/settings";

export type TravelCalcModel = "tiers" | "per_mile";

/** A tier as typed in the calculator: "up to X miles costs $Y". The last tier has no end. */
export type TierInput = { toMiles: number | null; fee: number };

export type TravelCalcState = {
  model: TravelCalcModel;
  tiers: TierInput[];
  freeMiles: number;
  /** Dollars per mile. */
  perMile: number;
  roundTrip: boolean;
  /** Dollars. 0 = no maximum. */
  maxFee: number;
  /** One-way driving miles to the job. */
  miles: number;
  /** Optional, only used in the policy sentence ("from Mobile"). */
  base: string;
};

export const MAX_TIERS = 8;
export const EXAMPLE_MILES = [10, 25, 50, 75] as const;

export const TRAVEL_CALC_DEFAULTS: TravelCalcState = {
  model: "tiers",
  tiers: [
    { toMiles: 25, fee: 0 },
    { toMiles: 50, fee: 40 },
    { toMiles: 75, fee: 75 },
    { toMiles: null, fee: 125 },
  ],
  freeMiles: 25,
  perMile: 1.5,
  roundTrip: true,
  maxFee: 250,
  miles: 40,
  base: "",
};

const num = (v: unknown, d: number, min: number, max: number) => {
  const n = typeof v === "number" && Number.isFinite(v) ? v : d;
  return Math.min(max, Math.max(min, n));
};

/** Make any saved or shared state safe: ordered, connected tiers and numbers in range. */
export function sanitizeTravelCalc(s: TravelCalcState): TravelCalcState {
  const d = TRAVEL_CALC_DEFAULTS;
  const rawTiers = Array.isArray(s.tiers) && s.tiers.length ? s.tiers.slice(0, MAX_TIERS) : d.tiers;
  const tiers: TierInput[] = [];
  let prev = 0;
  rawTiers.forEach((t, i) => {
    const last = i === rawTiers.length - 1;
    const fee = num(t?.fee, 0, 0, 100_000);
    if (last) {
      tiers.push({ toMiles: null, fee });
      return;
    }
    const to = Math.round(num(t?.toMiles, prev + 10, prev + 1, 10_000));
    tiers.push({ toMiles: to, fee });
    prev = to;
  });
  return {
    model: s.model === "per_mile" ? "per_mile" : "tiers",
    tiers,
    freeMiles: num(s.freeMiles, d.freeMiles, 0, 1000),
    perMile: num(s.perMile, d.perMile, 0, 1000),
    roundTrip: typeof s.roundTrip === "boolean" ? s.roundTrip : d.roundTrip,
    maxFee: num(s.maxFee, d.maxFee, 0, 100_000),
    miles: num(s.miles, d.miles, 0, 10_000),
    base: typeof s.base === "string" ? s.base.slice(0, 60) : "",
  };
}

const toCents = (dollars: number) => Math.max(0, Math.round(dollars * 100));

/** Calculator tiers → product tiers (contiguous: each starts where the previous ended). */
export function toProductTiers(tiers: TierInput[]): TravelFeeTier[] {
  let from = 0;
  return tiers.map((t, i) => {
    const last = i === tiers.length - 1;
    const tier: TravelFeeTier = { fromMiles: from, toMiles: last ? null : t.toMiles, feeCents: toCents(t.fee) };
    if (!last && t.toMiles != null) from = t.toMiles;
    return tier;
  });
}

/** The same settings shape ShootPortal stores for a business. */
export function toPricingSettings(s: TravelCalcState): TravelPricingSettings {
  return {
    model: s.model,
    freeMiles: s.freeMiles,
    perMileCents: toCents(s.perMile),
    roundTrip: s.roundTrip,
    tiers: toProductTiers(s.tiers),
    maxFeeCents: toCents(s.maxFee),
    origin: "business",
  };
}

/** ShootPortal's own tier validation (the same message the settings page shows). Null when valid. */
export function tierError(s: TravelCalcState): string | null {
  if (s.model !== "tiers") return null;
  return travelTiersError(toProductTiers(s.tiers));
}

export function quoteTravel(s: TravelCalcState, oneWayMiles: number = s.miles): TravelQuote {
  return priceTravel(oneWayMiles, toPricingSettings(s));
}

export function money(cents: number): string {
  const dollars = cents / 100;
  return dollars.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(dollars) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

/** "$0.75" for a per-mile rate (always two decimals). */
export function rate(cents: number): string {
  return (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
}

const mi = (n: number) => `${n.toLocaleString("en-US", { maximumFractionDigits: 1 })} ${n === 1 ? "mile" : "miles"}`;

/** Short result line for one distance. */
export function describeQuote(q: TravelQuote): string {
  if (q.outcome === "fee") return `${money(q.feeCents)} travel fee`;
  if (q.outcome === "over_cap") return `Over your maximum (${money(q.computedCents)}): quote by hand`;
  if (q.outcome === "no_fee") return "No travel fee";
  return "Enter a distance";
}

/**
 * Client-facing policy the photographer can paste on their website or price sheet.
 * Plain sentences, no em dashes.
 */
export function policyText(s: TravelCalcState): string {
  const settings = toPricingSettings(s);
  const baseName = s.base.trim() || "our base";
  const from = ` from ${baseName}`;
  const parts: string[] = [];

  if (settings.model === "tiers") {
    const tiers = settings.tiers;
    const allFree = tiers.every((t) => t.feeCents === 0);
    if (allFree) {
      parts.push("Travel is included in our prices.");
    } else {
      const phrases = tiers.map((t) => {
        const range =
          t.toMiles == null
            ? t.fromMiles === 0
              ? "Every job"
              : `Jobs ${mi(t.fromMiles)} or more away`
            : t.fromMiles === 0
              ? `Jobs under ${mi(t.toMiles)} away`
              : `Jobs ${t.fromMiles} to under ${mi(t.toMiles)} away`;
        return `${range}: ${t.feeCents === 0 ? "no travel fee" : `${money(t.feeCents)} travel fee`}.`;
      });
      parts.push(...phrases);
    }
    parts.push(`Distance is the one-way driving distance${from} to the property.`);
  } else {
    const free = settings.freeMiles;
    if (settings.perMileCents === 0) {
      parts.push("Travel is included in our prices.");
    } else {
      const head = free > 0 ? `Travel within ${mi(free)} of ${baseName} is included.` : "";
      const body = settings.roundTrip
        ? free > 0
          ? `Beyond that, we charge ${rate(settings.perMileCents)} a mile for every mile past the first ${free}, counted both ways (round trip).`
          : `We charge ${rate(settings.perMileCents)} a mile for travel, counted both ways (round trip)${from}.`
        : free > 0
          ? `Beyond that, we charge ${rate(settings.perMileCents)} a mile for each one-way mile past the first ${free}.`
          : `We charge ${rate(settings.perMileCents)} a mile for each one-way mile${from}.`;
      if (head) parts.push(head);
      parts.push(body);
      const exampleMiles = Math.max(40, Math.ceil(free / 10) * 10 + 15);
      const ex = priceTravel(exampleMiles, settings);
      if (ex.outcome === "fee") parts.push(`For example, a job ${mi(exampleMiles)} away adds ${money(ex.feeCents)}.`);
      parts.push("Distance is the driving distance to the property.");
    }
  }

  if (settings.maxFeeCents > 0 && !(settings.model === "per_mile" && settings.perMileCents === 0)) {
    parts.push(`If travel would come to more than ${money(settings.maxFeeCents)}, we'll quote the trip separately.`);
  }
  return parts.join(" ");
}

export type ExampleRow = { miles: number; quote: TravelQuote; note: string };

export function exampleRows(s: TravelCalcState, miles: readonly number[] = EXAMPLE_MILES): ExampleRow[] {
  return miles.map((m) => {
    const quote = quoteTravel(s, m);
    let note = "";
    if (s.model === "per_mile" && quote.outcome !== "disabled") {
      const billable = Math.max(0, m - s.freeMiles) * (s.roundTrip ? 2 : 1);
      note = billable > 0 ? `${mi(billable)} billed × ${rate(toCents(s.perMile))}` : "Inside your free miles";
    } else if (s.model === "tiers") {
      const tier = toProductTiers(s.tiers).find((t) => m >= t.fromMiles && m < (t.toMiles ?? Number.POSITIVE_INFINITY));
      if (tier) note = tier.toMiles == null ? `${tier.fromMiles}+ mile tier` : `${tier.fromMiles} to ${tier.toMiles} mile tier`;
    }
    return { miles: m, quote, note };
  });
}

/** IRS business standard mileage rates for 2026 (irs.gov, checked December 16, 2026). Context only. */
export const IRS_MILEAGE_URL = "https://www.irs.gov/tax-professionals/standard-mileage-rates";
export const IRS_RATES_2026 = [
  { period: "January 1 to June 30, 2026", cents: 72.5 },
  { period: "July 1 to December 31, 2026", cents: 76 },
] as const;
