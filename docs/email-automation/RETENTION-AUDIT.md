# 90-day data retention: email audit

Policy the copy is written from:

- When a business loses access (trial ended without paying, subscription ended, or unpaid), ShootPortal keeps its data for 90 days, then permanently deletes its client information, projects, photos, videos and other uploaded media.
- The account, login, business name and branding stay, so the business can come back and start fresh.
- Nobody is deleted less than 30 days after the first deletion notice. The deletion date is `{{deletionDate}}`.
- Two ways to keep everything: subscribe (`checkoutComeback`, $9 first month for expired trials and canceled accounts), or reopen free for 7 days, once, to download (`reopen`, expired trials only). Reopening only pauses the clock while the account is open; subscribing stops it.
- Deleted data can't be recovered.

New sequence: `src/lib/lifecycle/sequences/data-retention.ts` (H, `data_retention`, trigger `access_ended`, goal `reactivated`), registered in `sequences/index.ts` right after win-back. `validate.ts` now allows the billing stream in `data_retention`, and `helpers.ts` `waitUntil` accepts the `deletion` anchor.

## H sequence

All H emails: `stream: "billing"`, `category: "account"`, so they send even when marketing is unsubscribed. Lengths are with the validator's sample values.

| Code | Step key | Timing | Template | Subject | Preheader |
| --- | --- | --- | --- | --- | --- |
| (entry) | `h_if_exempt` | on entry | condition | `retention_exempt` yes: exit, no notices | |
| H1 | `h1_60_days` | deletion -60 | designed | Your photos will be deleted on {{deletionDate}} (44) | ShootPortal keeps your data for 90 days after access ends. Here's how to keep it. (81) |
| H2 | `h2_30_days` | deletion -30 | letter | 30 days left to keep your ShootPortal photos (44) | Your projects, photos and clients are deleted on {{deletionDate}} unless you act. (78) |
| H3 | `h3_2_weeks` | deletion -14 | designed | Your ShootPortal photos are deleted in 2 weeks (46) | On {{deletionDate}}, your projects and media are deleted. You can still keep them. (79) |
| H4 | `h4_7_days` | deletion -7 | designed | 7 days left to keep your ShootPortal photos (43) | Deletion is set for {{deletionDate}}. Subscribe or download before then. (69) |
| H5 | `h5_3_days` | deletion -3 | designed | 3 days until your ShootPortal photos are deleted (48) | {{photoCount}} photos and {{projectCount}} projects are deleted on {{deletionDate}}. (57) |
| H6 | `h6_final_notice` | deletion -1 | letter | Final notice: your photos are deleted tomorrow (46) | On {{deletionDate}}, your ShootPortal projects, photos and clients are deleted for good. (85) |
| (check) | `h_if_purged` | deletion +1 | condition | `data_purged` yes: H7; no: exit | |
| H7 | `h7_deleted` | deletion +1, purged only | designed | Your ShootPortal data was deleted (33) | Your account, login and branding are still here whenever you want to start fresh. (81) |

H1 to H6 each carry the `deletionNotice` block and say the date, exactly what is deleted (client information, projects, photos, videos, other uploaded media), the counts (`{{projectCount}}` projects, `{{photoCount}}` photos, `{{clientCount}}` clients, `{{storageSize}}`), the two ways to keep it, what stays, and that deleted data can't be recovered. Urgency rises in the subject and eyebrow only ("Account notice", "2 weeks left", "7 days left", "3 days left"; letters have no eyebrow). H7 carries `offerComeback` and the $9 start-fresh CTA.

### Cadence from access end (standard case, deletion on day 90)

```
day  0  access ends (trial end, plan end, or unpaid pause)     B8 / G6-G7 / G5 already said "kept 90 days"
day  3                                                       C1 (expired trials)
day 28                                                       C4 $9 comeback (moved from day 30)
day 30  H1  60 days left          deletion -60
day 56                                                       C5 should I stop (moved from day 60)
day 60  H2  30 days left          deletion -30   (founder letter)
day 76  H3  2 weeks left          deletion -14
day 83  H4  7 days left           deletion -7
day 87  H5  3 days left           deletion -3
day 89  H6  final notice          deletion -1    (founder letter)
day 90  purge runs                                           C6 / C6b by data_purged
day 91  H7  data was deleted      deletion +1, only if purged
```

If the first notice goes out late (for example accounts that lost access before the policy shipped), the engine pushes `{{deletionDate}}` out so it is at least 30 days after the first notice, and every H wait moves with it.

