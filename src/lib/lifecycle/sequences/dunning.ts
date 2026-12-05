/**
 * G. Dunning: a failed renewal payment, days 0, 3, 7 and 10. Billing stream, so these send
 * regardless of marketing preferences. A recovered payment ends the sequence at once.
 *
 * G1 (card expiring) has its own trigger ("card_expiring") but no SequenceKey of its own, so it
 * can't be a sequence yet. Its finished step is exported below as G1_CARD_EXPIRING for the
 * integrator to wire up (a "card_expiry" sequence with waits until card_expiry -30 and -7).
 *
 * What actually happens (src/lib/subscription.ts): past_due keeps full access. Stripe cancels the
 * subscription on day 15 ({{pauseDate}}); then the dashboard locks and the business's emails and
 * notifications stop, while the public booking page, website and delivered galleries stay up.
 * Data is deleted 90 days after access ends (sequence H sends the dated notices).
 */
import type { EmailStep, SequenceDefinition } from "@/lib/lifecycle/types";
import { email, exit, waitDays } from "./helpers";

export const dunning: SequenceDefinition = {
  key: "dunning",
  letter: "G",
  name: "Failed payments",
  description: "Recovers failed renewal payments with four calm billing notices that link straight to the card update page.",
  audience: "business",
  trigger: "payment_failed",
  goal: "payment_recovered",
  goalLabel: "Payment recovered",
  entry: "g2_failed",
  replacesLegacy: ["payment_failed", "payment_failed_followup"],
  steps: [
    email({
      key: "g2_failed",
      code: "G2",
      label: "Payment failed",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your ShootPortal payment didn't go through",
        preheader: "We'll retry automatically. Updating your card takes 30 seconds.",
        eyebrow: "Billing",
        headline: "Your payment of {{amount}} didn't go through",
        body: [
          "We tried to charge **{{amount}}** for {{businessName}}'s ShootPortal plan to the card ending in **{{cardLast4}}**, and it was declined. This happens a lot: an expired card, a new card number or a cautious bank.",
          "Nothing has changed on your account: galleries, booking and everything else keep working. We'll retry the card automatically over the next few days, or you can update it now and skip the wait.",
        ].join("\n\n"),
        cta: { label: "Update my card", link: "updateCard" },
      },
      next: "g_wait_day3",
    }),
    waitDays("g_wait_day3", 3, "g3_retry_failed"),
    email({
      key: "g3_retry_failed",
      code: "G3",
      label: "Retry failed",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your ShootPortal card was declined again",
        preheader: "Everything still works for now. Updating your card takes 30 seconds.",
        eyebrow: "Billing",
        headline: "Your card was declined again",
        body: [
          "We tried the card ending in **{{cardLast4}}** again for **{{amount}}**, and it was declined.",
          "Everything still works for now. If the payment still hasn't gone through by **{{pauseDate}}**, your plan is canceled and:",
          "- your dashboard locks, so you can't deliver galleries or answer booking requests\n- ShootPortal stops sending your client emails and your new-request alerts",
          "Updating your card takes about 30 seconds, and we'll retry it right away.",
        ].join("\n\n"),
        cta: { label: "Update my card", link: "updateCard" },
      },
      next: "g_wait_day7",
    }),
    waitDays("g_wait_day7", 4, "g4_pause_date"),
    email({
      key: "g4_pause_date",
      code: "G4",
      label: "Cancel date",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Update your card by {{pauseDate}}, please",
        preheader: "After that your dashboard locks and booking alerts stop. Here's the 30-second fix.",
        eyebrow: "Billing",
        headline: "{{businessName}}'s plan ends on {{pauseDate}}",
        body: [
          "We still haven't been able to collect **{{amount}}** for your ShootPortal plan. If the card ending in **{{cardLast4}}** isn't updated by **{{pauseDate}}**, the plan is canceled. After that:",
          "- your dashboard locks, so you can't start projects, deliver galleries or answer booking requests\n- your booking page stays up, but nobody gets told when an agent sends a request\n- your clients stop getting emails from you through ShootPortal",
          "Nothing is deleted when the plan ends. Your projects, photos and client details are kept for 90 days, then permanently deleted if you haven't subscribed again.",
        ].join("\n\n"),
        cta: { label: "Update my card", link: "updateCard" },
        ps: "If money is tight this month, reply to this email and I'll work something out with you.",
      },
      next: "g_wait_day10",
    }),
    waitDays("g_wait_day10", 3, "g5_final"),
    email({
      key: "g5_final",
      code: "G5",
      label: "Final notice",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Final notice: your plan ends {{pauseDate}}",
        preheader: "Update your card before then and nothing changes. Your data is kept 90 days after.",
        eyebrow: "Final notice",
        headline: "Your plan ends on {{pauseDate}}",
        body: [
          "This is the last reminder. We couldn't collect **{{amount}}**, and on **{{pauseDate}}** your ShootPortal plan is canceled. Your dashboard locks, and booking alerts and client emails stop.",
          "Update your card before then and nothing changes at all.",
          "If the plan does end, your projects, photos and client details stay saved for 90 days. Subscribe again from Billing in that time and everything comes back as you left it. After that they're permanently deleted, along with any gallery links your clients still have.",
        ].join("\n\n"),
        cta: { label: "Update my card now", link: "updateCard" },
      },
      next: "g_exit",
    }),
    exit("g_exit", "End of notices"),
  ],
};

/**
 * G1, card expiring. Not in SEQUENCES: trigger "card_expiring" needs its own SequenceKey.
 * Intended path: waitUntil card_expiry -30 → G1 → waitUntil card_expiry -7 → G1 again. Billing stream.
 */
export const G1_CARD_EXPIRING: EmailStep = email({
  key: "g1_card_expiring",
  code: "G1",
  label: "Card expiring",
  template: "designed",
  stream: "billing",
  category: "account",
  content: {
    subject: "Your card for ShootPortal expires soon",
    preheader: "Update it in 30 seconds so your plan renews without a gap.",
    eyebrow: "Billing",
    headline: "Your card ending in {{cardLast4}} expires {{cardExpiry}}",
    body: [
      "The card we have on file for {{businessName}} expires at the end of **{{cardExpiry}}**. Once it does, your next ShootPortal payment won't go through.",
      "Swap in your new card now and your plan renews without a gap, so nothing changes for you or your clients.",
    ].join("\n\n"),
    cta: { label: "Update my card", link: "updateCard" },
  },
});
