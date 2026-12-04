# ShootPortal Email Marketing Revamp

Dec 4, 2026 · @Jackson

## Executive summary

ShootPortal's automated email today is a set of billing alarms, not a marketing program. It sends 12 emails, and the only ones a trialing business ever gets are four countdown notices to pay. Of 19 businesses, 5 pay and 7 let their trial expire. Those 7 get one email, then nothing.

The companies you want to match (Notion, Calendly, Loom, HoneyBook, Dubsado) treat email as the product's second interface. Every email moves the reader one step closer to a result in the product, and the payment ask comes after they've already got value. This document replaces the 12 notices with a 60-email lifecycle program: 7 sequences for businesses and 1 for partners. Behavior decides who gets what, so a typical trial sees 8 to 10 of them. It also redesigns how every email looks and lists the infrastructure fixes it needs.

**The five moves that matter most, in order:**

1. **Make the first delivery the goal of the trial.** A photographer who sends one client gallery through ShootPortal has felt the product. Every trial email points at that one action until it happens, then at the next one: branding, booking page, payment.
2. **Fix the sending foundation before adding volume.** The domain has two DMARC records, which is invalid. Emails have no unsubscribe link, no one-click unsubscribe header, no plain-text version and no preview text, and open and click tracking are off. Gmail and Yahoo's bulk-sender rules expect a one-click unsubscribe on marketing email, and more email on this setup risks the spam folder.
3. **Put the offer in front of people.** "Subscribe during your trial and save $15" exists in the code, but no email says it. It should be in every email from day 7 on, with a one-click checkout link.
4. **Win back every expired trial.** Send a 6-email sequence over 90 days with a 7-day reactivation, a founder note and a case study. Today this group outnumbers paying customers 7 to 5.
5. **Turn paying customers into a growth channel.** Add milestone emails, an annual-plan upgrade, a referral program and "Delivered with ShootPortal" on client galleries. Every delivery reaches an agent who works with other photographers.

**What to expect.** These ranges are typical for a well-run program for a small-business SaaS with a 14-day trial; they are not ShootPortal measurements.

| Metric | Today | Target after 90 days |
| --- | --- | --- |
| Trial to paid | 5 paid of 12 trials that have ended (about 42%, small sample) | 55 to 60% |
| Trials that deliver a first gallery | Not measured | 70% |
| Expired trials won back | 0 | 10 to 15% |
| Monthly payers moved to annual | Not measured | 20 to 30% |
| New trials from customer referrals | 0 | 15 to 20% of signups |

The rest of the document covers:

- what exists and how it grades;
- the infrastructure fixes;
- the strategy and the new design system;
- each sequence with its subject lines and copy outline;
- what to do beyond email;
- how to measure it and the order to build it.

### Decisions and setup done (December 4, 2026)

- **Comeback offer** for expired trials: $9 for the first month, then $29.
- **Pause:** $5 a month, keeping the website and galleries online.
- **Customer referrals:** give $25, get a free month.
- **Price increase:** January 30, 2027. Trials and expired trials hear "Lock in $29" from December 30. Current customers keep $29.
- **"Delivered with ShootPortal"** on client galleries and emails: on by default, with an off switch.
- **SMS:** not now.
- **DNS:** one valid DMARC record with reports to dmarc@shootportal.app, and one root SPF record.
- **Click tracking:** on, through news.shootportal.app. Open tracking stays off.
- **Replies:** go to jackson@shootportal.app.
- **Stripe:** its own failed-payment and card-expiring emails are off.
- **Footer:** a small, discreet mailing address.

## Audit of the current program

The current program earns a D overall. It reliably sends the right notice on the right day, but it never sells, teaches or builds a relationship. One daily job (8:30 AM Central) checks every business against 12 fixed templates; nothing reacts to what a business does in the product.

### The 12 emails that exist today

| Email | When it sends | Subject today | Grade | Main problem |
| --- | --- | --- | --- | --- |
| Trial ending, 7 days | 7 days before trial ends | Your ShootPortal trial ends in {{daysRemaining}} days | D | The first email a new trial gets is about paying. Sent on day 7 of a 14-day trial, after a week of silence. |
| Trial ending, 3 days | 3 days before | Your ShootPortal trial ends in {{daysRemaining}} days | D | The same subject as the 7-day email, so it reads as a duplicate. No reason to act now. |
| Trial ending, 1 day | 1 day before | Your ShootPortal trial ends tomorrow | C | Clear urgency, but "avoid losing admin access" is the only reason given. No offer, no recap of their work. |
| Trial ended | The day it ends | Your ShootPortal trial has ended | D | "Your portal is locked" with no softer path back, and nothing after it. |
| Payment failed | The day a renewal fails | Action needed: ShootPortal payment failed | C | Fine subject. Doesn't say when access stops or link straight to the card update. |
| Payment failed, follow-up | 3 days later | Still need a payment update for {{businessName}} | C | Only one follow-up. Stripe retries for longer than this. |
| Subscription canceled | The day it ends | Your ShootPortal subscription was canceled | D | No question about why, no pause option, no win-back offer. |
| Partner approved, existing account | On approval | You're approved for the ShootPortal Partner Program | C | Lists links but gives no plan for the first referral. |
| Partner approved, invite | On approval | You're invited to the ShootPortal Partner Program | C | Same as above. |
| Partner application declined | On decline | Update on your ShootPortal Partner Program application | B | Polite and clear. Could suggest the customer referral program instead. |
| Partner payout sent | When a payout goes out | Your ShootPortal commission payout of {{payoutAmount}} was sent | B | Good. Missing a nudge to refer more. |
| Partner payout on hold | When a payout can't be sent | Finish Stripe setup to receive your {{payableAmount}} commission payout | C | Shows Stripe's raw reason text instead of what to click. |