### Notes for the engine builder

- **Late enrollment bursts.** "Until" waits skip straight on when the moment has passed. A business enrolled with, say, 30 days to go would get H1 and H2 back to back on the same run. Suggest the engine skip (record `skipped`) an email whose until-wait was already more than a day in the past, so only the most recent notice sends.
- **`{{deletionDate}}` in B, C, G.** B8, C1 to C6, G8 use `{{deletionDate}}` and C4 and G8 use `{{daysUntilDeletion}}`. B8 sends on the trial end morning, so the `access_ended` milestone must be recorded (in the same run, before advancing) or the variable must fall back to trial end + 90 days. An empty value would read "kept until ." in the email.
- **Exempt businesses.** H skips them. C and G8 still name `{{deletionDate}}`; for an exempt business it should be empty or the engine should not compute one. A rare case, worth one guard in the context builder.
- **Day-90 overlap.** H6 (day 89), C6 (day 90) and H7 (day 91) land on three mornings in a row for an expired trial. C6 is marketing and can be capped; H is billing and isn't. Acceptable, but an option is to let C6 wait for H7 by moving `c_wait_day90` to 35 days (day 91) or to drop the C6b email and exit when `data_purged` is yes.

## Existing emails

"Before" and "after" are the changed lines only.

| Code | Subject | Before | After |
| --- | --- | --- | --- |
| A1 to A6 | (trial activation) | | No change: during the trial, nothing is at risk yet. |
| A5 | Your first ShootPortal gallery is out 🎉 | | No change: celebration. |
| B1, B2, B4 | (feature tips) | | No change: during the trial. |
| B3 | A quick question about ShootPortal, {{firstName}} | | No change: founder check-in mid-trial. |
| B5 | How one photographer stopped using Google Drive | | No change: story, no retention claim. |
| B6 | Keep {{businessName}} live and save $15 | | No change: "still working for your clients when you subscribe" stays true. |
| B7 | Your ShootPortal trial ends tomorrow | Preheader: "Every project you've made stays safe either way. Here's what pauses." | Preheader: "Your work is kept for 90 days either way. Here's what pauses and when." |
| B7 | | "What stays: every project, photo and client you've added. Nothing is deleted." | "What stays: every project, photo and client you've added, for 90 days after your trial ends. If you haven't subscribed by then, they're permanently deleted. Your login and branding always stay." |
| B8 | Your trial ended, but your work is saved | Preheader: "Nothing is deleted. Pick up where you left off anytime." | Preheader: "Everything is kept until {{deletionDate}}. Pick up where you left off before then." |
| B8 | | "Nothing is deleted. Your projects, photos and clients are all still there." | "Nothing is deleted today. Your projects, photos and clients are all still there, and we keep them for 90 days, until {{deletionDate}}. If you haven't subscribed by then, they're permanently deleted. Your login and branding stay either way." |
| B8 | | "...everything comes back exactly as you left it the moment you do." | "...the moment you do, as long as it's before {{deletionDate}}." Label "Trial ended, work saved" is now "Trial ended, work kept 90 days". |
| C1 | Your {{businessName}} galleries are still here | Headline "Everything you built is saved"; "nothing was deleted" | Headline "Everything you built is still saved"; "nothing has been deleted. ... We keep them until {{deletionDate}}, 90 days after your trial ended, and then they're permanently deleted unless you subscribe." |
| C2 | What got in the way with ShootPortal, {{firstName}}? | | No change: the reason survey; a deletion line would muddy the one question. |
| C2a | Here's ShootPortal for $24 a month | "...come back for $9 for your first month, then $29." | Adds: "Either way, subscribe before {{deletionDate}} and everything you built is still there." |
| C2b | I'll set ShootPortal up for you, {{firstName}} | "...reopen your account for 7 days with one click." | Adds: "Your projects and photos are kept until {{deletionDate}}, so there's still time." |
| C2c | What should ShootPortal do next? | "If it ships, I'll let you know personally." | Adds: "Your projects and photos are kept until {{deletionDate}}, so if it lands before then, you can pick up where you left off." |
| C2d | Fair enough. One question before you go | "your ShootPortal account stays saved, so you can switch back anytime." | "if you want to switch back, your projects and photos are kept until {{deletionDate}}. After that, only your login and branding stay." |
| C3 | The delivery agents keep complimenting | "Your account is saved, so you can pick up exactly where you left off." | "Your projects and photos are saved until {{deletionDate}}, so you can still pick up exactly where you left off." |
| C4 | Come back to ShootPortal for $9 | Preheader "...Everything you built is waiting."; "Your account is still saved"; sent day 30 | Preheader "Your first month back is $9. Your photos are kept until {{deletionDate}}."; "Your projects, photos and clients are still saved until {{deletionDate}}, {{daysUntilDeletion}} days from now. Come back before then and you keep all of it."; now day 28 so it doesn't share a morning with H1. |
| C5 | Should I stop emailing you, {{firstName}}? | "No hard feelings, and your account stays saved if you ever want it."; sent day 60 | "No hard feelings." plus "One thing that isn't up to the emails: your projects and photos are deleted on {{deletionDate}} unless you subscribe, and you'll still get account notices about that. Your login and branding stay either way."; now day 56, clear of H2. |
| C6 | One last thing before I go quiet | Preheader "Your account stays saved..."; "Your account is saved. Whenever the timing is right, your first month back is $9." | New `data_purged` check on day 90. Not purged: preheader "Your photos are deleted on {{deletionDate}}. Here is how to keep them."; "Your projects, photos and client details are scheduled for deletion on {{deletionDate}}. Subscribe before then and you keep all of it, with your first month back at $9. After that date, only your login and branding stay." |
| C6b (new) | One last thing before I go quiet | | Purged: "Your old projects and photos were deleted after 90 days, as the account notices said, but your login, business name and branding are still here." Same feature list, CTA "Start fresh for $9". |
| D1 | Get set up before your next busy season | "Your ShootPortal account is still saved." | "Your ShootPortal login, business name and branding are still there." |
| D2 | Thinking about picking back up, {{firstName}}? | Preheader "Your account is saved. Reopen it for 7 days..."; "right where you left it, with every project and photo saved"; "You can reopen it for 7 days" | Preheader "Your login and branding are still there. Start fresh whenever you're ready."; "your login, business name and branding are still there, so you won't be starting from a blank page."; "If you haven't used your free reopen yet, ... ShootPortal keeps projects and photos for 90 days after access ends, so older ones may already have been deleted." |
| D3 | Get your setup done before the rush | "Everything you set up during your trial is still there" | "Your login, business name and branding are still there" |
| E1 to E6, F1 to F6 | (paying customers) | | No change: they have access; nothing is at risk. |
| G1 | Your card for ShootPortal expires soon | | No change: nothing pauses yet. |
| G2 | Your ShootPortal payment didn't go through | | No change: "Nothing has changed on your account" is true on day 0. |
| G3 | Update your card to keep {{businessName}} live | | No change: lists what pauses; deletion is covered in G4 and G5 to keep G3 short. |
| G4 | Your galleries pause on {{pauseDate}} | "Nothing is deleted. But your clients will notice..." | "Nothing is deleted when it pauses. If it stays unpaid, your projects, photos and client details are kept for 90 days after the pause, then permanently deleted. Your clients will notice the pause first..." |
| G5 | Last notice before {{businessName}} pauses | Preheader "Nothing is deleted. Update anytime..."; "Your projects, photos and client details stay saved." | Preheader "Your data is kept for 90 days after the pause. Update anytime to switch it back on."; "...stay saved for 90 days after the pause. Update your card anytime in those 90 days... If the account is still unpaid after that, they're permanently deleted." |
| G6 | Sorry to see you leave ShootPortal, {{firstName}} | Preheader "Your work stays saved..."; "Your projects and photos stay saved for 12 months" (wrong) | Preheader "Your work is kept for 90 days after {{endDate}}. Here's how to come back."; "Your projects, photos and client details stay saved for 90 days after {{endDate}}... After 90 days they're permanently deleted. Your login and branding stay either way." |
| G7 | {{businessName}} pauses on {{endDate}} | "Your projects and photos stay saved." | "Your projects, photos and client details are kept for 90 days after {{endDate}}, then permanently deleted unless you subscribe again." |
| G8 | Your ShootPortal account is still here | Preheader "...Everything is where you left it."; "Your projects, photos and client details are still saved."; "Everything comes back as you left it." | Subject kept (the account is still there). Preheader "Come back for $9 for your first month. Your work is kept until {{deletionDate}}."; "Your account is still here, and your projects, photos and client details are saved until {{deletionDate}}, {{daysUntilDeletion}} days from now. After that they're permanently deleted, and only your login and branding stay."; "Come back before {{deletionDate}} and everything comes back as you left it." |
| G9 | Everything OK with ShootPortal, {{firstName}}? | | No change: paying customer. |
| P2, P3, P5, P6 | (partners) | | No change: partners have no business data at risk. "Your kit is still here" is about the partner kit. |

