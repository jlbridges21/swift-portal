# Lifecycle email audit 2 (2026-12-04)

Scope: all 10 sequences in `src/lib/lifecycle/sequences/`, the renderer (`render.ts`), links, the engine's wait handling, and who is or would be enrolled today in production (read-only queries). Every email was rendered with sample data through `renderStepPreview` and screenshotted at 390 px and 600 px. The screenshots are in the session scratchpad (`audit2/before`, `audit2/after`).

Result: the validator reports 0 issues. eslint is clean on every touched file. Typecheck is clean on every touched file (see "Verification" for a checkout problem that breaks a plain `tsc` run).

## 1. Scorecard

Scores are out of 5, before and after this pass.

| Seq | Name | Strategy and timing | Subjects | Copy | Design | Data fit | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | Trial activation | 3 → 4.5 | 4 → 4.5 | 4 → 4.5 | 4 → 4.5 | 2 → 4.5 | 4 emails in 4 days collided with B and the cap. A1 said "create a project" to trials that already had one. |
| B | Trial conversion | 2 → 4.5 | 4 → 4.5 | 3.5 → 4.5 | 3.5 → 4.5 | 2 → 4 | Daily emails from day 5 to 8 broke the cap. Feature emails went to trials that hadn't delivered. The Drive story was told twice. B6 showed a row of zeros. |
| C | Win-back | 3.5 → 4.5 | 4 → 4.5 | 3 → 4.5 | 4 → 4.5 | 1.5 → 4.5 | All 5 real candidates have 0 projects. C1 promised "everything you built is saved" over four zeros. C6 landed inside the deletion week. |
| H | Data retention | 3.5 → 4.5 | 3.5 → 4.5 | 2.5 → 4 | 3 → 4.5 | 1.5 → 4.5 | Body and card repeated the same facts, and the reopen link appeared 3 times. "0 projects, 0 photos" notices went to empty accounts. The footer called these "about your billing". |
| D | Nurture | 4 → 4 | 4 → 4 | 3.5 → 4 | 4 → 4.5 | 3 → 4 | The comeback card said "your projects are where you left them" while D's own copy said they may be deleted. |
| E | Customer onboarding | 3 → 4.5 | 3.5 → 4.5 | 3.5 → 4.5 | 4 → 4.5 | 2 → 4.5 | "You're in" and "first month" read wrong for the 5 customers who paid 10 to 33 days ago. E exited into F on day 45, so the annual offer came the day after NPS. |
| F | Customer growth | 3.5 → 4.5 | 4 → 4 | 3.5 → 4 | 4 → 4.5 | 3 → 4.5 | The report preheader showed all-time totals above a one-month table. The referral CTA opened the public signup link. Silent NPS users never got a referral ask. |
| G | Dunning | 4.5 → 4.5 | 4 → 4.5 | 4.5 → 4.5 | 4 → 4.5 | 4 → 4.5 | The business name in subjects could exceed 50 characters. |
| G | Cancellation | 3.5 → 4.5 | 4 → 4 | 4 → 4.5 | 4 → 4.5 | 4 → 4 | G8 (+30 days) landed at the same moment as H1 (access end +30 days). |
| P | Partners | 3.5 → 4 | 4 → 4 | 3.5 → 4 | 4 → 4.5 | 3 → 4 | P6 said "a month since you joined" to partners approved 100 days ago. The report said "last month" over lifetime totals. "1 clicks". |

## 2. Who is enrolled, and what they would get first

Read-only queries against production on 2026-12-04:
- `lifecycle_sequences`: only `trial_activation` is active (activated 2026-12-04 22:13 UTC).
- `lifecycle_enrollments`: 0.
- `lifecycle_step_events`: 0.

The candidates come from `findTriggerCandidates` plus `buildBusinessContext`.