Emails that don't exist and every top SaaS sends:

- a welcome email;
- onboarding tips tied to what the user has or hasn't done;
- a first-success celebration;
- a mid-trial check-in;
- a post-expiry win-back;
- a thank-you after the first payment;
- usage milestones;
- an annual upgrade offer;
- a referral ask;
- a review request;
- a renewal reminder before the annual charge;
- product update news.

### Scorecard

| Area | Grade | What we found |
| --- | --- | --- |
| Strategy and coverage | F | No onboarding or nurture. Nothing after a trial expires. Paying customers hear only about billing problems. |
| Triggers | D | Every email is time-based. Nothing reacts to a first project, branding, a booking page or a delivery. |
| Copy | D | Four short system notices signed "ShootPortal". No benefit, story, proof or personality. The bare billing URL is the only call to action. |
| Subject lines | D | Two emails share a subject. None names the business or the value they'd lose. |
| Offers | F | The subscribe-and-save discount ($15 off over 3 months, or $25 off annual) is built and never mentioned. |
| Design | C | Clean card layout, but a 160 px logo in a dark header pushes the message below the fold on a phone. No preview text, and the body is plain paragraphs. |
| Sender and voice | D | From "ShootPortal" at a noreply address. Nobody to reply to, no founder voice. |
| Deliverability and compliance | D | Invalid DMARC (two records). No unsubscribe link, no one-click unsubscribe header, no plain-text part. |
| Tracking | F | Open and click tracking are off in Resend. No link tags. Nothing links an email to a later payment. |
| Tooling | B | A solid base: editable templates, test sends, exact sent-email previews, idempotent daily sending. It lacks branching sequences, segments and A/B tests. |

## Infrastructure audit

The sending code is sound, but the domain setup and compliance basics must be fixed before any volume is added. Resend sends from shootportal.app with DKIM verified, and the daily job never double-sends. Everything below was checked on December 4, 2026.

| Item | Today | Fix | Why it matters |
| --- | --- | --- | --- |
| DMARC | Two TXT records at \_dmarc.shootportal.app, both p=none | Delete one. Keep `v=DMARC1; p=none; rua=mailto:<reports address>` for 2 weeks, then move to p=quarantine | Two records count as no record at all. Gmail and Yahoo require a valid DMARC record from bulk senders. |
| SPF on the main domain | Two SPF records at the root: one with Google and Hostinger, one with Hostinger only | `Delete the Hostinger-only record; keep the one that includes _spf.google.com` | Two SPF records make SPF fail outright, so mail sent from your Google Workspace inbox can land in spam. |
| DKIM | Verified for Resend | No change |  |
| Unsubscribe | No link, no List-Unsubscribe header; only a super-admin "suppress lifecycle emails" switch | A preference page with three groups (Billing and account, always on; Tips and product news; Offers), a footer link, and the RFC 8058 one-click List-Unsubscribe header on non-billing email | CAN-SPAM requires an unsubscribe on marketing email. Gmail and Yahoo have required the one-click header from bulk senders since February 2024, and treat it as a trust signal at any volume. |
| Postal address | None in the footer | Add a business mailing address to every marketing email | CAN-SPAM requirement. |
| Plain-text version | HTML only | Generate a text part for every send | Improves spam scoring and readability on watches and in some clients. |
| Preview text | None, so inboxes show the first words of the HTML | A hidden preheader line on every email | The second-most-read line after the subject. |
| From and reply-to | "ShootPortal" at noreply@shootportal.app | Lifecycle and marketing from "Jackson at ShootPortal" at jackson@shootportal.app; billing from "ShootPortal Billing" at billing@shootportal.app; replies to a monitored inbox | A noreply address tells people not to talk to you. Replies are free deliverability signals and sales leads. |
| Open and click tracking | Off in Resend (click tracking turned on through news.shootportal.app on December 4) | Turn on click tracking for marketing streams. Use opens only as a rough signal (Apple Mail inflates them). Add UTM tags to every link. | Without it you can't tell which email converts. |
| Sending streams | One stream for everything | Split transactional (billing, sign-in) and marketing onto separate subdomains, e.g. mail.shootportal.app and updates.shootportal.app (news.shootportal.app is now the click-tracking domain) | A spam complaint on a marketing email can't then hurt password and billing email delivery. |
| Triggers | One daily time check | Event triggers from the product (project created, gallery delivered, branding saved, booking page published, payment added) plus the daily check | Behavior-based emails convert several times better than calendar ones. |
| Data available to emails | Business name, owner name, plan, price, trial dates, billing link | Add counts and dates per business: projects, deliveries, clients, galleries viewed by clients, booking requests, payments collected, last login | Lets an email say "You've delivered 3 shoots to 2 clients" instead of "your trial ends". |
| Send logs and previews | Two logs plus exact HTML copies (v149) | Add one log for all marketing sends, with sequence, step, variant, opened, clicked and converted | Needed for per-email conversion reports and A/B tests. |
| Frequency control | None | Max 1 marketing email a day and 4 a week per person; billing always goes through | Stops sequences stacking on the same person. |
| Quiet hours | All send at 8:30 AM Central | Send at 9 to 10 AM in the business's own time zone, Tuesday to Thursday for news | Better open rates, and it doesn't wake up a West Coast photographer at 6:30. |

