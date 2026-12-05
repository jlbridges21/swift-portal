/**
 * P. Partners: get each new partner to a first referral, then keep them sharing.
 *
 * Modeled here: P2 (a ready post if no clicks by day 3), P3 (first clicks, sent once, checked on
 * day 3, 10 and 30), P6 (a founder offer to write their post if still no clicks at day 30) and
 * P5 (a monthly report for six months, only once the link has clicks).
 *
 * Not modeled (event-driven by existing code): P1 approval, P4 new trial alert, P7 payout sent,
 * P8 payout on hold, P9 application declined.
 *
 * No sequence goal: "partner_first_trial" would end the enrollment and stop the monthly reports,
 * which matter most once trials start. partner_has_trials is used instead to skip P3 for partners
 * whose first trial already arrived (P4 has celebrated it).
 */
import type { EmailStep, SequenceDefinition, SequenceStep } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays } from "./helpers";

function firstClicks(key: string, next: string): EmailStep {
  return email({
    key,
    code: "P3",
    label: "First clicks",
    template: "designed",
    stream: "marketing",
    category: "account",
    content: {
      subject: "Someone checked out ShootPortal from your link",
      preheader: "That's the first step. Here's what usually comes next.",
      eyebrow: "Your link is working",
      headline: "Photographers are clicking your link",
      body: [
        "Your ShootPortal partner link has its first visitors. Clicks so far: **{{clicks}}**.",
        "Here's how it goes from here: a click becomes a trial when someone signs up, and a trial becomes a commission when they subscribe. You earn **{{commissionRatePct}}%** of every payment they make for as long as they stay subscribed, paid out once each payment clears a 30-day hold.",
        "Sharing more than once is what turns clicks into trials. A second post a week later, a story or a reply in a group thread all add up.",
      ].join("\n\n"),
      cta: { label: "See my partner dashboard", link: "partnerDashboard" },
      secondary: { label: "Grab another ready-made post", link: "partnerKit" },
    },
    next,
  });
}

const REPORT_TIPS = [
  "This month's tip: pin your post in the groups where you're an admin or a regular. Pinned posts keep getting clicks for weeks.",
  "This month's tip: answer \"how do you deliver photos?\" questions with your link. Those readers are already looking.",
  "This month's tip: a 20-second screen recording of a gallery opening on a phone does more than any caption.",
  "This month's tip: reshare your post at the start of a busy season, when photographers are fixing their workflow.",
  "This month's tip: mention the discount your link gives. It's the reason people click now instead of later.",
  "This month's tip: reply to this email with your audience and I'll write a fresh post that fits them.",
];

/** P5 for month n (1 to 6): a has-clicks check, the report, then the wait to the next month. */
function monthlyReport(n: number, next: string): SequenceStep[] {
  const reportKey = `p5_report_m${n}`;
  const nextAfter = `p_wait_report_m${n + 1}`;
  return [
    condition(`p_if_clicks_m${n}`, "Any clicks yet?", "partner_has_clicks", reportKey, n < 6 ? nextAfter : next),
    email({
      key: reportKey,
      code: "P5",
      label: `Month ${n} report`,
      template: "designed",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Your {{month}} ShootPortal partner report",
        preheader: "Totals so far. Clicks: {{clicks}}. Trials: {{trials}}. Earned: {{earned}}. Plus one tip.",
        eyebrow: "Partner report",
        headline: "Your {{month}} as a ShootPortal partner",
        body: ["Here's where your partner link stands, {{partnerName}}. These are your totals so far.", REPORT_TIPS[n - 1]].join("\n\n"),
        blocks: ["partnerStats"],
        cta: { label: "Open my partner dashboard", link: "partnerDashboard" },
      },
      next: n < 6 ? nextAfter : next,
    }),
    ...(n < 6 ? [waitDays(nextAfter, 30, `p_if_clicks_m${n + 1}`)] : []),
  ];
}

