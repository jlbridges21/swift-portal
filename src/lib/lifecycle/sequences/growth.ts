/**
 * Growth-gap sequences (docs/email-automation/GROWTH-GAPS.md). Each covers a stage of the customer
 * lifecycle that had no email before. All of them start PAUSED: switch each on in
 * /platform/automations once you've read its copy (and, for U, written the month's update).
 *
 * K  checkout_recovery     started checkout or chose "Subscribe now", never paid
 * X  card_expiring         the card expires before the next renewal (Stripe, checked daily)
 * J  annual_renewal        annual renewal notices from year two on (F covers year one)
 * S  at_risk               a paying customer with no admin activity for 21 days
 * N  nps_followup          a 0 to 8 answer to the recommend question
 * R  referral_signup       your referral link brought in a trial
 * V  referral_reward       your referral subscribed: you earned a free month
 * Y  customer_anniversary  every year as a customer: thanks, numbers, annual offer, quarterly check-ins
 * Q  partner_quarterly     partners after the six monthly reports, once a quarter
 * U  monthly_update        the monthly product update, sent only once it's written that month
 *
 * Prices are variables ({{price}}, {{introPrice}}...), never typed, so they follow the price schedule.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays, waitUntil } from "./helpers";
import { G1_CARD_EXPIRING } from "./dunning";
import { G9_LOW_USAGE } from "./cancellation";

/** K. Checkout recovery: the highest-intent people we weren't emailing at all. */
export const checkoutRecovery: SequenceDefinition = {
  key: "checkout_recovery",
  letter: "K",
  name: "Checkout recovery",
  description: "Follows up when someone starts checkout (or signs up to subscribe right away) and doesn't finish: a founder note, the offer, then a setup call.",
  audience: "business",
  trigger: "checkout_abandoned",
  goal: "paid",
  goalLabel: "Subscribed",
  entry: "k1_note",
  steps: [
    email({
      key: "k1_note",
      code: "K1",
      label: "Checkout didn't finish",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Did something go wrong at checkout, {{firstName}}?",
        preheader: "Your ShootPortal account is saved. Finishing takes about a minute.",
        body: [
          "Hi {{firstName}},",
          "I noticed you started subscribing to ShootPortal but didn't finish. That usually means one of three things: the card got declined, a question came up, or you got pulled onto a shoot.",
          "Your account and everything you set up are saved, so you can pick up right where you stopped.",
          "If a question stopped you, just reply. I'll answer it personally, usually the same day.",
        ].join("\n\n"),
        cta: { label: "Finish subscribing", link: "checkoutIntro" },
      },
      next: "k_wait_1",
    }),
    waitDays("k_wait_1", 1, "k2_offer"),
    email({
      key: "k2_offer",
      code: "K2",
      label: "What you get, with the offer",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "Your ShootPortal setup is waiting, {{firstName}}",
        preheader: "{{introPrice}} a month for your first 3 months if you finish now.",
        eyebrow: "Finish setting up",
        headline: "Everything is ready when you are",
        body: [
          "Here's what switches on the moment you subscribe:",
          "- **Branded client galleries** with pay-to-unlock downloads\n- **A booking page** with instant estimates and open times\n- **Your website** with a page for every town you cover\n- **Property websites** for each listing, plus team pay for second shooters",
          "![A delivered ShootPortal client gallery](image:client-gallery)",
          "One plan, everything included, cancel anytime.",
        ].join("\n\n"),
        blocks: ["offerIntro"],
        cta: { label: "Subscribe for {{introPrice}} a month", link: "checkoutIntro" },
        secondary: { label: "Or see the annual plan", link: "checkoutAnnual" },
      },
      next: "k_wait_3",
    }),
    waitDays("k_wait_3", 3, "k3_setup_call"),
    email({
      key: "k3_setup_call",
      code: "K3",
      label: "Offer a setup call",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Want me to set ShootPortal up with you?",
        preheader: "15 minutes on a call and your branding, prices and first gallery are done.",
        body: [
          "Hi {{firstName}},",
          "If you're still weighing ShootPortal up, here's an easier way to decide: book 15 minutes with me and we'll set it up together. Your branding, your services and prices, and your first delivery, done while we talk.",
          "No pressure either way. If it isn't the right fit, I'd still like to know why.",
        ].join("\n\n"),
        cta: { label: "Book a free 15-minute setup call", link: "setupCall" },
        secondary: { label: "Or finish subscribing now", link: "checkoutIntro" },
      },
      next: "k_exit",
    }),
    exit("k_exit", "End of checkout recovery"),
  ],
};