**Build or buy.** Two options:

1. **Keep it in-house.** The existing templates, logs and preview pieces are a good base. Extend them into a sequence engine with steps, conditions, exit rules and variants. This keeps everything next to the product data with no extra monthly cost, and is the recommendation at this size.
2. **Add a dedicated tool** such as Customer.io or Loops, fed product events. It's quicker to iterate on copy without code, but adds cost and a second source of truth.

Revisit at about 200 paying customers.

## The new strategy

Every business moves through one lifecycle, and each stage has exactly one job for email. When a business finishes a stage's goal, it leaves that stage's sequence at once and enters the next. That exit rule is what separates a program from a drip.

&#91;embedded content: lifecycle stages and the sequence each one runs\]

| Stage | Who is in it | The one job | Sequence |
| --- | --- | --- | --- |
| Trial, not activated | Signed up, no gallery delivered yet | Get the first client delivery out | A. Trial activation |
| Trial, activated | Delivered at least once, not paying | Show the full value, then convert with the offer | B. Trial conversion |
| Expired | Trial ended without paying | Bring them back for one more try | C. Win-back |
| Dormant | Expired 90+ days ago, still subscribed to news | Stay remembered until the timing is right | D. Long-term nurture |
| New customer | First 60 days of paying | Make the habit stick and get the second and third features in use | E. Customer onboarding |
| Established customer | Paying 60+ days | Grow the account: annual plan, referrals, reviews | F. Customer growth |
| At risk | Payment failed, low usage, or canceling | Keep them | G. Save and dunning |

Partners run on their own track (section "Partner program emails").

### Segments that change the copy

One sequence, different words. Each segment swaps examples, screenshots and the case study.

| Segment | How we know | What changes |
| --- | --- | --- |
| Real estate photographer | Services set up, or signup source | Examples use listings, agents and twilight shoots |
| Drone or aerial operator | Drone services or a drone-tool signup | Examples lead with aerial packages and the property website |
| Solo vs team | Team members added | Teams get team-pay and permissions content |
| Partner-referred | Signed up through a partner link | The partner's name in the welcome, and their discount repeated |
| Signed up from a free tool | Quote builder or calculator signup | The tool they used is the opening hook |
| Paid at signup (skipped trial) | Paid on day 0 | Skips the trial sequences, goes straight to customer onboarding |

### Cadence and rules

- **Speed matters most early.** The welcome goes within 1 minute of signup. Day 0 to 3 is when intent is highest, so the trial sends the most email in its first week.
- **No more than one marketing email a day** and four a week to one person. Billing and security email always go through.
- **Behavior beats the calendar.** If a business delivers a gallery on day 2, it skips the "how to deliver" email on day 3 and gets the celebration instead.
- **One call to action per email.** One button and one ask. A P.S. can carry a second, smaller link.
- **The founder writes the relationship emails** (welcome, check-in, win-back, cancellation): plain-looking, signed Jackson, replies go to a real inbox. Product and billing emails use the designed template.
- **Send in the reader's time zone**, 9 to 10 AM local time, so the email sits near the top of the inbox when they plan their day.

## New email design system

The redesign uses two templates instead of one: a **designed product email** for tips, milestones and offers, and a **founder letter** that looks hand-written. The best-performing SaaS programs mix both. The designed ones show the product; the plain ones get replies and land in the Primary tab.

&#91;image: Before and after: today's 3-day trial reminder, the redesigned 3-day reminder, and the founder welcome letter, each at phone size\]

All three are shown at phone width, using the Coastal Light Media demo business.

- **Left:** the current template, rendered exactly as it sends today. The logo fills the first screen, and the footer invites replies to a noreply address.
- **Middle:** the redesigned 3-day email (B6).
- **Right:** the founder welcome (A1).

### What changes from today's template

| Element | Today | New |
| --- | --- | --- |
| Header | Dark navy band, 160 px app icon centered, about 200 px tall | A slim 56 px white header: 28 px icon plus the "ShootPortal" wordmark, left-aligned. The message starts in the first screen on a phone. |
| First thing read | A 28 px bold title that repeats the subject | A small indigo eyebrow label ("DAY 3 OF YOUR TRIAL", "MILESTONE") above a 26 px headline that adds to the subject instead of repeating it |
| Body | Plain paragraphs with a raw URL line | 16 px text, 1.6 line height, 560 px max width, short paragraphs, the business's own numbers in bold |
| Visuals | None | A product screenshot or GIF in a rounded 12 px frame on every tips email: the actual screen they need to use, in light mode |
| Progress | None | A 5-step setup bar on trial emails (Branding, First project, First delivery, Booking page, Payments) with their own steps ticked |
| Button | Indigo, 16 px bold, 14 px radius | Indigo #4F46E5, 48 px tall, full-width on mobile, a verb that says the outcome ("Deliver my first gallery"), plus a plain link under it for clients that block buttons |
| Proof | None | A testimonial card or one-line stat block on conversion emails |
| Offer | None | A dashed-border coupon card with the saving, the deadline and "applied automatically" |
| Footer | One centered line about the account | Founder sign-off with a small photo, then grey 12 px footer: why they got it, manage preferences, unsubscribe, mailing address |
| Preview text | None | A written preheader on every email |
| Dark mode | Not handled | Colors chosen to survive Apple Mail and Gmail dark-mode inversion; a transparent-background logo; a light outline round screenshots |

