# Price change on January 30, 2027 ($29 → $39 for new subscribers)

Source of truth: `src/lib/pricing-schedule.ts` (prices, the default date) and the **Price change date** setting on
/platform/plans (`platform_flags` "price_schedule", read by `loadPriceSchedule()`). Check it all with
`npx tsx scripts/verify-price-schedule.ts`.

## Moving the date

Open /platform/plans → Scheduled price change → pick a new date → Save date. It becomes 12:00 AM Central on that
date. Everything follows:
- the switch itself;
- the campaign window and the "N days before" send dates (the engine re-checks waits on wake);
- every {{priceChangeDate}} / {{lockInLastDay}} in the emails;
- the lock-in notes on the site (saving revalidates every page).

The date has to be tomorrow or later, and it locks once the new price has taken effect. Move it before the
3-weeks-left reminder if you can, so nobody gets a reminder for a date that then changes.

## What changes, for whom

| | Before the date | From the date (default Jan 30), 12:00 AM Central |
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

The first lifecycle cron run (every 10 minutes) or checkout after the moment calls
`applyScheduledPriceChange()` (`src/lib/pricing-schedule-server.ts`):

1. It updates the Studio row in `plans` to 3900 / 3250 (annual is stored per month).
2. It remaps Stripe through `syncPlanStripePricesAfterCatalogChange`, the same path as editing the plan in
   /platform. That creates or reuses the $39 and $390 Prices on the same product. The old Prices stay
   live for the subscriptions that use them, and `findPlanKeyByStripePriceId` still maps them to Studio.
3. It refreshes every static page (`revalidatePath("/", "layout")`). The marketing site already reads
   prices from the plans table, so marketing pages carry no date logic of their own.
4. It writes `platform_flags` `price_change:studio-29-to-39:<stripe mode>` so it never runs twice
   and never overwrites a price someone edits by hand later.

The comeback coupon is sized to the Price actually charged, so the first month is $9 either way.

## The lock-in campaign (sequence L, `price_lock_in`)

- **When:** it runs by itself from December 5, 2026, 9:30 AM Central, until the change date, unless someone
  pauses it in /platform/automations. It sends nothing once the date passes.
- **Who:** every business that isn't paying: live trials (including every trial that starts before the date),
  expired trials and canceled accounts. Not comped, suspended or suppressed accounts. Paying subscribers never
  enter. Marketing preferences and send caps apply.
- **Emails:**
  - L1 announcement, 2 mornings after entry (a new trial's welcome emails go first).
  - L2, 3 weeks before; L3, 10 days before; L4, 3 days before; L5, the last day.
  - A late enrollee only gets what's still ahead.
- **Where the button goes:** "Lock in $29 a month" opens Subscribe & Save on a live trial, and the $9 comeback
  offer otherwise.
- **The rest of the site, while the campaign runs:**
  - The intro and comeback offer cards in the other sequences add a "subscribe before {date} and keep $29" line.
  - The pricing page, the home pricing card, /signup and the billing plan picker show the same note.

## Open items for Jackson

- **Monthly-to-annual switch (in app).** Billing shows active monthly subscribers a "Switch to annual"
  panel (`SwitchToAnnualPanel`, `/api/billing/switch-to-annual`, `src/lib/annual-switch.ts`). The annual
  price follows their current monthly price: $29/mo → the $288 Price, $39/mo → $390. The same subscription
  is updated, the unused part of the month is credited, and the customer confirms the exact amount first.
  A declined card leaves them on monthly. The F3/F5 "Switch to annual" emails open it (`/billing?switch=annual`).
  Check with `npx tsx scripts/verify-annual-switch.ts` (Stripe test mode only). Keep portal plan switching off.
- **The platform revenue estimates** that fall back to catalog prices will show $39 for
  subscriptions they can't read an amount for.
