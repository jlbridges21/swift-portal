/**
 * Pure checks for estimate / proposal discounts (no database, no network).
 * Usage: npx tsx scripts/verify-quote-discounts.ts
 */
import {
  computeQuoteTotals,
  discountOffCents,
  formatPercentValue,
  normalizeQuoteDiscount,
  sanitizeQuoteLineItems,
  isMissingQuoteDiscountColumn,
} from "../src/lib/quote-discounts";
import { resolveDepositCharge } from "../src/lib/payment-quote";
import { defaultTravelSettings, withManualTravelLine } from "../src/lib/travel-fee";
import { estimateInputFromFields } from "../src/lib/estimate-pdf";

let failures = 0;
function check(name: string, actual: unknown, expected: unknown) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  if (!ok) {
    failures++;
    console.error(`FAIL ${name}\n  expected ${JSON.stringify(expected)}\n  actual   ${JSON.stringify(actual)}`);
  }
}

// No discounts: exactly the old Σ amount_cents, negative lines included.
{
  const t = computeQuoteTotals([
    { description: "A", amount_cents: 15000 },
    { description: "B", amount_cents: 9900 },
    { description: "Credit", amount_cents: -500 },
  ]);
  check("plain total", t.totalCents, 24400);
  check("plain hasDiscounts", t.hasDiscounts, false);
  check("plain labels", t.lines.map((l) => l.discountLabel), [null, null, null]);
}

// The example: $250 with $100 off → $150, labelled with the real percent (40%, not 50%).
{
  const t = computeQuoteTotals([{ description: "Package", amount_cents: 25000 }], { type: "fixed", value: 10000 });
  check("fixed estimate total", t.totalCents, 15000);
  check("fixed estimate off", t.quoteDiscountCents, 10000);
  check("fixed estimate label", t.quoteDiscountLabel, "40% off");
}

// Percent estimate discount, typed decimals kept.
{
  const t = computeQuoteTotals([{ description: "Package", amount_cents: 40000 }], { type: "percent", value: 12.5 });
  check("percent estimate total", t.totalCents, 35000);
  check("percent estimate label", t.quoteDiscountLabel, "12.5% off");
}

// Line discounts, then the estimate discount on the subtotal.
{
  const t = computeQuoteTotals(
    [
      { description: "Stills", amount_cents: 25000, discount: { type: "percent", value: 20 } },
      { description: "Video", amount_cents: 30000, discount: { type: "fixed", value: 2500 } },
      { description: "Travel", amount_cents: 4000 },
    ],
    { type: "percent", value: 10 }
  );
  check("line nets", t.lines.map((l) => l.netCents), [20000, 27500, 4000]);
  check("line labels", t.lines.map((l) => l.discountLabel), ["20% off", "$25 off", null]);
  check("subtotal", t.subtotalCents, 51500);
  check("estimate off", t.quoteDiscountCents, 5150);
  check("total", t.totalCents, 46350);
  check("line discount sum", t.lineDiscountCents, 7500);
}

// Clamping: nothing below $0, percent 0–100, junk ignored.
{
  check("fixed > price", discountOffCents(5000, { type: "fixed", value: 99999 }), 5000);
  check("percent > 100", discountOffCents(5000, { type: "percent", value: 250 }), 5000);
  check("negative", discountOffCents(5000, { type: "fixed", value: -100 }), 0);
  check("negative base", discountOffCents(-5000, { type: "percent", value: 50 }), 0);
  check("rounding", discountOffCents(999, { type: "percent", value: 33.333 }), 333);
  const t = computeQuoteTotals([{ description: "A", amount_cents: 10000 }], { type: "fixed", value: 50000 });
  check("estimate capped total", t.totalCents, 0);
  check("estimate capped label", t.quoteDiscountLabel, "100% off");
  check("normalize zero", normalizeQuoteDiscount({ type: "percent", value: 0 }), null);
  check("normalize junk type", normalizeQuoteDiscount({ type: "bogo", value: 5 }), null);
  check("normalize NaN", normalizeQuoteDiscount({ type: "fixed", value: "abc" }), null);
  check("normalize string", normalizeQuoteDiscount({ type: "fixed", value: "1500.4" }), { type: "fixed", value: 1500 });
  check("normalize percent clamp", normalizeQuoteDiscount({ type: "percent", value: 140 }), { type: "percent", value: 100 });
  check("normalize null", normalizeQuoteDiscount(null), null);
}

// Effective percent labels.
check("pct 33.33", formatPercentValue(33.333), "33");
check("pct 2.5", formatPercentValue(2.5), "2.5");
check("pct 0.4", formatPercentValue(0.4), "0.4");
check("pct 40", formatPercentValue(40), "40");

// Request sanitizing: stray keys dropped, zero discounts dropped, prices rounded.
check(
  "sanitize",
  sanitizeQuoteLineItems([
    { description: "A", amount_cents: 1000.6, discount: { type: "percent", value: 0 }, extra: 1 },
    { description: "B", amount_cents: "2000", discount: { type: "fixed", value: 500 } },
    null,
    "junk",
  ]),
  [
    { description: "A", amount_cents: 1001 },
    { description: "B", amount_cents: 2000, discount: { type: "fixed", value: 500 } },
  ]
);

// Deposits work from the discounted total.
{
  const total = computeQuoteTotals([{ description: "P", amount_cents: 25000 }], { type: "fixed", value: 10000 }).totalCents;
  const charge = resolveDepositCharge(total, { depositMode: "percent", depositPercent: 50, depositAmountCents: 0 });
  check("deposit on discounted total", charge.amountCents, 7500);
}

// The PDF input's default total is the discounted one.
{
  const input = estimateInputFromFields({
    businessName: "B",
    legalName: "",
    addressLines: [],
    phone: "",
    email: "",
    website: "",
    brandPrimaryColor: "#091428",
    quoteId: null,
    issuedAt: new Date("2026-12-01T12:00:00Z"),
    expiresAt: null,
    clientName: "C",
    projectName: "P",
    propertyAddress: "",
    title: "T",
    description: "",
    notes: "",
    lineItems: [{ description: "A", amount_cents: 25000, discount: { type: "percent", value: 20 } }],
    discount: { type: "fixed", value: 5000 },
    depositMode: "none",
    depositPercent: null,
    depositAmountCents: null,
    depositFallback: { depositMode: "none", depositPercent: 50, depositAmountCents: 0 },
  });
  check("pdf input total", input.totalCents, 15000);
}

// A discount on the travel line survives recomputing the travel fee.
{
  const settings = { ...defaultTravelSettings(), enabled: true, distanceMode: "manual" as const };
  const first = withManualTravelLine([{ description: "Shoot", amount_cents: 10000 }], 40, settings).lineItems;
  check("travel line added", first.length, 2);
  const discounted = first.map((l, i) => (i === 1 ? { ...l, discount: { type: "percent" as const, value: 50 } } : l));
  const again = withManualTravelLine(discounted, 60, settings).lineItems as { discount?: unknown }[];
  check("travel discount kept", again[1]?.discount, { type: "percent", value: 50 });
}

check(
  "missing column",
  [
    isMissingQuoteDiscountColumn({ code: "PGRST204", message: "Could not find the 'discount' column of 'project_quotes'" }),
    isMissingQuoteDiscountColumn({ code: "42703", message: 'column "discount" of relation "project_quotes" does not exist' }),
    isMissingQuoteDiscountColumn({ code: "23514", message: "discount check" }),
    isMissingQuoteDiscountColumn(null),
  ],
  [true, true, false, false]
);

if (failures) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("quote discounts: all checks passed");
