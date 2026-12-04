/**
 * H. Data retention: the 90-day deletion notices after a business loses access.
 *
 * Entered when access ends: a trial ended without paying, a subscription ended, or an account
 * went unpaid (the access_ended milestone). ShootPortal keeps the business's data for 90 days,
 * then permanently deletes its client information, projects, photos, videos and other uploaded
 * media. The account, login, business name and branding stay, so they can start fresh.
 *
 * Every wait is "until N days before deletion", anchored on {{deletionDate}}, which the engine
 * sets to access end + 90 days but never less than 30 days after the first notice. So the plan's
 * timeline (day 30, 60, 76, 83, 87, 89 after access ends, then day 91) shifts with it.
 *
 * These are legally necessary account notices: billing stream, category account, so they send
 * even to people who unsubscribed from marketing. The copy stays calm and factual. Urgency
 * rises in the subject and eyebrow only. Subscribing or reopening ends the sequence (goal
 * "reactivated"); a super admin exemption skips it entirely.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitUntil } from "./helpers";

/** What gets deleted, with the counts. Shared by every notice so the facts never drift. */
const WHAT_IS_DELETED =
  "On **{{deletionDate}}**, ShootPortal permanently deletes the client information, projects, photos, videos and other uploaded media in your account. Right now that's **{{projectCount}} projects**, **{{photoCount}} photos** and **{{clientCount}} clients**, about **{{storageSize}}** in all.";

/** The two ways to keep it. */
const HOW_TO_KEEP =
  "- **Subscribe** and everything stays exactly as it is. If your trial ended or you canceled, your first month back is $9.\n- **Download your photos.** If your trial ended without a subscription, you can [reopen your account free for 7 days](link:reopen), once, and download what you want to keep.";

/** What stays, and the fine print. */
const WHAT_STAYS =
  "Your login, business name and branding stay, so you can always come back and start fresh. Deleted projects and media can't be recovered, and reopening is for downloading: the deletion only stops for good when you subscribe.";

