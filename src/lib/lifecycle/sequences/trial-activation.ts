/**
 * A. Trial activation: get the first client delivery out.
 *
 * One job per email, and every email is about the first delivery:
 * - Day 0: founder welcome. Two versions: "create a project" for a blank account, "deliver the
 *   project you made" for a trial that already has one (late enrollees, fast starters).
 * - Next morning (at least 20 hours after the welcome, so the marketing cap never pushes it to an
 *   odd hour): the 3-step how-to, only if there's still no project.
 * - Day 2: branding, only for trials that have a project but no logo (a blank account already got
 *   the how-to; branding before a first project is the wrong job).
 * - Day 3: the founder story about delivery, only if nothing has been delivered.
 * - 5 days before the trial ends (day 9 of 14): one click for 7 more days, once.
 *
 * Volume: at most 3 emails in the first week (A2 and A3 rarely both apply), which leaves room
 * under the 4-per-7-days cap for B's check-in on day 7. B's no-delivery path sends no feature
 * emails, so a stuck trial hears about one thing: the first delivery.
 *
 * The goal is the first delivery: the moment it happens the enrollment ends here, and the
 * celebration email (A5) is sent from B (trial_conversion), whose trigger fires on that delivery.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays, waitNextMorning, waitUntil } from "./helpers";

export const trialActivation: SequenceDefinition = {
  key: "trial_activation",
  letter: "A",
  name: "Trial activation",
  description: "Gets every new trial to its first client delivery. Each email points at the one setup step still missing.",
  audience: "business",
  trigger: "trial_started",
  goal: "first_delivery",
  goalLabel: "Delivered a first client gallery",
  entry: "a_if_project_start",
  steps: [
    condition("a_if_project_start", "Already has a project?", "has_project", "a1b_welcome_project", "a1_welcome"),
    email({
      key: "a1_welcome",
      code: "A1",
      label: "Welcome",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Welcome to ShootPortal, {{firstName}}. Start here",
        preheader: "One 5-minute test that shows you exactly what your agents will see.",
        body: [
          "Hi {{firstName}},",
          "Thanks for trying ShootPortal. I'm Jackson. I shoot real estate and drone on the Gulf Coast, and I built this because a Google Drive link was making my work look cheaper than it was.",
          "Here's the one thing I'd do today: **create a project and deliver a test gallery to yourself.** Put your own email in as the client and drop in a few photos from any recent shoot. In about 5 minutes you'll see exactly what an agent sees when you deliver.",
          "Prefer to watch first? Here's a [3-minute walkthrough](link:walkthroughVideo) of one project from request to paid.",
        ].join("\n\n"),
        cta: { label: "Create my first project", link: "newProject" },
        ps: "Reply and tell me what you shoot most (listings, drone, video). I read every reply and I'll point you at the setup that fits.",
      },
      next: "a_wait_day1",
    }),
    email({
      key: "a1b_welcome_project",
      code: "A1b",
      label: "Welcome, project started",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "One step to your first gallery, {{firstName}}",
        preheader: "You've already made a project. Here's how to send it and see what agents see.",
        body: [
          "Hi {{firstName}},",
          "Thanks for trying ShootPortal. I'm Jackson, a real estate and drone photographer on the Gulf Coast. I built ShootPortal because a Google Drive link was making my work look cheaper than it was.",
          "You've already made a project, so you're one step away from the part that matters: **delivering it.** Upload the finished photos, then hit Deliver. Use your own email as the client if you want a test run first. You'll get the same email and gallery your agents will, with your logo on it.",
        ].join("\n\n"),
        cta: { label: "Deliver my first gallery", link: "dashboard" },
        ps: "Stuck on anything? Reply and tell me where. I read every reply.",
      },
      next: "a_wait_day1",
    }),
    waitNextMorning("a_wait_day1", "a_if_project"),
    condition("a_if_project", "Has a project?", "has_project", "a_wait_day2", "a2_first_delivery"),
    email({
      key: "a2_first_delivery",
      code: "A2",
      label: "First delivery how-to",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Your first delivery in 3 steps, about 5 minutes",
        preheader: "Create a project, upload, deliver. Use yourself as the client for a test run.",
        eyebrow: "Your first delivery",
        headline: "Three steps between you and a delivered gallery",
        body: [
          "Your first delivery is the moment ShootPortal clicks. Here's the whole thing:",
          "- **Create a project.** Add the property address and pick the client. Use yourself for a test run.\n- **Upload the photos.** Drag in your finished edits.\n- **Deliver.** Your client gets an email with a link to a gallery under your name.",
          "Here's what they open, on a laptop or their phone:",
          "![A delivered ShootPortal client gallery with a Download All button](image:client-gallery)",
          "Do it once with a test shoot and you'll know how every delivery after it works.",
        ].join("\n\n"),
        blocks: ["setup"],
        cta: { label: "Create my first project", link: "newProject" },
        secondary: { label: "Watch the 3-minute walkthrough first", link: "walkthroughVideo" },
      },
      next: "a_wait_day2",
    }),
    waitDays("a_wait_day2", 1, "a_if_branding"),
    condition("a_if_branding", "Branding set?", "has_branding", "a_wait_day3", "a_if_project_for_branding"),
    condition("a_if_project_for_branding", "Has a project to brand?", "has_project", "a3_branding", "a_wait_day3"),
    email({
      key: "a3_branding",
      code: "A3",
      label: "Add branding",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Put your logo on your first gallery, {{firstName}}",
        preheader: "Two minutes now, and every delivery email and gallery carries your brand.",
        eyebrow: "Before you deliver",
        headline: "Your clients should see your brand, not ours",
        body: [
          "Your project is set up. Before it goes to a client, add your logo and brand color. They show up everywhere a client looks:",
          "- the delivery email in their inbox\n- the gallery page they open\n- your booking page and website",
          "Agents remember the photographer whose name is on the link. Upload your logo, pick a color, done. About two minutes.",
        ].join("\n\n"),
        blocks: ["setup"],
        cta: { label: "Add my logo", link: "branding" },
      },
      next: "a_wait_day3",
    }),
    waitDays("a_wait_day3", 1, "a_if_delivered_day3"),
    condition("a_if_delivered_day3", "Delivered yet?", "has_delivery", "a_exit_delivered", "a4_why_delivery"),
    email({
      key: "a4_why_delivery",
      code: "A4",
      label: "Why delivery matters",
      template: "letter",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Why agents notice your delivery first",
        preheader: "A Drive link made my photos look like a side gig. Here's what changed that.",
        body: [
          "Hi {{firstName}},",
          "Something I learned the slow way: an agent sees how you deliver before they see a single photo.",
          "For a while I sent galleries as Google Drive links. The photos were good. The link made them look like a side gig. When I moved to a proper branded gallery, clients started complimenting the delivery more than the photos. That's when I realized it was part of what they were paying for.",
          "You haven't sent a gallery through ShootPortal yet. Pick any recent shoot, even one you already delivered another way, and send it to yourself so you see it the way your client will.",
        ].join("\n\n"),
        cta: { label: "Send a test gallery to myself", link: "newProject" },
        ps: "If something is getting in the way, just reply. I read every one.",
      },
      next: "a_wait_day9",
    }),
    // On the trial's own clock (day 9 of 14), so a late enrollee or an extended trial still gets
    // it at the right moment. Stale by more than a day: the engine skips A6 instead.
    waitUntil("a_wait_day9", "trial_end", -5, "a_if_delivered_day9"),
    condition("a_if_delivered_day9", "Delivered yet?", "has_delivery", "a_exit_delivered", "a_if_extended"),
    condition("a_if_extended", "Already extended?", "trial_extended", "a_exit_done", "a6_extend"),
    email({
      key: "a6_extend",
      code: "A6",
      label: "Offer 7 more days",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Want 7 more days with ShootPortal, {{firstName}}?",
        preheader: "No card needed. One click adds a week, so you can try it on a real shoot.",
        body: [
          "Hi {{firstName}},",
          "Your trial ends {{trialEndDay}}, and you haven't sent a gallery yet. That's normal. Shoots don't plan themselves around a free trial.",
          "So take another week. One click adds 7 days to the end of your trial, no card needed. You can only do it once, so use it when you have a shoot to deliver.",
        ].join("\n\n"),
        cta: { label: "Add 7 days to my trial", link: "extend" },
        secondary: { label: "Or book a free 15-minute setup call with me", link: "setupCall" },
        ps: "If something in ShootPortal got in the way, reply and tell me. I'd rather fix it than lose you.",
      },
      next: "a_exit_done",
    }),
    exit("a_exit_delivered", "First delivery, on to B", "trial_conversion"),
    exit("a_exit_done", "End of activation"),
  ],
};
