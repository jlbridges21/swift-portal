/**
 * L. Price lock-in: "subscribe before the price change and keep $29 a month".
 *
 * At 12:00 AM Central on the change date (a super admin setting in /platform/plans, January 30,
 * 2027 by default, see src/lib/pricing-schedule.ts) the price for NEW subscribers goes from $29 to
 * $39 a month ($288 to $390 a year). Current subscribers are not affected and never enter this
 * sequence: their price is already locked in. It's for everyone who could still lock in the old
 * price: live trials (including every trial that starts before the change), expired trials and
 * canceled accounts.
 *
 * It runs by itself from the campaign start (December 5, 2026) until the change, unless a super
 * admin pauses it. Every date in it comes from the schedule: the trigger window, the waits
 * ("until N days before the price change", re-checked on wake, so moving the date moves the
 * emails) and the end (nothing sends from the change on, so a delayed "last day" email can never
 * arrive late). {{priceChangeDate}} and {{lockInLastDay}} in the copy follow the setting too.
 *
 * Five emails, each with one action ("Lock in $29"), which goes to the best way in for that person:
 * Subscribe & Save on a live trial ($24 x 3 months, then $29 kept), the $9 comeback month otherwise
 * ($9, then $29 kept). The offer card in the designed emails shows that exact deal.
 * - L1, two days after entry (so a new trial's welcome emails go first): the announcement.
 * - L2, 3 weeks before; L3, 10 days before; L4, 3 days before; L5, the last day.
 * A late enrollee gets only what's still ahead (the engine skips waits that already passed).
 * Prices are variables, never typed: {{lockInPrice}} $29, {{newPrice}} $39.
 */
import type { SequenceDefinition, WaitStep } from "@/lib/lifecycle/types";
import { email, exit, waitDays, waitUntil } from "./helpers";

/** A wait until N days before the price change, landing at 9:30 AM in the subscriber's time zone. */
function morningBefore(key: string, daysBefore: number, next: string): WaitStep {
  return { ...waitUntil(key, "price_change", -daysBefore, next), alignToMorning: true };
}

