import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { CostBreakdown } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

// Sources checked December 16, 2026.
const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const THUMBTACK_PHOTO = "https://www.thumbtack.com/p/photographer-prices";
const PFRE_VIDEO = "https://photographyforrealestate.net/what-can-you-charge-for-real-estate-video/";
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";

export const article: BlogArticle = {
  slug: "how-much-to-charge-for-real-estate-video",
  title: "How Much to Charge for Real Estate Video: Rates by Deliverable",
  seoTitle: "How Much to Charge for Real Estate Video: Rates & Math",
  description:
    "One Thumbtack pro quotes $400 to $450 for a 60 to 90 second edited real estate video. Get editing-time math, a revisions policy and an example price list.",
  excerpt:
    "How to price listing videos by deliverable instead of by guesswork: what published sources say real estate video costs, how to price walkthrough films, agent-hosted videos, reels and drone footage, how many editing hours each takes, a revisions policy that protects your margin, and an illustrative price list.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how much to charge for real estate video",
  secondaryKeywords: [
    "real estate video pricing",
    "real estate videography rates",
    "listing video price",
    "how much to charge for a real estate walkthrough video",
    "real estate video editing rates",
    "agent branded video pricing",
    "real estate reel pricing",
    "drone video add-on price",
  ],
  readingMinutes: 8,
  cover: {
    variant: "pricetag",
    tint: "rose",
    label: "Pricing Guide",
    alt: "Illustration of a price tag beside a video frame on a rose background",
  },
  quickAnswer: {
    heading: "How much should you charge for real estate video?",
    points: [
      <>
        <strong>Published examples are thin:</strong> one Thumbtack pro quotes $400 to $450 for a 60 to 90 second
        edited real estate video.
      </>,
      <>
        <strong>Price by deliverable:</strong> a walkthrough film, an agent-hosted video, a vertical reel and drone
        footage each take different shooting and editing time.
      </>,
      <>
        <strong>Do the time math:</strong> shoot hours plus editing hours plus admin, times your target hourly rate,
        plus travel and music.
      </>,
      <>
        <strong>Include one round of revisions</strong> and bill extra rounds, so a picky edit doesn&apos;t eat the
        profit.
      </>,
      <>
        <strong>Sell video as an add-on</strong> to the photo shoot you&apos;re already on, with reels and drone as
        separate line items.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How much to charge for real estate video</strong> depends on what you deliver, but published examples
        put a short edited listing video in the hundreds of dollars: one aerial pro on Thumbtack quotes $400 to $450 for
        a 60 to 90 second real estate video, editing included. The reliable way to set your own price is to add up the
        shooting and editing hours each deliverable takes, multiply by the hourly rate you need, and add travel and
        music.
      </p>
      <p>
        Public rate data for listing video is scarce and often old, so this guide is upfront about which numbers come
        from where. It covers the published ranges, pricing by deliverable, editing-time math, a revisions policy and an
        example price list you can adapt. Plan the shoot itself with the{" "}
        <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "published-rates",
      title: "What do published sources say real estate video costs?",
      tocLabel: "Published rates",
      body: () => (
        <>
          <p>
            No national survey of real estate video prices exists. What&apos;s public is a consumer cost guide with one
            real estate video example, and an older industry article with broad production rates. Treat both as
            reference points, not a price list for your town.
          </p>
          <ComparisonTable
            caption="Published reference points for real estate video pricing"
            columns={["What", "Published figure", "Source"]}
            rows={[
              [
                "60 to 90 second real estate video, editing included",
                "$400 to $450 (one pro's quote, Denton, Texas)",
                <span key="t1">
                  <Ext href={THUMBTACK_AERIAL}>Thumbtack aerial photography prices</Ext>, updated Oct. 28, 2026
                </span>,
              ],
              [
                "Real estate and architectural photography (photos, for comparison)",
                "Average $305 a job, $150 an hour",
                <span key="t2">
                  <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, updated Oct. 28, 2026
                </span>,
              ],
              [
                <BlogLink key="vp" slug="videography-pricing-guide">Videographer time</BlogLink>,
                "$100 to $200 an hour",
                <span key="p1">
                  <Ext href={PFRE_VIDEO}>PFRE</Ext>, Feb. 11, 2022
                </span>,
              ],
              [
                "Editing and footage customization",
                "$65 to $175 an hour",
                <span key="p2">
                  <Ext href={PFRE_VIDEO}>PFRE</Ext>, Feb. 11, 2022
                </span>,
              ],
              [
                "Drone footage",
                "$200 to $5,000 a day",
                <span key="p3">
                  <Ext href={PFRE_VIDEO}>PFRE</Ext>, Feb. 11, 2022
                </span>,
              ],
            ]}
            note="Figures as published on each page, checked December 16, 2026. The PFRE article also lists $1,000 to $10,000 per finished minute for video production in general, which reflects scripted commercial work more than listing videos."
          />
          <p>
            The useful signal is the hourly figures. If editing is worth $65 to $175 an hour and a short listing film
            takes several hours to cut, a price under a few hundred dollars only works if you shoot and edit fast. That
            is why the time math below matters more than any market average.
          </p>
        </>
      ),
    },
    {
      id: "by-deliverable",
      title: "How should you price each type of real estate video?",
      tocLabel: "Pricing by deliverable",
      body: () => (
        <>
          <p>
            Agents buy outcomes, not minutes of footage. Name each deliverable, say how long it runs, and price it from
            the work it takes. These are the four most common listing video products.
          </p>
          <ComparisonTable
            caption="Real estate video deliverables and what drives their price"
            columns={["Deliverable", "Typical length", "What drives the time", "How to price it"]}
            rows={[
              [
                "Walkthrough film (unhosted)",
                "1 to 3 minutes",
                "Gimbal moves through every main room, plus music, color and titles",
                "Flat price by home size, since square footage sets shooting time",
              ],
              [
                <BlogLink key="ah" slug="agent-intro-video-scripts">Agent-hosted video</BlogLink>,
                "2 to 4 minutes",
                "Audio setup, retakes for the agent's lines, more cuts in the edit",
                "Walkthrough price plus a hosting fee for the extra setup and editing",
              ],
              [
                "Vertical reel",
                "15 to 45 seconds",
                "Vertical framing on site and a separate, faster edit",
                "Add-on to the film; less if shot on the same visit",
              ],
              [
                "Drone footage",
                "Clips cut into the film, or a short aerial edit",
                "Airspace checks, flight time and weather risk",
                <>Add-on per flight; requires a <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink></>,
              ],
            ]}
          />
          <p>
            Reels sell best as an add-on to a film you&apos;re already shooting: a few extra vertical clips on the same
            visit cost little extra time. See the specs and hooks in the{" "}
            <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink> guide. For aerials, the FAA
            requires a <Ext href={FAA_BECOME_PILOT}>Remote Pilot Certificate</Ext> for commercial drone work, and the{" "}
            <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> covers how to
            price flights on their own.
          </p>
        </>
      ),
    },
    {
      id: "editing-time",
      title: "How long does a real estate video take to edit, and what does that cost you?",
      tocLabel: "Editing time math",
      body: () => (
        <>
          <p>
            Editing is where video pricing goes wrong. A photographer who quotes video like photos (shoot, quick edit,
            deliver) often discovers the edit took longer than the shoot. Time your next three edits honestly and use
            the average. Then build the price in this order:
          </p>
          <Steps
            items={[
              {
                title: "Count on-site time",
                body: "Setup, gimbal passes through each room, any agent takes, drone flights and pack-up. Add the drive if you don't charge travel separately.",
              },
              {
                title: "Count editing time",
                body: "Ingest and backup, selects, the cut, stabilization fixes, color, music, titles and the agent's branding, then export and upload.",
              },
              {
                title: "Add admin time",
                body: "Booking, messages, invoicing and handling revision notes. It is often a half hour or more per job.",
              },
              {
                title: "Multiply by your target hourly rate",
                body: "Use the rate your business needs after costs, not what you'd accept as wages. Gear, software, insurance and taxes come out of it.",
              },
              {
                title: "Add pass-through costs",
                body: "Music licensing, travel beyond your free zone and any rush fee. The PFRE article notes music licensing can run from hundreds to thousands of dollars by artist, so many shooters use a subscription library and build it into the price.",
              },
            ]}
          />
          <p>Here is the math for one walkthrough film. Every number is an assumption for illustration, not market data.</p>
          <Figure caption="Illustrative cost build for a 2-minute walkthrough film at an assumed $75 an hour target rate. Replace each line with your own times and rate.">
            <CostBreakdown
              totalLabel="Illustrative minimum price"
              items={[
                { label: "On site: 1.5 hours", amount: 113, note: "Setup, gimbal passes, pack-up" },
                { label: "Editing: 3 hours", amount: 225, note: "Cut, color, music, titles, export" },
                { label: "Admin: 0.5 hours", amount: 38, note: "Booking, messages, invoice" },
                { label: "Music library share", amount: 15, note: "Monthly subscription spread across jobs" },
              ]}
            />
          </Figure>
          <p>
            At those assumptions the floor is about $390 before travel, close to the Thumbtack example above. Plug your
            own numbers into the{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">
              real estate photography pricing calculator
            </SiteLink>{" "}
            to see how video changes a package total. If you hire help to shoot or edit, the{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink> guide shows how
            to keep a margin after their pay.
          </p>
        </>
      ),
    },
    {
      id: "revisions",
      title: "What revisions policy should you use for listing videos?",
      tocLabel: "Revisions policy",
      body: (ctx) => (
        <>
          <p>
            Most profit leaks on video come from open-ended changes: a new song, a different opening shot, then a
            reordered tour. Put a revisions policy on the quote before the shoot, and keep it simple:
          </p>
          <ul>
            <li>
              <strong>One round of revisions included,</strong> with all notes sent together within a set number of
              days of delivery.
            </li>
            <li>
              <strong>What counts as a revision:</strong> trimming, reordering, text and music swaps from your library.
              Reshoots, new footage and a new edit style are new work.
            </li>
            <li>
              <strong>Extra rounds billed</strong> at a flat fee or your editing rate.
            </li>
            <li>
              <strong>Time-stamped notes only,</strong> so &quot;fix the part with the kitchen&quot; becomes
              &quot;0:42, cut the second pan.&quot;
            </li>
          </ul>
          <p>
            Write the policy into your agreement; the{" "}
            <BlogLink slug="photography-contract-template">photography contract template</BlogLink> has sample
            revisions and usage wording, and the{" "}
            <BlogLink slug="photography-deposit-and-cancellation-policy">deposit and cancellation policy</BlogLink>{" "}
            guide covers what happens when a shoot is called off.
          </p>
          <ProductCallout
            title="Collect time-stamped video notes and an approval in one link"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              With ShootPortal&apos;s <SiteLink href="/video-review-approval-software">video review and approval</SiteLink>,
              the agent leaves time-stamped comments, optionally pinned to a spot on the frame, you reply and resolve
              them, and each new cut is uploaded as a numbered version, so you can see exactly which round you&apos;re
              on. The agent then approves the finished deliverable in the portal.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a listing film on version 2 with time-stamped client comments and Resolve buttons.">
            <AppScreen view="video-review" />
          </Figure>
        </>
      ),
    },
    {
      id: "price-list",
      title: "What does a real estate video price list look like?",
      tocLabel: "Example price list",
      body: (ctx) => (
        <>
          <p>
            Here is an example structure. The prices are illustrative only, built from the time math above at an
            assumed rate. They are not market data; set yours from your own hours and local competition.
          </p>
          <ComparisonTable
            caption="Illustrative real estate video price list (example only, not market rates)"
            columns={["Item", "Includes", "Illustrative price"]}
            rows={[
              ["Walkthrough film, up to 2,500 sq ft", <>1 to 2 minute film, <BlogLink slug="royalty-free-music-real-estate-video">licensed music</BlogLink>, 1 revision round</>, "$400"],
              ["Walkthrough film, 2,500 to 4,500 sq ft", "2 to 3 minute film, licensed music, 1 revision round", "$550"],
              ["Agent-hosted upgrade", "Mic setup, intro and outro takes, extra edit time", "+$200"],
              ["Vertical reel (same visit)", "30 second 9:16 edit with text", "+$150"],
              ["Drone clips added to film", "One flight, cut into the film", "+$150"],
              ["Extra revision round", "Notes sent together", "$75"],
              ["Rush edit (next day)", "Delivery within 24 hours of the shoot", "+$100"],
            ]}
            note="Example prices for illustration. Add travel beyond your free zone, and bundle video with photos for a package discount if that suits your market."
          />
          <p>
            Bundling usually beats selling video alone: agents already book you for photos, so a film, reel and drone
            add-on on the same visit raises the order without another drive. Ask for a <BlogLink slug="collect-deposits-online-photographers">deposit on video jobs</BlogLink>, since the
            edit is the larger share of the work and you don&apos;t want it sitting unpaid.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Quote the film, get notes by timestamp and deliver when paid"
            body={
              <>
                Send a quote with your video line items, collect time-stamped revision notes in one place, and deliver
                the final film from a branded portal that can unlock downloads once the balance is paid.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I charge per minute of finished video?",
      answerText:
        "Not for listing videos. Per-minute pricing makes sense for long scripted productions, but a listing film's cost comes from the size of the home and the editing time, so price by deliverable and home size instead.",
      answer: (
        <p>
          Not for listing videos. Per-minute pricing makes sense for long scripted productions, but a listing film&apos;s
          cost comes from the size of the home and the editing time, so price by deliverable and home size instead.
        </p>
      ),
    },
    {
      question: "How long does it take to edit a real estate video?",
      answerText:
        "It depends on length, style and your speed, so time your own edits. A short unhosted walkthrough often takes a few hours from ingest to export, and agent-hosted videos take longer because of retakes, audio and extra cuts.",
      answer: (
        <p>
          It depends on length, style and your speed, so time your own edits. A short unhosted walkthrough often takes a
          few hours from ingest to export, and agent-hosted videos take longer because of retakes, audio and extra cuts.
        </p>
      ),
    },
    {
      question: "Do I need a Part 107 certificate to add drone shots to a listing video?",
      answerText:
        "Yes. Flying a drone for a paid listing video is commercial use, and the FAA requires a Remote Pilot Certificate under Part 107. Price drone clips as their own add-on so the client sees what the flight costs.",
      answer: (
        <p>
          Yes. Flying a drone for a paid listing video is commercial use, and the FAA requires a Remote Pilot
          Certificate under Part 107. Price drone clips as their own add-on so the client sees what the flight costs.
        </p>
      ),
    },
    {
      question: "Should music be included in the price?",
      answerText:
        "Yes, if you use a licensed library that covers client work. Build the subscription into your price rather than billing it per job, and don't use tracks whose license doesn't cover commercial use by your client.",
      answer: (
        <p>
          Yes, if you use a licensed library that covers client work. Build the subscription into your price rather than
          billing it per job, and don&apos;t use tracks whose license doesn&apos;t cover commercial use by your client.
        </p>
      ),
    },
    {
      question: "How many revisions should a real estate video include?",
      answerText:
        "One round is common and easy to explain: the client sends all notes together within a set time, and extra rounds are billed at a flat fee or your editing rate. Put the policy on the quote before the shoot.",
      answer: (
        <p>
          One round is common and easy to explain: the client sends all notes together within a set time, and extra
          rounds are billed at a flat fee or your editing rate. Put the policy on the quote before the shoot.
        </p>
      ),
    },
  ],
  related: ["real-estate-video-shot-list", "real-estate-reels-vertical-video", "drone-photography-pricing-guide"],
  cta: {
    title: "Quote the video, collect notes by timestamp, deliver when paid",
    body: "Send a quote with video line items, get time-stamped feedback on each version and the client's approval in one portal, and unlock downloads when the project is delivered.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
