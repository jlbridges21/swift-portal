/**
 * Partner marketing kit: every ready-to-use asset a partner can copy, personalized with their
 * link, discount and name. Pure (no server imports) so the partner page and the platform preview
 * share it.
 *
 * Copy rules (owner, 2026-12-04/06):
 * - No em dashes or arrows. Never promise Google rankings or income. Booking is always optional.
 * - Write like a photographer talking to other photographers, not like an ad. Lead with a real
 *   problem or a story, mention ShootPortal once, and put the link last (or in a comment).
 * - Facts must match src/lib/product-facts.ts.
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
  /** Graphic overlay colors: the partner's landing page or business branding, else ShootPortal's. */
  brandPrimary: string;
  brandAccent: string;
};

/* ---------------------------------------------------------------- posts */

export type KitChannel = "facebook" | "instagram" | "linkedin" | "x" | "youtube" | "reply" | "email" | "dm";

/**
 * "user": written as someone who runs their business on ShootPortal.
 * "any": true whether or not the partner uses it (educators, coaches, communities).
 */
export type KitVoice = "user" | "any";

export type KitPost = {
  id: string;
  channel: KitChannel;
  voice: KitVoice;
  title: string;
  /** Where and when it works. */
  when: string;
  /** Features the post shows off, as short chips. */
  features: string[];
  /** Email subject line, emails only. */
  subject?: string;
  /** {link} is replaced with the partner's link. [Brackets] are for the partner to fill in. */
  text: string;
  /** A first comment to post under it (many groups don't allow links in the post itself). */
  comment?: string;
};

export const KIT_CHANNEL_LABELS: Record<KitChannel, string> = {
  facebook: "Facebook groups",
  instagram: "Instagram and TikTok",
  linkedin: "LinkedIn",
  x: "X and Threads",
  youtube: "YouTube",
  reply: "Replies",
  email: "Email",
  dm: "Direct messages",
};

/** Best link to share: the landing page when it exists (more context), otherwise the referral link. */
export function kitShareLink(ctx: PartnerKitContext): string {
  return ctx.landingUrl ?? ctx.link;
}

function trial(ctx: PartnerKitContext): string {
  return ctx.trialDays > 0 ? `${ctx.trialDays}-day free trial, no card needed` : "free trial, no card needed";
}

const join = (...lines: (string | false | null | undefined)[]) => lines.filter(Boolean).join("\n\n");

export type KitDisclosure = "short" | "full";

export const KIT_DISCLOSURE_LABELS: Record<KitDisclosure, string> = {
  short: "Short: (partner link)",
  full: "Sentence: I'm a ShootPortal partner...",
};

/**
 * Fills in a post: {link} becomes the partner's link plus the chosen disclosure. The FTC wants a
 * clear disclosure next to the link, so there's no "off" option.
 */
export function renderKitText(text: string, link: string, disclosure: KitDisclosure): string {
  if (!text.includes("{link}")) return text;
  if (disclosure === "short") return text.replaceAll("{link}", `${link} (partner link)`);
  return `${text.replaceAll("{link}", link)}\n\nI'm a ShootPortal partner, so I may earn a commission if you sign up.`;
}

/** One sentence, two sentences and a 30-second version of what ShootPortal is. */
export function kitPitch(ctx: PartnerKitContext): { oneLiner: string; short: string; elevator: string } {
  return {
    oneLiner: "ShootPortal is the all-in-one business app for real estate and drone photographers.",
    short:
      "ShootPortal is the all-in-one business app for real estate and drone photographers. It gives you a website with a page for every town you serve, branded photo and video delivery, and card payments where ShootPortal takes 0% of what clients pay.",
    elevator: join(
      "Most real estate photographers run their business on five tools: a website builder, Google Drive or Dropbox for delivery, a calendar, an invoicing app and a lot of texting.",
      "ShootPortal puts all of it in one place. Setup builds you a website with a page for every town you serve. Agents request shoots and see an estimate from your prices. You deliver photos, video and tours in a portal with your logo, and they pay by card to unlock downloads. Reminders, receipts and payment links go out on their own, and ShootPortal takes 0% of what clients pay.",
      `There's one plan with every feature${ctx.monthlyPrice ? ` at ${ctx.monthlyPrice} a month` : ""} and a ${trial(ctx)}.${ctx.offerShort ? ` Through my link you get ${ctx.offerShort}.` : ""}`
    ),
  };
}

/** The proof points partners can lean on. Every line is a checked product fact. */
export function kitProofPoints(ctx: PartnerKitContext): string[] {
  return [
    "0% of client payments. Clients pay by card straight to your own Stripe account.",
    "A business website in one of six designs, live the day you sign up.",
    "A page for every town you serve, up to 1,000 cities, written from a template library (no AI).",
    "Branded delivery with full-size, MLS-size and ZIP downloads, optionally locked until the balance is paid.",
    "Clients never make an account. The link in each email opens their project, already signed in.",
    "Property websites for every listing in six designs, which you can include or sell to the agent.",
    "Online booking is optional: let clients pick a time, offer a few times yourself, or keep booking by hand.",
    "Team ready: add photographers and editors with their own permissions, and pay plans for your photographers' shoots.",
    `One plan, every feature${ctx.monthlyPrice ? `, ${ctx.monthlyPrice} a month` : ""}, ${trial(ctx)}. Cancel anytime.`,
  ];
}