/** X. Card expiring: catch an expiring card before the renewal fails (involuntary churn). */
export const cardExpiring: SequenceDefinition = {
  key: "card_expiring",
  letter: "X",
  name: "Card expiring",
  description: "Emails a customer whose card on file expires before their next renewal, so the payment never fails. Checked against Stripe once a day.",
  audience: "business",
  trigger: "card_expiring",
  entry: "x1_card_expiring",
  steps: [{ ...G1_CARD_EXPIRING, key: "x1_card_expiring", code: "X1", next: "x_exit" }, exit("x_exit", "Notice sent")],
};

/** J. Annual renewal, year two on: a clear notice before every annual charge (also an auto-renewal law requirement in several states). */
export const annualRenewal: SequenceDefinition = {
  key: "annual_renewal",
  letter: "J",
  name: "Annual renewal notices",
  description: "Two notices before every annual renewal from year two on (Customer growth covers year one): 30 days before with the year in numbers, and 7 days before.",
  audience: "business",
  trigger: "annual_renewal_upcoming",
  entry: "j_wait_30",
  steps: [
    waitUntil("j_wait_30", "renewal", -30, "j1_renewal_30"),
    email({
      key: "j1_renewal_30",
      code: "J1",
      label: "Renewal in 30 days",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your ShootPortal plan renews on {{renewalDate}}",
        preheader: "{{renewalAmount}} for another year. Here's what you've done with it so far.",
        eyebrow: "Renewal in 30 days",
        headline: "Another year of {{businessName}} on ShootPortal",
        body: [
          "Your annual plan renews on **{{renewalDate}}** for **{{renewalAmount}}**, charged to the card on file. There's nothing to do if you want to keep going, and your price stays the same.",
          "Here's what {{businessName}} has done with ShootPortal so far:",
        ].join("\n\n"),
        blocks: ["yearReview"],
        cta: { label: "Review my billing", link: "billing" },
        ps: "Thank you for another year. If there's one thing you'd like ShootPortal to do next, reply and tell me.",
      },
      next: "j_wait_7",
    }),
    waitUntil("j_wait_7", "renewal", -7, "j2_renewal_7"),
    email({
      key: "j2_renewal_7",
      code: "J2",
      label: "Renewal in 7 days",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Reminder: ShootPortal renews on {{renewalDate}}",
        preheader: "{{renewalAmount}} to the card on file. Change anything you need before then.",
        eyebrow: "Renewal in 7 days",
        headline: "A quick heads-up before your renewal",
        body: "Your ShootPortal annual plan renews on **{{renewalDate}}** for **{{renewalAmount}}**, charged to the card on file. If you need to update your card or change your plan, you can do it in billing in under a minute.",
        cta: { label: "Review my billing", link: "billing" },
      },
      next: "j_exit",
    }),
    exit("j_exit", "Renewal notices sent"),
  ],
};