### The design tokens

| Token | Value |
| --- | --- |
| Page background | #F6F7FB |
| Card | #FFFFFF, 1 px #E6E8F0 border, 16 px radius, 40 px padding (24 px on mobile) |
| Text | Headline #0B1020 26/32 px 700 weight; body #3B4256 16/26 px; small #6B7280 13 px |
| Accent | Indigo #4F46E5 for buttons and links; eyebrow labels #4F46E5 at 12 px, 600 weight, 0.08em letter spacing |
| Success | #059669 for milestone ticks and "Delivered" |
| Offer card | #EEF2FF fill, 1.5 px dashed #A5B4FC border |
| Fonts | Inter via web font with -apple-system, Segoe UI, Roboto, Arial fallback |
| Width | 600 px outer, 560 px content |
| Images | 2x resolution, under 200 KB each, real alt text, never text inside images |

### The founder letter template

- No header band and no card: plain left-aligned 16 px text on white, like a personal Gmail message.
- One inline link, no button.
- Signed "Jackson" with a 48 px round headshot, "Founder, ShootPortal" and a line from the story bank ("Drone and real estate photographer on the Gulf Coast").
- It should look like it took 30 seconds to write; that's the point.

### Rules every email follows

- Subject 30 to 50 characters, preheader 40 to 90 characters, and the preheader adds information rather than repeating the subject.
- The button sits in the first screen on a phone.
- Each email passes a dark-mode check in Apple Mail and Gmail, and a render check in Outlook, before it ships.
- No em dashes, no exclamation-mark subjects, no ALL CAPS, at most one emoji, and only in a celebration subject.
- Build in React Email or MJML so every email shares one component set; keep exact sent-HTML copies as today.

## Trial program (sequences A and B)

The 14-day trial gets up to 14 emails, but behavior decides which ones each person sees; most see 8 to 10. Sequence A gets the first delivery out. Sequence B starts once they've delivered, or on day 5 regardless, and turns that value into a subscription. The offer appears from day 7 on.

### A. Trial activation: get the first delivery out

| # | When | Only if | Template | Subject | Preview text | Goal and outline |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | Within 1 minute of signup | Always | Founder letter | Welcome to ShootPortal, {{firstName}} | One thing to do first. It takes about 5 minutes. | Thanks, 2 lines of why ShootPortal exists (Google Drive made his work look cheap), then one ask: create a project and deliver a test gallery to yourself. Link to the 3-minute Academy video. P.S. "Reply with what you shoot most and I'll send you the setup that fits." |
| A2 | Day 1, 10 AM local | No project yet | Designed | Your first delivery, start to finish in 5 minutes | Upload, pick a client, send. Here is exactly how. | A GIF of create project, upload and deliver. The setup progress bar. Button: Create my first project. |
| A3 | Day 2 | Branding not set | Designed | Make every gallery look like {{businessName}} | Your logo and colors on everything a client sees. | Before and after of a client gallery with and without branding. Button: Add my logo. |
| A4 | Day 3 | No delivery yet | Founder letter | Why agents notice your delivery first | They see the link before they see a single photo. | Jackson's own story: clients complimented his delivery process more than his photos, and a Google Drive link made his work look cheap. Delivery is part of what they pay for. Button-free link: Deliver your first gallery. |
| A5 | The moment the first gallery is delivered | Always, once | Designed, celebration | Your first gallery is out 🎉 | {{clientName}} has it now. Here is what happens next. | Celebrate. Show what the client sees, and that their payment can unlock the downloads automatically. Next step: the booking page. The setup bar moves to 3 of 5. |
| A6 | Day 9 | Still no delivery | Founder letter | Want 7 more days, {{firstName}}? | No card needed. Just reply or click once. | Honest note: "Most photographers who stick with ShootPortal deliver their first shoot in week one. If life got busy, take another week." One click extends the trial 7 days, once. Offer a 15-minute setup call. |

### B. Trial conversion: from value to subscription

| # | When | Only if | Template | Subject | Preview text | Goal and outline |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | Day 5 | Booking page not published | Designed | Let agents book you without the back-and-forth | Your booking page with your prices, ready to share. | Screenshot of a booking page. How instant quotes win jobs. Button: Publish my booking page. |
| B2 | Day 6 | Payments not connected | Designed | Get paid before the gallery unlocks | Clients pay, the photos open. No more chasing invoices. | Pay-to-unlock and Stripe payments. A line on how much time chasing payments costs. Button: Connect payments. |
| B3 | Day 7 | Always | Founder letter | Quick question, {{firstName}} | What would make ShootPortal a yes for you? | A one-question check-in with real reply prompts. Mention once, softly: "If you already know, subscribing now saves $15." Replies go to Jackson. |
| B4 | Day 8 | Website not edited | Designed | Your website is already live | {{businessName}} has a site, town pages and a map of where you shoot. | Screenshot of their actual site with their name. The SEO angle: town pages that rank. Button: See my website. |
| B5 | Day 10 | Always | Designed, proof | How one Gulf Coast photographer stopped using Google Drive | Faster delivery, fewer "where are my photos" texts. | A short customer story with one number, a quote and a photo. Ends with the offer card. Use a real customer with permission. Until one agrees, use Jackson's own business. |
| B6 | 3 days before the end | Always | Designed, offer | Keep {{businessName}} live and save $15 | Your trial ends {{trialEndDay}}. The discount ends with it. | A recap block with their own numbers (projects, deliveries, clients, booking requests), then the offer card: $24/mo for 3 months, then $29. Or annual at $263 the first year. Button: Keep my account. |
| B7 | 1 day before the end | Always | Designed, short | Your trial ends tomorrow | Your {{projectCount}} projects stay safe either way. | Three lines: what stays, what pauses (client galleries, booking page), the offer's last day. Button: Subscribe and save $15. |
| B8 | The day it ends | Not subscribed | Founder letter | Your trial ended, but your work is saved | Nothing is deleted. Pick up where you left off anytime. | Reassure. Say exactly what clients see now. One link to subscribe with the offer held for 3 more days. Enters sequence C. |

