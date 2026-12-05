/**
 * L. Price lock-in: "subscribe before January 30 and keep $29 a month".
 *
 * On 2027-01-30 (12:00 AM Central) the price for NEW subscribers goes from $29 to $39 a month
 * ($288 to $390 a year), see src/lib/pricing-schedule.ts. Current subscribers are not affected and
 * never enter this sequence: their price is already locked in. This campaign is for everyone who
 * could still lock in the old price: live trials, expired trials and canceled accounts.
 *
 * It runs by itself: the sequence switches on at LOCK_IN_CAMPAIGN.startsAt (December 30, 9:30 AM
 * Central) unless a super admin pauses it, and the trigger only matches inside the window. Nothing
 * sends from the moment the price changes, so a capped "last day" email can never arrive late.
 *
 * Four emails, each with one action ("Lock in $29"), which goes to the best way in for that person:
 * Subscribe & Save on a live trial ($24 x 3 months, then $29 kept), the $9 comeback month otherwise
 * ($9, then $29 kept). The offer card under each email shows that exact deal.
 * - L1, December 30 (or on entry for a trial that starts later): the announcement.
 * - L2, January 20: 10 days left, a short founder note.
 * - L3, January 27: 3 days left.
 * - L4, January 29: the last day.
 * Prices are variables, never typed: {{lockInPrice}} $29, {{newPrice}} $39, {{priceChangeDate}}.
 */
import type { SequenceDefinition, WaitStep } from "@/lib/lifecycle/types";
import { LOCK_IN_CAMPAIGN } from "@/lib/pricing-schedule";
import { email, exit, waitUntil } from "./helpers";

/** A wait until N days before the price change, landing at 9:30 AM in the subscriber's time zone. */
function morningBefore(key: string, daysBefore: number, next: string): WaitStep {
  return { ...waitUntil(key, "price_change", -daysBefore, next), alignToMorning: true };
}

export const priceLockIn: SequenceDefinition = {
  key: "price_lock_in",
  letter: "L",
  name: "Price lock-in",
  description:
    "Before the January 30 price change, tells trials and past accounts they can keep $29 a month for as long as they stay subscribed. Switches on December 30 and off on January 30 by itself.",
  audience: "business",
  trigger: "price_lock_in_window",
  goal: "paid",
  goalLabel: "Subscribed at the old price",
  schedule: { startsAt: LOCK_IN_CAMPAIGN.startsAt, endsAt: LOCK_IN_CAMPAIGN.endsAt },
  entry: "l1_announce",
  steps: [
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
      next: "l_wait_10",
    }),
    morningBefore("l_wait_10", 10, "l2_ten_days"),
    email({
      key: "l2_ten_days",
      code: "L2",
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
      code: "L3",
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
      code: "L4",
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
