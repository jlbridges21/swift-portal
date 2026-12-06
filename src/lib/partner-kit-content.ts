/**
 * Partner marketing kit: every ready-to-use asset a partner can copy, personalized with their
 * link, discount and name. Pure (no server imports) so the partner page, the platform preview
 * and the emails can all use it.
 *
 * Copy rules (owner, 2026-12-04): no em dashes or arrows, never promise Google rankings or
 * income, lead with the website / town pages, galleries and payments, and always call
 * self-booking optional. Facts must match src/lib/product-facts.ts.
 */

export type PartnerKitContext = {
  firstName: string;
  brandName: string;
  /** Referral link (shootportal.app/?ref=code). */
  link: string;
  /** Co-branded landing page, when it is published. */
  landingUrl: string | null;
  referralCode: string;
  promoCode: string | null;
  /** "$5 off each of your first 3 months" (no trailing period), null when the partner has no discount. */
  offerShort: string | null;
  /** Full sentence from the landing page, null when there is no discount. */
  offerText: string | null;
  /** "$29" or null when the plan couldn't be read. */
  monthlyPrice: string | null;
  trialDays: number;
  commissionPct: number;
};

export type KitChannel = "facebook" | "instagram" | "linkedin" | "x" | "youtube" | "reply" | "email" | "dm";

export type KitPost = {
  id: string;
  channel: KitChannel;
  title: string;
  /** Who it's for or when to use it. */
  when: string;
  /** Email subject line, emails only. */
  subject?: string;
  text: string;
};

export type KitScript = { id: string; title: string; length: string; when: string; beats: { label: string; say: string; show: string }[] };
export type KitObjection = { q: string; a: string };
export type KitWeek = { week: string; focus: string; tasks: string[] };

export const KIT_CHANNEL_LABELS: Record<KitChannel, string> = {
  facebook: "Facebook groups",
  instagram: "Instagram and TikTok",
  linkedin: "LinkedIn",
  x: "X and Threads",
  youtube: "YouTube",
  reply: "Replies in threads",
  email: "Email",
  dm: "Direct messages",
};

/** Best link to share: the landing page when it exists (more context), otherwise the referral link. */
export function kitShareLink(ctx: PartnerKitContext): string {
  return ctx.landingUrl ?? ctx.link;
}

function trialLine(ctx: PartnerKitContext): string {
  return ctx.trialDays > 0 ? `${ctx.trialDays}-day free trial, no credit card` : "free trial, no credit card";
}

function offerLine(ctx: PartnerKitContext, lead = "My link gets you"): string {
  return ctx.offerShort ? `${lead} ${ctx.offerShort}.` : "";
}

const join = (...lines: (string | false | null | undefined)[]) => lines.filter(Boolean).join("\n\n");

/** One sentence, two sentences and a 30-second version of what ShootPortal is. */
export function kitPitch(ctx: PartnerKitContext): { oneLiner: string; short: string; elevator: string } {
  return {
    oneLiner: "ShootPortal is the all-in-one business app for real estate and drone photographers.",
    short:
      "ShootPortal is the all-in-one business app for real estate and drone photographers. It gives you a website with a page for every town you serve, branded photo and video delivery, and card payments where ShootPortal takes 0% of what clients pay.",
    elevator: join(
      "Most real estate photographers run their business on five tools: a website builder, Google Drive or Dropbox for delivery, a calendar, an invoicing app and a lot of texting.",
      "ShootPortal puts all of it in one place. Setup builds you a website with a page for every town you serve. Agents request shoots and see an estimate from your prices. You deliver photos, video and tours in a portal with your logo, and they pay by card to unlock downloads. Reminders, receipts and payment links go out on their own, and ShootPortal takes 0% of what clients pay.",
      `There's one plan with every feature${ctx.monthlyPrice ? ` at ${ctx.monthlyPrice} a month` : ""} and a ${trialLine(ctx)}.${ctx.offerShort ? ` Through my link you get ${ctx.offerShort}.` : ""}`
    ),
  };
}

