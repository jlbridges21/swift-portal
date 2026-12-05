# Email growth gaps: what a $1M-MRR lifecycle program needs (2026-12-05)

The 11 sequences that are already live cover:
- the trial (activation, conversion, lock-in);
- the expired trial (win-back, nurture, data retention);
- a customer's first year (onboarding, growth);
- billing trouble (dunning, cancellation);
- partners for six months.

This review looked for the stages and signals that had **no email at all**. A SaaS at $1M MRR runs on three
levers: converting high-intent people, cutting involuntary and quiet churn, and compounding referrals and
expansion. Each gap below was graded on how much revenue it leaves on the table.

## Built in this round (all PAUSED)

Code: `src/lib/lifecycle/sequences/growth.ts`. Each one triggers off data ShootPortal already records, so none
needs a migration. Switch each on in /platform/automations after reading its copy. Check them with
`npx tsx scripts/verify-growth-sequences.ts`.

| | Sequence | The hole it covers | Trigger | Emails |
|---|---|---|---|---|
| K | Checkout recovery | People who started Stripe checkout, or signed up on "Subscribe now" without a trial, and never paid got **no email at all**. These are the highest-intent people in the funnel. | `checkout_abandoned`: checkout started 2h to 14d ago (journey `last_checkout_at`), or a subscribe-path signup; never paid | K1 founder note (2h), K2 what you get + offer card (day 1), K3 setup call (day 4). Paying ends it |
| X | Card expiring | Expired cards are the biggest cause of involuntary churn, and Stripe's own reminder emails are off. G1 was written but never wired. | `card_expiring`: once a day (15:00 UTC), one paged Stripe list of live subscriptions; the card expires before the next charge, within 30 days | X1 billing notice with the card's last 4 digits and expiry, read live from Stripe |
| J | Annual renewal notices | Customer growth (F) only sends renewal notices in year one, so annual customers got no notice at their second renewal. That brings surprise charges, refunds and chargebacks, and several states legally require notice before an auto-renewal. | `annual_renewal_upcoming`: annual plan renews in 35 days, customer 400+ days, not canceling | J1 at 30 days (the year in numbers), J2 at 7 days. Billing stream |
| S | At-risk customers | A paying customer who stops logging in is the next cancellation. The `low_usage` trigger existed, but nothing used it. | `low_usage`: paying, no admin activity for 21 days, once a month | S1 founder check-in, S2 three quick wins with the tools in use, S3 a one-click "is it still the right fit?" |
| N | NPS follow-up | E6 asks the recommend question, but only promoters heard back (F5 review ask). Detractors (the churn risk) and passives (the referral pool) got silence. | `nps_low`: answered 0 to 8 in the last 14 days (logged one-click answers) | N1 detractor founder note and call offer, or N1b "what would make it a 10?" |
| R | Referral signed up | The referral program never told the referrer anything. Without that feedback people stop sharing. | `referral_signed_up`: a `referral_rewards` row in the last 30 days | R1 "your link brought in a photographer", plus how the free month works |
| V | Referral reward earned | Earning a free month happened silently. It's the best moment to ask for another share. | `referral_paid`: the referral subscribed (status paid/applied) | V1 "you earned a free month", share again |
| Y | Customer anniversary | Every email stopped after month 12 (F ends), so year-two customers got nothing but receipts. | `paying_anniversary`: each year since the first payment, still paying | Y1 thank-you with their numbers and referral ask, Y2 annual offer for monthly payers, then a check-in every quarter (Y3 to Y5) until the next anniversary |
| Q | Partner quarterly | Partners heard nothing after the six monthly reports, so long-term partners go dormant. | `partner_quarter`: active partner, approved 200+ days ago, a week into each quarter | Q1 report with a fresh-post tip, or Q1b a restart nudge for quiet links |
| U | Monthly update | There was no broadcast channel: no product updates and no newsletter. | `monthly_update`: U1's copy was saved this month in the console | U1, written by you each month in Edit copy. It goes out only in a month you've edited it, once per person, to customers, live trials and accounts from the last year |

**Engine changes behind these:**
- New triggers in `triggers.ts`, plus the `nps_detractor` condition and the `{{customerYears}}` variable.
- Card details are read from Stripe only for an email that shows them (`card-on-file.ts`). That covers both sending and previews.
- Console labels for everything new.

**Overlaps to know before switching on:**
- **S and the in-trial B emails:** these don't overlap, because S is for paying customers only.
- **K and B during a trial:** both apply to a trial that abandons checkout. The send caps (1 per 20 hours, 4 per 7 days) space them out.
- **Y and F:** Y starts at the first anniversary, after F's last monthly report.
- **U:** it's the only email you write. If you don't edit it in a given month, nothing sends that month.

**Suggested switch-on order:**
1. K, X and J. They protect revenue that's already in the funnel.
2. R and V. Referrals are cheap growth, and R/V make the program feel real.
3. N and S.
4. Y, Q and U as the base grows.

## Still open: needs a decision or a migration

| Gap | Why it matters at scale | What it takes |
|---|---|---|
| **Lead capture and nurture** for visitors who don't sign up: the resource templates, calculators, blog | This is the biggest top-of-funnel hole. Every download and calculator use today leaves with no email address. At scale, lead nurture usually drives 20 to 40% of trials. | A `marketing_leads` table and a `lead` subject type for the engine (migration), an opt-in form on resources and tools (your call: gate the download, or offer "email me this"), and a 5-email nurture that ends when they sign up |
| **In-app monthly-to-annual switch** | The F3, Y2 and C2a annual offers end at Billing with nothing to click for existing subscribers. Annual is the main expansion lever and cuts churn. | A confirm-and-charge flow like `start-plan-now` that moves a monthly subscription to the matching annual Price ($288 grandfathered, $390 new) |
| **Pause instead of cancel ($5/month)** | You decided this earlier (galleries and site stay up). A pause option typically saves 10 to 20% of cancellations. | A Stripe pause price and a portal/cancel-flow change, plus a G6 variant |
| **Cancel-flow reason capture** | Paid customers cancel in Stripe's portal, so we never learn why (trials answer C2). | A short reason step before the portal, or the reasons block in G6 |
| **Activation-moment emails**: first booking request, first client payment collected | These "it's working" moments drive retention and reviews. | Two triggers on `leads` and `payments` (the data exists) and two short sequences |
| **Engagement scoring and sunset** | Open tracking is off, and clicks are the only signal. At volume, emailing people who never click hurts deliverability. | Stop marketing mail to people with no clicks in 180 days, and a re-permission email first |
| **A dedicated marketing subdomain** (updates.shootportal.app) | Keeps marketing reputation from affecting billing and password email. | DNS and Resend setup (you), then a sender switch per stream |
| **Subject-line A/B tests** | 5 to 15% lifts on the highest-volume emails (A1, B6, C1). | A variant field on email steps, a split by subject hash, and per-variant counts in the console |