export function kitPosts(ctx: PartnerKitContext): KitPost[] {
  const offer = ctx.offerShort ? ` My link gets you ${ctx.offerShort}.` : "";
  const offerSentence = ctx.offerShort ? `If you try it, my link gets you ${ctx.offerShort}: ` : "If you want to try it: ";
  return [
    /* ============ Facebook groups: story first, link in the comments ============ */
    {
      id: "fb-invoices",
      channel: "facebook",
      voice: "user",
      title: "\"The photos were never the hard part\"",
      when: "Real estate photography groups. A personal story people relate to, with the link in the comments.",
      features: ["Branded delivery", "Pay to unlock", "MLS-size downloads"],
      text: join(
        "Honest question for the real estate shooters in here: what part of the job do you dread most?",
        "For me it was never the shoot or the edit. It was everything after. Sending a Drive link, texting the agent about the invoice, checking who paid, sending the MLS versions because they couldn't find them.",
        "What fixed it for me was setting payment to unlock the downloads. The agent gets one link with my logo, sees the gallery, pays by card and downloads full-size or MLS-size right there. I can't remember the last time I chased an invoice.",
        "I use ShootPortal for this. Not trying to sell anyone anything, but if the after-the-shoot part is wearing you down, I'm happy to show you my setup. Ask in the comments."
      ),
      comment: `Since a few people asked, here's the link: {link}${ctx.offerShort ? ` It gets you ${ctx.offerShort}.` : ""}`,
    },
    {
      id: "fb-question",
      channel: "facebook",
      voice: "any",
      title: "Question post that starts the conversation",
      when: "Any photography group, including ones that ban links. Let people answer, then share your pick in the comments.",
      features: ["Delivery", "Payments"],
      text: join(
        "Real estate and drone photographers: how are you delivering to agents right now?",
        "Drive or Dropbox link? A gallery app? Something built into your CRM?",
        "And the follow-up question: do you get paid before or after they download? Curious what's actually working for people."
      ),
      comment: `What I recommend: ShootPortal. One branded link, full-size and MLS-size downloads, and you can make payment unlock the files. It takes 0% of what clients pay. {link}`,
    },
    {
      id: "fb-checklist",
      channel: "facebook",
      voice: "any",
      title: "\"5 things to look for\" (value first)",
      when: "Beginner groups and anyone shopping for software. Useful even if they never click.",
      features: ["0% fees", "No client logins", "Town pages", "Optional booking"],
      text: join(
        "If you're picking software to run a real estate photography business, here's my checklist. Whatever you choose, make sure it does these five things:",
        "1. Takes 0% of your payments. A flat monthly price beats a cut of every invoice.\n2. Doesn't make agents create an account. They will not remember a password.\n3. Has MLS-size downloads built in, so you're not exporting two sets of everything.\n4. Helps you get found locally, ideally with a page for each town you serve.\n5. Lets you decide how booking works. Some of us don't want agents dropping into our calendar.",
        "For what it's worth, the one I recommend is ShootPortal because it checks all five, but use the list either way."
      ),
      comment: `Link for anyone who asked: {link}`,
    },
    {
      id: "fb-town-pages",
      channel: "facebook",
      voice: "user",
      title: "Local SEO win: a page for every town",
      when: "Marketing and growth threads, or when someone asks how to get more local agents.",
      features: ["Website", "Town pages", "Portfolio"],
      text: join(
        "Something that helped my business this year that nobody talks about: a page on my website for every town I shoot in.",
        "Agents search \"real estate photographer [town]\". If your site only has one generic page, you're hoping Google figures it out. Now each town I serve has its own page with my services, an FAQ and photos from shoots in that area.",
        "I didn't write them by hand. ShootPortal built them from my service list, and when I deliver a shoot I can publish a few of the photos to my portfolio, and they show up on the matching town page (it never shows the address or the client's name).",
        "Nobody can promise rankings, but [town] agents now land on a page that's actually about [town]. If you want to see how mine looks, I'm happy to share."
      ),
      comment: `Here's what I use: {link}`,
    },
    {
      id: "fb-booking",
      channel: "facebook",
      voice: "user",
      title: "\"I don't want agents booking themselves\"",
      when: "When a thread is debating online booking. A take people respond to.",
      features: ["Requests with estimates", "Travel fees", "Optional booking"],
      text: join(
        "Unpopular opinion: I don't want agents booking themselves straight into my calendar. I like to group shoots by area and I need my Fridays.",
        "What works for me: the agent fills in a request with the address and services, and sees an estimate from my prices right away, including travel by real driving distance. Then I offer them up to three times that work for me.",
        "I use ShootPortal for it. Instant booking is there if I ever want to flip it on (it accounts for drive time between shoots), but nothing forces it.",
        "How are you all handling scheduling?"
      ),
      comment: `A few people DM'd me, here's the link: {link}`,
    },

    /* ============ Instagram / TikTok ============ */
    {
      id: "ig-pov",
      channel: "instagram",
      voice: "user",
      title: "Reel caption: \"POV: the agent opens their photos\"",
      when: "Under a 15 to 30 second screen recording of one of your galleries opening on a phone.",
      features: ["Branded delivery", "Pay to unlock"],
      text: join(
        "POV: the agent opens their listing photos 📸",
        "One link, my logo, full-size or MLS-size, the video and the tour. They pay right there and the downloads unlock.",
        "Photographers keep asking what I use. It's ShootPortal, link in my bio.",
        "#realestatephotography #realestatephotographer #dronephotography #photographybusiness"
      ),
    },
    {
      id: "ig-carousel",
      channel: "instagram",
      voice: "any",
      title: "Carousel caption: \"5 things agents notice\"",
      when: "Pair with 5 share graphics from this kit.",
      features: ["Delivery", "No client logins", "Property websites"],
      text: join(
        "5 things agents notice about how you deliver (that have nothing to do with your photos) 👇",
        "1. One link, not a folder of folders\n2. Your logo, not a file-sharing app's\n3. MLS-size files ready to upload\n4. No account or password to remember\n5. A property website they can share the same day",
        "The setup I recommend for all five is ShootPortal. Link in bio.",
        "#realestatephotography #photographybusiness #realestatemarketing"
      ),
    },
    {
      id: "ig-story",
      channel: "instagram",
      voice: "user",
      title: "Story: 3 frames",
      when: "Use a Story graphic from this kit, then a screen recording, then a link sticker.",
      features: ["Delivery"],
      text: join(
        "Frame 1 (Story graphic): \"How my agents get their photos\"",
        "Frame 2 (screen recording of a delivered gallery): \"One link, my logo, they pay and download\"",
        `Frame 3 (link sticker): \"Try what I use${ctx.offerShort ? `, ${ctx.offerShort}` : ""}\"`,
        "Link sticker URL: {link}"
      ),
    },

    /* ============ Property websites / revenue ============ */
    {
      id: "fb-property-sites",
      channel: "facebook",
      voice: "user",
      title: "Extra money per listing: property websites",
      when: "Business and pricing threads. Photographers love a new upsell that takes no extra time.",
      features: ["Property websites", "Upsells"],
      text: join(
        "Small change that adds up: I now offer a property website with every listing.",
        "It's built from the photos, video and tour I already delivered, in one of six designs, at its own address the agent can share. The agent sees the offer when they open their delivery and pays by card, or I add it to the invoice. I charge $[price], and it takes me zero extra time.",
        "I do it through ShootPortal, which is also what I deliver and get paid with. If you're looking for an easy add-on, this is the one I'd start with."
      ),
      comment: `Link if you want to look: {link}`,
    },

    /* ============ Video, team, editing ============ */
    {
      id: "fb-video-review",
      channel: "facebook",
      voice: "user",
      title: "For video shooters: no more \"at about 0:42\" emails",
      when: "Videography and drone groups.",
      features: ["Video review", "Approvals"],
      text: join(
        "Video people, you know the email: \"at around 0:42 can you change the music, and at 1:10 something looked off.\"",
        "My clients now leave comments at the exact second (they can even click the spot they mean), I reply and resolve them, and I post the next version on the same video until they approve it. Revision rounds got a lot shorter.",
        "That's in ShootPortal, the same app I use for delivery and payments. Happy to answer questions."
      ),
      comment: `Here it is: {link}`,
    },
    {
      id: "fb-team-pay",
      channel: "facebook",
      voice: "user",
      title: "First hire? Paying your shooters without a spreadsheet",
      when: "Groups where people talk about growing past solo.",
      features: ["Team", "Team pay", "Permissions"],
      text: join(
        "If you just hired your first second shooter, you know the spreadsheet. Who shot what, how many miles, what rate.",
        "I set a pay plan per photographer (per shoot, per hour, per service or mileage) and at the end of each pay period ShootPortal builds the statement and a pay stub PDF, plus a CSV for QuickBooks or Gusto. I still pay them myself, but the math is done.",
        "Each shooter gets their own login with only the access I give them. Made growing a lot less stressful."
      ),
      comment: `Link for anyone curious: {link}`,
    },
    {
      id: "fb-editor",
      channel: "facebook",
      voice: "user",
      title: "Quick edits between shoots",
      when: "Editing threads. Keep it honest: it's for quick fixes, not replacing your editor.",
      features: ["Photo editor", "RAW", "HDR"],
      text: join(
        "Not a Lightroom replacement, but a nice time saver: when I need a quick fix between shoots I edit right in the browser where the project lives.",
        "It opens my RAW files (it edits the camera's built-in preview, not a full RAW conversion), merges bracketed shots into HDR (with auto-align), lets me copy settings across a batch and saves back to the project. The original is always kept.",
        "That's part of ShootPortal, which I use for delivery and payments anyway."
      ),
      comment: `Link: {link}`,
    },

    /* ============ LinkedIn, X ============ */
    {
      id: "li-agents",
      channel: "linkedin",
      voice: "user",
      title: "What agents actually judge you on",
      when: "For photographers who network with agents and brokerages.",
      features: ["Branded delivery", "Reminders", "Payments"],
      text: join(
        "Agents hire a photographer for the photos. They keep hiring one because working with them is easy.",
        "The biggest upgrade to my business this year wasn't a lens. It was the experience around the shoot: an estimate from my prices the moment they request, a reminder before every shoot, delivery in a portal with my logo and one link to pay and download.",
        `I run all of that on ShootPortal. If you're a photographer working with agents, it's worth a look: {link}`
      ),
    },
    {
      id: "x-one-liner",
      channel: "x",
      voice: "user",
      title: "Short post",
      when: "Any time. Pin it for a week.",
      features: ["Pay to unlock"],
      text: `Best workflow change I made this year: agents pay, then the downloads unlock. Haven't chased an invoice since. I use ShootPortal for it.${offer} {link}`,
    },
    {
      id: "x-thread",
      channel: "x",
      voice: "any",
      title: "Thread: what a new photo business needs",
      when: "When you have time to reply to comments.",
      features: ["Website", "Delivery", "Payments", "Automations"],
      text: join(
        "1/ Starting a real estate or drone photography business? The gear is the easy part. Here's the business side you need on day one 🧵",
        "2/ A website that shows up for the towns you serve. One page per town beats one generic page.",
        "3/ A professional way to deliver: your logo, MLS-size files, no logins for agents.",
        "4/ Card payments and reminders that send themselves, so nothing slips.",
        `5/ You can tape five apps together or use one. The one I point people to is ShootPortal (${trial(ctx)}).${offer} {link}`
      ),
    },

    /* ============ YouTube ============ */
    {
      id: "yt-description",
      channel: "youtube",
      voice: "any",
      title: "Description block and pinned comment",
      when: "Under any video about your workflow, gear, editing or business.",
      features: ["All-in-one"],
      text: join(
        "Description block:",
        `🏠 The app I recommend for running a real estate or drone photography business (website, town pages, delivery and payments): {link}${ctx.offerShort ? `\n${ctx.offerShort} with that link.` : ""}`,
        "Pinned comment:",
        "A lot of you ask how to deliver to agents and get paid on time. This is what I point people to: {link}"
      ),
    },

    /* ============ Replies ============ */
    {
      id: "reply-delivery",
      channel: "reply",
      voice: "user",
      title: "Reply to \"How do you deliver photos?\"",
      when: "The most common question in photography groups. These readers are already looking.",
      features: ["Delivery", "Pay to unlock"],
      text: `I use ShootPortal. The agent gets one link with my logo, downloads full-size or MLS-size, and pays by card right there (I have payment unlock the files). No login for them.${offer} {link}`,
    },
    {
      id: "reply-software",
      channel: "reply",
      voice: "any",
      title: "Reply to \"What CRM or booking software do you use?\"",
      when: "Threads comparing HDPhotoHub, Aryeo, Spiio, Tonomo and others.",
      features: ["All-in-one", "0% fees", "Optional booking"],
      text: `ShootPortal is the one I recommend. One plan with everything (website and town pages, requests with estimates, delivery, payments, team pay) and it takes 0% of what clients pay. Online booking is optional, which a lot of people like. {link}`,
    },
    {
      id: "reply-local",
      channel: "reply",
      voice: "any",
      title: "Reply to \"How do I get more local agents?\"",
      when: "Marketing and growth threads.",
      features: ["Town pages", "Portfolio"],
      text: `Besides showing up at brokerage meetings: have a page for every town you serve, with work from that area on it. ShootPortal builds those (up to 1,000 towns), and delivered shoots you publish to your portfolio show up on the matching town page. No ranking promises, but it gives Google something real to find. {link}`,
    },

    /* ============ Email ============ */
    {
      id: "email-newsletter",
      channel: "email",
      voice: "any",
      title: "Newsletter section",
      when: "Drop it into your next newsletter.",
      subject: "What I recommend for the business side",
      features: ["Website", "Delivery", "Payments"],
      text: join(
        "Hi [first name],",
        "The question I get most isn't about gear. It's \"what should I use to run the business?\" Here's my answer.",
        "I recommend ShootPortal, and these are the three reasons:",
        "1. You get found. It builds a website with a page for every town you serve.\n2. You look professional. Agents get one link with your logo to download full-size or MLS-size photos, video and tours, with no account to create.\n3. You get paid on time. Card payments go straight to your Stripe account, payment can unlock the downloads, and ShootPortal takes 0% of what clients pay.",
        `Online booking is there if you want it and off if you don't. It's a ${trial(ctx)}${ctx.offerShort ? `, and my link gets you ${ctx.offerShort}` : ""}.`,
        "{link}",
        ctx.firstName
      ),
    },
    {
      id: "email-friend",
      channel: "email",
      voice: "user",
      title: "Personal email to a photographer friend",
      when: "Someone who mentioned chasing payments or messy delivery.",
      subject: "The app I mentioned",
      features: ["Pay to unlock", "Website"],
      text: join(
        "Hey [first name],",
        "You mentioned chasing agents for payment. This is what I use: ShootPortal. Agents get one link with your logo, pay by card, and you can make payment unlock the downloads. It also builds your website with a page for every town you serve.",
        `Easiest way to judge it is to deliver one real shoot through it and see how the agent reacts. ${trial(ctx)[0].toUpperCase()}${trial(ctx).slice(1)}.${offer}`,
        "{link}",
        ctx.firstName
      ),
    },

    /* ============ DMs ============ */
    {
      id: "dm-asked",
      channel: "dm",
      voice: "user",
      title: "When someone asks what you use",
      when: "Reply to a DM or a comment asking about your setup.",
      features: ["Delivery"],
      text: `Here's the one I use: {link}${ctx.offerShort ? ` (${ctx.offerShort} with that link)` : ""}. Deliver one shoot through it and you'll see why. Happy to show you my setup if you want.`,
    },
    {
      id: "dm-warm",
      channel: "dm",
      voice: "any",
      title: "Checking in with a photographer you know",
      when: "Someone whose work you like and who is growing. Ask first, link only if they want it.",
      features: ["Delivery", "Payments", "Website"],
      text: "Hey! Love the work you've been posting. Random question: how are you delivering to agents right now? I've been recommending ShootPortal to people (branded delivery, card payments, a website with town pages). Happy to send the link if you want to check it out, no pressure.",
    },
  ];
}