/** The proof points partners can lean on. Every line is a checked product fact. */
export function kitProofPoints(ctx: PartnerKitContext): string[] {
  return [
    "0% of client payments. Clients pay by card straight to your own Stripe account.",
    "A business website in one of six designs, live the day you sign up.",
    "A page for every town you serve, up to 1,000 cities, written from a template library (no AI).",
    "Branded delivery with full-size, MLS-size and ZIP downloads, optionally unlocked after payment.",
    "Clients never make an account. The link in each email opens their project, already signed in.",
    "Property websites for every listing in six designs, which you can include or sell to the agent.",
    "Online booking is optional: let clients pick a time, offer a few times yourself, or keep booking by hand.",
    "Team ready: add photographers and editors with their own permissions and pay plans.",
    `One plan, every feature${ctx.monthlyPrice ? `, ${ctx.monthlyPrice} a month` : ""}, ${trialLine(ctx)}. Cancel anytime.`,
  ];
}

export function kitPosts(ctx: PartnerKitContext): KitPost[] {
  const L = kitShareLink(ctx);
  const offer = offerLine(ctx);
  const disclosure = "(I'm a ShootPortal partner and may earn a commission.)";
  return [
    /* ---------------- Facebook groups */
    {
      id: "fb-drive-links",
      channel: "facebook",
      title: "The \"still using Drive links?\" post",
      when: "Real estate photography groups. Works best as a plain text post.",
      text: join(
        "If you're a real estate photographer still sending Google Drive or Dropbox links, take a look at ShootPortal.",
        "Agents get a portal with your logo where they download full-size or MLS-size photos, watch the video and pay you by card. Payment can unlock the downloads, so no more chasing invoices. It also builds you a website with a page for every town you serve, so local agents can find you.",
        `${trialLine(ctx)[0].toUpperCase()}${trialLine(ctx).slice(1)}. ${offer}`.trim(),
        L,
        disclosure
      ),
    },
    {
      id: "fb-my-stack",
      channel: "facebook",
      title: "\"What I use to run my business\"",
      when: "When the group is talking about tools, or as a monthly share.",
      text: join(
        "A few people asked what I use to run the business side, so here it is.",
        "ShootPortal does the website, the town pages, booking requests with estimates, delivery, payments and the reminders in one app. It replaced about four tools for me and it takes 0% of what clients pay.",
        "The part agents notice: they click one link in the email, see their photos with my logo, pay and download. No account, no password.",
        `If you want to try it: ${L}${ctx.offerShort ? `\n${offer}` : ""}`,
        disclosure
      ),
    },
    {
      id: "fb-new-photographers",
      channel: "facebook",
      title: "For photographers just starting out",
      when: "Beginner groups, drone pilot groups, people asking how to start.",
      text: join(
        "Starting a real estate or drone photography business? The gear is the easy part. Looking professional to agents and getting paid on time is where most people struggle.",
        "ShootPortal gives you a real website, a page for each town you serve, branded delivery and card payments from day one, for one monthly price and 0% of what clients pay. You can let agents book online or keep booking by hand.",
        `${offer} ${trialLine(ctx)[0].toUpperCase()}${trialLine(ctx).slice(1)}.`.trim(),
        L,
        disclosure
      ),
    },

    /* ---------------- Instagram / TikTok */
    {
      id: "ig-reel-caption",
      channel: "instagram",
      title: "Reel caption (pairs with a screen recording)",
      when: "Under a 15 to 30 second screen recording of a gallery opening on a phone.",
      text: join(
        "This is what my agents see when I deliver a shoot. 📸",
        "One link. My logo. Full-size and MLS-size downloads, the video and the tour, and they pay right there.",
        "I run all of it on @shootportal: website, town pages, delivery and payments in one app.",
        `${offer} Link in bio.`.trim(),
        "#realestatephotography #dronephotography #realestatephotographer #photographybusiness #partner"
      ),
    },
    {
      id: "ig-carousel",
      channel: "instagram",
      title: "Carousel: 5 slides",
      when: "Use the share cards and screenshots from this kit as the slides.",
      text: join(
        "Slide 1: Still delivering listings with a Drive link?",
        "Slide 2: Branded delivery. Your logo, full-size and MLS-size downloads, video and tours in one place.",
        "Slide 3: Get paid first. Payment can unlock the downloads. ShootPortal takes 0% of what clients pay.",
        "Slide 4: Get found. A website with a page for every town you serve.",
        `Slide 5: Try ShootPortal free. ${ctx.offerShort ? `My link: ${ctx.offerShort}.` : "Link in bio."}`,
        "Caption: The business side of real estate photography, in one app. I use ShootPortal for my website, delivery and payments. Link in bio. #realestatephotography #photographybusiness #partner"
      ),
    },
    {
      id: "ig-story",
      channel: "instagram",
      title: "Story: 3 frames",
      when: "Use the Story share card, then add a link sticker with your link.",
      text: join(
        "Frame 1 (share card): \"How I deliver listings\"",
        "Frame 2 (screen recording of a delivered gallery): \"One link, my logo, they pay and download\"",
        `Frame 3 (link sticker): \"Try it free${ctx.offerShort ? `, ${ctx.offerShort} with my link` : ""}\"`,
        `Link sticker URL: ${L}`
      ),
    },

    /* ---------------- LinkedIn */
    {
      id: "li-post",
      channel: "linkedin",
      title: "Professional post",
      when: "For photographers who network with agents and brokerages.",
      text: join(
        "Agents judge a photographer by the photos and by how easy it is to work with them.",
        "Over the last year the biggest upgrade to my business wasn't a lens. It was moving everything to one system: requests with an estimate from my prices, a reminder before every shoot, delivery in a portal with my logo and card payment that unlocks the downloads.",
        "I use ShootPortal for it. If you run a real estate or drone photography business, it's worth a look.",
        `${L}${ctx.offerShort ? `\n${offer}` : ""}`,
        disclosure
      ),
    },

    /* ---------------- X / Threads */
    {
      id: "x-short-1",
      channel: "x",
      title: "Short post",
      when: "Any time. Pin it for a week.",
      text: `Real estate photographers: stop delivering listings with Drive links. ShootPortal gives you branded delivery, card payments (0% fee to them) and a website with a page for every town you serve. ${offer} ${L}`.replace(/\s+/g, " ").trim(),
    },
    {
      id: "x-thread",
      channel: "x",
      title: "Thread: 4 posts",
      when: "When you have a few minutes to reply to comments.",
      text: join(
        "1/ The business side of real estate photography, and the one app I use for it 🧵",
        "2/ Website: six designs, and a page for every town I serve so local agents find me.",
        "3/ Delivery: one link, my logo, full-size and MLS-size downloads. Payment can unlock the files. 0% of what clients pay goes to the app.",
        `4/ It's called ShootPortal. ${trialLine(ctx)[0].toUpperCase()}${trialLine(ctx).slice(1)}. ${offer} ${L}`.replace(/\s+/g, " ").trim()
      ),
    },

    /* ---------------- YouTube */
    {
      id: "yt-description",
      channel: "youtube",
      title: "Video description and pinned comment",
      when: "Under any video about your workflow, gear, editing or business.",
      text: join(
        "Description block:",
        `🏠 I run my photography business on ShootPortal (website, town pages, delivery and payments in one app): ${L}${ctx.offerShort ? `\n${offer}` : ""}`,
        "Pinned comment:",
        `People keep asking how I deliver to agents. It's ShootPortal. One link, my logo, they pay and download. ${ctx.offerShort ? `${offer} ` : ""}${L}`,
        "Disclosure: I'm a ShootPortal partner and may earn a commission if you subscribe."
      ),
    },

    /* ---------------- Replies */
    {
      id: "reply-delivery",
      channel: "reply",
      title: "Reply to \"How do you deliver photos?\"",
      when: "The most common question in photography groups. These readers are already looking.",
      text: `I use ShootPortal. The agent gets one link with my logo, downloads full-size or MLS-size, and pays by card right there (I can make payment unlock the files). ${offer} ${L}`.replace(/\s+/g, " ").trim(),
    },
    {
      id: "reply-crm",
      channel: "reply",
      title: "Reply to \"What CRM or booking software do you use?\"",
      when: "Threads comparing HDPhotoHub, Aryeo, Spiio, Tonomo and others.",
      text: `ShootPortal. One plan with everything (website, town pages, requests with estimates, delivery, payments, team pay) and it takes 0% of what clients pay. Online booking is optional, which I like. ${offer} ${L}`.replace(/\s+/g, " ").trim(),
    },
    {
      id: "reply-get-clients",
      channel: "reply",
      title: "Reply to \"How do I get more local agents?\"",
      when: "Marketing and growth threads.",
      text: `Besides showing up at brokerage meetings: have a page for every town you serve, with your work from that area. ShootPortal builds those for you (up to 1,000 towns) and publishes your delivered shoots to them in one click. No ranking promises, but it gives Google something to find. ${L}`,
    },

    /* ---------------- Email */
    {
      id: "email-newsletter",
      channel: "email",
      title: "Newsletter feature",
      when: "Drop it into your next newsletter as a section or send it on its own.",
      subject: "The app I run my photography business on",
      text: join(
        "Hi {{first name}},",
        "A lot of you have asked what I use for the business side: the website, delivery and getting paid. It's ShootPortal, and here's why I recommend it.",
        "1. Get found. It builds a website with a page for every town you serve, so local agents searching your area find you.\n2. Deliver like a pro. Agents get one link with your logo to download full-size or MLS-size photos, video and tours. No account, no password.\n3. Get paid on time. Card payments go straight to your Stripe account, payment can unlock the downloads, and ShootPortal takes 0% of what clients pay.",
        "Booking online is optional. You can let agents pick a time or keep scheduling by hand.",
        `${trialLine(ctx)[0].toUpperCase()}${trialLine(ctx).slice(1)}.${ctx.offerShort ? ` Through my link you get ${ctx.offerShort}.` : ""}`,
        `Try it here: ${L}`,
        `${ctx.firstName}`,
        "P.S. I'm a ShootPortal partner, so I may earn a commission if you subscribe. I only recommend it because I'd use it either way."
      ),
    },
    {
      id: "email-personal",
      channel: "email",
      title: "Personal email to one photographer",
      when: "A friend or student who complains about invoicing or delivery.",
      subject: "That delivery app I mentioned",
      text: join(
        "Hey {{first name}},",
        "You mentioned chasing agents for payment. This is the app I told you about: ShootPortal. Agents get one link with your logo, they pay by card, and payment can unlock the downloads. It also does your website and a page for every town you serve.",
        `${offer} ${trialLine(ctx)[0].toUpperCase()}${trialLine(ctx).slice(1)}, so you can set it up on your next shoot and see.`.trim(),
        L,
        `${ctx.firstName}`
      ),
    },
    {
      id: "email-followup",
      channel: "email",
      title: "Follow-up a week later",
      when: "For people who clicked or said they'd look at it.",
      subject: "Did you get a chance to try it?",
      text: join(
        "Hey {{first name}},",
        "Quick follow-up on ShootPortal. The fastest way to see it is to deliver one real shoot through it and watch how the agent reacts.",
        `${ctx.offerShort ? `My discount still applies: ${ctx.offerShort}. ` : ""}${L}`,
        "Happy to hop on a call if you want me to show you how I set mine up.",
        `${ctx.firstName}`
      ),
    },

    /* ---------------- DMs */
    {
      id: "dm-short",
      channel: "dm",
      title: "Short DM",
      when: "When someone asks you directly.",
      text: `Here's the one I use: ${L}${ctx.offerShort ? ` (${ctx.offerShort} with that link)` : ""}. Deliver one shoot through it and you'll see why.`,
    },
    {
      id: "dm-warm",
      channel: "dm",
      title: "Warm DM to a photographer you know",
      when: "Someone whose work you like and who is growing.",
      text: `Hey! Love the work you've been posting. Random question: how are you delivering to agents right now? I switched to ShootPortal (branded delivery, card payments, a website with town pages) and it cleaned up a lot. Happy to send my link${ctx.offerShort ? ", it gets you a discount" : ""} if you want to check it out.`,
    },
  ];
}