const steps: SequenceStep[] = [
  waitDays("p_wait_day3", 3, "p_if_clicks_day3"),
  condition("p_if_clicks_day3", "Any clicks?", "partner_has_clicks", "p_if_trials_day3", "p2_post"),
  condition("p_if_trials_day3", "Any trials?", "partner_has_trials", "p_wait_report_m1", "p3_clicks_day3"),
  firstClicks("p3_clicks_day3", "p_wait_report_m1"),
  email({
    key: "p2_post",
    code: "P2",
    label: "Ready-made post",
    template: "designed",
    stream: "marketing",
    category: "tips",
    content: {
      subject: "The post that gets photographers to click",
      preheader: "Copy, paste, done. It takes about 2 minutes to share.",
      eyebrow: "Partner tip",
      headline: "One post, ready to copy",
      body: [
        "Hi {{partnerName}}, the fastest way to a first referral is one honest post where photographers already hang out. Here's one you can copy as is:",
        "**\"If you're a real estate photographer still sending Google Drive links, look at ShootPortal. Branded client galleries, a booking page with instant quotes and payments that unlock downloads, all in one place. My link gets you a discount.\"**",
        "Where it works best:",
        "- Facebook groups for real estate photographers\n- your Instagram story, with a screen recording of a gallery\n- a reply when someone asks how you deliver photos",
        "Your link, landing page and more ready-made posts are in your partner kit.",
      ].join("\n\n"),
      cta: { label: "Open my partner kit", link: "partnerKit" },
    },
    next: "p_wait_day10",
  }),
  waitDays("p_wait_day10", 7, "p_if_clicks_day10"),
  condition("p_if_clicks_day10", "Any clicks?", "partner_has_clicks", "p_if_trials_day10", "p_wait_day30"),
  condition("p_if_trials_day10", "Any trials?", "partner_has_trials", "p_wait_report_m1", "p3_clicks_day10"),
  firstClicks("p3_clicks_day10", "p_wait_report_m1"),
  waitDays("p_wait_day30", 20, "p_if_clicks_day30"),
  condition("p_if_clicks_day30", "Any clicks?", "partner_has_clicks", "p_if_trials_day30", "p6_need_help"),
  condition("p_if_trials_day30", "Any trials?", "partner_has_trials", "p_wait_report_m1", "p3_clicks_day30"),
  firstClicks("p3_clicks_day30", "p_wait_report_m1"),
  email({
    key: "p6_need_help",
    code: "P6",
    label: "Need help sharing?",
    template: "letter",
    stream: "marketing",
    category: "tips",
    content: {
      subject: "Need anything to help you share ShootPortal?",
      preheader: "Reply with your audience and I'll write your post for you.",
      body: [
        "Hi {{partnerName}},",
        "Your partner link hasn't had any clicks yet. That's normal. Everyone's busy, and the kit ends up sitting in a tab.",
        "So let me make it easy. Reply and tell me who follows you, like real estate photographers, drone pilots, agents or a local group, and I'll write a post that fits them. If video works better for your audience, I can record a short demo with you instead.",
        "Your kit is still here whenever you want it.",
      ].join("\n\n"),
      cta: { label: "Open my partner kit", link: "partnerKit" },
    },
    next: "p_wait_report_m1",
  }),
  waitDays("p_wait_report_m1", 14, "p_if_clicks_m1"),
  ...monthlyReport(1, "p_exit"),
  ...monthlyReport(2, "p_exit"),
  ...monthlyReport(3, "p_exit"),
  ...monthlyReport(4, "p_exit"),
  ...monthlyReport(5, "p_exit"),
  ...monthlyReport(6, "p_exit"),
  exit("p_exit", "Six months of reports done"),
];

export const partners: SequenceDefinition = {
  key: "partners",
  letter: "P",
  name: "Partners",
  description: "Gets each new partner to a first referral within 30 days, then keeps them sharing with a monthly report.",
  audience: "partner",
  trigger: "partner_approved",
  entry: "p_wait_day3",
  steps,
};