**A/B tests to run first:**

1. A1 subject: "Welcome to ShootPortal, {{firstName}}" vs "Your 5-minute setup, {{firstName}}".
2. B6 offer framing: "save $15" vs "your first 3 months for $24".
3. B7 with vs without the recap block.

Run each until at least 100 recipients per variant, then keep the winner.

**Where the offer comes from:** the subscribe-and-save terms already in code ($5 off monthly for 3 months, $25 off annual once). Partner-referred signups see their partner's discount instead, with the partner named.

## Trials that didn't subscribe (sequences C and D)

An expired trial is the cheapest customer you will ever win: they already signed up, uploaded work and know the product. The plan is 6 emails over 90 days, a 4-way branch on why they left, then a monthly nurture until they come back or unsubscribe. Their projects are never deleted during this window, and every email says so.

### C. Win-back: the first 90 days

| # | When after expiry | Template | Subject | Preview text | Goal and outline |
| --- | --- | --- | --- | --- | --- |
| C1 | Day 3 | Designed | Your galleries are still here | Reopen ShootPortal for 7 days, free, with one click. | Their numbers (projects, clients, photos stored). One-click 7-day reactivation, once per business. Button: Reopen for 7 days. |
| C2 | Day 7 | Founder letter | What got in the way, {{firstName}}? | One click tells me, and I'll send what actually helps. | Four one-click answers: Price, Didn't have time, Missing something, Went with something else. Each click tags the business and starts its own follow-up (below). |
| C3 | Day 14 | Designed, proof | The delivery agents keep complimenting | A real gallery, start to finish, in 40 seconds. | A short video or GIF of a client opening a branded gallery, plus a customer quote. Button: Try it again. |
| C4 | Day 30 | Designed, offer | Come back to ShootPortal for $9 | Your first month back for $9, then $29. Ends in 7 days. | What's new since they left (2 to 3 items), then the comeback offer card. A/B test: $9 first month vs a fresh 14-day trial. |
| C5 | Day 60 | Founder letter | Should I stop emailing you? | No hard feelings. One click either way. | The "break-up" email, typically the highest reply rate of the series. Two links: "Keep me posted" (moves to monthly news) and "Stop" (unsubscribes from marketing). |
| C6 | Day 90 | Designed | One last thing before I go quiet | Your account stays saved. Here is how to pick it back up. | A recap of what ShootPortal does now, the comeback link, then a move to sequence D. |

**The four branches from C2.** Each is one email, sent the next morning:

| They clicked | Subject | What it offers |
| --- | --- | --- |
| Price | Here's ShootPortal for $24 a month | The annual plan's math ($24/mo, $288 billed yearly) plus the $25 first-year discount. A line on what one extra booked shoot a month pays for. |
| Didn't have time | I'll set it up for you | A free 20-minute done-with-you setup call, plus a 7-day reopen. |
| Missing something | What should ShootPortal do next? | A 1-question form, a promise to email them when it ships, and an automatic "You asked, we built it" email when it does. |
| Went with something else | Fair enough. One question before you go | The honest comparison page for the tool they name (the compare pages already exist), and a "switch back anytime" note. No hard sell. |

### D. Long-term nurture: after 90 days

- **Monthly newsletter** (first Tuesday, 10 AM local). Four parts: one product update with a GIF, one business tip for real estate photographers, one customer win, and one line from Jackson. Subject pattern: "{{Month}}: {{headline feature}} and the twilight shot that sold in 2 days". The same newsletter goes to paying customers.
- **Seasonal pushes (2 a year):** late February, "Spring listing season starts in 3 weeks", and early September, "Get your fall setup done before the rush". Both carry the comeback offer.
- **"Welcome back" trigger:** when a dormant account logs in or visits the pricing page, send within an hour: "Picking back up, {{firstName}}?" with a one-click reopen. Visit-based triggers like this convert far better than scheduled sends.
- **Sunset rule:** remove anyone who hasn't opened or clicked in 6 months from the newsletter, after one last "Still want these?" email. This protects deliverability.

## Paying customers (sequences E and F)

Today a paying customer hears from ShootPortal only when a card fails. In the new program the first 60 days build the habit: three or more features in weekly use, which is one of the best early signs that a small-business SaaS customer will stay. After that, email grows the account through annual plans, referrals and reviews.

### E. Customer onboarding: the first 60 days