export const dataRetention: SequenceDefinition = {
  key: "data_retention",
  letter: "H",
  name: "Data retention",
  description: "Six calm account notices before the 90-day data deletion, with the date, what gets deleted and the two ways to keep it, then a fresh-start note once it's done.",
  audience: "business",
  trigger: "access_ended",
  goal: "reactivated",
  goalLabel: "Subscribed or reopened before deletion",
  entry: "h_if_exempt",
  steps: [
    condition("h_if_exempt", "Exempt from deletion?", "retention_exempt", "h_exit_exempt", "h_wait_60"),
    exit("h_exit_exempt", "Exempt, no notices"),

    waitUntil("h_wait_60", "deletion", -60, "h1_60_days"),
    email({
      key: "h1_60_days",
      code: "H1",
      label: "Deletion in 60 days",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your photos will be deleted on {{deletionDate}}",
        preheader: "ShootPortal keeps your data for 90 days after access ends. Here's how to keep it.",
        eyebrow: "Account notice",
        headline: "Your ShootPortal data is kept until {{deletionDate}}",
        body: [
          "Your access to ShootPortal ended on {{accessEndedDate}}. When an account doesn't have an active plan, we keep its data for 90 days and then delete it, so we're letting you know well ahead of time.",
          WHAT_IS_DELETED,
          "There are two ways to keep it:",
          HOW_TO_KEEP,
          WHAT_STAYS,
        ].join("\n\n"),
        blocks: ["deletionNotice"],
        cta: { label: "Subscribe and keep everything", link: "checkoutComeback" },
        secondary: { label: "Reopen free for 7 days to download", link: "reopen" },
      },
      next: "h_wait_30",
    }),

    waitUntil("h_wait_30", "deletion", -30, "h2_30_days"),
    email({
      key: "h2_30_days",
      code: "H2",
      label: "Deletion in 30 days",
      template: "letter",
      stream: "billing",
      category: "account",
      content: {
        subject: "30 days left to keep your ShootPortal photos",
        preheader: "Your projects, photos and clients are deleted on {{deletionDate}} unless you act.",
        body: [
          "Hi {{firstName}},",
          "A straight heads-up from me: in 30 days, on **{{deletionDate}}**, the work in your ShootPortal account is deleted for good. That's {{projectCount}} projects, {{photoCount}} photos and {{clientCount}} clients, about {{storageSize}}, along with any videos and other files you uploaded.",
          "I'd much rather you keep it. You can subscribe and carry on exactly where you left off. If your trial ended or you canceled, your first month back is $9. Or, if your trial ended without a subscription, you can [reopen your account free for 7 days](link:reopen), once, and download your photos.",
          "Either way, your login, business name and branding stay, so the door is always open. But once the photos and projects are deleted, I can't get them back.",
        ].join("\n\n"),
        blocks: ["deletionNotice"],
        cta: { label: "Keep my account for $9", link: "checkoutComeback" },
        ps: "If something made you leave, reply and tell me. Every reply comes to me.",
      },
      next: "h_wait_14",
    }),

    waitUntil("h_wait_14", "deletion", -14, "h3_2_weeks"),
    email({
      key: "h3_2_weeks",
      code: "H3",
      label: "Deletion in 2 weeks",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your ShootPortal photos are deleted in 2 weeks",
        preheader: "On {{deletionDate}}, your projects and media are deleted. You can still keep them.",
        eyebrow: "2 weeks left",
        headline: "2 weeks until your data is deleted",
        body: [
          "This is a reminder that your ShootPortal data is scheduled for deletion.",
          WHAT_IS_DELETED,
          "You can still keep it, two ways:",
          HOW_TO_KEEP,
          WHAT_STAYS,
        ].join("\n\n"),
        blocks: ["deletionNotice"],
        cta: { label: "Subscribe and keep everything", link: "checkoutComeback" },
        secondary: { label: "Reopen free for 7 days to download", link: "reopen" },
      },
      next: "h_wait_7",
    }),

    waitUntil("h_wait_7", "deletion", -7, "h4_7_days"),
    email({
      key: "h4_7_days",
      code: "H4",
      label: "Deletion in 7 days",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "7 days left to keep your ShootPortal photos",
        preheader: "Deletion is set for {{deletionDate}}. Subscribe or download before then.",
        eyebrow: "7 days left",
        headline: "Your data is deleted in 7 days",
        body: [
          "One week from today your ShootPortal data is deleted.",
          WHAT_IS_DELETED,
          "To keep it, do one of these before {{deletionDate}}:",
          HOW_TO_KEEP,
          WHAT_STAYS,
        ].join("\n\n"),
        blocks: ["deletionNotice"],
        cta: { label: "Subscribe and keep everything", link: "checkoutComeback" },
        secondary: { label: "Reopen free for 7 days to download", link: "reopen" },
      },
      next: "h_wait_3",
    }),

    waitUntil("h_wait_3", "deletion", -3, "h5_3_days"),
    email({
      key: "h5_3_days",
      code: "H5",
      label: "Deletion in 3 days",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "3 days until your ShootPortal photos are deleted",
        preheader: "{{photoCount}} photos and {{projectCount}} projects are deleted on {{deletionDate}}.",
        eyebrow: "3 days left",
        headline: "Your data is deleted in 3 days",
        body: [
          "Your ShootPortal data is deleted in 3 days.",
          WHAT_IS_DELETED,
          "There's still time to keep it:",
          HOW_TO_KEEP,
          WHAT_STAYS,
        ].join("\n\n"),
        blocks: ["deletionNotice"],
        cta: { label: "Subscribe and keep everything", link: "checkoutComeback" },
        secondary: { label: "Reopen free for 7 days to download", link: "reopen" },
      },
      next: "h_wait_1",
    }),

    waitUntil("h_wait_1", "deletion", -1, "h6_final_notice"),
    email({
      key: "h6_final_notice",
      code: "H6",
      label: "Final notice",
      template: "letter",
      stream: "billing",
      category: "account",
      content: {
        subject: "Final notice: your photos are deleted tomorrow",
        preheader: "On {{deletionDate}}, your ShootPortal projects, photos and clients are deleted for good.",
        body: [
          "Hi {{firstName}},",
          "This is the last notice before your ShootPortal data is deleted. Tomorrow, **{{deletionDate}}**, we permanently delete the client information, projects, photos, videos and other uploaded media in your account: {{projectCount}} projects, {{photoCount}} photos and {{clientCount}} clients, about {{storageSize}}.",
          "If you want to keep any of it, today is the day. Subscribe and everything stays as it is (if your trial ended or you canceled, your first month back is $9). Or, if your trial ended without a subscription, [reopen your account free for 7 days](link:reopen), once, and download your photos.",
          "If you'd rather let it go, you don't need to do anything. Your login, business name and branding stay, and you're welcome back anytime to start fresh. Deleted data can't be recovered.",
        ].join("\n\n"),
        blocks: ["deletionNotice"],
        cta: { label: "Keep my account for $9", link: "checkoutComeback" },
      },
      next: "h_wait_after",
    }),

    waitUntil("h_wait_after", "deletion", 1, "h_if_purged"),
    condition("h_if_purged", "Data deleted?", "data_purged", "h7_deleted", "h_exit_not_purged"),
    email({
      key: "h7_deleted",
      code: "H7",
      label: "Data deleted, start fresh",
      template: "designed",
      stream: "billing",
      category: "account",
      content: {
        subject: "Your ShootPortal data was deleted",
        preheader: "Your account, login and branding are still here whenever you want to start fresh.",
        eyebrow: "Account notice",
        headline: "Your account is still here",
        body: [
          "As our earlier notices said, the client information, projects, photos, videos and other uploaded media in your ShootPortal account were permanently deleted on {{deletionDate}}, 90 days after your access ended. They can't be recovered.",
          "Your account itself is still here. Your login, your business name and your branding are saved, so starting fresh takes an afternoon, not a weekend:",
          "- a branded delivery gallery for your next shoot\n- a booking page that quotes your prices instantly\n- a website with a page for every town you cover",
          "Whenever the timing is right, your first month back is **$9**, then $29 a month.",
        ].join("\n\n"),
        blocks: ["offerComeback"],
        cta: { label: "Start fresh for $9", link: "checkoutComeback" },
      },
      next: "h_exit_done",
    }),
    exit("h_exit_done", "Notices complete"),
    exit("h_exit_not_purged", "Not deleted, no follow-up"),
  ],
};