/* ---------------------------------------------------------------- video scripts */

export type KitScript = { id: string; title: string; length: string; when: string; beats: { label: string; say: string; show: string }[] };

export function kitScripts(ctx: PartnerKitContext): KitScript[] {
  return [
    {
      id: "reel-30",
      title: "30-second Reel or TikTok",
      length: "30 seconds, vertical",
      when: "The highest-performing format. Film on your phone with your own gallery; no editing skills needed.",
      beats: [
        { label: "Hook (0 to 3s)", say: "This is what my agents see when I deliver a listing.", show: "Your phone showing the delivery email arriving." },
        { label: "Show (3 to 15s)", say: "One link. My logo. Full-size, MLS-size, the video and the tour.", show: "Tap the link, scroll the branded gallery, open the video." },
        { label: "Payoff (15 to 24s)", say: "They pay by card right here and the downloads unlock. I don't chase invoices anymore.", show: "The pay button, then the download button." },
        { label: "Close (24 to 30s)", say: `It's called ShootPortal. ${ctx.offerShort ? `My link gets you ${ctx.offerShort}, ` : ""}it's in my bio.`, show: "A Story graphic from this kit." },
      ],
    },
    {
      id: "demo-60",
      title: "60-second screen-recorded walkthrough",
      length: "60 seconds, horizontal or vertical",
      when: "YouTube Shorts, a Facebook group post or your website.",
      beats: [
        { label: "Problem (0 to 8s)", say: "I used to run my business on five apps and a lot of texts.", show: "You talking to camera, or a messy desktop." },
        { label: "Website (8 to 20s)", say: "Now my website has a page for every town I serve.", show: "Scroll your ShootPortal website, then a town page." },
        { label: "Requests (20 to 32s)", say: "Agents request a shoot and see an estimate from my prices. Online booking is optional.", show: "The request form with the estimate." },
        { label: "Delivery and pay (32 to 50s)", say: "Delivery is one branded link, and they pay to unlock the downloads. ShootPortal takes 0% of what they pay.", show: "A delivered project, then the payment screen." },
        { label: "Close (50 to 60s)", say: `Try it free${ctx.offerShort ? ` with ${ctx.offerShort}` : ""}. Link below.`, show: "Your link on screen." },
      ],
    },
    {
      id: "yt-segment",
      title: "Segment inside a longer video",
      length: "60 to 90 seconds",
      when: "Drop it after your first section, when viewers are most engaged. Say it in your own words.",
      beats: [
        { label: "Bridge", say: "Quick detour to the business side, because that's where I see most photographers lose money.", show: "Talking head." },
        { label: "What you use", say: "I run my website, town pages, requests, delivery and payments on one app called ShootPortal.", show: "B-roll from the kit videos." },
        { label: "One real example", say: "My favorite part: agents pay to unlock their downloads, so I don't chase invoices.", show: "Payment screen recording." },
        { label: "Honest note", say: "It's one flat plan and takes 0% of what your clients pay. I'm a partner, so I may earn a commission.", show: "Talking head." },
        { label: "Call to action", say: `${ctx.offerShort ? `The link in the description gets you ${ctx.offerShort}` : "The link is in the description"}, and the trial is free with no card.`, show: "A landscape graphic from this kit." },
      ],
    },
  ];
}

