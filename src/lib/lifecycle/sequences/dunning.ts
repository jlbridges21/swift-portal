/**
 * G. Dunning: a failed renewal payment, days 0, 3, 7 and 10. Billing stream, so these send
 * regardless of marketing preferences. A recovered payment ends the sequence at once.
 *
 * G1 (card expiring) has its own trigger ("card_expiring") but no SequenceKey of its own, so it
 * can't be a sequence yet. Its finished step is exported below as G1_CARD_EXPIRING for the
 * integrator to wire up (a "card_expiry" sequence with waits until card_expiry -30 and -7).
 *
 * Data retention: an unpaid account pauses, and if it stays unpaid its data is deleted 90 days
 * after access ends. G4 and G5 say so; sequence H sends the dated deletion notices.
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
          "Nothing has changed on your account. Your galleries, booking page and website are all still live. We'll retry the card automatically over the next few days, or you can update it now.",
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
        subject: "Update your card to keep {{businessName}} live",
        preheader: "Client galleries stay live for now. It takes 30 seconds to fix.",
        eyebrow: "Billing",
        headline: "Your card was declined again",
        body: [
          "We tried the card ending in **{{cardLast4}}** again for **{{amount}}**, and it was declined.",
          "Everything is still live for now. If the payment doesn't go through, these pause:",
          "- your client galleries and downloads\n- your booking page\n- your website",
          "Updating your card takes about 30 seconds.",
        ].join("\n\n"),
        cta: { label: "Update my card", link: "updateCard" },
      },
      next: "g_wait_day7",
    }),
    waitDays("g_wait_day7", 4, "g4_pause_date"),
    email({
      key: "g4_pause_date",
      code: "G4",
      label: "Pause date",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your galleries pause on {{pauseDate}}",
        preheader: "Clients won't be able to open them after that. Here's the fix.",
        eyebrow: "Billing",
        headline: "{{businessName}} pauses on {{pauseDate}}",
        body: [
          "We still haven't been able to collect **{{amount}}** for your ShootPortal plan. If the card ending in **{{cardLast4}}** isn't updated by **{{pauseDate}}**, your account pauses:",
          "- clients can't open their galleries or download photos\n- your booking page stops taking requests\n- your website goes offline",
          "Nothing is deleted when it pauses. If it stays unpaid, your projects, photos and client details are kept for 90 days after the pause, then permanently deleted. Your clients will notice the pause first, so it's worth the 30 seconds now.",
        ].join("\n\n"),
        cta: { label: "Update my card", link: "updateCard" },
        ps: "If money is tight this month, reply to this email and I'll work something out with you. Jackson",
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
        subject: "Last notice before {{businessName}} pauses",
        preheader: "Your data is kept for 90 days after the pause. Update anytime to switch it back on.",
        eyebrow: "Final notice",
        headline: "Your account pauses on {{pauseDate}}",
        body: [
          "This is the last reminder. We couldn't collect **{{amount}}**, and on **{{pauseDate}}** your ShootPortal account pauses. Client galleries, your booking page and your website go offline until the payment goes through.",
          "Your projects, photos and client details stay saved for 90 days after the pause. Update your card anytime in those 90 days, even after the pause, and everything switches back on. If the account is still unpaid after that, they're permanently deleted.",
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
    preheader: "Update it in 30 seconds so nothing pauses for your clients.",
    eyebrow: "Billing",
    headline: "Your card ending in {{cardLast4}} expires {{cardExpiry}}",
    body: [
      "The card we have on file for {{businessName}} expires at the end of **{{cardExpiry}}**. Once it does, your next ShootPortal payment won't go through.",
      "Swap in your new card now and your galleries, booking page and website keep running without a gap.",
    ].join("\n\n"),
    cta: { label: "Update my card", link: "updateCard" },
  },
});