/** S. At-risk save: paying customers who've gone quiet are the next cancellations. */
export const atRisk: SequenceDefinition = {
  key: "at_risk",
  letter: "S",
  name: "At-risk customers",
  description: "Reaches a paying customer with no admin activity for 21 days: a founder check-in, three quick wins, then a one-click question about fit.",
  audience: "business",
  trigger: "low_usage",
  entry: "s1_check_in",
  steps: [
    { ...G9_LOW_USAGE, key: "s1_check_in", code: "S1", next: "s_wait_4" },
    waitDays("s_wait_4", 4, "s2_quick_wins"),
    email({
      key: "s2_quick_wins",
      code: "S2",
      label: "Three quick wins",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "3 quick wins in ShootPortal this week",
        preheader: "Each one takes under 10 minutes and pays off on your next shoot.",
        eyebrow: "Quick wins",
        headline: "Get more out of what you're paying for",
        body: [
          "If ShootPortal has been sitting quiet, here are the three things that pay off fastest. Each takes under 10 minutes:",
          "- **Put your booking link everywhere.** Email signature, Instagram bio, texts to agents. [Open my booking page](link:bookingPage)\n- **Turn on pay-to-unlock.** Downloads open when the client pays, so you stop chasing invoices. [Connect payments](link:payments)\n- **Add your towns.** Your website gets a page for each one, so agents searching locally can find you. [Open my website](link:website)",
          "Here's what you're using today and what's still waiting:",
        ].join("\n\n"),
        blocks: ["featureCards"],
        cta: { label: "Open my dashboard", link: "dashboard" },
        secondary: { label: "Watch the short how-to videos", link: "academy" },
      },
      next: "s_wait_7",
    }),
    waitDays("s_wait_7", 7, "s3_fit"),
    email({
      key: "s3_fit",
      code: "S3",
      label: "Is it still the right fit?",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Is ShootPortal still the right fit, {{firstName}}?",
        preheader: "One click tells me what's in the way, and I'll send something that helps.",
        body: [
          "Hi {{firstName}},",
          "I'd rather ask than guess: if ShootPortal isn't pulling its weight for you right now, what's the reason? Click whichever is closest.",
        ].join("\n\n"),
        blocks: ["reasons"],
        ps: "Or reply with a sentence. If something's broken or missing, I want to fix it.",
      },
      next: "s_exit",
    }),
    exit("s_exit", "End of at-risk"),
  ],
};

/** N. NPS follow-up: answers below 9 used to get nothing. */
export const npsFollowup: SequenceDefinition = {
  key: "nps_followup",
  letter: "N",
  name: "NPS follow-up",
  description: "Answers a 0 to 8 score personally: detractors (0 to 6) get a founder note and a call offer, passives (7 or 8) get asked what would make it a 10.",
  audience: "business",
  trigger: "nps_low",
  entry: "n_if_detractor",
  steps: [
    condition("n_if_detractor", "Scored 0 to 6?", "nps_detractor", "n1_detractor", "n1_passive"),
    email({
      key: "n1_detractor",
      code: "N1",
      label: "Detractor note",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Thanks for the honest score, {{firstName}}",
        preheader: "You'd rather not recommend ShootPortal yet. I want to know why.",
        body: [
          "Hi {{firstName}},",
          "Thank you for the honest answer. A low score is more useful to me than a polite one.",
          "What's the one thing that would change it? A bug, something missing, something confusing, the price: whatever it is, reply and tell me. I read every reply and I fix what I can.",
          "If it's easier to show me, book 15 minutes and we'll look at it together.",
        ].join("\n\n"),
        cta: { label: "Book 15 minutes with me", link: "setupCall" },
      },
      next: "n_exit",
    }),
    email({
      key: "n1_passive",
      code: "N1b",
      label: "Passive note",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "What would make ShootPortal a 10, {{firstName}}?",
        preheader: "You're close to recommending it. One answer from you tells me what to build.",
        body: [
          "Hi {{firstName}},",
          "Thanks for answering my question. A 7 or an 8 tells me ShootPortal is working, but not quite there.",
          "So: what would make it a 10? One feature, one fix, one thing that annoys you every week. Reply with a sentence or use the one-question form below. The answers that come up most are what I build next.",
        ].join("\n\n"),
        cta: { label: "Tell me what would make it a 10", link: "featureRequest" },
      },
      next: "n_exit",
    }),
    exit("n_exit", "Follow-up sent"),
  ],
};

/** R. Referral signup: tell the referrer their link worked (and keep them sharing). */
export const referralSignup: SequenceDefinition = {
  key: "referral_signup",
  letter: "R",
  name: "Referral signed up",
  description: "Tells a customer their referral link brought in a new trial, and that they'll get a free month when that photographer subscribes.",
  audience: "business",
  trigger: "referral_signed_up",
  entry: "r1_signed_up",
  steps: [
    email({
      key: "r1_signed_up",
      code: "R1",
      label: "Your link worked",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your referral link just brought in a photographer",
        preheader: "When they subscribe, you get a free month of ShootPortal. Automatically.",
        eyebrow: "Referrals",
        headline: "Someone signed up with your link",
        body: [
          "A photographer just started a ShootPortal trial through your referral link. Thank you. Word of mouth from people like you is how ShootPortal grows.",
          "Here's what happens next: they got **$25 off** their first payment, and when they subscribe, **you get a free month**, credited to your account automatically. There's no limit, so every photographer who joins earns you another one.",
          "Know someone else still sending Drive links? Your link is ready to share.",
        ].join("\n\n"),
        cta: { label: "Share my referral link", link: "referral" },
      },
      next: "r_exit",
    }),
    exit("r_exit", "Notice sent"),
  ],
};

