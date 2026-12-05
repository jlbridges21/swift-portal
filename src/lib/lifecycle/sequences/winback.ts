/**
 * C. Win-back: the first 90 days after a trial expires.
 *
 * The trigger fires 3 days after the trial ends (the trial_expired milestone), which is "day 3"
 * in the plan, so C1 goes out on entry. C2 asks why they left with four one-click answers; the
 * next morning a 4-way branch sends the matching follow-up, then everyone rejoins for C3.
 * Reopening or paying at any point ends the sequence (goal "reactivated").
 *
 * Two starting points. A trial that made at least one project gets C1 ("your galleries are still
 * here", with its numbers). A trial that never made one gets C1b (a one-click reopen and a setup
 * call, no zero-filled stats block). Later copy says "anything you added", true for both.
 *
 * Data retention: an expired trial's data is kept for 90 days after the trial ends, then deleted
 * (sequence H sends the account notices). C mentions the {{deletionDate}} where it matters. C4 and
 * C5 sit on day 28 and day 56 so they never land on the same day as H1 (day 30) and H2 (day 60).
 * The last note goes out on day 96, after H6 (day 89) and H7 (day 91), so the sequence never
 * squeezes a third email into the deletion week; it checks whether the purge ran to pick its
 * wording. C6 (keep your work) only goes to accounts that still have projects; everyone else gets
 * C6b, a short goodbye with the comeback price and a referral link.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays } from "./helpers";

export const winback: SequenceDefinition = {
  key: "winback",
  letter: "C",
  name: "Win-back",
  description: "Brings expired trials back: a one-click reopen, a reason survey with a follow-up per answer, proof, the $9 comeback offer and a polite break-up.",
  audience: "business",
  trigger: "trial_expired",
  goal: "reactivated",
  goalLabel: "Reopened the trial or subscribed",
  entry: "c_if_project_start",
  steps: [
    condition("c_if_project_start", "Made any projects?", "has_project", "c1_still_here", "c1b_never_started"),
    email({
      key: "c1_still_here",
      code: "C1",
      label: "Galleries still here",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your ShootPortal galleries are still here",
        preheader: "Nothing is deleted yet. Reopen your account for 7 days, free, with one click.",
        eyebrow: "Your account",
        headline: "Everything you built is still saved",
        body: [
          "Your trial ended a few days ago, but nothing has been deleted. Your numbers are below, exactly where you left them. We keep them until **{{deletionDate}}**, 90 days after your trial ended, and then they're permanently deleted unless you subscribe.",
          "One thing you might not know: your booking page is still online, so agents can still send you requests. While your account is closed, nobody gets told about them.",
          "If the timing was just off, you can reopen ShootPortal for 7 more days, free. One click, no card, and everything is right where it was. You can do this once.",
        ].join("\n\n"),
        blocks: ["stats"],
        cta: { label: "Reopen my account for 7 days", link: "reopen" },
      },
      next: "c_wait_day7",
    }),
    email({
      key: "c1b_never_started",
      code: "C1b",
      label: "Never got started",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Want a real try at ShootPortal, {{firstName}}?",
        preheader: "One click reopens your account for 7 days, no card. Or I'll set it up with you.",
        body: [
          "Hi {{firstName}},",
          "Your ShootPortal trial ended a few days ago, before you got to deliver a gallery. Most photographers who try it properly do one thing first: send a test gallery to themselves and look at it on their phone, the way an agent would.",
          "If the timing was off, you can reopen your account for 7 days with one click. No card, and your login and branding are right where you left them. You can do this once.",
          "Or if you'd rather not figure it out alone, book 15 minutes with me and we'll set up your branding and first delivery together.",
        ].join("\n\n"),
        cta: { label: "Reopen my account for 7 days", link: "reopen" },
        secondary: { label: "Book a free 15-minute setup call", link: "setupCall" },
      },
      next: "c_wait_day7",
    }),
    waitDays("c_wait_day7", 4, "c2_why"),
    email({
      key: "c2_why",
      code: "C2",
      label: "Why did you leave?",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "What got in the way with ShootPortal, {{firstName}}?",
        preheader: "One click tells me, and I'll send what actually helps.",
        body: [
          "Hi {{firstName}},",
          "Your ShootPortal trial ended last week and I'd really like to know why. Not to talk you into anything. It's the most useful thing I can learn.",
          "Click whichever answer is closest below. It takes a second, and I'll send you something that helps with that answer instead of more generic emails.",
        ].join("\n\n"),
        blocks: ["reasons"],
        ps: "Or just reply. A sentence or two is plenty.",
      },
      next: "c_wait_reason",
    }),
    waitDays("c_wait_reason", 1, "c_if_answered"),
    condition("c_if_answered", "Answered why?", "reason_answered", "c_if_price", "c_wait_day14"),
    condition("c_if_price", "Said price?", "reason_price", "c2a_price", "c_if_time"),
    condition("c_if_time", "Said no time?", "reason_time", "c2b_time", "c_if_feature"),
    condition("c_if_feature", "Missing a feature?", "reason_feature", "c2c_feature", "c_if_switch"),
    condition("c_if_switch", "Switched tools?", "reason_switch", "c2d_switch", "c_wait_day14"),
    email({
      key: "c2a_price",
      code: "C2a",
      label: "Reason: price",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Here's ShootPortal for {{priceAnnualMonthly}} a month",
        preheader: "The annual plan worked out, plus a $9 way back in if a year is too much.",
        eyebrow: "You said: price",
        headline: "The honest math on ShootPortal",
        body: [
          "Fair. Price matters, especially when you're watching every subscription.",
          "On the annual plan, ShootPortal is **{{priceAnnual}} a year**, which works out to **{{priceAnnualMonthly}} a month**. That's {{annualSavings}} less than paying monthly for a year.",
          "Put another way: if your booking page brings in one extra shoot a month, it has paid for itself and then some.",
          "If you'd rather not commit to a year, you can also come back for **$9 for your first month**, then {{price}}. Either way, subscribe before {{deletionDate}} and anything you added is still there.",
        ].join("\n\n"),
        blocks: ["offerAnnual"],
        cta: { label: "Go annual: {{priceAnnual}} a year", link: "checkoutAnnual" },
        secondary: { label: "Or come back for $9 for the first month", link: "checkoutComeback" },
      },
      next: "c_wait_day14",
    }),
    email({
      key: "c2b_time",
      code: "C2b",
      label: "Reason: no time",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "I'll set ShootPortal up for you, {{firstName}}",
        preheader: "A free 15-minute call where we set it up together, plus 7 more days to try it.",
        body: [
          "Hi {{firstName}},",
          "Totally get it. Trials always seem to land in the busiest week.",
          "Here's my offer: hop on a free 15-minute call and we'll set up ShootPortal together. Your branding, your services and prices, and your first delivery, done while we talk.",
          "If you'd rather try it on your own first, you can [reopen your account for 7 days](link:reopen) with one click. Anything you added is kept until {{deletionDate}}, so there's still time.",
        ].join("\n\n"),
        cta: { label: "Book my free setup call", link: "setupCall" },
      },
      next: "c_wait_day14",
    }),
    email({
      key: "c2c_feature",
      code: "C2c",
      label: "Reason: missing feature",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "What should ShootPortal do next?",
        preheader: "Tell me what was missing. I'll let you know when it ships.",
        body: [
          "Hi {{firstName}},",
          "Thanks for telling me something was missing. That's the most useful answer I can get.",
          "What was it? There's a one-question form below, or just reply with a sentence. I read every answer, and the requests that come up most are the ones I build next.",
          "If it ships, I'll let you know personally. Anything you added is kept until {{deletionDate}}, so if it lands before then, you can pick up where you left off.",
        ].join("\n\n"),
        cta: { label: "Tell me what was missing", link: "featureRequest" },
      },
      next: "c_wait_day14",
    }),
    email({
      key: "c2d_switch",
      code: "C2d",
      label: "Reason: switched tools",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Fair enough. One question before you go",
        preheader: "Which tool did you pick? Here's an honest side-by-side.",
        body: [
          "Hi {{firstName}},",
          "Fair enough. Not every tool fits every business, and I'd rather you use the one that fits yours.",
          "One question: which one did you go with? Just reply with the name. It helps me more than you'd think.",
          "If you're curious how they stack up, I keep honest comparison pages for the tools photographers ask about most. And if you want to switch back, anything you added is kept until {{deletionDate}}. After that, only your login and branding stay.",
        ].join("\n\n"),
        cta: { label: "See how ShootPortal compares", link: "compare" },
      },
      next: "c_wait_day14",
    }),
    waitDays("c_wait_day14", 6, "c3_proof"),
    email({
      key: "c3_proof",
      code: "C3",
      label: "What agents see",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "The delivery agents keep complimenting",
        preheader: "One link, your logo, works on their phone. Here's why it gets you rebooked.",
        eyebrow: "What clients see",
        headline: "The part of the job agents remember",
        body: [
          "Agents work with a lot of photographers. The ones they rebook aren't always the best shooters. They're the ones who make the agent's day easier.",
          "A ShootPortal delivery does that quietly:",
          "- one link with every photo from the shoot, under your name and logo\n- a gallery that works on the agent's phone, which is where they'll open it\n- downloads that can unlock when they pay, so you're not chasing invoices",
          "![A shared folder of loose files next to a branded ShootPortal delivery](image:folder-vs-gallery)",
          "Anything you added is saved until {{deletionDate}}, so you can still pick up exactly where you left off.",
        ].join("\n\n"),
        cta: { label: "Reopen my account for 7 days", link: "reopen" },
        secondary: { label: "Watch one project from request to paid (3 min)", link: "walkthroughVideo" },
      },
      next: "c_wait_day28",
    }),
    waitDays("c_wait_day28", 14, "c4_comeback"),
    email({
      key: "c4_comeback",
      code: "C4",
      label: "$9 comeback offer",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Come back to ShootPortal for $9",
        preheader: "$9 for your first month back. Anything you added is kept until {{deletionDate}}.",
        eyebrow: "Comeback offer",
        headline: "Your first month back is $9",
        body: [
          "It's been about a month since your trial ended. Anything you added is still saved until **{{deletionDate}}**. Come back before then and you keep all of it. A few things in ShootPortal are worth a second look:",
          "- **Website themes.** Six designs for your business site, with town pages and a service-area map.\n- **Property websites.** A site for each listing you shoot, ready for the agent to share.\n- **Instant booking.** Agents see your price and pick an open time on your booking page.\n- **Team pay.** Add a second shooter, assign jobs and track what you owe them.",
          "The offer is below. The discount applies automatically at checkout.",
        ].join("\n\n"),
        blocks: ["offerComeback"],
        cta: { label: "Come back for $9", link: "checkoutComeback" },
      },
      next: "c_wait_day56",
    }),
    waitDays("c_wait_day56", 28, "c5_breakup"),
    email({
      key: "c5_breakup",
      code: "C5",
      label: "Should I stop?",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Should I stop emailing you, {{firstName}}?",
        preheader: "No hard feelings. One click either way and I'll listen.",
        body: [
          "Hi {{firstName}},",
          "I've sent you a few emails since your ShootPortal trial ended, and I don't want to be the guy who keeps showing up in your inbox.",
          "So, one click either way:",
          "- [Keep me posted](link:keepPosted) and I'll send a short monthly note with new features and tips for real estate photographers.\n- [Stop the emails](link:stopEmails) and that's it. No hard feelings.",
          "Either answer helps me. One thing that isn't up to the emails: anything you added is deleted on {{deletionDate}} unless you subscribe, and you'll still get account notices about that. Your login and branding stay either way.",
        ].join("\n\n"),
        ps: "If ShootPortal wasn't for you but a photographer friend might like it, [your link gives them $25 off](link:referral). If they subscribe, you get a free month if you come back.",
      },
      next: "c_wait_day90",
    }),
    // Day 96: after H6 (day 89) and H7 (day 91), so the deletion week has no marketing mail.
    waitDays("c_wait_day90", 40, "c_if_purged"),
    condition("c_if_purged", "Data deleted yet?", "data_purged", "c6b_last_note_deleted", "c_if_project_end"),
    // Not deleted (exempt, or the deletion date moved): only worth the "keep your work" note if there's work.
    condition("c_if_project_end", "Has projects to keep?", "has_project", "c6_last_note", "c6b_last_note_deleted"),
    email({
      key: "c6_last_note",
      code: "C6",
      label: "Going quiet",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "One last thing before I go quiet",
        preheader: "Your photos are deleted on {{deletionDate}}. Here is how to keep them.",
        eyebrow: "Before I go quiet",
        headline: "ShootPortal, in one email",
        body: [
          "This is my last email for a while. Before I go, here's everything ShootPortal does for a real estate or drone photographer today:",
          "- **Client delivery galleries** with your branding\n- **A booking page** with instant quotes from your own prices\n- **Payments**, with downloads that unlock when the client pays\n- **A website** with town pages and a service-area map\n- **Property websites** for each listing\n- **Team members** for your editors and assistants, and **team pay** for second shooters",
          "Your projects, photos and client details are scheduled for deletion on **{{deletionDate}}**. Subscribe before then and you keep all of it, with your first month back at $9. After that date, only your login and branding stay.",
        ].join("\n\n"),
        cta: { label: "Come back for $9", link: "checkoutComeback" },
      },
      next: "c_exit_dormant",
    }),
    email({
      key: "c6b_last_note_deleted",
      code: "C6b",
      label: "Going quiet, data deleted",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "One last thing before I go quiet",
        preheader: "My last email for a while. Your login and branding stay here whenever you need them.",
        eyebrow: "Before I go quiet",
        headline: "Thanks for giving ShootPortal a try",
        body: [
          "This is my last email for a while. Your login, business name and branding are still here, so if you ever want delivery, booking and payments in one place again, you won't be starting from a blank page.",
          "Two things before I go:",
          "- **Whenever the timing is right,** your first month back is $9.\n- **Know a photographer still sending Drive links?** [Your link gives them $25 off](link:referral), and you get a free month if you come back.",
          "Thanks for giving it a try. If you ever want to tell me what would have made it a yes, just reply.",
        ].join("\n\n"),
        cta: { label: "Start fresh for $9", link: "checkoutComeback" },
      },
      next: "c_exit_dormant",
    }),
    exit("c_exit_dormant", "90 days, on to D", "nurture"),
  ],
};
