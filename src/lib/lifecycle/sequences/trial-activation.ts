/**
 * A. Trial activation: get the first client delivery out.
 *
 * Day 0 founder welcome, then one nudge a day for the setup step they're missing, a founder
 * story on day 3 and a "take 7 more days" letter on day 9. The goal is the first delivery:
 * the moment it happens the enrollment ends here, and the celebration email (A5) is sent from
 * B (trial_conversion), whose trigger fires on that same first delivery.
 */
import type { SequenceDefinition } from "@/lib/lifecycle/types";
import { condition, email, exit, waitDays } from "./helpers";

export const trialActivation: SequenceDefinition = {
  key: "trial_activation",
  letter: "A",
  name: "Trial activation",
  description: "Gets every new trial to its first client delivery. Each email points at the one setup step still missing.",
  audience: "business",
  trigger: "trial_started",
  goal: "first_delivery",
  goalLabel: "Delivered a first client gallery",
  entry: "a1_welcome",
  steps: [
    email({
      key: "a1_welcome",
      code: "A1",
      label: "Welcome",
      template: "letter",
      stream: "marketing",
      category: "account",
      content: {
        subject: "Welcome to ShootPortal, {{firstName}}. Start here",
        preheader: "One thing to do first. It takes about 5 minutes.",
        body: [
          "Hi {{firstName}},",
          "Thanks for trying ShootPortal. I'm Jackson. I shoot real estate and drone on the Gulf Coast, and I built this because a Google Drive link was making my work look cheaper than it was.",
          "Here's the one thing I'd do today: create a project and deliver a test gallery to yourself. Put your own email in as the client. You'll see exactly what your agents will see, and it takes about 5 minutes.",
          "If you'd rather watch first, here's a [short walkthrough video](link:walkthroughVideo).",
        ].join("\n\n"),
        cta: { label: "Create your first project", link: "newProject" },
        ps: "Reply and tell me what you shoot most. I'll send you the setup that fits.",
      },
      next: "a_wait_day1",
    }),
    waitDays("a_wait_day1", 1, "a_if_project"),
    condition("a_if_project", "Has a project?", "has_project", "a_wait_day2", "a2_first_delivery"),
    email({
      key: "a2_first_delivery",
      code: "A2",
      label: "First delivery how-to",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Your first delivery, start to finish in 5 minutes",
        preheader: "Upload, pick a client, send. Here is exactly how.",
        eyebrow: "Day 1 of your trial",
        headline: "Three steps between you and a delivered gallery",
        body: [
          "Your first delivery is the moment ShootPortal clicks. Here's the whole thing:",
          "- **Create a project.** Add the property address and pick the client. Use yourself for a test run.\n- **Upload the photos.** Drag in your finished edits.\n- **Deliver.** Your client gets an email with a link to a gallery under your name.",
          "Do it once with a test shoot and you'll know how every delivery after it works.",
        ].join("\n\n"),
        blocks: ["setup"],
        cta: { label: "Create my first project", link: "newProject" },
        secondary: { label: "Watch how it works first", link: "walkthroughVideo" },
      },
      next: "a_wait_day2",
    }),
    waitDays("a_wait_day2", 1, "a_if_branding"),
    condition("a_if_branding", "Branding set?", "has_branding", "a_wait_day3", "a3_branding"),
    email({
      key: "a3_branding",
      code: "A3",
      label: "Add branding",
      template: "designed",
      stream: "marketing",
      category: "tips",
      content: {
        subject: "Make every gallery look like {{businessName}}",
        preheader: "Your logo and colors on everything a client sees.",
        eyebrow: "Day 2 of your trial",
        headline: "Your clients should see your brand, not ours",
        body: [
          "Right now your galleries and client emails use the default ShootPortal look. Add your logo and brand color once and they show up everywhere a client looks:",
          "- the delivery email in their inbox\n- the gallery page they open\n- your booking page and website",
          "Agents remember the photographer whose name is on the link. Setting it up takes about two minutes.",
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
        preheader: "They see the link before they see a single photo.",
        body: [
          "Hi {{firstName}},",
          "Something I learned the slow way: an agent sees how you deliver before they see a single photo.",
          "For a while I sent galleries as Google Drive links. The photos were good. The link made them look like a side gig. When I moved to a proper branded gallery, clients started complimenting the delivery more than the photos. That's when I realized it was part of what they were paying for.",
          "You haven't sent a gallery through ShootPortal yet. Pick any recent shoot, even one you already delivered another way, and send it to yourself so you see it the way your client will.",
        ].join("\n\n"),
        cta: { label: "Deliver your first gallery", link: "newProject" },
        ps: "If something is getting in the way, just reply. I read every one.",
      },
      next: "a_wait_day9",
    }),
    waitDays("a_wait_day9", 6, "a_if_delivered_day9"),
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
        preheader: "No card needed. One click adds a week to your trial.",
        body: [
          "Hi {{firstName}},",
          "The photographers who get the most out of ShootPortal send their first gallery early, because that's when it clicks. If your week got busy, that's normal. Shoots don't plan themselves around a free trial.",
          "So take another week. One click adds 7 days to your trial, no card needed. You can only do it once, so use it when you have a shoot to deliver.",
        ].join("\n\n"),
        cta: { label: "Add 7 days to my trial", link: "extend" },
        secondary: { label: "Or book a 15-minute setup call with me", link: "setupCall" },
        ps: "If something in ShootPortal got in the way, reply and tell me. I'd rather fix it than lose you.",
      },
      next: "a_exit_done",
    }),
    exit("a_exit_delivered", "First delivery, on to B", "trial_conversion"),
    exit("a_exit_done", "End of activation"),
  ],
};
