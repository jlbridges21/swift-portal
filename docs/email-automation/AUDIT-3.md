# Email audit 3: accuracy, conversion and design (2026-12-04)

Every lifecycle email (10 sequences, 83 rendered steps including the unwired G1 and G9) and the five
partner emails stored in `platform_email_templates` were checked line by line against the code.
Preview them all with `npx tsx scripts/render-lifecycle-emails.ts <out-dir>`.

## Accuracy: what was wrong

| Claim in the emails | What the code does | Fixed in |
| --- | --- | --- |
| When access ends, "client galleries, booking page and website go offline / pause" | Nothing public goes offline (`src/lib/subscription.ts`, `middleware.ts`). The owner's dashboard locks (redirect to /billing), and every email and notification the business would send is skipped (`isLiveBusiness`). The booking page and website stay up and keep taking requests that nobody is told about. Delivered galleries stay open until the 90-day purge. | B7, B8, G3, G4, G5, G6, G7, G8 |
| Dunning: "your account pauses on {{pauseDate}}", "update your card anytime in 90 days and it switches back on" | past_due keeps full access; Stripe cancels on day 15 (`pauseDate`). After that, updating a card doesn't revive a canceled subscription: they subscribe again from Billing. | G3, G4, G5, G1 |
| D2 offered everyone the free 7-day reopen | Reopen only works for an expired, never-paid trial, once (`run-action.ts`). D also receives former customers from G8. | New `can_reopen` condition; D2 (reopen) / D2b (comeback $9) |
| "2-minute walkthrough" | The walkthrough lesson is 2:48. | A1, A2, C3, E1b |
| B5/B6 quoted "$263 for the first year" in body copy | True only for the trial intro offer; partner-referred trials get the partner discount instead (annual off by default). | Annual specifics now only in the `offerIntro` card, which already switches for partner-referred trials |
| Booking page "sends you the request" | It also offers open times (instant booking). | A5, B1, E2, C4, D1 |
| Deletion notices didn't say clients lose access | The purge deletes projects and media, so gallery links clients still have stop working. | H1 to H6 (shared copy), G5 |

Verified true and left as is: $29/mo, $288/yr, intro $24 x 3 or $263 first year (`intro-offer.ts`), $9
comeback first month (monthly only, `comeback-offer.ts`), friend $25 off and referrer one month of
credit even if not paying (`customer-referral-server.ts`), extend +7 days once, 14-day trial, partner
links give a discount and 30% commission on every payment with a 30-day hold, team members with their
own login, team pay, property websites, six website themes, town pages and service map, payments that
unlock downloads via the photographer's own Stripe.

## Conversion and design

- **Product screenshots** in the designed emails, as `![alt](image:key)` in the body: client gallery
  (A2, D1), booking page with instant estimate and open times (A5, B1), payments (B2), website (B4), team
  pay (E4), shared folder vs branded delivery (C3). JPEGs at 1040 px in `public/email/screens` (no WebP,
  which Outlook can't show), always with alt text and fixed width/height so nothing jumps.
- **Price cards** show the deal at a glance: a big price with the old one struck through ($24 ~~$29~~,
  $9 ~~$29~~, $288 ~~$348~~).
- **Founder letters** end their link with an arrow so the one action stands out without turning the
  note into a promo.
- The lapsed-access emails now carry a true, sharper reason to act: agents can still send requests
  from your booking page, and nobody is told.
- New P.S. lines on B1 and B6, a cleaner B5 value list, warmer partner emails signed by Jackson.

## Partner emails (database templates)

`partner_approved_existing`, `partner_approved_invite`, `partner_application_declined`,
`partner_payout_sent`, `partner_payout_skipped` were the untouched seed text. They now explain how the
program works (discount for photographers, commission for as long as they're subscribed, 30-day hold,
the fastest first post) and are signed by Jackson. Same variables as before. The previous text is in
`partner-templates-before-2026-12-04.json` if anything needs restoring.

## For Jackson to decide

- **Lapsed accounts keep their booking page and website online.** The emails now say so honestly. If
  the intent is that only the $5 pause plan keeps the site up, that's a product change (gate
  `/request`, `/site/*` and `/l/*` on the subscription) and the copy in B7, B8, G4, G7 would flip back.
- **The January 30 price rise.** Every "$29", "$24 for 3 months" and "$288" in the sequences and offer
  cards is hard-coded. They need a pass (and the intro/comeback math) before new prices go live.
