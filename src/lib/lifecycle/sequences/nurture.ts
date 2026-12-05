/**
 * D. Long-term nurture: expired 90+ days ago and still subscribed to news.
 *
 * Two "before the busy season" pushes with the comeback offer and a welcome-back letter, spaced
 * with plain day waits. The plan times the pushes to late February and early September; the
 * step types have no calendar wait, so the copy is written to read right in any month. The
 * monthly newsletter is a manual broadcast and not part of this sequence.
 *
 * Data retention: D starts 90+ days after access ended, so by the time it sends, the 90-day purge
 * has usually deleted their projects and media. Only the login, business name and branding are
 * certain to remain, so the copy promises only those and reads true whether or not the purge has
 * run (a late first notice or a super admin exemption can delay or skip it).
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays } from "./helpers";

export const nurture: SequenceDefinition = {
  key: "nurture",
  letter: "D",
  name: "Long-term nurture",
  description: "Keeps dormant expired trials warm with two busy-season pushes and a welcome-back note, each with the $9 comeback offer.",
  audience: "business",
  trigger: "dormant",
  goal: "reactivated",
  goalLabel: "Reopened or subscribed",
  entry: "d_wait_push1",
  steps: [
    waitDays("d_wait_push1", 30, "d1_season"),
    email({
      key: "d1_season",
      code: "D1",
      label: "Busy season push",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Get set up before your next busy season",
        preheader: "Galleries, booking page and website ready before the rush. $9 to start.",
        eyebrow: "Busy season",
        headline: "Set up while it's quiet, deliver fast when it's not",
        body: [
          "Listing season always arrives faster than it seems. The week it does, nobody wants to be building a booking page or sorting out delivery.",
          "Your ShootPortal login, business name and branding are still there. Come back while it's quiet and have everything ready before the calls start:",
          "- branded delivery galleries for every shoot\n- a booking page that quotes your prices instantly and offers open times\n- a website with a page for every town you cover",
          "![A delivered ShootPortal client gallery](image:client-gallery)",
          "Your first month back is **$9**, then {{price}} a month.",
        ].join("\n\n"),
        blocks: ["offerComeback"],
        cta: { label: "Come back for $9", link: "checkoutComeback" },
      },
      next: "d_wait_welcome",
    }),
    waitDays("d_wait_welcome", 120, "d_if_can_reopen"),
    // A former customer (or a trial that already reopened once) can't use the free reopen.
    condition("d_if_can_reopen", "Can still reopen the trial?", "can_reopen", "d2_welcome_back", "d2b_welcome_back_customer"),
    email({
      key: "d2_welcome_back",
      code: "D2",
      label: "Welcome back",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Thinking about picking back up, {{firstName}}?",
        preheader: "Your free 7-day reopen is still there. One click, no card.",
        body: [
          "Hi {{firstName}},",
          "Just checking in. If you've been meaning to sort out your delivery and booking, your ShootPortal login, business name and branding are still there, so you won't be starting from a blank page.",
          "You also still have your free reopen: one click opens your account for 7 days, no card needed, so you can try it on your next shoot. In case you missed them, ShootPortal now has instant booking with open times, six website designs, property websites and team pay.",
          "ShootPortal keeps projects and photos for 90 days after an account closes, so older ones may already be gone.",
        ].join("\n\n"),
        cta: { label: "Reopen my account for 7 days", link: "reopen" },
        ps: "If something made ShootPortal a no last time, reply and tell me. There's a good chance it's changed.",
      },
      next: "d_wait_push2",
    }),
    email({
      key: "d2b_welcome_back_customer",
      code: "D2b",
      label: "Welcome back, former customer",
      template: "letter",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Thinking about picking back up, {{firstName}}?",
        preheader: "Your login and branding are still here. Your first month back is $9.",
        body: [
          "Hi {{firstName}},",
          "Just checking in. If you've been meaning to sort out your delivery and booking again, your ShootPortal login, business name and branding are still there, so you won't be starting from a blank page.",
          "In case you missed them, ShootPortal now has instant booking with open times, six website designs, property websites for each listing and team pay for second shooters.",
          "Whenever the timing is right, your first month back is $9, then {{price}} a month. ShootPortal keeps projects and photos for 90 days after an account closes, so older ones may already be gone.",
        ].join("\n\n"),
        cta: { label: "Come back for $9", link: "checkoutComeback" },
        ps: "If something made you leave, reply and tell me. There's a good chance it's changed.",
      },
      next: "d_wait_push2",
    }),
    waitDays("d_wait_push2", 60, "d3_season"),
    email({
      key: "d3_season",
      code: "D3",
      label: "Before the rush",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Get your setup done before the rush",
        preheader: "A quiet afternoon now saves a hectic week later. $9 for the first month.",
        eyebrow: "Before the rush",
        headline: "The best time to switch is a slow week",
        body: [
          "Changing how you deliver in the middle of a busy month is no fun. Doing it in a slow week takes an afternoon.",
          "Here's what an afternoon in ShootPortal gets you:",
          "- your logo and colors on every gallery and client email\n- your services and prices on a booking page agents use without texting you\n- payments that unlock downloads, so the invoice and the delivery are one step",
          "Your login, business name and branding are still there, so you're not starting from zero.",
        ].join("\n\n"),
        blocks: ["offerComeback"],
        cta: { label: "Come back for $9", link: "checkoutComeback" },
      },
      next: "d_exit",
    }),
    exit("d_exit", "End of nurture"),
  ],
};
