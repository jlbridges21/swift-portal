import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";

const BLS_VIDEO = "https://www.bls.gov/ooh/media-and-communication/film-and-video-editors-and-camera-operators.htm";
const THUMBTACK_VIDEO = "https://www.thumbtack.com/p/videography-prices";
const SBA_STRUCTURE = "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure";
const IRS_SE_TAX =
  "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";

export const article: BlogArticle = {
  slug: "how-to-start-videography-business",
  title: "How to start a videography business: gear, pricing and first clients",
  seoTitle: "How to start a videography business: gear, pricing, clients",
  description:
    "Thumbtack puts a typical videographer hire at $570 to $1,251, and BLS counts 35% of video pros as self-employed. Get the gear list, pricing and 8 steps.",
  excerpt:
    "Starting a videography business means picking a niche, buying only the gear that niche needs, setting up the business properly, pricing from your costs and landing a first few clients who will refer you. This guide covers each step, with a starter gear table, a pricing method and the client workflow from quote to paid delivery.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-20",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to start a videography business",
  secondaryKeywords: [
    "start a videography business",
    "videography business plan",
    "videography gear for beginners",
    "how to get videography clients",
    "videography business license",
    "how much to charge for videography",
    "real estate videography business",
  ],
  readingMinutes: 7,
  cover: {
    variant: "media",
    tint: "amber",
    label: "Guide",
    alt: "Illustration of video and photo frames on an amber background",
  },
  quickAnswer: {
    heading: "How do you start a videography business?",
    points: [
      <>
        <strong>Pick one niche</strong> (real estate, weddings, events, business promos) so gear, pricing and
        marketing all point one way.
      </>,
      <>
        <strong>Buy niche gear, not dream gear:</strong> a camera that shoots clean 4K, stabilization, audio, light and
        storage.
      </>,
      <>
        <strong>Set up the business:</strong> entity, insurance, contracts, music licenses, and Part 107 if you fly.
      </>,
      <>
        <strong>Price from your costs</strong> per project, not per hour, with a deposit up front.
      </>,
      <>
        <strong>Land three clients who refer you</strong> with a short reel made for that niche.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to start a videography business</strong>: choose a niche, buy the gear that niche needs, register
        the business and get insured, price each project from your costs, then win your first clients with a short
        portfolio reel aimed at them. Most of the work after that is a repeatable workflow from quote to paid delivery.
      </p>
      <p>
        It is a realistic path to self-employment. The Bureau of Labor Statistics counts 72,000 film and video editors
        and camera operators, and{" "}
        <Ext href={BLS_VIDEO}>35% of them were self-employed</Ext>, with a median pay of $75,100 in 2025. That median
        mixes salaried studio jobs with freelancers, so treat it as context, not a forecast. Below are the eight steps,
        with a starter gear table, a pricing method and where first clients come from.
      </p>
    </>
  ),
  sections: [
    {
      id: "niche",
      title: "Which videography niche should you start in?",
      tocLabel: "Pick a niche",
      body: () => (
        <>
          <p>
            Each niche has its own gear, turnaround and sales cycle. Pick the one where you already know clients or
            can get on set quickly.
          </p>
          <ComparisonTable
            caption="Common videography niches compared"
            columns={["Niche", "Typical job", "Turnaround", "Repeat business"]}
            rows={[
              ["Real estate", "Short listing video, reels, drone", "Fast", "High: agents list all year"],
              ["Weddings", "Highlight film plus full ceremony", "Slow", "Low: referrals instead"],
              ["Events and conferences", "Recap video, session recordings", "Medium", "Medium: annual events"],
              ["Business and brand", "Promo, testimonials, social clips", "Medium", "Medium to high: retainers"],
              ["Construction and progress", "Monthly drone and ground updates", "Fast", "High during the build"],
            ]}
          />
          <p>
            Real estate is a good first niche because agents need video every time they list, the shoots are short and
            the edits follow a pattern. Our{" "}
            <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink> shows what a listing
            video needs.
          </p>
        </>
      ),
    },
    {
      id: "gear",
      title: "What gear do you need to start a videography business?",
      tocLabel: "Starter gear",
      body: () => (
        <>
          <p>
            Buy for the jobs you will actually book in the first six months. Rent anything you need once. A starter kit
            by category:
          </p>
          <ComparisonTable
            caption="Starter videography kit by category"
            columns={["Category", "What to look for", "Notes"]}
            rows={[
              ["Camera", "Clean 4K, 10-bit or log profile, reliable autofocus", "Mirrorless is the usual choice"],
              ["Lenses", "A wide zoom for interiors, a standard zoom for people", "Wide matters most for real estate"],
              ["Stabilization", "Gimbal, or in-body stabilization for slow moves", "Smooth walk-throughs sell listings"],
              ["Audio", "Wireless lavalier pair and an on-camera mic", "Bad audio ruins interviews and agent intros"],
              ["Light", "Two LED panels with diffusion", "For interviews and dark rooms"],
              ["Drone", "Registered drone plus a Part 107 certificate", "Needed for most real estate packages"],
              ["Storage", "Fast cards, two backup drives, a cloud copy", "Keep two copies until the client pays"],
              ["Editing", "An editor you know, a color workflow, licensed music", "See our editing software guide"],
            ]}
          />
          <p>
            If you shoot DJI footage in a log profile, see{" "}
            <BlogLink slug="color-grade-dji-d-log">color grading DJI D-Log</BlogLink>, and for software options read{" "}
            <BlogLink slug="real-estate-video-editing-software">real estate video editing software</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "setup",
      title: "How do you set up a videography business legally?",
      tocLabel: "Legal setup",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Choose a structure",
                body: (
                  <p>
                    The SBA notes a <BlogLink slug="llc-for-photographers">sole proprietor</BlogLink> is legally the same as the business, while an{" "}
                    <Ext href={SBA_STRUCTURE}>LLC generally shields your personal assets</Ext>. Register with your
                    state and check city or county business license rules.
                  </p>
                ),
              },
              {
                title: "Plan for self-employment tax",
                body: (
                  <p>
                    The IRS says self-employment tax is{" "}
                    <Ext href={IRS_SE_TAX}>15.3% once net earnings reach $400</Ext>. Set aside part of every payment;
                    see <BlogLink slug="photography-business-tax-deductions">tax deductions for photographers</BlogLink>{" "}
                    for what you can write off.
                  </p>
                ),
              },
              {
                title: "Get insured",
                body: (
                  <p>
                    Equipment cover, <BlogLink slug="photography-business-insurance">general liability</BlogLink> (venues and homes often ask for a certificate) and drone
                    liability if you fly.
                  </p>
                ),
              },
              {
                title: "Get a Part 107 certificate before any paid drone shot",
                body: (
                  <p>
                    Flying for a client is commercial. The FAA requires a{" "}
                    <Ext href={FAA_PILOT}>remote pilot certificate</Ext> (age 16 or older, pass the knowledge test) and
                    <BlogLink slug="part-107-recurrent-training">recurrent training every 24 calendar months</BlogLink>. I passed my test with a 92 (70 is passing) after one to
                    two weeks of study.
                  </p>
                ),
              },
              {
                title: "Use contracts and licensed music",
                body: (
                  <p>
                    A contract covering deliverables, revisions, usage and cancellations, and music licensed for client
                    work. See the{" "}
                    <BlogLink slug="photography-contract-template">photography contract template</BlogLink> and{" "}
                    <BlogLink slug="royalty-free-music-real-estate-video">royalty-free music for real estate video</BlogLink>.
                  </p>
                ),
              },
            ]}
          />
          <Callout tone="note" title="Rules change">
            <p>
              Tax, licensing and FAA rules change and vary by state and city. Check the official pages linked here; this
              isn&apos;t legal or tax advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should a new videographer charge?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Thumbtack&apos;s cost guide puts the national average cost of hiring a videographer at{" "}
            <Ext href={THUMBTACK_VIDEO}>$570 to $1,251, with a low end of $322 and a high end of $2,177</Ext> (updated
            October 28, 2026). That is what customers report paying across all kinds of work, not a price for your
            market or niche.
          </p>
          <p>Build your price per project from costs instead of guessing an hourly rate:</p>
          <KeyTakeaways
            title="What goes into a videography quote"
            items={[
              "Shoot time, including setup and travel to and from the location.",
              "Edit time per finished minute; time your own edits so you know the real number.",
              "Revisions: how many rounds are included before you charge.",
              "Gear wear and replacement, software, music licenses and insurance, spread across jobs.",
              "Card processing fees and taxes you set aside.",
              "Your margin.",
            ]}
          />
          <p>
            Take <BlogLink slug="collect-deposits-online-photographers">a deposit</BlogLink> when the client accepts the quote and the balance before you release final files. Our{" "}
            <BlogLink slug="videography-pricing-guide">videography pricing guide</BlogLink> has sourced rates by job
            type, and the <SiteLink href="/tools/photography-quote-builder">free quote builder</SiteLink> turns your
            line items into a client-ready quote.
          </p>
        </>
      ),
    },
    {
      id: "first-clients",
      title: "How do you get your first videography clients?",
      tocLabel: "First clients",
      body: () => (
        <>
          <p>
            Your first three clients matter more for referrals than for revenue. Make it easy for them to say yes:
          </p>
          <ul>
            <li>
              <strong>Cut a 60-second reel for one niche.</strong> If you want agents, show listing walk-throughs and
              drone, not wedding footage.
            </li>
            <li>
              <strong>Shoot one spec project with a real client</strong> at a reduced rate, in exchange for using it in
              your portfolio and a review.
            </li>
            <li>
              <strong>Go where the clients are:</strong> brokerage meetings for agents, chamber events for businesses,
              venue tours for weddings.
            </li>
            <li>
              <strong>Get found on Google</strong> with a Business Profile and a site page per service and town.
            </li>
            <li>
              <strong>Ask every happy client for a review and a referral</strong> the day you deliver.
            </li>
          </ul>
          <p>
            The full playbook is in{" "}
            <BlogLink slug="how-to-get-videography-clients">how to get videography clients</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "packages",
      title: "How do you turn one-off jobs into steady work?",
      tocLabel: "Packages and repeat work",
      body: () => (
        <>
          <p>
            One-off projects pay the bills at first, but a videography business gets stable when the same clients come
            back. Three ways to build that:
          </p>
          <ComparisonTable
            caption="Ways to build repeat videography revenue"
            columns={["Model", "How it works", "Fits"]}
            rows={[
              ["Tiered packages", "Two or three fixed packages with clear deliverables", "Real estate, events"],
              ["Monthly retainer", "A set number of videos or shoot days each month", "Businesses, brokerages, builders"],
              ["Add-ons", "Drone, vertical reels cut from the same footage, rush edits", "Every niche"],
            ]}
          />
          <p>
            Reels cut from footage you already shot are the easiest add-on, because the extra cost is editing time.
            See <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink> for formats agents use.
            For package layouts, our <BlogLink slug="photography-packages">photography packages</BlogLink> guide applies
            to video too. Retainers work best when you agree what a month includes in writing, what happens to unused
            shoots, and how much notice either side gives to end it.
          </p>
        </>
      ),
    },
    {
      id: "workflow",
      title: "How do you deliver videos and get paid?",
      tocLabel: "Delivery and payment",
      body: (ctx) => (
        <>
          <p>A simple, repeatable job flow keeps clients happy and cash coming in:</p>
          <Steps
            items={[
              { title: "Quote", body: <p>Itemized quote with deliverables, revision rounds and a deposit.</p> },
              { title: "Book", body: <p>Deposit paid, date locked, shot list and location details confirmed.</p> },
              { title: "Shoot and back up", body: <p>Two copies before you leave, a third in the cloud.</p> },
              {
                title: "Review",
                body: (
                  <p>
                    Send a draft for review, and collect feedback with timestamps instead of long emails.
                  </p>
                ),
              },
              { title: "Deliver and get paid", body: <p>Final files unlock when the balance is paid.</p> },
            ]}
          />
          <p>
            Large files are the usual sticking point; see{" "}
            <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>,
            and estimate upload times with the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink>.
          </p>
          <InlineCta
            title="Send drafts for timestamped feedback, then unlock the final cut when they pay"
            body={
              <>
                ShootPortal handles video review with numbered versions and timestamped comments, uploads up to 5 GB per
                file, itemized invoices through Stripe and downloads that unlock when the project is delivered. One plan
                {ctx.studioMonthly ? <>, {ctx.studioMonthly} a month,</> : null} covers it all.
              </>
            }
            trialDays={ctx.trialDays}
          />
          <p>
            More on review tools at{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a license to start a videography business?",
      answerText:
        "There is no federal videography license, but most states and many cities require you to register the business and may require a general business license. If you fly a drone for clients, you need an FAA Part 107 remote pilot certificate.",
      answer: (
        <p>
          There is no federal videography license, but most states and many cities require you to register the business
          and may require a general business license. If you fly a drone for clients, you need an FAA Part 107 remote
          pilot certificate.
        </p>
      ),
    },
    {
      question: "How much money do you need to start a videography business?",
      answerText:
        "It depends on the niche and what gear you already own. Price out a camera, one or two lenses, stabilization, audio, light, storage and software for your niche, plus insurance and business registration fees in your state. Rent rarely used gear instead of buying it.",
      answer: (
        <p>
          It depends on the niche and what gear you already own. Price out a camera, one or two lenses, stabilization,
          audio, light, storage and software for your niche, plus insurance and business registration fees in your
          state. Rent rarely used gear instead of buying it.
        </p>
      ),
    },
    {
      question: "Should I charge per hour or per project?",
      answerText:
        "Per project is easier for clients and protects you from slow edits. Work out your hours internally (shoot, travel, edit, revisions), multiply by the rate you need, add costs and margin, and quote one number with clear deliverables.",
      answer: (
        <p>
          Per project is easier for clients and protects you from slow edits. Work out your hours internally (shoot,
          travel, edit, revisions), multiply by the rate you need, add costs and margin, and quote one number with clear
          deliverables.
        </p>
      ),
    },
    {
      question: "Is real estate videography a good niche to start in?",
      answerText:
        "Often, yes. Agents need media every time they list, shoots are short and edits follow a pattern, so you can build repeat clients quickly. It usually pairs with drone work, which needs a Part 107 certificate.",
      answer: (
        <p>
          Often, yes. Agents need media every time they list, shoots are short and edits follow a pattern, so you can
          build repeat clients quickly. It usually pairs with drone work, which needs a Part 107 certificate. See{" "}
          <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>.
        </p>
      ),
    },
    {
      question: "How many revisions should I include?",
      answerText:
        "Many videographers include one or two rounds and charge for more. Whatever you choose, write it in the quote and contract, and collect feedback with timestamps so each round is specific.",
      answer: (
        <p>
          Many videographers include one or two rounds and charge for more. Whatever you choose, write it in the quote
          and contract, and collect feedback with timestamps so each round is specific.
        </p>
      ),
    },
  ],
  related: ["videography-pricing-guide", "how-to-get-videography-clients", "how-to-start-drone-photography-business"],
  cta: {
    title: "Quote, review and deliver your first video jobs",
    body: "Send itemized quotes with a deposit, collect timestamped feedback on drafts, and unlock the final files when the client pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