export function kitScripts(ctx: PartnerKitContext): KitScript[] {
  const L = kitShareLink(ctx);
  return [
    {
      id: "reel-30",
      title: "30-second Reel or TikTok",
      length: "30 seconds, vertical",
      when: "The highest-performing format. Film on your phone, no editing skills needed.",
      beats: [
        { label: "Hook (0 to 3s)", say: "This is how my agents get their photos.", show: "Your phone showing the delivery email arriving." },
        { label: "Show (3 to 15s)", say: "One link. My logo. Full-size, MLS-size, video and the tour.", show: "Tap the link, scroll the branded gallery, open the video." },
        { label: "Payoff (15 to 24s)", say: "They pay by card right here, and the downloads unlock. No chasing invoices.", show: "The pay button, then the download button." },
        { label: "Call to action (24 to 30s)", say: `It's ShootPortal. ${ctx.offerShort ? `My link gets you ${ctx.offerShort}. ` : ""}Link in my bio.`, show: "The Story share card from this kit." },
      ],
    },
    {
      id: "demo-60",
      title: "60-second screen-recorded demo",
      length: "60 seconds, horizontal or vertical",
      when: "YouTube Shorts, a Facebook group post or your website.",
      beats: [
        { label: "Problem (0 to 8s)", say: "I used to run my business on five apps and a lot of texts.", show: "You talking to camera, or a messy desktop." },
        { label: "Website (8 to 20s)", say: "ShootPortal built my website and a page for every town I serve.", show: "Scroll your ShootPortal website, then a town page." },
        { label: "Requests (20 to 32s)", say: "Agents request a shoot and see an estimate from my prices. Booking online is optional.", show: "The request form with the estimate." },
        { label: "Delivery and pay (32 to 50s)", say: "Delivery is one branded link, and they pay by card to unlock the downloads. ShootPortal takes 0% of what they pay.", show: "A delivered project, then the payment screen." },
        { label: "Call to action (50 to 60s)", say: `Try it free${ctx.offerShort ? ` with ${ctx.offerShort}` : ""}. Link below.`, show: `On-screen text with ${L}` },
      ],
    },
    {
      id: "yt-segment",
      title: "Sponsor-style segment inside a longer video",
      length: "60 to 90 seconds",
      when: "Drop it after your first section, when viewers are most engaged.",
      beats: [
        { label: "Bridge", say: "Before we get into editing, a quick word on the business side, because that's where I see most photographers lose money.", show: "Talking head." },
        { label: "What it is", say: "I run everything on ShootPortal: my website, town pages, requests with estimates, delivery and payments.", show: "B-roll from the kit videos." },
        { label: "Best feature for your audience", say: "My favorite part: agents pay to unlock their downloads, so I don't chase invoices anymore.", show: "Payment screen recording." },
        { label: "Honest note", say: "It's one plan with every feature and it takes 0% of what your clients pay. I'm a partner, so I may earn a commission.", show: "Talking head." },
        { label: "Call to action", say: `${ctx.offerShort ? `The link in the description gets you ${ctx.offerShort}` : "The link is in the description"}, and the trial is free with no credit card.`, show: "Landscape share card." },
      ],
    },
  ];
}