Grep used for the sweep: `saved|delet|waiting|still here|still there|where you left|nothing is|stays|kept|keep` across every file in `sequences/`.

## Legacy database templates

These live in `platform_email_templates` and still send while the sequences are paused. Paste them in /platform, Lifecycle emails (Legacy email templates). Variables available: `{{ownerName}}`, `{{businessName}}`, `{{trialEndDate}}`, `{{daysRemaining}}`, `{{planName}}`, `{{planPrice}}`, `{{billingUrl}}`, `{{subscribeSaveOffer}}`. There is no deletion date variable here, so the copy says "90 days after". The renderer fails closed on unknown variables, so use only these. The old bodies signed off with an em dash; these don't.

### `trial_ended`

Subject:

```
Your ShootPortal trial has ended
```

Body:

```
Hi {{ownerName}},

The {{planName}} trial for {{businessName}} ended on {{trialEndDate}}. Your portal is locked until you subscribe to {{planName}} ({{planPrice}}).

Nothing is deleted yet. We keep your projects, photos, videos and client information for 90 days after your trial ended. If you haven't subscribed by then, they are permanently deleted and can't be recovered. Your login, business name and branding stay either way. Before anything is deleted, we'll email you the exact date at least 30 days ahead.

Subscribe anytime to pick up where you left off:
{{billingUrl}}

The ShootPortal team
```