/** V. Referral reward: celebrate the free month (the moment people share again). */
export const referralReward: SequenceDefinition = {
  key: "referral_reward",
  letter: "V",
  name: "Referral reward earned",
  description: "Tells a customer they earned a free month because a photographer they referred subscribed, and invites them to share again.",
  audience: "business",
  trigger: "referral_paid",
  entry: "v1_reward",
  steps: [
    email({
      key: "v1_reward",
      code: "V1",
      label: "Free month earned",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "You just earned a free month of ShootPortal",
        preheader: "A photographer you referred subscribed. Your credit comes off your next bill.",
        eyebrow: "Referral reward",
        headline: "Your referral subscribed. This month's on us",
        body: [
          "A photographer who signed up with your link just subscribed to ShootPortal. That earns you **a free month**: a credit worth one month of your plan is on your account and comes off your next ShootPortal bill. You don't need to do anything.",
          "There's no cap. Every photographer who subscribes through your link earns you another month, and they get $25 off.",
        ].join("\n\n"),
        cta: { label: "Share my link again", link: "referral" },
        ps: "A text works best: \"This is what I use to deliver to agents. Here's $25 off.\"",
      },
      next: "v_exit",
    }),
    exit("v_exit", "Notice sent"),
  ],
};

/** Y. Customer anniversary: year two on, F's monthly cadence ends; this keeps customers close every year. */
export const customerAnniversary: SequenceDefinition = {
  key: "customer_anniversary",
  letter: "Y",
  name: "Customer anniversary",
  description: "Every year as a customer: a thank-you with their numbers and a referral ask, the annual offer for monthly payers, then a check-in every quarter until the next anniversary.",
  audience: "business",
  trigger: "paying_anniversary",
  entry: "y1_anniversary",
  steps: [
    email({
      key: "y1_anniversary",
      code: "Y1",
      label: "Anniversary thank-you",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Happy ShootPortal anniversary, {{firstName}}",
        preheader: "Another year of {{businessName}} on ShootPortal, and a thank-you from me.",
        eyebrow: "Anniversary",
        headline: "Thank you for building {{businessName}} on ShootPortal",
        body: [
          "It's been another year since {{businessName}} started on ShootPortal, and I wanted to say thank you. Every customer who sticks with it is the reason I can keep making it better.",
          "Here's everything you've done with it so far:",
        ].join("\n\n"),
        blocks: ["yearReview"],
        cta: { label: "Give a photographer friend $25 off", link: "referral" },
        ps: "Worth a post: agents like working with photographers who deliver a lot. A screenshot of your numbers does the job.",
      },
      next: "y_if_monthly",
    }),
    condition("y_if_monthly", "Paying monthly?", "is_monthly", "y_wait_annual", "y_wait_q1"),
    waitDays("y_wait_annual", 7, "y2_annual"),
    email({
      key: "y2_annual",
      code: "Y2",
      label: "Annual offer",
      template: "designed",
      stream: "marketing",
      category: "offers",
      content: {
        subject: "A year in? Annual saves you {{annualSavings}}",
        preheader: "{{priceAnnualMonthly}} a month, billed once a year. Same plan, same price lock.",
        eyebrow: "Annual plan",
        headline: "The cheaper way to pay for the year ahead",
        body: [
          "You've paid monthly for a year now. On annual, the same plan is **{{priceAnnual}} a year** instead of {{priceYearOfMonthly}}, which works out to {{priceAnnualMonthly}} a month.",
          "Nothing else changes: same features, same galleries, same website. Just one charge a year and {{annualSavings}} back in your pocket.",
        ].join("\n\n"),
        blocks: ["offerAnnual"],
        cta: { label: "Switch to annual", link: "switchAnnual" },
      },
      next: "y_wait_q1",
    }),
    waitDays("y_wait_q1", 90, "y3_check_in"),
    email({
      key: "y3_check_in",
      code: "Y3",
      label: "Quarterly check-in",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your {{month}} check-in from ShootPortal",
        preheader: "Your {{month}} deliveries, new clients and payments, next to the month before.",
        eyebrow: "Quarterly check-in",
        headline: "{{businessName}} in {{month}}",
        body: "Here's what went through ShootPortal last month, with the change from the month before.",
        blocks: ["report"],
        cta: { label: "Open my dashboard", link: "dashboard" },
        secondary: { label: "Give a photographer friend $25 off", link: "referral" },
      },
      next: "y_wait_q2",
    }),
    waitDays("y_wait_q2", 91, "y4_check_in"),
    email({
      key: "y4_check_in",
      code: "Y4",
      label: "Quarterly check-in",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your {{month}} check-in from ShootPortal",
        preheader: "Your {{month}} deliveries, new clients and payments, next to the month before.",
        eyebrow: "Quarterly check-in",
        headline: "{{businessName}} in {{month}}",
        body: "Here's what went through ShootPortal last month, with the change from the month before.",
        blocks: ["report"],
        cta: { label: "Open my dashboard", link: "dashboard" },
        secondary: { label: "Leave ShootPortal a quick review", link: "review" },
      },
      next: "y_wait_q3",
    }),
    waitDays("y_wait_q3", 91, "y5_check_in"),
    email({
      key: "y5_check_in",
      code: "Y5",
      label: "Quarterly check-in",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your {{month}} check-in from ShootPortal",
        preheader: "Your {{month}} deliveries, new clients and payments, next to the month before.",
        eyebrow: "Quarterly check-in",
        headline: "{{businessName}} in {{month}}",
        body: "Here's what went through ShootPortal last month, with the change from the month before.",
        blocks: ["report"],
        cta: { label: "Open my dashboard", link: "dashboard" },
        secondary: { label: "Give a photographer friend $25 off", link: "referral" },
      },
      next: "y_exit",
    }),
    exit("y_exit", "Until the next anniversary"),
  ],
};

