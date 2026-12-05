/**
 * E. Customer onboarding: the first 60 days of paying.
 *
 * A founder thank-you, then the habit-building emails: week-one setup, a feature-adoption card
 * for anyone on fewer than 3 tools, a team prompt for solo accounts, the first monthly report
 * and the NPS question on day 45. Customer growth (F) picks up at day 60 (E waits out the last two
 * weeks before handing over, so F's annual offer never lands the day after the NPS question).
 *
 * Two thank-you notes: customers who already delivered get pointed at the booking page; customers
 * who subscribed before delivering anything (it happens, often on annual) get pointed at their
 * first gallery instead. The copy never says "you just subscribed", so an "Enroll existing" run
 * for customers who paid weeks ago still reads true.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays } from "./helpers";

export const customerOnboarding: SequenceDefinition = {
  key: "customer_onboarding",
  letter: "E",
  name: "Customer onboarding",
  description: "Makes the habit stick in a new customer's first 60 days: thanks, setup, feature adoption, a first report and an NPS score.",
  audience: "business",
  trigger: "became_paying",
  entry: "e_if_delivered_start",
  steps: [
    condition("e_if_delivered_start", "Delivered a gallery?", "has_delivery", "e1_thank_you", "e1b_thank_you_first_gallery"),
    email({
      key: "e1_thank_you",
      code: "E1",
      label: "Thank you",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "A real thank you from the founder, {{firstName}}",
        preheader: "A personal note from the founder, and the one thing I'd set up next.",
        body: [
          "Hi {{firstName}},",
          "Thank you for being a ShootPortal customer. I mean that. ShootPortal is built by a photographer for photographers, and every business that pays for it lets me keep making it better.",
          "One suggestion: if your booking page isn't live yet, that's the one I'd set up next. It's the feature that brings work in instead of just organizing it.",
          "And a question, if you have a minute: what's the biggest headache in running your photography business right now? Just reply. I read every answer, and they shape what I build.",
        ].join("\n\n"),
        cta: { label: "Set up my booking page", link: "bookingPage" },
      },
      next: "e_wait_day3",
    }),
    email({
      key: "e1b_thank_you_first_gallery",
      code: "E1b",
      label: "Thank you, first gallery",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Thanks, {{firstName}}. Now your first gallery",
        preheader: "A personal note, and the 5-minute step that makes ShootPortal pay off.",
        body: [
          "Hi {{firstName}},",
          "Thank you for being a ShootPortal customer. I mean that. Every business that pays for it lets me keep making it better.",
          "I noticed you haven't delivered a gallery through ShootPortal yet, so that's the one thing I'd do this week. Create a project for your next shoot (or a recent one), upload the photos and hit Deliver. Your client gets a branded gallery instead of a folder link, and it takes about 5 minutes.",
          "If you'd like a hand, reply and we'll set it up together on a quick call.",
        ].join("\n\n"),
        cta: { label: "Create my first project", link: "newProject" },
        secondary: { label: "Watch the 3-minute walkthrough", link: "walkthroughVideo" },
      },
      next: "e_wait_day3",
    }),
    waitDays("e_wait_day3", 3, "e2_week_one"),
    email({
      key: "e2_week_one",
      code: "E2",
      label: "Week one setup",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "3 setups that make ShootPortal pay for itself",
        preheader: "Most people miss the second one, and it's the one that gets you paid.",
        eyebrow: "Setup",
        headline: "Three setups that pay off fastest",
        body: [
          "Your setup bar below shows what's already done. If any of these are still open, they're the three that pay off fastest:",
          "- **Booking page.** Agents get an instant estimate from your prices and pick an open time without texting you. [Set it up](link:bookingPage)\n- **Pay-to-unlock downloads.** Connect payments and the full-size files open when the client pays. [Connect payments](link:payments)\n- **Website town pages.** Add the towns you cover and get a page for each one, plus a service-area map. [Open my website](link:website)",
        ].join("\n\n"),
        blocks: ["setup"],
        cta: { label: "Open my dashboard", link: "dashboard" },
      },
      next: "e_wait_day10",
    }),
    waitDays("e_wait_day10", 7, "e_if_few_features"),
    condition("e_if_few_features", "Fewer than 3 tools?", "features_lt_3", "e3_features", "e_wait_day21"),
    email({
      key: "e3_features",
      code: "E3",
      label: "Feature adoption",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "You're using {{featureCount}} of 6 ShootPortal tools",
        preheader: "Here's what the rest do, and the one that saves the most time next.",
        eyebrow: "Your toolkit",
        headline: "There's more in the toolbox",
        body: [
          "ShootPortal has six tools for running a photography business: delivery, branding, booking, payments, website and team. The list below shows which ones {{businessName}} is using and which are still waiting.",
          "If you only add one this month, pick the one closest to your biggest headache: chasing invoices (payments), booking by text (booking page) or getting found online (website).",
        ].join("\n\n"),
        blocks: ["featureCards"],
        cta: { label: "Open my dashboard", link: "dashboard" },
        secondary: { label: "Watch the short how-to videos", link: "academy" },
      },
      next: "e_wait_day21",
    }),
    waitDays("e_wait_day21", 11, "e_if_team"),
    condition("e_if_team", "Has a team?", "has_team", "e_wait_day30", "e4_team"),
    email({
      key: "e4_team",
      code: "E4",
      label: "Bring your team",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Bring your team into ShootPortal",
        preheader: "Assign jobs and track what you owe your shooters in one place.",
        eyebrow: "Team",
        headline: "Working with an editor or second shooter?",
        body: [
          "If anyone else touches your shoots, like an editor, a second shooter or an assistant, they can work inside ShootPortal with you.",
          "- **Team members** get their own login and see the jobs you assign them.\n- **Team pay** works out what you owe each photographer per job from your pay plan (per shoot, hourly, driving time or mileage), so payday isn't a spreadsheet.",
          "![The team pay screen: shoots, hours on site, driving and the total to approve](image:team-pay)",
          "If you work solo, ignore this one. It'll be here when you grow.",
        ].join("\n\n"),
        cta: { label: "Add a team member", link: "team" },
      },
      next: "e_wait_day30",
    }),
    waitDays("e_wait_day30", 9, "e5_first_month"),
    email({
      key: "e5_first_month",
      code: "E5",
      label: "First month report",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your {{month}} on ShootPortal, by the numbers",
        preheader: "Deliveries, new clients and payments for {{month}}, next to the month before.",
        eyebrow: "Your monthly report",
        headline: "Here's what {{businessName}} did in {{month}}",
        body: [
          "Here's what went through ShootPortal last month, next to the month before.",
          "The number worth beating next month is deliveries. Every one is a client who got a branded gallery instead of a folder link.",
        ].join("\n\n"),
        blocks: ["report"],
        cta: { label: "Open my dashboard", link: "dashboard" },
      },
      next: "e_wait_day45",
    }),
    waitDays("e_wait_day45", 15, "e6_nps"),
    email({
      key: "e6_nps",
      code: "E6",
      label: "NPS question",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Can I ask you a quick favor, {{firstName}}?",
        preheader: "One click, 0 to 10. It helps other photographers find us.",
        body: [
          "Hi {{firstName}},",
          "You've been using ShootPortal for a few weeks now, so I'd love your honest take.",
          "How likely are you to recommend ShootPortal to another photographer? Click a number below. That's the whole thing.",
          "I see every score myself. If yours is low, I'll reply personally and ask what would fix it.",
        ].join("\n\n"),
        blocks: ["nps"],
      },
      next: "e_wait_day60",
    }),
    waitDays("e_wait_day60", 15, "e_exit"),
    exit("e_exit", "Done, F starts at day 60", "customer_growth"),
  ],
};