| # | When | Only if | Template | Subject | Preview text | Goal and outline |
| --- | --- | --- | --- | --- | --- | --- |
| E1 | Minutes after the first payment | Always | Founder letter | You're in. Thank you, {{firstName}} | A personal note, and the one thing I'd set up next. | Real thanks from a fellow photographer. Points to the most valuable feature they haven't used yet (from the setup bar). Asks them to reply with their biggest headache in running the business. |
| E2 | Day 3 | Always | Designed | 3 things paying photographers set up in week one | Most people miss the second one. | Booking page, pay-to-unlock downloads, website town pages, each with a 1-line why and a link. Items they've done show ticked. |
| E3 | Day 10 | Fewer than 3 features in use | Designed | You're using {{featureCount}} of 6 ShootPortal tools | Here's the one that saves the most time next. | A feature-adoption card per tool: Delivery, Branding, Booking, Payments, Website, Team. One suggested next tool with a 60-second video. |
| E4 | Day 21 | They have editors or assistants (or none, as a prompt) | Designed | Bring your editor into ShootPortal | Assign jobs and track pay in one place. | Team members and team pay. Skip it for solo operators who said they work alone. |
| E5 | Day 30 | Always | Designed, report | Your first month: {{deliveryCount}} deliveries, {{clientCount}} clients | Plus the 1 number to beat next month. | The first monthly report (see F2). Celebrate, then the one next move. |
| E6 | Day 45 | Always | Founder letter | Can I ask you a favor? | 2 minutes, and it helps other photographers find us. | A one-click 0 to 10 score. 9 or 10 leads to a review request (F5), 7 or 8 to "what would make it a 10?", 0 to 6 to a personal reply from Jackson the same day. |

### F. Customer growth: after 60 days

| # | Trigger | Template | Subject | Preview text | Goal and outline |
| --- | --- | --- | --- | --- | --- |
| F1 | 10th, 50th, 100th, 250th delivery | Designed, celebration | {{milestone}} deliveries with ShootPortal 🎉 | That's {{photoCount}} photos your clients didn't have to chase. | A milestone badge plus a shareable image for social with their logo. Carries the referral link. |
| F2 | 1st of each month | Designed, report | Your {{Month}} in ShootPortal | {{deliveryCount}} deliveries, {{paymentsCollected}} collected. | A usage report: deliveries, clients, payments collected through ShootPortal, booking requests, website visits, with month-over-month changes. Usage reports are one of the strongest retention emails a SaaS can send: they show the value every month. |
| F3 | Month 2 and month 5, monthly payers | Designed, offer | Switch to annual and save $60 a year | {{businessName}} for $24 a month, billed yearly. | The math in one line ($348 vs $288). One-click switch that keeps the renewal date sensible. |
| F4 | After a milestone, or a 9 or 10 score | Designed | Give a photographer friend $25 off | And get a free month for every one who joins. | The customer referral program (see "Beyond email"). Their personal link, prewritten text message and post. |
| F5 | After a 9 or 10 score | Founder letter | Would you leave a quick review? | 2 minutes on Google helps other photographers find us. | One link to a review site: Google Business Profile first, then Capterra and G2. Never offer pay for reviews. |
| F6 | 30 days and 7 days before an annual renewal | Designed | Your ShootPortal plan renews on {{renewalDate}} | {{amount}} for another year. Here's what you got this year. | A year-in-review (deliveries, clients, payments collected), the amount, a link to manage billing. It avoids surprise charges, which drive chargebacks and churn. |
| F7 | Monthly | Newsletter | The monthly newsletter (sequence D), paying-customer version |  | Product news first, plus tips for getting more from what they pay for. |
| F8 | A new feature that matches their segment | Designed | New: {{feature}} for {{segment}} photographers | What it does, in a 30-second GIF. | Feature launches go to the segment that will use them, not to everyone. |

## Billing, failed payments and cancellation (sequence G)

Failed cards cause a large share of churn in small-business SaaS, and most of it is recoverable. The plan: warn before a card expires, run a 4-email dunning series in step with Stripe's retries, and put a save flow in front of every cancellation. These go from "ShootPortal Billing" and ignore marketing unsubscribes, because they are about the account.

### Before and during a failed payment

| # | When | Subject | Preview text | Outline |
| --- | --- | --- | --- | --- |
| G1 | 30 days and 7 days before the card on file expires | Your card for ShootPortal expires soon | Update it in 30 seconds so nothing pauses. | Card brand and last 4, expiry month, one button to Stripe's update page. |
| G2 | The day a payment fails | Your ShootPortal payment didn't go through | We'll retry in 3 days. Updating your card takes 30 seconds. | Calm, not alarming. Exact amount, retry date, one button straight to the card update page (Stripe customer portal), not the general billing page. |
| G3 | Day 3 | Retry failed: update your card for {{businessName}} | Client galleries stay live for now. | The same, plus what's at stake: client galleries, booking page, website. |
| G4 | Day 7 | Your galleries pause on {{pauseDate}} | Clients won't be able to open them after that. | The specific date, a list of what pauses. Founder P.S.: "If money is tight this month, reply and we'll work something out." |
| G5 | Day 12 (final) | Last notice before {{businessName}} pauses | Nothing is deleted. Update anytime to switch it back on. | Final notice. Then the account pauses, rather than being deleted or locked hard. |