| Group | Who (today) | Before this pass | After |
| --- | --- | --- | --- |
| A, 4 trials | Vishal (day 0, nothing set up), Dark Water Creatives (day 1, has a project, branding done), Mack (day 3, nothing), Gateway Aerial Media (day 13, delivered) | Everyone got A1 "create your first project", including Dark Water, which already had one. Mack (if enrolled by hand on day 3) would get A2, A3 and A4 on days 4 to 6, then A6 six days later on day 12, after B's offers. | Vishal and Mack get A1. Dark Water gets **A1b** ("one step to your first gallery: deliver it"). Gateway hits the goal before any email (already delivered). A6 now runs on the trial clock (5 days before the trial ends), so a late enrollee gets it on day 9 or not at all. |
| B, 1 trial | Gateway Aerial Media: delivered 11 days ago, trial ends 2026-12-05 | A manual enrollment today would send A5 "your first gallery is out" (11 days late), then B1, B2, B3, B4, B5 and B6 one after another, because every until-wait had already passed. The cap would then push B7 past the end of the trial. | The engine's catch-up rule (section 4) skips every stale or superseded B email, so only the most relevant one goes out (B7 if within 24 hours). A5 is still sent on entry. **Recommendation: don't enroll Gateway into B by hand.** Its trial ends tomorrow, and the legacy `trial_ending_1d` and `trial_ended` emails still run while B is paused. |
| C and H, 5 expired trials | Expired 11 to 52 days ago. **All 5 have 0 projects, 0 deliveries and 0 photos.** One has 1 client. | C1 "Your fuckall galleries are still here" (a real business name) above four zero tiles, then deletion notices listing "0 projects, 0 photos, 0 clients, about 0 B". | C opens with **C1b** (never started: a one-click reopen and a setup call) and no stats. H sends **only H1 and H6** to accounts without projects (the purge requires both), with no H2 to H5 and no H7. The deletion card lists only non-zero counts, or "Any client details, projects and uploads in your account". Business names were removed from C1's subject. |
| D | 0 dormant | n/a | n/a |
| E, 5 customers | Paid between 2026-11-01 and 11-24. 2 are monthly, 3 annual. One (JCL Aerial, annual) has 0 projects. None has a booking page. | E1 "You're in" a month after payment. E5 "Your first month on ShootPortal" on day 63 for these customers. JCL got "set up your booking page" without ever having delivered. | E1 reads true at any time ("Thank you for being a ShootPortal customer"). JCL gets **E1b** (thank you, plus "let's get your first gallery out"). E5 is "Your {{month}} on ShootPortal". E2 is no longer "week one". E waits until day 60 before handing over to F. |
| F | 0 yet | n/a | n/a |
| G | 0 dunning, 0 canceled | n/a | n/a |
| P, 9 partners | 7 have 0 clicks and were approved 20 to 102 days ago. 2 have 7 clicks (Jacob, Geno). 2 of the 9 are named Jackson and look like the founder's own test partners. | P2 on day 3 is fine at any age. P6 said "about a month since you joined" to partners approved 3 months ago. | P6 no longer dates it. **Exclude the two "Jackson" partners before an "Enroll existing" run.** They look like the owner's own accounts. |

Late entrants in general: the copy in A1, E1, E2, E5, E6 and P6 no longer assumes the enrollment day equals the trigger day, and the engine skips stale until-wait emails in every sequence.

## 3. Strategy and timing: what changed and why

### The cap problem, A plus B in one trial (the biggest issue)

The engine caps marketing at **1 per 20 hours and 4 per 7 days**. It retries a capped email every 20 hours with no morning alignment and no deadline.

The old schedule for a trial that never delivers:
- days 0 to 3: A1, A2, A3, A4;
- day 5: B entry, then B1, B2, B3, B4 daily;
- day 9: A6;
- days 10 to 14: B5, B6, B7, B8.

That is 13 emails in 14 days. After day 3 the cap is full, so B1 retries at 5:30 AM, then 1:30 AM, and lands on day 8 in the evening. Everything after it slides. B7 ("ends tomorrow") could arrive after the trial ended.

The new schedule, at most one email per day and at most 4 in any 7 days:

| Day | Not delivered | Delivered on day 2 |
| --- | --- | --- |
| 0 | A1 or A1b | A1 or A1b |
| 1 or 2 | A2 (no project) | A2 (no project) |
| 2 or 3 | A3 (project, no logo) | A5 celebration (on delivery) |
| 3 | A4 (not delivered) | |
| 5 | (B enters, no email) | B1 booking (if missing) |
| 7 | B3 founder check-in | B3 founder check-in |
| 9 | A6 7 more days (once) | B2 payments, else B4 website, else B5 price math |
| 11 | B6 offer | B6 offer |
| 13 | B7 ends tomorrow | B7 ends tomorrow |
| 14 | B8 or B8b | B8 or B8b |

Changes behind it:
- **A2 waits "next morning, at least 20 hours"** (`waitNextMorning`). A1 goes out at signup time, so a fixed 1-day wait to 9:30 AM was under 20 hours for any afternoon signup and got capped.
- **A3 (branding) only goes to trials that have a project.** A blank account already got A2 that morning. Branding before a first project is the wrong job.
- **B's no-delivery path has no feature emails.** A is still working on the first delivery. A stuck trial now hears about one thing.
- **B5 was the same Drive story as A4.** It is now "the price math" and goes only to delivered trials that already have payments and a website (the third choice in the day-9 slot).
- **B delivered path: one feature email at a time**, every other day: booking on day 5, payments or website on day 9.
- **A6 moved to the trial clock** (`waitUntil trial_end -5`), so extended and late trials line up with B.
- **B8b** for trials that never made a project. It offers the one-click reopen, which works the moment the trial expires.

### Other sequences

- **E waits 15 more days after NPS** (`e_wait_day60`) before moving to F. Before, the move fired on day 45, so F3 (the annual offer) came the next morning.
- **G8 at +21 days instead of +30.** H1 goes out 30 days after access ends, which is the same moment. The key `g_wait_30_days_after_end` was kept (enrollments may reference it). Only its offset changed.
- **C6 moved from day 90 to day 96.** H6 is on day 89, the deletion on day 90 and H7 on day 91. A marketing "going quiet" note in the middle of the deletion week contradicted the notices. C6 now goes out after H7 and checks the purge first. C6 ("keep your work") only goes to accounts that still have projects. Everyone else gets C6b, a short goodbye with the $9 price and a referral link (it no longer repeats H7).
- **F referral ask now also goes to customers who didn't answer NPS.** Before, only promoters ever saw F4, and most people don't answer NPS. Passives and detractors (0 to 8) still get no asks.
- **H skips the countdown for accounts with no projects.** They get H1 and H6 (the purge needs both), and no H7. The has-project checks run before the purge.

### Overlaps checked for one person

- **A plus B:** see the table above. Max 4 in 7 days and never 2 on a day.
- **B8 plus C1:** day 14, then day 17.
- **C plus H:**
  - C4 (day 28) vs H1 (day 30);
  - C5 (day 56) vs H2 (day 60);
  - nothing from C between day 56 and day 96;
  - H3 to H7 are billing-stream (not capped).
- **G cancellation plus H:** G7 (end -3) and G8 (end +21) vs H1 (+30) and H2 (+60).
- **E plus F:** handover on day 60, with nothing on the same day.
- **G dunning plus E or F:** these can coincide on the same morning, because billing mail isn't counted by the cap. This needs engine work (section 7).

## 4. Engine rules added (`engine.ts`)

- **Catch-up rule, every sequence (generalized from H).** When an `until` wait's moment has already passed, the email it leads to (through any condition steps) is skipped in two cases:
  - **stale:** the wait target is more than 24 hours in the past (`past_due_notice`);
  - **superseded:** the next `until` wait after that email has also passed (`superseded`).

  A late enrollee (for example a trial entering B on day 13) gets only the email after the **last** passed wait, and only if it is within 24 hours. B8, after the trial-end wait, still sends within 24 hours. `h6_final_notice` is never skipped, because the purge requires it.
- **`until` waits are re-checked on wake.** Before, a wait woke at the time stored when it started. If A6 extended the trial by 7 days in the meantime, B6 ("3 days left") still went out on the old date. Now an `until` wait whose anchor moved later waits again.

## 5. Subject lines and preheaders

Lengths are after filling the sample values. Every subject is 30 to 50 characters, and every preheader is 40 to 90. A second check with long values (a 25-character business name, "September 30, 2027", "Wednesday", "Christopher") found 3 subjects over 50 characters. All 3 are fixed.