export function kitObjections(ctx: PartnerKitContext): KitObjection[] {
  return [
    {
      q: "I already use Google Drive or Dropbox. Why switch?",
      a: "Drive works for files, not for a business. ShootPortal shows the photos with your logo, gives agents full-size and MLS-size downloads, takes the payment and can unlock the files once they pay. It also sends the reminders and receipts for you.",
    },
    {
      q: "I already use HDPhotoHub, Aryeo, Spiio or Tonomo.",
      a: "ShootPortal is one plan with every feature, including a website with town pages, property websites, team pay and a RAW and HDR photo editor, and it takes 0% of what clients pay. There's a side-by-side comparison at shootportal.app/compare.",
    },
    {
      q: "Is it hard to set up?",
      a: "Setup builds the website from your services and branding, and it's live at your ShootPortal address right away. Most people deliver their first shoot through it the same week.",
    },
    {
      q: "Does ShootPortal take a cut of my payments?",
      a: "No. Clients pay by card into your own Stripe account and ShootPortal takes 0% of what they pay. Stripe's normal card fee applies, and you can pass up to 3% of it to the client.",
    },
    {
      q: "Do my agents need to make an account?",
      a: "No. The link in each project email opens their project already signed in. They approve, pay, download and message you from there.",
    },
    {
      q: "I don't want agents booking themselves into my calendar.",
      a: "You don't have to. Self-booking is optional. You can offer up to 3 times yourself, accept requests and schedule by hand, or turn instant booking on later.",
    },
    {
      q: "Will it get me to the top of Google?",
      a: "Nobody can promise rankings. ShootPortal gives search engines a page for every town you serve, a sitemap and the local business markup Google reads, and shows your Search Console numbers once you connect it.",
    },
    {
      q: "What does it cost?",
      a: `One plan with every feature${ctx.monthlyPrice ? `, ${ctx.monthlyPrice} a month` : ""}, a ${trialLine(ctx)}, and you can cancel anytime.${ctx.offerShort ? ` Through this link you also get ${ctx.offerShort}.` : ""}`,
    },
  ];
}