In Stripe, set Revenue recovery to Smart Retries over 2 weeks and cancel the subscription on day 15, so the pause date in G4 and G5 matches what Stripe does.

### Cancellation

Canceling should happen in the app through a short save flow, not by email:

1. **Ask why** with one tap: Too expensive, Not using it enough, Missing a feature, Switching tools, Closing the business, Seasonal slowdown.
2. **Show the right save offer for that reason:**
   - Seasonal slowdown or not using it enough: pause for 1, 2 or 3 months at $5 a month, which keeps the website and galleries online.
   - Too expensive: annual at $24 a month, or 50% off for 2 months.
   - Missing a feature: a form that feeds the product roadmap.
   - Switching tools: an export of their data and a link to the comparison page.
3. **Confirm, and keep everything.** The data stays for 12 months.

Then these emails:

| # | When | Template | Subject | Preview text | Outline |
| --- | --- | --- | --- | --- | --- |
| G6 | Right after canceling | Founder letter | Sorry to see you go, {{firstName}} | Your work stays saved. Here's how to come back. | The end date (they keep access until the period ends), what happens to client galleries after it, a thank-you, and "reply and tell me what we should fix". |
| G7 | 3 days before access ends | Designed | {{businessName}} pauses on {{endDate}} | Galleries, booking page and website go offline then. | Clear consequences. A one-click "keep my account" that undoes the cancellation. |
| G8 | 30 days after it ends | Designed, offer | Your ShootPortal account is still here | Come back for $9 for your first month. | The comeback offer with what's new. After this they join sequence D. |
| G9 | No login for 21 days while paying | Founder letter | Everything OK with ShootPortal? | You haven't logged in for 3 weeks. Can I help? | An early churn warning sent before they decide to cancel. Offers a 15-minute call. |

## Partner program emails

Partners are a sales team paid only on results, but today's emails treat them as accounts to administer. None of the partners has brought a signup yet. The new partner emails have one job: get each partner to their first referral within 30 days, then keep them sharing. Keep the 5 existing emails, rewrite them in the new design, and add 5.

| # | When | Subject | Preview text | Outline |
| --- | --- | --- | --- | --- |
| P1 | On approval (rewrites both approval emails) | You're in. Here's your partner kit, {{partnerName}} | Your link, your landing page and 3 posts ready to share. | Commission rate in one line. Then the kit: referral link, landing page, 3 ready-made social captions, 2 short demo clips, a photo pack, and the discount their audience gets. One button to the partner dashboard. |
| P2 | Day 3 after approval, no clicks yet | The post that gets photographers to click | Copy, paste, done. Takes 2 minutes. | One best-performing post with an image, ready to copy. A tip on where it works (Facebook groups for real estate photographers, Instagram stories). |
| P3 | The first click on their link | Someone just checked out ShootPortal from your link | That's the first step. Here's what usually comes next. | Builds the habit with a small, fast reward. Sent once. |
| P4 | Each new trial from their link | A photographer just started a trial from your link | If they subscribe, you earn {{commissionRatePct}}% every month. | Real-time trial alerts. When a referral pays, a second version: "You just earned your first commission". |
| P5 | 1st of each month | Your {{Month}} partner report | {{clicks}} clicks, {{trials}} trials, {{earned}} earned. | Clicks, trials, paying referrals, earnings, next payout date, and one tip for next month. |
| P6 | 30 days with no clicks | Need anything to share ShootPortal? | Reply with your audience and I'll write your post. | A founder note that offers to write a custom post or record a co-branded demo. |
| P7 | Payout sent (existing) | {{payoutAmount}} is on its way to you | Thanks for sending photographers our way. | Keep it, add a "share again" line and their link. |
| P8 | Payout on hold (existing) | Finish one step to get your {{payableAmount}} | It takes about 3 minutes in Stripe. | Replace Stripe's raw reason text with a plain sentence for each reason and a button to that exact step. |
| P9 | Application declined (existing) | Update on your ShootPortal Partner Program application |  | Keep it, and add: "You can still refer friends through the customer referral program" with a link. |

## Beyond email

Email works best when the product says the same thing at the same moment. These are the non-email changes that make the sequences above convert, ranked by impact.

1. **In-app setup bar and trial banner.** A persistent 5-step bar on the dashboard (Branding, First project, First delivery, Booking page, Payments) that matches the one in the emails. The trial banner shows days left plus the offer ("Subscribe now and save $15") from day 7, with one-click checkout.
2. **Founder-led sales while the numbers are small.**
   - Jackson personally texts or calls every new trial within 24 hours.
   - He records a 60-second personalised screen video for anyone who signs up and uploads photos.
   - At 3 to 5 signups a week this is the highest-converting thing you can do, and it doesn't scale. Keep it until it stops fitting in an hour a day.
3. **"Delivered with ShootPortal" on client galleries and client emails.** A small footer link on every delivery page and client email, with a referral code that credits the sending business. Every delivery reaches an agent who works with several photographers. Businesses can switch it off, but give them a reason to keep it: a free month for every photographer who signs up from their galleries. Websites already show "Powered by ShootPortal"; galleries and emails don't.
4. **A customer referral program.** "Give $25, get a free month" for every paying business, with a personal link on the billing page, the milestone emails (F1), the monthly report (F2) and the dashboard. Partners stay a separate program for influencers and educators.
5. **SMS for the moments that matter.** Not needed at this stage. If it's added later (Twilio), use it for three things only:
   - the 1-day trial reminder;
   - the 7-day and final dunning notices;
   - a "your first gallery is out" moment.

   Opt-in at signup with the phone field.