**With no first name**, subjects now drop the ", {{firstName}}" instead of saying "there". For example "Want 7 more days with ShootPortal?", not "Want 7 more days with ShootPortal, there?". This is `dropEmptyNames` in render.ts. It applies to the subject, preheader, eyebrow, headline and button labels, while the body keeps "Hi there,". Three subjects drop to 27 or 28 characters when there's no name, which is fine on mobile.

### Changed emails

| Email | Before | After |
| --- | --- | --- |
| A1 | Welcome to ShootPortal, {{firstName}}. Start here / *One thing to do first. It takes about 5 minutes.* | (subject kept) / *One 5-minute test that shows you exactly what your agents will see.* |
| A1b (new) | n/a | One step to your first gallery, {{firstName}} |
| A2 | Your first delivery, start to finish in 5 minutes | Your first delivery in 3 steps, about 5 minutes |
| A3 | Make every gallery look like {{businessName}} | Put your logo on your first gallery, {{firstName}} |
| A4 | (kept) / *They see the link before they see a single photo.* | *A Drive link made my photos look like a side gig. Here's what changed that.* |
| A5 | (kept) / *Your client has it now. Here is what happens next.* | *Your client has a gallery with your name on it. Here's what gets you paid next.* |
| B5 | How one photographer stopped using Google Drive | What ShootPortal costs you per shoot |
| B6 | Keep {{businessName}} live and save $15 | Your trial price ends {{trialEndDay}}, {{firstName}} |
| B4 | Your {{businessName}} website is already live | Your {{businessName}} website is ready |
| B8b (new) | n/a | Your trial ended before you got started |
| C1 | Your {{businessName}} galleries are still here | Your ShootPortal galleries are still here |
| C1b (new) | n/a | Want a real try at ShootPortal, {{firstName}}? |
| E1 | You're in. A real thank you, {{firstName}} | A real thank you from the founder, {{firstName}} |
| E1b (new) | n/a | Thanks, {{firstName}}. Now your first gallery |
| E2 | 3 things paying photographers set up in week one | 3 setups that make ShootPortal pay for itself |
| E5 | Your first month on ShootPortal, by the numbers | Your {{month}} on ShootPortal, by the numbers |
| F2 | (kept) / *Deliveries: {{deliveryCount}}. Collected: {{paymentsCollected}}.* (all-time, above a one-month table) | *Your {{month}} deliveries, new clients and payments, next to the month before.* |
| G3 | Update your card to keep {{businessName}} live | Update your card to keep your galleries live |
| G5 | Last notice before {{businessName}} pauses | Last notice before your account pauses |
| H1 | Your photos will be deleted on {{deletionDate}} | Notice: your data is deleted on {{deletionDate}} |
| H6 | Final notice: your photos are deleted tomorrow | Final notice: your data is deleted tomorrow |
| P5 | (kept) / *Clicks: … Trials: … Earned: …* (called "last month") | *Totals so far. Clicks: … Trials: … Earned: … Plus one tip.* |

Why these changes:
- Subjects that only work when the account has photos ("your photos will be deleted") went to accounts that had none.
- The business name in a subject is user-entered (real ones today include "fuckall", "Vishal gore" and "Mack"). It also pushes subjects past 50 characters. It stays in the body.
- "Save $15" undersold the offer and wasn't immediately clear. "$24 a month" names the price.

Other preheader rewrites: A2, A6, B1, B2, B3, B7, B8, C1, C2b, C3, C4, C6b, E3, H1, H5. Each now adds information instead of repeating the subject.

Spam triggers: there are no "!" marks, no ALL CAPS, no "free!!!", and there's one emoji per celebration. "Free" appears only for a real free thing (the reopen or the setup call).

## 6. Copy

- **One CTA, named by its outcome.** For example:
  - "Keep my account" became "Subscribe for $24 a month";
  - "Reopen for 7 days" became "Reopen my account for 7 days";
  - "Deliver your first gallery" became "Send a test gallery to myself";
  - "See the comparisons" became "See how ShootPortal compares".
