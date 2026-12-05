/**
 * B. Trial conversion: from value to subscription.
 *
 * Entered on the first delivery (or day 5 of the trial if nothing was delivered). Every wait is
 * "until N days before trial ends", so a trial extended by A6 shifts the whole schedule (the
 * engine re-checks an `until` wait when it wakes). A 14-day trial maps -9 = day 5, -7 = day 7,
 * -5 = day 9, -3 = day 11, -1 = day 13, 0 = day 14. Sends go out at the hour of day the trial
 * started (the trial clock), never two on the same day.
 *
 * Two paths, one email every other day at most:
 * - Delivered (activated): A5 celebration on the delivery, then the next missing feature on day 5
 *   (booking page), the founder check-in on day 7, then one more on day 9: payments if they're not
 *   connected, else the website if it's untouched, else the price math (B5). Offer from day 11.
 * - Not delivered: no feature emails (A is still working on the first delivery and sends the
 *   7-more-days offer on day 9). Founder check-in on day 7, then the offer from day 11.
 * Both: B6 on day 11 (what you keep, the intro offer), B7 the day before, B8 when it ends (two
 * versions: work saved, or never got started).
 *
 * Late enrollees: the engine skips any email whose wait passed more than 24 hours ago, or whose
 * next wait has also passed, so someone entering on day 13 gets only B7, not a burst.
 * The intro offer is in every email from day 7 on.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitUntil } from "./helpers";

export const trialConversion: SequenceDefinition = {
  key: "trial_conversion",
  letter: "B",
  name: "Trial conversion",
  description: "Turns an activated trial into a subscription: the next feature to try, a founder check-in, then the intro offer as the trial ends.",
  audience: "business",
  trigger: "trial_activated",
  goal: "paid",
  goalLabel: "Subscribed",
  entry: "b_if_delivered",
  replacesLegacy: ["trial_ending_7d", "trial_ending_3d", "trial_ending_1d", "trial_ended"],
  steps: [
    condition("b_if_delivered", "Delivered a gallery?", "has_delivery", "a5_first_delivery", "b_wait_day6"),
    email({
      key: "a5_first_delivery",
      code: "A5",
      label: "First delivery celebration",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Your first ShootPortal gallery is out 🎉",
        preheader: "Your client has a gallery with your name on it. Here's what gets you paid next.",
        eyebrow: "First delivery",
        headline: "That's how {{businessName}} delivers now",
        body: [
          "Your first gallery went out through ShootPortal. Your client has a link to a gallery with your name on it, not a shared folder.",
          "The next step is the one that brings the next job in: **your booking page.** Agents pick their services, see an instant estimate from your own prices and pick an open time, and the request lands in ShootPortal with the property address already filled in.",
          "![A ShootPortal booking page showing an instant estimate and open times](image:booking-page)",
        ].join("\n\n"),
        blocks: ["setup"],
        cta: { label: "Set up my booking page", link: "bookingPage" },
        ps: "Proud of how it looks? Send the gallery link to an agent you'd like more work from. A good delivery is the best pitch you have.",
      },
      next: "b_wait_day5",
    }),
    waitUntil("b_wait_day5", "trial_end", -9, "b_if_booking"),
    condition("b_if_booking", "Booking page live?", "has_booking_page", "b_wait_day7", "b1_booking_page"),
    email({
      key: "b1_booking_page",
      code: "B1",
      label: "Booking page",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Let agents book you without the back-and-forth",
        preheader: "Agents pick services, see your price instantly and choose an open time.",
        eyebrow: "Booking page",
        headline: "Quotes in seconds, not text threads",
        body: [
          "How many texts does it take to book one shoot? \"What do you charge?\" \"Can you add drone?\" \"Are you free Thursday?\"",
          "Your ShootPortal booking page answers all three before they ask. Agents pick the services they want, see an instant estimate from your own prices, choose an open time (or skip it and let you confirm), and send the request with the property details.",
          "![A booking page with an instant estimate and a calendar of open times](image:booking-page)",
          "Set your services and prices once, then put the link everywhere agents already find you: your email signature, your Instagram bio and your texts.",
        ].join("\n\n"),
        cta: { label: "Set up my booking page", link: "bookingPage" },
        ps: "Already have a website? Your booking link works there too. Agents don't need an account to use it.",
      },
      next: "b_wait_day7",
    }),
    // Not-delivered path: straight to the day-7 check-in (A covers activation until then).
    waitUntil("b_wait_day6", "trial_end", -7, "b3_check_in"),
    waitUntil("b_wait_day7", "trial_end", -7, "b3_check_in"),
    email({
      key: "b3_check_in",
      code: "B3",
      label: "Founder check-in",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "A quick question about ShootPortal, {{firstName}}",
        preheader: "You're halfway through your trial. What would make it a yes? Just hit reply.",
        body: [
          "Hi {{firstName}},",
          "You're about halfway through your trial, so I'll ask straight out: what would make ShootPortal a yes for you?",
          "Just hit reply with whatever comes to mind. A missing feature, the price, something confusing, or that you haven't had time yet. Every reply comes to me, and I read all of them.",
          "And if you already know it's a yes, [subscribing before your trial ends](link:checkoutIntro) gets you the trial price: {{introPrice}} a month for your first 3 months instead of {{price}}.",
        ].join("\n\n"),
      },
      next: "b_if_delivered_mid",
    }),
    condition("b_if_delivered_mid", "Delivered by mid-trial?", "has_delivery", "b_wait_day8", "b_wait_3_days_left"),
    waitUntil("b_wait_day8", "trial_end", -5, "b_if_payments"),
    condition("b_if_payments", "Payments connected?", "has_payments", "b_if_website", "b2_payments"),
    email({
      key: "b2_payments",
      code: "B2",
      label: "Pay to unlock",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Get paid before the gallery unlocks",
        preheader: "Clients pay, the full-size photos open. The money goes to your own Stripe.",
        eyebrow: "Payments",
        headline: "Stop chasing invoices after the shoot",
        body: [
          "Deliver first, invoice later, and some weeks you spend more time chasing payments than editing.",
          "With payments connected, every project gets a payment link, and you can keep the downloads locked until the client pays. The full-size files unlock the moment the payment goes through, and the money goes straight to your own Stripe account.",
          "![A project's payments tab: total billed, paid, outstanding and the payment links](image:payments)",
          "It's a quiet way to get paid on time without having to ask twice. Clients can pay by card, or by bank transfer if you turn it on.",
        ].join("\n\n"),
        blocks: ["offerIntro"],
        cta: { label: "Connect payments", link: "payments" },
      },
      next: "b_wait_day10",
    }),
    condition("b_if_website", "Website edited?", "website_edited", "b5_story", "b4_website"),
    email({
      key: "b4_website",
      code: "B4",
      label: "Your website",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Your {{businessName}} website is ready",
        preheader: "Add the towns you cover and it builds a page for each one, plus a service map.",
        eyebrow: "Your website",
        headline: "A real website, without building one",
        body: [
          "ShootPortal already made a website for **{{businessName}}**. It uses your branding, links to your booking page and shows off your work.",
          "The part most photographers miss: add the towns you cover and your site gets a page for each one, plus a map of your service area. When an agent searches for a real estate photographer in their town, that page is what can show up.",
          "![A ShootPortal business website for a real estate photographer](image:website)",
          "Pick one of six designs, swap in your best shots and it's ready to share.",
        ].join("\n\n"),
        blocks: ["offerIntro"],
        cta: { label: "Open my website", link: "website" },
      },
      next: "b_wait_day10",
    }),
    email({
      key: "b5_story",
      code: "B5",
      label: "The price math",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "What ShootPortal costs you per shoot",
        preheader: "{{introPrice}} a month for your first 3 months. One extra booking covers months of it.",
        eyebrow: "The math",
        headline: "You've set up everything. Here's the price, plainly",
        body: [
          "You've delivered, connected payments and set up your website, so you've seen what ShootPortal does. Here's what it costs:",
          "- **Subscribe during your trial:** {{introPrice}} a month for your first 3 months, then {{price}}.\n- **Per shoot:** at 8 shoots a month, that's less than $5 a shoot.\n- **Everything included:** galleries, booking, payments, website and team, on one plan.",
          "If your booking page brings in one extra shoot, it has covered months of ShootPortal. The trial price is only there while your trial is running.",
        ].join("\n\n"),
        blocks: ["offerIntro"],
        cta: { label: "Subscribe for {{introPrice}} a month", link: "checkoutIntro" },
        secondary: { label: "Or see the annual plan", link: "checkoutAnnual" },
      },
      next: "b_wait_day10",
    }),
    waitUntil("b_wait_day10", "trial_end", -3, "b6_offer"),
    waitUntil("b_wait_3_days_left", "trial_end", -3, "b6_offer"),
    email({
      key: "b6_offer",
      code: "B6",
      label: "3 days left, offer",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Your trial price ends {{trialEndDay}}, {{firstName}}",
        preheader: "{{introPrice}} a month for 3 months if you subscribe before then. Here's what you keep.",
        eyebrow: "3 days left in your trial",
        headline: "Keep {{businessName}} running for {{introPrice}} a month",
        body: [
          "Your trial ends on **{{trialEndDay}}, {{trialEndDate}}**. Subscribe before then and the trial price applies automatically: **{{introPrice}} a month for your first 3 months**, then {{price}}. The details, including annual, are below.",
          "Subscribe and everything you've set up keeps working, with nothing to redo. Your booking page keeps taking requests and you keep getting notified about them.",
        ].join("\n\n"),
        blocks: ["stats", "offerIntro"],
        cta: { label: "Subscribe for {{introPrice}} a month", link: "checkoutIntro" },
        secondary: { label: "Or see the annual price", link: "checkoutAnnual" },
        ps: "Not sure yet? Reply and tell me what's holding you back. I'd rather answer it than have you guess.",
      },
      next: "b_wait_1_day_left",
    }),
    waitUntil("b_wait_1_day_left", "trial_end", -1, "b7_last_day"),
    email({
      key: "b7_last_day",
      code: "B7",
      label: "Trial ends tomorrow",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Your ShootPortal trial ends tomorrow",
        preheader: "What locks, what keeps running, what's kept for 90 days, and the price that ends with it.",
        eyebrow: "Last day tomorrow",
        headline: "What happens when your trial ends",
        body: [
          "The short version, so nothing surprises you:",
          "- **What locks:** your dashboard. You can't start projects, deliver galleries or answer booking requests until you subscribe.\n- **What keeps running:** your booking page and website. Agents can still send requests, but ShootPortal stops emailing you about them.\n- **What's kept:** every project, photo and client, for 90 days. Galleries you've delivered stay open for your clients until then. After that they're permanently deleted. Your login and branding always stay.\n- **What ends:** the trial price. Subscribe today and your first 3 months are {{introPrice}} instead of {{price}}.",
        ].join("\n\n"),
        blocks: ["offerIntro"],
        cta: { label: "Subscribe for {{introPrice}} a month", link: "checkoutIntro" },
      },
      next: "b_wait_trial_end",
    }),
    waitUntil("b_wait_trial_end", "trial_end", 0, "b_if_project_end"),
    condition("b_if_project_end", "Has any projects?", "has_project", "b8_trial_ended", "b8b_trial_ended_empty"),
    email({
      key: "b8_trial_ended",
      code: "B8",
      label: "Trial ended, work kept 90 days",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your trial ended, but your work is saved",
        preheader: "Everything is kept until {{deletionDate}}. Subscribe and it's back as you left it.",
        body: [
          "Hi {{firstName}},",
          "Your ShootPortal trial has ended. Nothing is deleted today. Your projects, photos and clients are all still there, and we keep them until **{{deletionDate}}**. If you haven't subscribed by then, they're permanently deleted. Your login and branding stay either way.",
          "One thing worth knowing: your booking page is still up, so an agent can still send you a request. But your dashboard is locked and ShootPortal has stopped emailing you about new requests, so they'd sit there unanswered.",
          "Subscribe and everything is back exactly as you left it, right away. It's {{price}} a month, or {{priceAnnual}} a year ({{priceAnnualMonthly}} a month).",
        ].join("\n\n"),
        cta: { label: "Subscribe and pick up where I left off", link: "checkoutIntro" },
        ps: "If ShootPortal wasn't the right fit, reply and tell me why. It genuinely helps.",
      },
      next: "b_exit_expired",
    }),
    email({
      key: "b8b_trial_ended_empty",
      code: "B8b",
      label: "Trial ended, never started",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your trial ended before you got started",
        preheader: "Two weeks goes fast. Here's how to still give ShootPortal a real try.",
        body: [
          "Hi {{firstName}},",
          "Your ShootPortal trial has ended, and it looks like you never got to deliver a gallery. That's on the calendar, not on you. Two weeks goes fast when you're out shooting.",
          "So here's a second chance: one click reopens your account for 7 more days, no card needed. You can do it once, so use it when you have a shoot to deliver. Your login and branding are right where you left them.",
        ].join("\n\n"),
        cta: { label: "Reopen my trial for 7 days", link: "reopen" },
        secondary: { label: "Ready now? Subscribe for {{price}} a month", link: "checkoutIntro" },
        ps: "If something got in the way, reply and tell me what. I read every reply.",
      },
      next: "b_exit_expired",
    }),
    exit("b_exit_expired", "Not subscribed, on to C", "winback"),
  ],
};