### `payment_failed`

Subject:

```
Action needed: ShootPortal payment failed
```

Body:

```
Hi {{ownerName}},

We could not process payment for {{businessName}} ({{planName}}, {{planPrice}}).

Update billing to keep access:
{{billingUrl}}

If the payment stays past due, your account pauses and your client galleries, booking page and website go offline. Nothing is deleted when it pauses, but if the account stays unpaid, its projects, photos, videos and client information are permanently deleted 90 days after access ends.

The ShootPortal team
```

### `payment_failed_followup`

Subject:

```
Still need a payment update for {{businessName}}
```

Body:

```
Hi {{ownerName}},

Payment for {{businessName}} is still past due. Please update your card so your ShootPortal access is not interrupted:
{{billingUrl}}

If the account stays unpaid, it pauses. We keep your projects, photos, videos and client information for 90 days after that, then permanently delete them. Your login, business name and branding stay either way, and we'll email you the exact date at least 30 days before anything is deleted.

The ShootPortal team
```

### `subscription_canceled`

Subject:

```
Your ShootPortal subscription was canceled
```

Body:

```
Hi {{ownerName}},

The ShootPortal subscription for {{businessName}} has ended.

We keep your projects, photos, videos and client information for 90 days after your subscription ended. If you haven't subscribed again by then, they are permanently deleted and can't be recovered. Your login, business name and branding stay, so you can always come back and start fresh. Before anything is deleted, we'll email you the exact date at least 30 days ahead.

You can resubscribe anytime and pick up where you left off:
{{billingUrl}}

The ShootPortal team
```

## Suggested Terms of Service and Privacy Policy wording

Suggestion only. Have it reviewed before it goes on the legal pages; nothing in the app's legal pages was edited.

**Terms of Service, "Data retention after your access ends":**

> If your free trial ends without a paid subscription, your subscription ends or is canceled, or your account remains unpaid, your access to the Service ends. We keep your Account Content (including client information, projects, photos, videos and other files you uploaded) for 90 days after your access ends. After that period we may permanently delete your Account Content. We will email the account owner at least 30 days before deletion with the scheduled date. You can keep your Account Content by subscribing before the scheduled date, and, where offered, by downloading it during a temporary reopening of your account. Deleted Account Content cannot be recovered. Your account login, business name and branding settings are not deleted under this section, so you can return and use the Service again. We may, at our discretion, extend or waive this period for any account.

**Privacy Policy, "How long we keep your information":**

> We keep the information in your account for as long as your account has access to the Service. If your access ends (your trial ends without a subscription, your subscription ends, or your account remains unpaid), we keep client information, projects, photos, videos and other uploaded files for 90 days and then permanently delete them, after emailing you at least 30 days in advance. We keep your account login, business name and branding settings so you can return, and you can ask us to delete your whole account at any time. We may keep limited records, such as billing and tax records and email delivery logs, for longer where the law requires or allows it. Backups containing deleted data are overwritten on our normal backup schedule.

The last sentence (backups) and the "whole account on request" line should be confirmed against what the purge and the backup setup actually do.