- **B3** says "takes $5 off each of your first 3 months" instead of "saves you $15", which was correct but unclear.
- **Claims checked against code and DESIGN.md:**
  - **Removed "We credit what's left of your current month"** (offerAnnual card). There's no monthly-to-annual proration in the billing code (`start-plan-now` uses `proration_behavior: "none"`).
  - **"Switching takes one click" (F3)** became "switch from Billing in about a minute".
  - **offerComeback card:** "Your projects, galleries and settings are right where you left them" was false for D (sent after the purge) and for empty accounts. It now reads "Your login, branding and settings are still here, and anything not yet deleted comes back as you left it."
  - **C2a CTA:** "Go annual for $24 a month" became "Go annual: $288 a year", since the checkout is the yearly charge.
  - **Setup call length:** A6 said 15 minutes, C2b 20 and G9 15. It's 15 everywhere now.
  - **C2 to C5** say "anything you added", not "your projects and photos", so the copy is true for all 5 current expired trials.
  - **E3** no longer says "make it payments" to customers who already use payments.
  - **G4** P.S. lost its stray inline "Jackson" (the sign-off follows it).
  - Pluralization: "**{{clicks}}** clicks" became "Clicks so far: **{{clicks}}**". The deletion card says "1 project" and "1 client" and hides zero lines. The H bodies no longer embed counts, because the card shows them.
- **Duplication removed:**
  - H1, H3, H4 and H5 bodies repeated the card's "what gets deleted" and "how to keep it", and each had a "reopen" secondary CTA. That put the reopen link in 3 places, and it showed even to canceled customers, who can't reopen.
  - B6 said the offer 3 times (body, card, secondary).
  - B5 lost its card, because its bullets carry the price.
  - C4 and C1b each repeated their CTA link inline.
- **P.S. use:**
  - A5 gained "send the gallery to an agent you want more work from" (a growth loop).
  - C5 gained a no-pressure referral line.
  - Letter P.S. lines are kept short.

## 7. Design and rendering (`render.ts`)