6. **Pricing and offer clarity.**
   - One headline offer everywhere: "Subscribe during your trial and save $15, or go annual and save up to $85."
   - The $29 price is planned to rise. It rises on January 30, 2027. From December 30, tell trials and expired trials "Lock in $29 before January 30", and keep current customers at $29.
   - An increase announced ahead is one of the strongest conversion pushes available.
7. **Retargeting for expired trials.** Upload the hashed emails of expired trials as a Meta and Google custom audience, and run a short video ad with the comeback offer. Exclude paying customers.
8. **Review flywheel.** Send 9 and 10 scores (E6) to Google Business Profile reviews, then Capterra. Reviews feed the compare pages and local search, which the SEO work is already set up to use.
9. **Help content inside the emails.** Every tips email links to a 60-second Academy video. Make sure each feature has one, since the emails will drive traffic to them.
10. **A community.** Start a private Facebook group or Circle space for ShootPortal photographers: weekly tips, feature previews and wins. It feeds the newsletter with customer stories and cuts churn.

## Measurement

Judge each email by the revenue it moves, not by opens. Every sequence gets one goal event, and an email is credited when the goal happens within 7 days of a click. Opens are a rough health signal only: Apple Mail Privacy Protection marks many emails opened that nobody read.

### KPIs and targets

| KPI | Definition | Target | Review |
| --- | --- | --- | --- |
| Activation rate | Trials that deliver a first gallery within 7 days | 70% | Weekly |
| Trial to paid | Trials that pay by day 17 (trial end plus 3 days) | 55 to 60% | Weekly |
| Time to first delivery | Median hours from signup to first delivery | Under 48 hours | Weekly |
| Win-back rate | Expired trials that pay within 90 days | 10 to 15% | Monthly |
| Involuntary churn recovered | Failed payments recovered by the dunning series | 60% or more | Monthly |
| Monthly churn | Paying businesses lost per month | Under 3% | Monthly |
| Annual mix | Paying businesses on annual | 30% or more | Monthly |
| Referral share | New trials from customer referrals and gallery links | 15 to 20% | Monthly |
| Click rate | Unique clicks per delivered email, per sequence | 5% or more; welcome and celebration emails 15% or more | Per email |
| Unsubscribe and spam rates | Per send | Unsubscribes under 0.3%, spam complaints under 0.1% (Google's limit is 0.3%) | Per send |

### What to build to measure it

- **One marketing send log** with sequence, step, variant, sent, delivered, opened, clicked, unsubscribed and goal-reached. Resend's webhooks fill in the delivery and engagement columns.
- **UTM tags** on every link: `utm_source=lifecycle`, `utm_medium=email`, `utm_campaign=<sequence>`, `utm_content=<step-variant>`. The analytics attribution already reads these.
- **A sequences view in the console**, next to Sent emails. Each sequence is a row; each step shows sent, click rate, goal rate and revenue credited, with a per-step A/B result.
- **A funnel on Analytics:** signup, first project, first delivery, booking page, paid. Each step can be broken down by signup channel and segment, with drill-down to the businesses (the drill-down pattern already exists on the Analytics overview).
- **Holdout groups** once volume allows: keep 10% of trials out of a new email for a month to prove it lifts conversion and isn't just taking credit.

### A/B testing plan

- Test one thing at a time, in this order: subject line, offer framing, send day, then the email body.
- Wait for at least 100 recipients per variant before calling a subject-line test. Call offer tests on conversion, not clicks.
- At current volume (a few signups a week), most tests take months. Until then, change the email that looks weakest, measure it against the prior month, and save formal A/B tests for the welcome, B6 and C4 emails.

## Roadmap

Build in five phases over about 8 weeks. Week 1 fixes deliverability and puts the offer into the existing trial emails, because both pay off immediately and everything later depends on the first. Each phase has a gate that must pass before more email goes out.

&#91;embedded content: build order · 5 phases, about 8 weeks, gates between phases\]

The trial sequences come before win-back and customer growth because every later stage gets its people from the trial. Fixing activation raises the number of businesses entering every other sequence.

**What ships in week 1, specifically:**

- [ ] Delete the duplicate DMARC record and add a reporting address
- [ ] Delete the duplicate Hostinger-only SPF record at the root
- [ ] Unsubscribe preferences page, footer link and one-click List-Unsubscribe header
- [ ] Mailing address in the footer
- [ ] Plain-text part and preheader on every send
- [ ] From "Jackson at ShootPortal", replies to a monitored inbox
- [ ] Click tracking on, UTM tags on every link
- [ ] Add the subscribe-and-save offer and a one-click checkout link to the 7-day, 3-day and 1-day emails
- [ ] Rewrite the 4 trial emails with the subjects and outlines in B6, B7 and B8, and the new 7-day email

**Effort, roughly:**

| Phase | Engineering days | Copy and design days |
| --- | --- | --- |
| 1. Foundation | 3 | 1 |
| 2. Trial | 6 to 8 | 3 |
| 3. Keep and win | 5 to 6 | 2 |
| 4. Grow | 6 to 8 | 2 |
| 5. Optimize | Ongoing, about 1 day a month | About 1 day a month for the newsletter |
