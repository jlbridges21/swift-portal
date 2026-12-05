/**
 * Monthly → annual switch, end to end against Stripe TEST mode (refuses a live key).
 * Creates throwaway test customers + subscriptions on the Studio monthly Price, then:
 *  1. quotes the switch (grandfathered annual amount, credit for unused month, charge today),
 *  2. switches and checks the subscription is annual and the paid invoice equals the quote,
 *  3. a declined card: the update throws and the subscription stays monthly.
 * Reads the plan catalog from the database (read-only). Deletes its test customers at the end.
 *
 *   npx tsx scripts/verify-annual-switch.ts
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

for (const line of readFileSync(resolve(".env.local"), "utf8").split("\n")) {
  const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
  if (!m) continue;
  const v = m[2].replace(/^["']|["']$/g, "");
  if (!process.env[m[1]]) process.env[m[1]] = v;
}

async function main() {
  if (!process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_")) throw new Error("Refusing: needs a Stripe TEST key.");
  const { getStripe } = await import("@/lib/stripe");
  const { loadPlanPriceForMode } = await import("@/lib/stripe-billing");
  const { resolveAnnualTarget, buildAnnualSwitchQuote, ensureAnnualPrice, applyAnnualSwitch, grandfatheredAnnualCents } = await import(
    "@/lib/annual-switch"
  );
  const { DEFAULT_PRICE_SCHEDULE } = await import("@/lib/pricing-schedule");
  const { stripe } = getStripe();

  let failures = 0;
  const check = (name: string, ok: boolean, detail?: unknown) => {
    console.log(`${ok ? "✓" : "✗"} ${name}${ok || detail === undefined ? "" : ` — ${JSON.stringify(detail)}`}`);
    if (!ok) failures++;
  };

  check("$29 → $288", grandfatheredAnnualCents(2900, DEFAULT_PRICE_SCHEDULE) === 28800);
  check("$39 → $390", grandfatheredAnnualCents(3900, DEFAULT_PRICE_SCHEDULE) === 39000);
  check("off-schedule → null", grandfatheredAnnualCents(4900, DEFAULT_PRICE_SCHEDULE) === null);

  const studio = await loadPlanPriceForMode("studio", "test");
  const monthlyPriceId = studio?.stripe_price_monthly_id;
  if (!monthlyPriceId) throw new Error("No Studio monthly test Price mapped.");
  const monthlyPrice = await stripe.prices.retrieve(monthlyPriceId);
  console.log(`Studio monthly test Price: ${monthlyPriceId} (${monthlyPrice.unit_amount})`);

  const customers: string[] = [];
  async function monthlySub(pm: string) {
    const customer = await stripe.customers.create({ name: "verify-annual-switch", metadata: { verify_script: "annual-switch" } });
    customers.push(customer.id);
    const attached = await stripe.paymentMethods.attach("pm_card_visa", { customer: customer.id });
    await stripe.customers.update(customer.id, { invoice_settings: { default_payment_method: attached.id } });
    const sub = await stripe.subscriptions.create({ customer: customer.id, items: [{ price: monthlyPriceId! }] });
    if (pm !== "pm_card_visa") {
      const bad = await stripe.paymentMethods.attach(pm, { customer: customer.id });
      await stripe.customers.update(customer.id, { invoice_settings: { default_payment_method: bad.id } });
    }
    return stripe.subscriptions.retrieve(sub.id);
  }

  try {
    // Happy path.
    const sub = await monthlySub("pm_card_visa");
    check("monthly sub active", sub.status === "active", sub.status);
    const target = await resolveAnnualTarget(sub);
    const expectedAnnual = grandfatheredAnnualCents(monthlyPrice.unit_amount ?? 0, DEFAULT_PRICE_SCHEDULE);
    check("annual target matches monthly tier", target?.annualCents === expectedAnnual, target);
    if (!target) throw new Error("no target");
    const prorationDate = Math.floor(Date.now() / 1000);
    const quote = await buildAnnualSwitchQuote(sub, target, prorationDate);
    console.log("quote", quote);
    check("credit for unused month ≈ monthly price", quote.creditCents > 0 && quote.creditCents <= quote.monthlyCents, quote.creditCents);
    check("charge today = annual − credit", quote.chargeTodayCents === quote.annualCents - quote.creditCents, quote);
    check("yearly savings", quote.yearlySavingsCents === quote.monthlyCents * 12 - quote.annualCents);
    const priceId = await ensureAnnualPrice(target);
    const updated = await applyAnnualSwitch(sub, priceId, prorationDate, `verify-annual-${sub.id}-${prorationDate}`);
    check("now annual", updated.items.data[0]?.price?.recurring?.interval === "year");
    check("still active", updated.status === "active", updated.status);
    const invoiceId = typeof updated.latest_invoice === "string" ? updated.latest_invoice : updated.latest_invoice?.id;
    const invoice = invoiceId ? await stripe.invoices.retrieve(invoiceId) : null;
    check("invoice paid", invoice?.status === "paid", invoice?.status);
    check("paid amount = quote", invoice?.amount_paid === quote.chargeTodayCents, { paid: invoice?.amount_paid, quote: quote.chargeTodayCents });
    // Retry with the same key returns the same result, no second charge.
    const again = await applyAnnualSwitch(sub, priceId, prorationDate, `verify-annual-${sub.id}-${prorationDate}`);
    check("idempotent retry", again.latest_invoice === updated.latest_invoice);

    // Declined card: nothing changes.
    const declinedSub = await monthlySub("pm_card_chargeCustomerFail");
    const t2 = await resolveAnnualTarget(declinedSub);
    const p2 = Math.floor(Date.now() / 1000);
    let threw = false;
    try {
      await applyAnnualSwitch(declinedSub, await ensureAnnualPrice(t2!), p2, `verify-annual-${declinedSub.id}-${p2}`);
    } catch {
      threw = true;
    }
    check("declined card throws", threw);
    const after = await stripe.subscriptions.retrieve(declinedSub.id);
    check("declined: still monthly", after.items.data[0]?.price?.recurring?.interval === "month");
    check("declined: still active", after.status === "active", after.status);
  } finally {
    for (const id of customers) await stripe.customers.del(id).catch(() => undefined);
  }
  console.log(failures ? `\n${failures} FAILED` : "\nAll checks passed");
  process.exit(failures ? 1 : 0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