- **Bulletproof buttons.** A VML `v:roundrect` for Outlook on Windows, and a padded table cell with a block link elsewhere. Outlook used to make only the text clickable.
- **Removed the "Button not working? …" line** under every button. It doubled the link count in every designed email and pushed the sign-off off the first mobile screen.
- **Outlook head.** Added the VML namespaces, the `PixelsPerInch` setting and an `mso` Arial font fallback (Inter isn't available there). Also added an Apple data-detector reset, so dates and addresses don't turn into blue links.
- **Setup bar.** The segments are table cells with `bgcolor`. They used to be `div` backgrounds, which Outlook drops.
- **Stats block.** It is hidden when all four numbers are 0, since "0 projects, 0 deliveries" reads as "you did nothing". B6 now works for trials that never delivered.
- **Deletion card.** Pluralized, lists only non-zero lines, has a fallback line for empty accounts, and shows the storage size only when there are photos.
- **Footer.** H notices say "This is an account notice about the data stored in your account". They used to say "…about your billing".
- **Dark mode.** `color-scheme: light only` is kept. Apple Mail honors it. Gmail's apps can still force-invert. The palette inverts acceptably: indigo stays readable, and the red card becomes dark red with light text. The logo and headshot have their own backgrounds, so nothing disappears. This wasn't changed further.
- **Images.** Two images per email: the 28 px icon (`alt=""`, decorative next to the wordmark) and the 48 px headshot (alt text set). Both have width and height set. The image-to-text ratio is fine.
- **Plain text.** Each block's text is included. Links appear as "label: url". The "Button not working" line is gone from the HTML (it was never in the text). The footer and unsubscribe are kept.
- I rendered and looked at every email at 390 px and 600 px, before and after.

## 8. Personalization and data

- **Empty first name:** see section 5. Real data has one business whose owner's first name is the business name ("Mack").
- **Zero values:**
  - stats hidden when all zero;
  - deletion card lines hidden when zero;
  - C, H, B8 and E branch on `has_project` or `has_delivery`, so nobody gets "everything you built" with nothing built.
- **F2 preheader** used all-time totals above a last-month table. It no longer shows numbers.
- **P5** called lifetime totals "last month". It now says "totals so far".

## 9. Visibility and growth loops

What exists, strengthened in copy:

| Loop | Where | Change |
| --- | --- | --- |
| Referral ($25 off, a free month) | F2 reports (secondary link), F4, F1 | The `referral` link now opens the referral card on Billing (`/billing#referral`) instead of the public `/r/<code>` link, which would have set a referral cookie on the referrer's own browser and landed them on signup. F4 gives two concrete places to share and a one-line script. F4 now reaches NPS non-responders too. |
| Referral from people who leave | C5 P.S., C6b | New: "If ShootPortal wasn't for you but a photographer friend might like it, your link gives them $25 off." This is the end-of-trial "tell a friend". It is soft and placed after the reason survey, never before. |
| Review ask (Google) | F5, NPS-gated (9 to 10 only) | Three prompt questions to make writing easy. |
| Milestone sharing | F1 | Suggests posting a screenshot (agents like busy photographers), then the referral. |
| Agent-facing loop | A5 P.S. | "Send the gallery to an agent you'd like to work with more." |
| Partner activation | P2 (day 3), P3, P6, P5 tips | P6 copy works at any partner age. Reports say "totals". |

Product work (not copy):
1. **The referral URL in the email itself.** Emails can only link to the Billing card, because there's no `{{referralUrl}}` variable. A copyable link in F4 and F1 would remove a click. This needs a `LifecycleVariable`, which is a types.ts change for the integrator.
2. **Milestone share image.** F1 asks people to screenshot. A generated "50 galleries delivered" image (an OG-image route) with a share link would be the real loop.
3. **"Delivered with ShootPortal" footer.** It's in place on galleries (the Actions builder). Nothing in the sequences can measure it yet. Add `src=gallery` signups to the referral metrics tile.
4. **`LIFECYCLE_REVIEW_URL` and `LIFECYCLE_SETUP_CALL_URL` must be set in production.** They aren't in `.env.local`. Without them, "Leave a Google review" and "Book a 15-minute setup call" open an email to Jackson, which is a broken promise in F5, A6, C1b, C2b and G9.
5. **A `price_rise_window` condition**, true from 2026-12-30. B6, B7 and F3 should switch to the "Lock in $29 before the price rises on January 30" pitch. Date-based copy can't be done with today's condition keys.
6. **The partner P1 approval and P4 first-trial emails** are event-driven outside the sequence. Check that they exist and use the new design.
7. **A share kit for customers**, like the partner kit: ready posts for agents ("here's how I deliver"). It's the agent-side growth loop.

## 10. Benchmark against top lifecycle programs

| Practice | Status |
| --- | --- |
| Behavior-triggered onboarding | Yes. A branches on project, branding and delivery. B branches on booking, payments and website. E branches on delivery. |
| Day-0 value | A1 and A1b: one 5-minute test delivery to yourself. |
| Activation checklist | The setup block (5 steps) in A2, A3 and A5. E3 has a 6-tool list. |
| Mid-trial check-in | B3 on day 7, a founder reply-ask. |
| End-of-trial urgency with offer | B6 (day 11), B7 (day 13), B8 (day 14). The deadline is honest: the trial price really ends with the trial. |
| Trial extension for the stuck | A6 (once, on day 9, the trial clock). B8b offers a reopen. |
| Win-back | C with a reason survey and branches, the $9 offer, and a break-up email. Paths for both "never started" and "had work". |
| Annual upsell | F3 in month 2 and month 5 (monthly payers only). |
| NPS-gated review and referral | F5 review for 9 to 10 only. Referral for promoters and non-responders. |
| Dunning | G2 to G5, billing stream. |
| Cancellation save | G6 and G7 one-click keep, then G8 comeback. |
| Gaps that need product or engine work | Card-expiring (G1) and low-usage (G9) have no sequence key (types.ts). There's no marketing suppression while past due or pending cancel (see below). |

## 11. Needs engine or product work (not done here)

1. **Capped retries ignore deadlines.** A capped marketing email retries every 20 hours, at any hour, forever. Suggested fix: retry at the next 9:30 AM local, and drop the email (as `superseded`) when the next `until` wait has passed. The schedule above avoids the cap, but manual enrollments and overlapping sequences can still hit it.
2. **Billing mail doesn't count toward the cap.** Dunning (G) or H notices can land on the same morning as a marketing email.
3. **No marketing while past due or pending cancel.** F's monthly report and the annual offer still go to customers who are past due or have cancel-at-period-end set. There's no condition key for either. Add `is_past_due` and `cancel_pending` (types.ts), or suppress in the engine's `marketingGate`.
4. **F6 renewal reminders are marketing-stream.** An unsubscribed annual customer gets no renewal notice. Several US states require one for auto-renewing annual plans. Move F6 to a billing sequence. The validator allows billing only in G and H, so this is a types and validator change.
5. **A `delivered_recently` condition.** A5 is still sent on entry to B even when the delivery was days ago (only possible with "Enroll existing"). The copy no longer says "just".
6. **Until-waits send at the time of day the trial started**, not 9:30 AM. That's the user's own active hour, so it's acceptable, but a 2 AM signup means 2 AM emails. A "same-day 9:30 AM" alignment mode in `waitTarget` would fix it. I didn't use fractional offsets as a workaround, because the console label would show "1.6 days".
7. **Console typecheck errors** in `src/lib/lifecycle/console-data.ts` (lines 665 to 667, `never` type). This file belongs to another builder and wasn't touched.

## 12. Risk for emails already in flight

- Only `trial_activation` is active, with 0 enrollments at audit time. A new trial (Vishal, day 0) may enroll before this ships.
- **No existing step key was renamed or removed.** `h6_final_notice` is unchanged.
- New keys:
  - A: `a_if_project_start`, `a1b_welcome_project`, `a_if_project_for_branding`;
  - B: `b_if_delivered_mid`, `b_if_project_end`, `b8b_trial_ended_empty`;
  - C: `c_if_project_start`, `c1b_never_started`, `c_if_project_end`;
  - H: `h_if_has_data`, `h_if_data_final`;
  - E: `e_if_delivered_start`, `e1b_thank_you_first_gallery`, `e_wait_day60`;
  - F: `f_if_nps_answered`, `f_wait_referral_quiet`.
- Changed entries: A (`a_if_project_start`), C (`c_if_project_start`) and E (`e_if_delivered_start`). An enrollment already past its entry is unaffected.
- **Changed wait definitions:**
  - `a_wait_day1`: 1 day became next morning, at least 20 hours later;
  - `a_wait_day9`: 6 days became 5 days before the trial ends;
  - `b_wait_day6`: -8 became -7, on the not-delivered path;
  - `b_wait_day8`: -6 became -5;
  - `b_wait_day10`: -4 became -3;
  - `c_wait_day90`: 34 became 40 days;
  - `g_wait_30_days_after_end`: +30 became +21.

  An enrollment already sleeping in one of these keeps its stored wake time. On wake, `until` waits re-check the new target: a later target waits again, and an earlier one proceeds. Day waits proceed as before.
- **Rewired B graph:** the B5 position and the B2/B4 order changed. B has never been active (0 enrollments), so there's no in-flight risk.
- **The engine catch-up rule now applies to every sequence.** An in-flight enrollment whose until-wait passed more than 24 hours ago skips that email instead of sending it late. That's the intent.

## Verification

- `validateSequences()`: 0 issues.
- `npx eslint` on render.ts, links.ts, engine.ts and sequences/*.ts: clean.
- **Typecheck.** A plain `npx tsc --noEmit -p .` currently reports about 480 errors from **159 iCloud "dataless" files in this checkout** (`ls -lO` shows `compressed,dataless`, for example `src/lib/app-settings.ts`). They read as empty and can't be downloaded from here. I typechecked against a scratchpad config that maps those paths to their `git show HEAD:` contents. Result: no errors in any file I touched. The only lifecycle errors are in console-data.ts (item 7 in section 11). Materialize the checkout (Finder: Download Now, or turn off "Optimize Mac Storage") before the integrator's final `tsc`.
- No git writes, no database writes, no email sent, no dev server.