export const priceLockIn: SequenceDefinition = {
  key: "price_lock_in",
  letter: "L",
  name: "Price lock-in",
  description:
    "Before the price change, tells every trial (and expired or canceled accounts) they can keep $29 a month for as long as they stay subscribed. Runs by itself until the change date set in Plans.",
  audience: "business",
  trigger: "price_lock_in_window",
  goal: "paid",
  goalLabel: "Subscribed at the old price",
  schedule: { startsAt: "price_campaign_start", endsAt: "price_change" },
  entry: "l_wait_start",
  steps: [
    // New trials get their welcome emails first; existing trials hear two mornings after launch.
    waitDays("l_wait_start", 2, "l1_announce"),
    email({
      key: "l1_announce",
      code: "L1",
      label: "Price change announcement",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Lock in {{lockInPrice}} a month before {{priceChangeDate}}",
        preheader: "On {{priceChangeDate}}, ShootPortal goes to {{newPrice}} a month for new customers. You can keep {{lockInPrice}}.",
        eyebrow: "Price change on {{priceChangeDate}}",
        headline: "Keep {{lockInPrice}} a month for as long as you're subscribed",
        body: [
          "Hi {{firstName}}, a heads-up before it happens: on **{{priceChangeDate}}**, ShootPortal's price for new customers goes from {{lockInPrice}} to {{newPrice}} a month.",
          "Subscribe before then and you keep **{{lockInPrice}} a month for as long as you stay subscribed**. Same plan, everything included: branded galleries, your booking page, payments, your website, property websites and team pay.",
          "Why the change: ShootPortal does a lot more than it did when that price was set, and the price is catching up. The photographers who back it now keep the price they joined at.",
        ].join("\n\n"),
        blocks: ["priceLockIn", "offerBest"],
        cta: { label: "Lock in {{lockInPrice}} a month", link: "checkoutBest" },
        ps: "Questions about the change, or whether ShootPortal fits your business? Just reply. I read every one.",
      },
      next: "l_wait_21",
    }),
    morningBefore("l_wait_21", 21, "l2_three_weeks"),
    email({
      key: "l2_three_weeks",
      code: "L2",
      label: "3 weeks left",
      template: "letter",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "3 weeks left to keep {{lockInPrice}} a month, {{firstName}}",
        preheader: "On {{priceChangeDate}}, new subscribers start paying {{newPrice}}. Here's what you keep if you start now.",
        body: [
          "Hi {{firstName}},",
          "A quick note while there's plenty of time: on {{priceChangeDate}}, ShootPortal goes to {{newPrice}} a month for new customers. Subscribe any time before then and you keep {{lockInPrice}} a month for as long as you stay subscribed.",
          "Here's what that {{lockInPrice}} covers, all on one plan:",
          "- branded client galleries with pay-to-unlock downloads\n- a booking page with instant estimates and open times\n- your website with town pages, plus property websites for each listing\n- team members and team pay",
          "If you want a hand getting set up before you decide, reply and I'll walk you through it.",
        ].join("\n\n"),
        cta: { label: "Lock in {{lockInPrice}} a month", link: "checkoutBest" },
      },
      next: "l_wait_10",
    }),
    morningBefore("l_wait_10", 10, "l2_ten_days"),
    email({
      key: "l2_ten_days",
      code: "L3",
      label: "10 days left",
      template: "letter",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "10 days left to lock in {{lockInPrice}}, {{firstName}}",
        preheader: "After {{lockInLastDay}}, new subscribers pay {{newPrice}} a month. A quick note from me.",
        body: [
          "Hi {{firstName}},",
          "A short reminder from me. On {{priceChangeDate}}, ShootPortal goes to {{newPrice}} a month for new customers. If you subscribe before then, you keep {{lockInPrice}} a month for as long as you stay subscribed. That's {{lockInYearlySavings}} a year you don't pay, every year.",
          "If you've been meaning to get set up, this is the moment. And if you're not sure ShootPortal fits how you work, reply and ask me. I'd rather answer your question than have you guess.",
        ].join("\n\n"),
        cta: { label: "Lock in {{lockInPrice}} a month", link: "checkoutBest" },
        ps: "Already subscribed since I wrote? Then you're locked in and you can ignore this.",
      },
      next: "l_wait_3",
    }),
    morningBefore("l_wait_3", 3, "l3_three_days"),
    email({
      key: "l3_three_days",
      code: "L4",
      label: "3 days left",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "3 days left: {{lockInPrice}} becomes {{newPrice}} on {{priceChangeDate}}",
        preheader: "Subscribe by {{lockInLastDay}} and keep {{lockInPrice}} a month for as long as you stay subscribed.",
        eyebrow: "3 days left",
        headline: "3 days left to lock in {{lockInPrice}} a month",
        body: [
          "On **{{priceChangeDate}}**, ShootPortal goes to {{newPrice}} a month for new customers. Subscribe by **{{lockInLastDay}}** and your price stays {{lockInPrice}} for as long as you're subscribed.",
          "It takes about a minute, and everything you've set up is right where you left it.",
        ].join("\n\n"),
        blocks: ["priceLockIn", "offerBest"],
        cta: { label: "Lock in {{lockInPrice}} a month", link: "checkoutBest" },
      },
      next: "l_wait_1",
    }),
    morningBefore("l_wait_1", 1, "l4_last_day"),
    email({
      key: "l4_last_day",
      code: "L5",
      label: "Last day",
      template: "letter",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Last day to lock in {{lockInPrice}} a month",
        preheader: "At midnight Central tonight, the price for new customers goes to {{newPrice}}.",
        body: [
          "Hi {{firstName}},",
          "Today is the last day. At midnight Central time tonight, ShootPortal's price for new customers goes to {{newPrice}} a month.",
          "Subscribe before then and you keep {{lockInPrice}} a month for as long as you stay subscribed. After tonight, it's {{newPrice}}.",
          "This is my last email about it. Thanks for giving ShootPortal a look either way.",
        ].join("\n\n"),
        cta: { label: "Lock in {{lockInPrice}} a month", link: "checkoutBest" },
      },
      next: "l_wait_change",
    }),
    // Stay enrolled until the change so a subscription on the last day still counts as the goal.
    waitUntil("l_wait_change", "price_change", 0, "l_exit"),
    exit("l_exit", "Price changed"),
  ],
};