/** Q. Partner quarterly: partners heard nothing after month six. */
export const partnerQuarterly: SequenceDefinition = {
  key: "partner_quarterly",
  letter: "Q",
  name: "Partner quarterly",
  description: "Keeps long-term partners sharing: a quarterly report for partners with clicks, and a fresh-start nudge for partners whose link has gone quiet.",
  audience: "partner",
  trigger: "partner_quarter",
  entry: "q_if_clicks",
  steps: [
    condition("q_if_clicks", "Any clicks?", "partner_has_clicks", "q1_report", "q1_restart"),
    email({
      key: "q1_report",
      code: "Q1",
      label: "Quarterly partner report",
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your ShootPortal partner quarter, {{partnerName}}",
        preheader: "Totals so far. Clicks: {{clicks}}. Trials: {{trials}}. Earned: {{earned}}.",
        eyebrow: "Partner report",
        headline: "Where your partner link stands",
        body: [
          "Here are your totals so far, {{partnerName}}. Thank you for sharing ShootPortal.",
          "This quarter's tip: busy seasons are when photographers fix their workflow. A fresh post at the start of one does more than any other time of year. Your kit has new ready-made posts.",
        ].join("\n\n"),
        blocks: ["partnerStats"],
        cta: { label: "Open my partner dashboard", link: "partnerDashboard" },
        secondary: { label: "Grab a fresh ready-made post", link: "partnerKit" },
      },
      next: "q_exit",
    }),
    email({
      key: "q1_restart",
      code: "Q1b",
      label: "Restart nudge",
      template: "letter",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Want a fresh post to share, {{partnerName}}?",
        preheader: "Reply with your audience and I'll write one that fits them.",
        body: [
          "Hi {{partnerName}},",
          "Your ShootPortal partner link has been quiet for a while, which is completely normal. Things get busy.",
          "If you'd like to give it another go, reply and tell me who follows you, and I'll write a post that fits them. You still earn {{commissionRatePct}}% of every payment from anyone who subscribes through your link, for as long as they stay subscribed.",
        ].join("\n\n"),
        cta: { label: "Open my partner kit", link: "partnerKit" },
      },
      next: "q_exit",
    }),
    exit("q_exit", "Quarter done"),
  ],
};

