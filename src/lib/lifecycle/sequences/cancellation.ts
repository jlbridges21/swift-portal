/**
 * G. Cancellation: a confirmation from Jackson, a "keep my account" reminder 3 days before access
 * ends, and the $9 comeback offer 21 days after (the wait key still says 30: it moved to day 21 so
 * it never lands on the same day as H1, the first deletion notice, which goes out 30 days after
 * access ends). The first two are account notices (billing
 * stream); the comeback offer is marketing and respects preferences. Undoing the cancellation
 * ends the sequence (goal "cancel_reverted").
 *
 * G9 (no login for 21 days while paying) has its own trigger ("low_usage") but no SequenceKey, so
 * its finished step is exported below as G9_LOW_USAGE for the integrator to wire up.
 *
 * Data retention: after access ends, data is kept 90 days, then deleted (sequence H sends the
 * dated notices). G6 and G7 say "90 days after {{endDate}}"; G8, 3 weeks after the end, gives the
 * {{deletionDate}} and the days left.
 */
import type { EmailStep, SequenceDefinition } from "@/lib/lifecycle/types";
import { email, exit, waitUntil } from "./helpers";

export const cancellation: SequenceDefinition = {
  key: "cancellation",
  letter: "G",
  name: "Cancellation",
  description: "Confirms a cancellation warmly, offers a one-click undo before access ends, then the $9 comeback offer a month later.",
  audience: "business",
  trigger: "subscription_canceled",
  goal: "cancel_reverted",
  goalLabel: "Kept their account",
  entry: "g6_confirmed",
  replacesLegacy: ["subscription_canceled"],
  steps: [
    email({
      key: "g6_confirmed",
      code: "G6",
      label: "Sorry to see you go",
      template: "letter",
      stream: "billing",
      category: "account",
      content: {
        subject: "Sorry to see you leave ShootPortal, {{firstName}}",
        preheader: "Your work is kept for 90 days after {{endDate}}. Here's how to come back.",
        body: [
          "Hi {{firstName}},",
          "Your cancellation is confirmed. You keep full access until **{{endDate}}**, so nothing changes for your clients before then.",
          "After that, your dashboard locks and ShootPortal stops sending your client emails and booking alerts. Your projects, photos and client details stay saved for 90 days after {{endDate}}, and subscribing again in that time brings everything back as you left it. After 90 days they're permanently deleted. Your login and branding stay either way.",
          "Thank you for giving ShootPortal a real shot. If there's one thing we should fix, reply and tell me. I read every one.",
        ].join("\n\n"),
        cta: { label: "Changed your mind? Keep my account", link: "keepAccount" },
      },
      next: "g_wait_3_days_before_end",
    }),
    waitUntil("g_wait_3_days_before_end", "period_end", -3, "g7_pauses_soon"),
    email({
      key: "g7_pauses_soon",
      code: "G7",
      label: "Ends in 3 days",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your ShootPortal plan ends on {{endDate}}",
        preheader: "Your dashboard locks and booking alerts stop then. One click keeps everything running.",
        eyebrow: "3 days left",
        headline: "Your plan ends in 3 days",
        body: [
          "Your ShootPortal plan ends on **{{endDate}}**. After that:",
          "- your dashboard locks, so you can't start projects, deliver galleries or answer booking requests\n- your booking page and website stay up, but nobody gets told when an agent sends a request\n- your clients stop getting emails from you through ShootPortal",
          "Your projects, photos and client details are kept for 90 days after {{endDate}}, then permanently deleted unless you subscribe again. If you'd rather keep everything running, one click undoes the cancellation and your plan carries on as it was.",
        ].join("\n\n"),
        cta: { label: "Keep my account", link: "keepAccount" },
      },
      next: "g_wait_30_days_after_end",
    }),
    waitUntil("g_wait_30_days_after_end", "period_end", 21, "g8_comeback"),
    email({
      key: "g8_comeback",
      code: "G8",
      label: "$9 comeback offer",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Your ShootPortal account is still here",
        preheader: "Come back for $9 for your first month. Your work is kept until {{deletionDate}}.",
        eyebrow: "Comeback offer",
        headline: "Pick up where {{businessName}} left off",
        body: [
          "It's been a few weeks since your ShootPortal plan ended. Your account is still here, and your projects, photos and client details are saved until **{{deletionDate}}**, {{daysUntilDeletion}} days from now. After that they're permanently deleted, and only your login and branding stay.",
          "Your booking page is still online, so agents may still be sending you requests that nobody sees. If you're ready to pick things back up, your first month back is **$9**, then {{price}} a month. Come back before {{deletionDate}} and everything is exactly as you left it.",
          "And if something we did, or didn't do, made you leave, reply and tell me. It comes straight to me.",
        ].join("\n\n"),
        blocks: ["offerComeback"],
        cta: { label: "Come back for $9", link: "checkoutComeback" },
      },
      next: "g_exit_dormant",
    }),
    exit("g_exit_dormant", "On to D", "nurture"),
  ],
};

/**
 * G9, low usage. Not in SEQUENCES: trigger "low_usage" needs its own SequenceKey.
 * Intended path: one email on entry, then exit. Marketing stream, category account.
 */
export const G9_LOW_USAGE: EmailStep = email({
  key: "g9_low_usage",
  code: "G9",
  label: "Everything OK?",
  template: "letter",
  stream: "marketing",
  category: "account",
  content: {
    subject: "Everything OK with ShootPortal, {{firstName}}?",
    preheader: "You haven't logged in for 3 weeks. Can I help with anything?",
    body: [
      "Hi {{firstName}},",
      "I noticed you haven't logged in to ShootPortal for about three weeks. Could be a slow stretch, could be something isn't working the way you need. Either way, I'd like to know.",
      "If something's in the way, reply and tell me, or grab 15 minutes with me and we'll sort it out together.",
    ].join("\n\n"),
    cta: { label: "Book a 15-minute call", link: "setupCall" },
  },
});