/* ---------------------------------------------------------------- objections, plan, rules */

export type KitObjection = { q: string; a: string };

export function kitObjections(ctx: PartnerKitContext): KitObjection[] {
  return [
    { q: "I already use Google Drive or Dropbox. Why switch?", a: "Drive works for files, not for a business. ShootPortal shows the photos with your logo, gives agents full-size and MLS-size downloads, takes the payment and can unlock the files once they pay. It also sends the reminders and receipts for you." },
    { q: "I already use HDPhotoHub, Aryeo, Spiio or Tonomo.", a: "ShootPortal is one plan with every feature, including a website with town pages, property websites, team pay and a RAW and HDR photo editor, and it takes 0% of what clients pay. There's a side-by-side comparison at shootportal.app/compare." },
    { q: "Is it hard to set up?", a: "Setup builds the website from your services and branding, and it's live at your ShootPortal address right away. Most people deliver their first shoot through it the same week." },
    { q: "Does ShootPortal take a cut of my payments?", a: "No. Clients pay by card into your own Stripe account and ShootPortal takes 0% of what they pay. Stripe's normal card fee applies, and you can pass up to 3% of it to the client." },
    { q: "Do my agents need to make an account?", a: "No. The link in each project email opens their project already signed in. They approve, pay, download and message you from there." },
    { q: "I don't want agents booking themselves into my calendar.", a: "You don't have to. Self-booking is optional. You can offer up to 3 times yourself, accept requests and schedule by hand, or turn instant booking on later." },
    { q: "Will it get me to the top of Google?", a: "Nobody can promise rankings. ShootPortal gives search engines a page for every town you serve, a sitemap and the local business markup Google reads, and shows your Search Console numbers once you connect it." },
    { q: "What does it cost?", a: `One plan with every feature${ctx.monthlyPrice ? `, ${ctx.monthlyPrice} a month` : ""}, a ${trial(ctx)}, and you can cancel anytime.${ctx.offerShort ? ` Through this link you also get ${ctx.offerShort}.` : ""}` },
  ];
}