/**
 * U. Monthly update: the product-update broadcast. Sent by hand from /platform/updates ("Send to
 * all active users"), which enrolls every paying customer and live trial for the month and sends
 * right away (manualSend: it sends even while the sequence is paused). If the sequence is switched
 * on, it also goes out by itself in any month U1's copy is edited in the console.
 *
 * The copy below is the December 2026 update (everything shipped November 4 to December 5). Next
 * month: edit U1's subject, preview line and body in Automations, then send from the same page.
 */
export const monthlyUpdate: SequenceDefinition = {
  key: "monthly_update",
  letter: "U",
  name: "Monthly update",
  description:
    "The monthly what's-new email to customers and live trials. Send it from Growth → Monthly update; edit the copy in U1 each month.",
  audience: "business",
  trigger: "monthly_update",
  manualSend: true,
  entry: "u1_update",
  steps: [
    email({
      key: "u1_update",
      code: "U1",
      label: "This month's update",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "New in ShootPortal: websites, Google, RAW and more",
        preheader: "Seven upgrades from the past month, and where to try each one in a couple of minutes.",
        eyebrow: "What's new",
        headline: "Seven upgrades from the past month",
        body: [
          "Hi {{firstName}}, it's been a big month for ShootPortal. Here are the upgrades that make the most difference for a real estate or drone photographer, and where to find each one.",
          "**1. Your website, upgraded**\nThree new designs (Cinematic, Studio and Architectural, six in all), a FAQ page, and a page for every town you cover with a service-area map that shows the highways. Those town pages are what agents find when they search for a photographer near them. [Open my website](link:website)",
          "![A ShootPortal business website for a real estate photographer](image:website)",
          "**2. SEO & Visibility, new in Sites**\nA step-by-step Google Business Profile setup, a QR code that takes clients straight to your Google review page, a Search Console connection, and a button that asks Google to index all your pages. [Open SEO & Visibility](link:seoVisibility)",
          "**3. Instant Booking**\nClients can pick a real open time on your booking page. It knows your drive time between shoots and can assign the shoot to someone on your team. Address suggestions now fill in on every address field. [Set up Instant Booking](link:bookingPage)",
          "**4. Google and Outlook in your Shoot Calendar**\nConnect Google or Outlook and Microsoft 365 calendars, then click to create a shoot, or drag to move and resize one. You can open, edit and delete your Google and Outlook events right there too.",
          "![The Shoot Calendar week view with drive times between shoots](image:calendar)",
          "[Open my calendar](link:calendar)",
          "**5. RAW photos and HDR merge**\nUpload camera RAW files (CR2, CR3, NEF, ARW, DNG and 30+ more), edit them in the Photo Editor, and merge bracketed shots into one HDR photo. [Open the Photo Editor](link:photoEditor)",
          "**6. Property websites, redesigned**\nSix designs for every listing you shoot, with better video, galleries that fit any photo shape, and a menu that jumps to each section. [Open property websites](link:propertyWebsites)",
          "**7. Smoother delivery**\nMedia folders with subfolders, guest uploads and drag-and-drop. Shared folder links are redesigned with Download all. And when a project changes stage, you now see the client email before it goes out, and can switch emails off for any project. [Open my Media](link:media)",
          "**Also new:** discounts on proposals, importing past payments from Stripe or a spreadsheet into your revenue, one-click sign-in links in every client email, and switching to the annual plan right from Billing.",
        ].join("\n\n"),
        cta: { label: "Open ShootPortal", link: "dashboard" },
        ps: "On {{priceChangeDate}}, ShootPortal's price for new customers goes to {{newPrice}} a month. If you're already subscribed, nothing changes for you. If you're on a trial, subscribe before then to keep {{lockInPrice}} for as long as you stay subscribed.",
      },
      next: "u_exit",
    }),
    exit("u_exit", "Sent"),
  ],
};

export const GROWTH_SEQUENCES: SequenceDefinition[] = [
  checkoutRecovery,
  cardExpiring,
  annualRenewal,
  atRisk,
  npsFollowup,
  referralSignup,
  referralReward,
  customerAnniversary,
  partnerQuarterly,
  monthlyUpdate,
];