export function kitCalendar(): KitWeek[] {
  return [
    {
      week: "Week 1",
      focus: "Set up and announce",
      tasks: [
        "Publish your landing page and add your link to your bio, website and email signature.",
        "Post the \"still using Drive links?\" post in one or two groups you're active in.",
        "Send the personal email to 3 photographers you know.",
      ],
    },
    {
      week: "Week 2",
      focus: "Show, don't tell",
      tasks: [
        "Film the 30-second Reel from the script and post it with the caption.",
        "Share the Story frames with your link sticker.",
        "Answer one \"how do you deliver?\" thread with the reply template.",
      ],
    },
    {
      week: "Week 3",
      focus: "Go deeper",
      tasks: [
        "Post the carousel using the share cards and screenshots.",
        "Put the newsletter feature in your next email.",
        "Add the description block and pinned comment to your 3 most-viewed YouTube videos.",
      ],
    },
    {
      week: "Week 4",
      focus: "Follow up and repeat",
      tasks: [
        "Send the follow-up email to anyone who clicked or asked.",
        "Reshare your best post. A second post a week later often does better than the first.",
        "Check your dashboard: see which link got clicks and do more of that.",
      ],
    },
  ];
}

export const KIT_GUIDELINES: { do: string[]; dont: string[] } = {
  do: [
    "Say you're a partner. A short \"I may earn a commission\" or #partner is required by the FTC and builds trust.",
    "Share what you actually use and like. Your own delivered gallery beats any stock image.",
    "Use your own link everywhere so every signup counts for you.",
    "Point people to the free trial and your discount. That's the reason to click today.",
    "Reply to this kit's emails or write to us if you want a custom post, graphic or a demo recorded with you.",
  ],
  dont: [
    "Promise Google rankings, income or results.",
    "Bid on \"ShootPortal\" or misspellings of it in Google or Meta ads.",
    "Post your link on coupon or deal sites, or send unsolicited bulk email.",
    "Pretend to be ShootPortal or change the logo. Use the logo files as they are.",
    "Sign up through your own link. Self-referrals don't earn commission.",
  ],
};