export type KitWeek = { week: string; focus: string; tasks: string[] };

export function kitCalendar(): KitWeek[] {
  return [
    { week: "Week 1", focus: "Set up and start a conversation", tasks: ["Add your link to your bio, website and email signature.", "Post the question post (\"how are you delivering?\") in a group you're active in, and reply to every answer.", "Send the personal email to 3 photographers you know."] },
    { week: "Week 2", focus: "Show, don't tell", tasks: ["Film the 30-second Reel with one of your own galleries.", "Post 3 Story graphics with a link sticker on the last one.", "Answer one \"how do you deliver?\" thread with the reply template."] },
    { week: "Week 3", focus: "Share a story", tasks: ["Post one story post (invoices, town pages or property websites) with the link in the comments.", "Put the newsletter section in your next email.", "Add the description block to your 3 most-viewed YouTube videos."] },
    { week: "Week 4", focus: "Follow up and repeat", tasks: ["Message anyone who commented or asked.", "Post the carousel with 5 graphics from this kit.", "Check your dashboard and do more of whatever got clicks."] },
  ];
}

export const KIT_GUIDELINES: { do: string[]; dont: string[] } = {
  do: [
    "Say you're a partner. The FTC requires it, and every post here adds a short disclosure next to your link.",
    "Make it yours. Change a few words, add your town, use your own photos. Posts that sound like you get more clicks.",
    "Lead with help, link second. In groups, put your link in the comments or share it when someone asks.",
    "Use your own link everywhere so every signup counts for you.",
    "Reply to our emails or write to us if you want a custom post, graphic or a demo recorded with you.",
  ],
  dont: [
    "Promise Google rankings, income or results.",
    "Bid on \"ShootPortal\" or misspellings of it in Google or Meta ads.",
    "Post your link on coupon or deal sites, or send unsolicited bulk email.",
    "Pretend to be ShootPortal or change the logo. Use the logo files as they are.",
    "Sign up through your own link. Self-referrals don't earn commission.",
  ],
};

