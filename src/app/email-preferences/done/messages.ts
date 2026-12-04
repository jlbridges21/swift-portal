/**
 * Confirmation copy for the lifecycle one-click actions. One sentence and one button each.
 * Copy rules (docs/email-automation/DESIGN.md): no em or en dashes, no exclamation marks.
 * `{date}` is replaced with the formatted date passed on the URL.
 */

export type DoneMessageKey =
  | "extended"
  | "extend_used"
  | "extend_ineligible"
  | "reopened"
  | "reopen_used"
  | "reopen_ineligible"
  | "reopen_not_needed"
  | "reason_saved"
  | "nps_saved"
  | "nps_promoter"
  | "kept_posted"
  | "unsubscribed"
  | "kept_account"
  | "keep_not_needed"
  | "keep_ended"
  | "open_in_browser"
  | "invalid"
  | "unavailable";

export type DoneButtonTarget = "dashboard" | "billing" | "comeback" | "preferences" | "home";

export type DoneMessage = {
  title: string;
  sentence: string;
  button: { label: string; target: DoneButtonTarget };
};

export const DONE_MESSAGES: Record<DoneMessageKey, DoneMessage> = {
  extended: {
    title: "Your trial has 7 more days",
    sentence: "Your free trial now ends on {date}. Everything you set up stays right where it is.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  extend_used: {
    title: "Your trial was already extended",
    sentence: "Trials can be extended once, so yours still ends on {date}.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  extend_ineligible: {
    title: "This trial can't be extended",
    sentence: "Extensions are for free trials that are still running and haven't been paid for yet.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  reopened: {
    title: "Your trial is open again",
    sentence: "You have until {date} to pick up where you left off. Your projects and settings are all still there.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  reopen_used: {
    title: "Your trial was already reopened",
    sentence: "A trial can be reopened once. Your first month is $9 if you'd like to keep going.",
    button: { label: "See the $9 offer", target: "comeback" },
  },
  reopen_ineligible: {
    title: "There's no trial to reopen",
    sentence: "Reopening is for free trials that ended without a paid plan.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  reopen_not_needed: {
    title: "Your trial is still running",
    sentence: "Nothing to reopen. Your free trial is still active.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  reason_saved: {
    title: "Thanks for telling me",
    sentence: "Your answer goes straight to me and shapes what ShootPortal builds next.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  nps_saved: {
    title: "Thanks for the score",
    sentence: "Every answer gets read, and it helps decide what ShootPortal improves next.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  nps_promoter: {
    title: "That means a lot, thank you",
    sentence: "If you know another photographer who'd like it, your referral link gives them $25 off.",
    button: { label: "Get my referral link", target: "billing" },
  },
  kept_posted: {
    title: "You're on the list",
    sentence: "You'll keep getting tips and offers from ShootPortal.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  unsubscribed: {
    title: "You're unsubscribed",
    sentence: "No more tips or offers. Billing and account emails will still arrive.",
    button: { label: "Manage email preferences", target: "preferences" },
  },
  kept_account: {
    title: "Your plan is staying active",
    sentence: "The cancellation is undone and your plan will renew as usual.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  keep_not_needed: {
    title: "Your plan isn't set to cancel",
    sentence: "There's nothing to undo. Your account is active.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  keep_ended: {
    title: "Your plan has already ended",
    sentence: "You can start again any time, and your first month back is $9.",
    button: { label: "See the $9 offer", target: "comeback" },
  },
  open_in_browser: {
    title: "Almost there",
    sentence: "Open this link from the email in your browser to continue.",
    button: { label: "Open ShootPortal", target: "home" },
  },
  invalid: {
    title: "This link has expired",
    sentence: "It may be old or incomplete. Sign in to ShootPortal to do this from your account.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
  unavailable: {
    title: "That didn't go through",
    sentence: "Something went wrong on our side. Please try the link again in a few minutes.",
    button: { label: "Open ShootPortal", target: "dashboard" },
  },
};

export function isDoneMessageKey(value: string | null | undefined): value is DoneMessageKey {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(DONE_MESSAGES, value);
}

export const DONE_BUTTON_PATHS: Record<Exclude<DoneButtonTarget, "preferences">, string> = {
  dashboard: "/admin",
  billing: "/billing#referral",
  comeback: "/billing?offer=comeback",
  home: "/",
};