/** Share-card headlines. The image route renders these; ids are stable for download links. */
export const KIT_CARD_DESIGNS = [
  { id: "delivery", eyebrow: "For real estate photographers", headline: "Deliver listings like a pro. Get paid before they download." },
  { id: "found", eyebrow: "Get found locally", headline: "A website with a page for every town you serve." },
  { id: "allinone", eyebrow: "One app, every feature", headline: "Book, deliver and get paid. 0% of client payments." },
] as const;

export type KitCardDesignId = (typeof KIT_CARD_DESIGNS)[number]["id"];

export const KIT_CARD_FORMATS = {
  square: { width: 1080, height: 1080, label: "Square post", hint: "Instagram feed, Facebook, LinkedIn" },
  story: { width: 1080, height: 1920, label: "Story", hint: "Instagram and Facebook Stories, Reels cover, TikTok" },
  landscape: { width: 1200, height: 630, label: "Landscape", hint: "Facebook groups, X, email headers, YouTube" },
} as const;

export type KitCardFormat = keyof typeof KIT_CARD_FORMATS;

/** Screenshots and videos in public/ that partners can download and post. */
export const KIT_MEDIA: { group: string; items: { title: string; src: string; poster?: string; kind: "image" | "video"; note: string }[] }[] = [
  {
    group: "Short videos",
    items: [
      { title: "ShootPortal in 60 seconds", src: "/solutions/growth/shootportal-overview.mp4", poster: "/solutions/growth/shootportal-overview-poster.webp", kind: "video", note: "The whole app, start to finish." },
      { title: "Branded delivery", src: "/solutions/media-delivery/media-delivery-demo.mp4", poster: "/solutions/media-delivery/media-delivery-demo-poster.webp", kind: "video", note: "What the agent sees." },
      { title: "Website and town pages", src: "/solutions/growth/website-and-local-seo.mp4", poster: "/solutions/growth/website-and-local-seo-poster.webp", kind: "video", note: "Get found locally." },
      { title: "Property websites", src: "/solutions/growth/property-websites-video.mp4", poster: "/solutions/growth/property-websites-video-poster.webp", kind: "video", note: "A website for every listing." },
      { title: "Request to delivery", src: "/solutions/booking/booking-to-delivery-animation.mp4", poster: "/solutions/booking/booking-to-delivery-animation-poster.webp", kind: "video", note: "Animated, no sound. Great for Stories." },
    ],
  },
  {
    group: "Screenshots",
    items: [
      { title: "Delivery gallery", src: "/solutions/media-delivery/media-gallery-laptop.webp", kind: "image", note: "Branded portal on a laptop." },
      { title: "Client portal on a phone", src: "/solutions/client-portal/client-portal-phone.webp", kind: "image", note: "What agents see on mobile." },
      { title: "Business website", src: "/solutions/growth/site-home.webp", kind: "image", note: "One of six designs." },
      { title: "Town page", src: "/solutions/growth/site-city.webp", kind: "image", note: "A page for every town you serve." },
      { title: "Property website", src: "/solutions/growth/property-luxury.webp", kind: "image", note: "Listing site, Luxury design." },
      { title: "Dashboard", src: "/solutions/analytics/command-center.webp", kind: "image", note: "Revenue, pipeline and upcoming shoots." },
      { title: "Booking calendar", src: "/solutions/booking/booking-calendar-week.webp", kind: "image", note: "Drive time between shoots." },
      { title: "Request with estimate", src: "/solutions/growth/booking-estimate-phone.webp", kind: "image", note: "Agents see an estimate from your prices." },
    ],
  },
  {
    group: "Logos",
    items: [
      { title: "Logo (dark text)", src: "/icons/sp-logo-primary.png", kind: "image", note: "For light backgrounds." },
      { title: "Logo (white)", src: "/icons/sp-logo-white.png", kind: "image", note: "For dark backgrounds and photos." },
      { title: "App icon", src: "/icons/sp-icon-512.png", kind: "image", note: "Square, for avatars and small spaces." },
    ],
  },
];

/** "$5 off each of your first 3 months" from the discount numbers (no trailing period). */
export function kitOfferShort(input: { amountOffCents: number; durationMonths: number } | null): string | null {
  if (!input || input.amountOffCents <= 0 || input.durationMonths <= 0) return null;
  const amount = `$${(input.amountOffCents / 100).toFixed(input.amountOffCents % 100 ? 2 : 0)}`;
  return input.durationMonths === 1 ? `${amount} off your first month` : `${amount} off each of your first ${input.durationMonths} months`;
}