/* ---------------------------------------------------------------- share graphics */

export type KitGraphicLayout = "bottom" | "top" | "center" | "list";

export type KitGraphicText = { eyebrow: string; headline: string; body: string; cta: string };

export type KitGraphic = {
  id: string;
  name: string;
  layout: KitGraphicLayout;
  /** Defaults; the partner can edit every field. For "list", body is one item per line. */
  text: (ctx: PartnerKitContext) => KitGraphicText;
};

function cta(ctx: PartnerKitContext): string {
  return ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days. Link in bio.` : "Try it free. Link in bio.";
}

export const KIT_GRAPHICS: KitGraphic[] = [
  {
    id: "drive",
    name: "Still using Drive links?",
    layout: "bottom",
    text: (ctx) => ({ eyebrow: "For real estate photographers", headline: "Still delivering listings with a Drive link?", body: "One branded link. Your logo. MLS-size downloads, no login for agents.", cta: cta(ctx) }),
  },
  {
    id: "list",
    name: "One app instead of five",
    layout: "list",
    text: (ctx) => ({
      eyebrow: "My whole business, one app",
      headline: "One app instead of five",
      body: "Website with a page for every town\nRequests with instant estimates\nBranded photo and video delivery\nCard payments, 0% taken\nReminders that send themselves",
      cta: cta(ctx),
    }),
  },
  {
    id: "towns",
    name: "A page for every town",
    layout: "bottom",
    text: (ctx) => ({ eyebrow: "Get found locally", headline: "A page for every town you shoot in.", body: "Built from your services, filled with your local work.", cta: cta(ctx) }),
  },
  {
    id: "nologin",
    name: "No password for agents",
    layout: "bottom",
    text: (ctx) => ({ eyebrow: "What agents notice", headline: "One link. Your logo. No password.", body: "Agents open, approve, pay and download from one email.", cta: cta(ctx) }),
  },
  {
    id: "property",
    name: "Property website upsell",
    layout: "top",
    text: (ctx) => ({ eyebrow: "More per listing", headline: "Sell a property website with every shoot.", body: "Six designs, built from the photos you already delivered. The money goes to you.", cta: cta(ctx) }),
  },
  {
    id: "booking",
    name: "Booking on your terms",
    layout: "bottom",
    text: (ctx) => ({ eyebrow: "Your calendar, your rules", headline: "Online booking when you want it. Never when you don't.", body: "Let agents pick a time, offer three yourself, or book by hand.", cta: cta(ctx) }),
  },
  {
    id: "video",
    name: "Video review",
    layout: "bottom",
    text: (ctx) => ({ eyebrow: "For video shooters", headline: "Comments on the exact second.", body: "Reply, resolve and post the next version. No more \"at about 0:42\" emails.", cta: cta(ctx) }),
  },
  {
    id: "recommend",
    name: "What I recommend",
    layout: "center",
    text: (ctx) => ({ eyebrow: "What I recommend", headline: "The business side of real estate photography, in one place.", body: "Website, delivery, payments and team pay. Built by a working photographer.", cta: cta(ctx) }),
  },
  {
    id: "start",
    name: "Starting out",
    layout: "list",
    text: (ctx) => ({
      eyebrow: "New to real estate photography?",
      headline: "What you need on day one",
      body: "A website that shows up locally\nA professional way to deliver\nCard payments with no cut taken\nReminders so nothing slips",
      cta: cta(ctx),
    }),
  },
];

export const KIT_CARD_FORMATS = {
  square: { width: 1080, height: 1080, label: "Square post", hint: "Instagram feed, Facebook, LinkedIn" },
  story: { width: 1080, height: 1920, label: "Story", hint: "Instagram and Facebook Stories, Reels cover, TikTok" },
  landscape: { width: 1200, height: 630, label: "Landscape", hint: "Facebook groups, X, email headers, YouTube" },
} as const;

export type KitCardFormat = keyof typeof KIT_CARD_FORMATS;

/** Default backgrounds (Gulf Coast aerials from ShootPortal's own footage) for partners without photos. */
export const KIT_DEFAULT_PHOTOS: { id: string; src: string; label: string }[] = [
  { id: "default:boat-sunset", src: "/partner-kit/aerial-boat-sunset.jpg", label: "Sunset on the bay" },
  { id: "default:coast-skyline", src: "/partner-kit/aerial-coast-skyline.jpg", label: "Coastline" },
  { id: "default:under-bridge", src: "/partner-kit/aerial-under-bridge.jpg", label: "Under the bridge" },
  { id: "default:sunset-water", src: "/partner-kit/aerial-sunset-water.jpg", label: "Sunset water" },
];

/* ---------------------------------------------------------------- media */

export type KitVideo = { title: string; src: string; poster: string; note: string };

/** Product videos partners can download and post (3 rows of 3). */
export const KIT_VIDEOS: KitVideo[] = [
  { title: "ShootPortal in 60 seconds", src: "/solutions/growth/shootportal-overview.mp4", poster: "/solutions/growth/shootportal-overview-poster.webp", note: "The whole app, start to finish." },
  { title: "Branded delivery", src: "/solutions/media-delivery/media-delivery-demo.mp4", poster: "/solutions/media-delivery/media-delivery-demo-poster.webp", note: "What the agent sees." },
  { title: "Website and town pages", src: "/solutions/growth/website-and-local-seo.mp4", poster: "/solutions/growth/website-and-local-seo-poster.webp", note: "Get found locally." },
  { title: "Property websites", src: "/solutions/growth/property-websites-video.mp4", poster: "/solutions/growth/property-websites-video-poster.webp", note: "A website for every listing." },
  { title: "Request to delivery", src: "/solutions/booking/booking-to-delivery-animation.mp4", poster: "/solutions/booking/booking-to-delivery-animation-poster.webp", note: "Animated, no sound. Great for Stories." },
  { title: "Client portal walkthrough", src: "/solutions/client-portal/client-portal-hero.mp4", poster: "/solutions/client-portal/client-portal-hero-poster.webp", note: "Projects, proposals, payments and media." },
  { title: "Getting paid", src: "/solutions/shared/checkout-motion.mp4", poster: "/solutions/shared/checkout-motion-poster.webp", note: "Pay by card, downloads unlock." },
  { title: "Photo editor", src: "/solutions/shared/photo-editing-loop.mp4", poster: "/solutions/shared/photo-editing-loop-poster.webp", note: "Quick edits right in the project." },
  { title: "Business analytics", src: "/solutions/analytics/analytics-video.mp4", poster: "/solutions/analytics/analytics-video-poster.webp", note: "Revenue, pipeline and projects by service." },
];

export type KitScreenKind = "desktop" | "mobile" | "both";

export const KIT_SCREEN_KINDS: { id: KitScreenKind; label: string; hint: string }[] = [
  { id: "desktop", label: "Desktop", hint: "2400 × 1500 JPEG" },
  { id: "mobile", label: "Mobile", hint: "1080 × 2340 JPEG" },
  { id: "both", label: "Desktop + mobile", hint: "2400 × 1350 laptop and phone mockup" },
];

/** Screenshot topics (demo account, fake data). Files: public/partner-kit/screens, built by scripts/partner-kit/build-screens.mjs. */
export const KIT_SCREENS: { id: string; title: string; note: string }[] = [
  { id: "dashboard", title: "Dashboard", note: "Revenue, pipeline and what's next." },
  { id: "media-library", title: "Media library", note: "Every photo and video, searchable." },
  { id: "project", title: "Project", note: "One shoot, start to delivered." },
  { id: "video-review", title: "Video review", note: "Time-stamped comments on each version." },
  { id: "client-portal", title: "Client portal", note: "What the agent sees on delivery." },
  { id: "website", title: "Business website", note: "One of six designs." },
  { id: "town-page", title: "Town page", note: "A page for every town you serve." },
  { id: "property-website", title: "Property website", note: "A website for every listing." },
  { id: "request", title: "Request a shoot", note: "Agents request with an estimate." },
];

export function kitScreenSrc(kind: KitScreenKind, id: string, thumb = false): string {
  return `/partner-kit/screens/${thumb ? "thumbs/" : ""}${kind}/${id}.jpg`;
}

export const KIT_LOGOS: { title: string; src: string; note: string; dark?: boolean }[] = [
  { title: "Logo (dark text)", src: "/icons/sp-logo-primary.png", note: "For light backgrounds." },
  { title: "Logo (white)", src: "/icons/sp-logo-white.png", note: "For dark backgrounds and photos.", dark: true },
  { title: "App icon", src: "/icons/sp-icon-512.png", note: "Square, for avatars and small spaces." },
];

/* ---------------------------------------------------------------- make a video */

export type KitVideoStep = { n: number; title: string; seconds: string; say: string; show: string };

/** The 4-step video every partner can make in one take. */
export function kitVideoSteps(ctx: PartnerKitContext): KitVideoStep[] {
  return [
    { n: 1, title: "Hook", seconds: "3 sec", say: "\"Here's how my agents get their photos.\"", show: "Your face, or your phone in your hand." },
    { n: 2, title: "Show it", seconds: "15 sec", say: "Talk over it like you're showing a friend.", show: "Screen-record one real delivery, or scroll your website." },
    { n: 3, title: "Your take", seconds: "10 sec", say: "Answer one question below, in your own words.", show: "Back to your face. One take is fine." },
    { n: 4, title: "Invite", seconds: "3 sec", say: `"It's called ShootPortal. ${ctx.offerShort ? "My link gets you a discount, it's" : "Link's"} in my bio."`, show: "A Story graphic from this kit." },
  ];
}

/** Questions to answer on camera. Pick one; there's no wrong answer. */
export const KIT_VIDEO_PROMPTS: string[] = [
  "What did you use before, and what was annoying about it?",
  "What's the part of your week that got easier?",
  "What do agents say when they open your delivery?",
  "What would you tell a photographer who's just starting out?",
  "What's one feature you didn't expect to use but now do?",
];

export const KIT_VIDEO_TIPS: string[] = [
  "Hold your phone vertical, at eye level, near a window.",
  "Talk like you're texting a friend. No script needed.",
  "Under 45 seconds. One take is fine.",
  "Add captions in the app you post with. Most people watch muted.",
  "Say you're a partner, or add #partner in the caption.",
];

/** "$5 off each of your first 3 months" from the discount numbers (no trailing period). */
export function kitOfferShort(input: { amountOffCents: number; durationMonths: number } | null): string | null {
  if (!input || input.amountOffCents <= 0 || input.durationMonths <= 0) return null;
  const amount = `$${(input.amountOffCents / 100).toFixed(input.amountOffCents % 100 ? 2 : 0)}`;
  return input.durationMonths === 1 ? `${amount} off your first month` : `${amount} off each of your first ${input.durationMonths} months`;
}
