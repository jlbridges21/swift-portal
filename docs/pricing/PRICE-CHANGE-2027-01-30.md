# Price change on January 30, 2027 ($29 → $39 for new subscribers)

Source of truth: `src/lib/pricing-schedule.ts`. Check it all with `npx tsx scripts/verify-price-schedule.ts`.

## What changes, for whom

| | Before Jan 30 | From Jan 30, 12:00 AM Central |
| --- | --- | --- |
| Monthly | $29 | $39 |
| Annual | $288 ($24/mo) | $390 ($32.50/mo) |
| Subscribe & Save (trial or skip-trial) | $24 x 3 months, $263 first year | $34 x 3 months, $365 first year (same $5 and $25 off) |
| Partner links | $5 off x 3 months, $25 off the first year | the same dollar amounts, from `partner_program_settings` |
| Comeback offer | $9 first month ($20 off) | still $9 first month ($30 off) |
| Friend referral | $25 off | $25 off |

- **Current subscribers are not affected.** Stripe keeps every live subscription on the Price it was
  created with, monthly or annual. Nothing in this change touches an existing subscription.
- **To keep $29 you have to pay by January 29 (Central).** A trial that started earlier but subscribes on
  January 30 or later pays $39.
- **Canceling ends the lock.** Someone who cancels and comes back later pays the price in effect then.
- **Grandfathered customers moving to annual get the old $288.** Emails show each paying customer
  the prices they subscribed under (`priceVariables` in `src/lib/lifecycle/context.ts`).

## How the switch happens (no one has to do anything)

The first lifecycle cron run (every 10 minutes) or checkout after 06:00 UTC on January 30 calls
`applyScheduledPriceChange()` (`src/lib/pricing-schedule-server.ts`):

1. It updates the Studio row in `plans` to 3900 / 3250 (annual is stored per month).
2. It remaps Stripe through `syncPlanStripePricesAfterCatalogChange`, the same path as editing the plan in
   /platform. That creates or reuses the $39 and $390 Prices on the same product. The old Prices stay
   live for the subscriptions that use them, and `findPlanKeyByStripePriceId` still maps them to Studio.
3. It refreshes every static page (`revalidatePath("/", "layout")`). The marketing site already reads
   prices from the plans table.
4. It writes `platform_flags` `price_change:studio-2027-01-30:<stripe mode>` so it never runs twice
   and never overwrites a price someone edits by hand later.

The comeback coupon is sized to the Price actually charged, so the first month is $9 either way.

## The lock-in campaign (sequence L, `price_lock_in`)

- **When:** it switches itself on December 30, 2026 at 9:30 AM Central, unless someone pauses it in
  /platform/automations, and sends nothing from the moment the price changes.
- **Who:** every business that isn't paying (live trials, expired trials, canceled accounts), not comped,
  suspended or suppressed. Subscribers never enter. Marketing preferences and send caps apply.
- **Emails:**
  - L1 announcement, on December 30 or when a new trial starts.
  - L2 on January 20, a founder note: 10 days left.
  - L3 on January 27: 3 days left.
  - L4 on January 29, the last day.
- **Where the button goes:** "Lock in $29 a month" opens Subscribe & Save on a live trial, and the $9
  comeback offer otherwise.
- **The rest of the site:** while the window is open, the intro and comeback offer cards in the other
  sequences add a "subscribe before January 30 and keep $29" line. The pricing page, the home pricing
  card and the billing plan picker show the same note.

## Open items for Jackson

- **There's no in-app monthly-to-annual switch for existing subscribers.** Checkout refuses existing
  subscribers, and plan switching is off in the Stripe customer portal (test mode, checked). The F3
  "switch to annual" emails therefore end at Billing. Until there's an in-app switch, change a customer
  to annual by hand in Stripe on the $288 Price (grandfathered) or the $390 Price (new). Keep portal
  plan switching off: the portal can't tell grandfathered customers from new ones.
- **The platform revenue estimates** that fall back to catalog prices will show $39 for
  subscriptions they can't read an amount for.
