import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  InlineCta,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { CostBreakdown } from "@/components/blog/business-diagrams";

// Sources checked December 16, 2026.
const THUMBTACK_VIDEO = "https://www.thumbtack.com/p/videography-prices";
const THUMBTACK_EDITING = "https://www.thumbtack.com/p/video-editing-prices";
const KNOT_VIDEO = "https://www.theknot.com/content/average-cost-wedding-videographer";
const BLS_VIDEO = "https://www.bls.gov/ooh/media-and-communication/film-and-video-editors-and-camera-operators.htm";

export const article: BlogArticle = {
  slug: "videography-pricing-guide",
  title: "How much to charge for videography in 2027: rates, day rates and a pricing formula",
  seoTitle: "How Much to Charge for Videography: 2027 Rates and Formula",
  description:
    "Thumbtack data puts a typical videography project at $570 to $1,251, and The Knot's wedding average is $2,300. Build your own rate with our cost-plus formula.",
  excerpt:
    "Published videography prices range from a few hundred dollars for a short event clip to several thousand for a wedding film. This guide shows the sourced numbers, the pricing models that work for each type of client, and a cost-plus formula so your rate covers editing time, gear and profit.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-17",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how much to charge for videography",
  secondaryKeywords: [
    "videography pricing",
    "videographer rates",
    "videographer day rate",
    "how much do videographers charge per hour",
    "video production pricing",
    "wedding videography prices",
    "corporate video pricing",
    "freelance videographer rates",
  ],
  readingMinutes: 7,
  cover: {
    variant: "pricetag",
    tint: "rose",
    label: "Pricing Guide",
    alt: "Illustration of a price tag on a rose background",
  },
  quickAnswer: {
    heading: "How much should you charge for videography?",
    points: [
      <>
        <strong>Consumer data:</strong> Thumbtack puts a typical videography project at $570 to $1,251 nationally,
        with a low end of $322 and a high end of $2,177.
      </>,
      <>
        <strong>Weddings run higher:</strong> The Knot&apos;s 2026 study reports a $2,300 average and a $1,900 median
        for a wedding videographer.
      </>,
      <>
        <strong>Price editing separately in your head:</strong> it often takes longer than the shoot. Thumbtack lists
        video editing jobs at $193 to $538.
      </>,
      <>
        <strong>Build your rate from costs:</strong> (income goal + business costs) divided by billable hours, then
        multiply by the hours a job really takes.
      </>,
      <>
        <strong>Quote scope, not just a number:</strong> deliverables, length, revision rounds, music, travel and the
        deposit.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How much to charge for videography</strong> depends on the type of video, but national consumer data
        gives a starting point: Thumbtack reports a typical videography project costs $570 to $1,251, and The Knot
        reports couples paid an average of $2,300 for a wedding videographer. Your own price should come from the hours a
        job takes, including editing, multiplied by an hourly rate that covers your costs and profit.
      </p>
      <p>
        This guide sets out the published numbers with their sources, compares hourly, day-rate and per-project
        pricing, walks through a cost-plus formula with a worked example, and lists what belongs on every video quote so
        a $1,500 job doesn&apos;t turn into five revision rounds and a free extra cut.
      </p>
      <Callout tone="note" title="How to read the numbers">
        <p>
          Thumbtack and The Knot measure what customers report paying. They are national figures and won&apos;t match
          every local market. The worked example later in this guide uses illustrative numbers, labeled as such.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "published-rates",
      title: "How much do videographers charge? The published numbers",
      tocLabel: "Published rates",
      body: () => (
        <>
          <ComparisonTable
            caption="Published videography prices by source"
            columns={["Service", "Published figure", "Source"]}
            rows={[
              [
                "Videography project, national",
                "Typical $570 to $1,251 (low $322, high $2,177)",
                <span key="t1">
                  <Ext href={THUMBTACK_VIDEO}>Thumbtack videography prices</Ext>, updated Oct. 28, 2026
                </span>,
              ],
              [
                "Video editing project, national",
                "Typical $193 to $538 (low $92, high $1,128)",
                <span key="t2">
                  <Ext href={THUMBTACK_EDITING}>Thumbtack video editing prices</Ext>, updated Oct. 28, 2026
                </span>,
              ],
              [
                "Wedding videographer",
                "Average $2,300; median $1,900; quartiles $1,000 and $3,300",
                <span key="t3">
                  <Ext href={KNOT_VIDEO}>The Knot Real Weddings Study</Ext> (10,474 couples married in 2025), updated May
                  11, 2026
                </span>,
              ],
              [
                "Employed camera operators and editors (wage, not a client price)",
                "Median $36.10 per hour, May 2025",
                <span key="t4">
                  <Ext href={BLS_VIDEO}>U.S. Bureau of Labor Statistics</Ext>
                </span>,
              ],
            ]}
            note="Checked December 16, 2026. Consumer figures reflect what customers report paying on each platform."
          />
          <p>
            Two things stand out. First, the gap between the Thumbtack project range and wedding pricing: wedding films
            carry a full day of coverage and long edits, so they sit well above a typical short project. Second, the BLS
            wage is what an employer pays a staff operator. A freelancer pays their own gear, software, <BlogLink slug="photography-business-insurance">insurance</BlogLink>,
            self-employment tax and unpaid admin time out of every rate, so a freelance hourly rate needs to be well above
            that wage to end up in the same place.
          </p>
          <p>
            Thumbtack&apos;s page also quotes individual businesses: one example bills $95 an hour for on-site filming
            and $75 an hour for post-production, and a wedding company lists add-ons such as <BlogLink slug="wedding-drone-videography">drone footage</BlogLink>, a same-day
            edit and an extra camera operator as separately priced items. Separate shooting and editing rates are a
            useful pattern even if you quote one project price.
          </p>
        </>
      ),
    },
    {
      id: "pricing-models",
      title: "Should you charge hourly, by the day or per project?",
      tocLabel: "Pricing models",
      body: () => (
        <>
          <ComparisonTable
            caption="Videography pricing models compared"
            columns={["Model", "Best for", "Watch out for"]}
            rows={[
              ["Hourly (with a minimum)", "Short event coverage, open-ended client shoots", "Editing time the client doesn't see"],
              ["Half day / full day", "Corporate shoots, productions, crew work", "Define hours, overtime and whether editing is included"],
              ["Per project", "Brand films, real estate, social content", "Scope creep; list deliverables and revision rounds"],
              ["Package tiers", "Weddings, real estate agents, repeat buyers", "Too many options; three tiers is plenty"],
              ["Retainer", "Monthly social content for one business", "No review date on the rate"],
            ]}
          />
          <p>
            Most clients prefer one approved number, so per-project and package pricing win for weddings, brand videos
            and real estate. Day rates suit production work where the client controls the schedule. Hourly works for
            short, simple coverage, but always add a minimum (two or three hours is common) so a 45-minute job still pays
            for the drive and setup.
          </p>
          <p>
            For listings specifically, our guide on{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            breaks down walkthrough, social and agent-on-camera pricing, and{" "}
            <BlogLink slug="drone-videography-pricing">drone videography pricing</BlogLink> covers aerial-only work.
          </p>
        </>
      ),
    },
    {
      id: "formula",
      title: "How do you calculate your videography rate?",
      tocLabel: "The pricing formula",
      body: () => (
        <>
          <p>Work out an hourly cost first, then price jobs by the hours they actually take.</p>
          <Steps
            items={[
              {
                title: "Set your yearly income goal",
                body: "What you want to pay yourself before tax. Use the BLS wage above as a floor, not a target.",
              },
              {
                title: "Add yearly business costs",
                body: "Camera and lens replacement spread over their life, drone, audio, storage drives, editing software, music licenses, insurance, website, vehicle and phone.",
              },
              {
                title: "Estimate billable hours",
                body: "Hours you can charge for in a year, after admin, marketing, travel and slow months. For many solo operators this is far below 2,080.",
              },
              {
                title: "Divide to get your hourly cost",
                body: "(Income goal + business costs) / billable hours. This is the least you can charge per working hour, editing included.",
              },
              {
                title: "Price each job by real hours",
                body: "Pre-production, shooting, travel, editing, revisions and delivery. Multiply by your hourly cost, add hard costs such as music or a second shooter, then add a margin.",
              },
            ]}
          />
          <h3>Worked example (illustrative numbers)</h3>
          <p>
            Say your income goal is $60,000 and your business costs are $15,000 a year, and you expect 1,000 billable
            hours. That gives $75 an hour. A two-minute brand video with a half-day shoot might take 5 hours on site, 10
            hours of editing and 2 hours of calls and revisions:
          </p>
          <Figure caption="Illustrative example: a two-minute brand video priced from a $75 hourly cost. Your hours and rates will differ.">
            <CostBreakdown
              totalLabel="Example brand video quote"
              items={[
                { label: "Shooting", amount: 375, note: "5 hours on site" },
                { label: "Editing and color", amount: 750, note: "10 hours" },
                { label: "Calls, planning and revisions", amount: 150, note: "2 hours" },
                { label: "Licensed music", amount: 50, note: "Hard cost, check your library's terms" },
                { label: "Travel", amount: 50, note: "Charged beyond your free zone" },
                { label: "Margin", amount: 275, note: "About 20% on top of cost" },
              ]}
            />
          </Figure>
          <p>
            That lands at $1,650, above Thumbtack&apos;s typical project range but under its $2,177 high end. If your number comes out
            far above what your local market pays, the fix is usually fewer editing hours per job (templates, a tighter
            shot list, fewer revision rounds) rather than a lower rate. The free{" "}
            <SiteLink href="/tools/photography-quote-builder">photo and video quote builder</SiteLink> lays out
            services, add-ons, a deposit and terms so you can turn this math into a quote a client can read.
          </p>
        </>
      ),
    },
    {
      id: "by-video-type",
      title: "How should you price different types of video?",
      tocLabel: "Pricing by video type",
      body: () => (
        <>
          <ComparisonTable
            caption="What drives price for common video jobs"
            columns={["Video type", "Usual model", "What moves the price"]}
            rows={[
              ["Wedding film", "Packages by hours of coverage", "Coverage hours, second shooter, film length, same-day edit, drone"],
              ["Brand or corporate video", "Per project or day rate", "Pre-production, locations, interviews, crew, usage rights, revisions"],
              ["Event coverage", "Hourly with a minimum, or half day", "Hours on site, number of cameras, highlight reel versus full recording"],
              ["Real estate listing video", "Per listing, often in tiers", "Home size, aerials, agent on camera, vertical cuts for social"],
              ["Social content retainer", "Monthly fee for a set number of clips", "Clips per month, shoot days, captions and posting"],
            ]}
          />
          <p>
            Usage matters more for commercial clients than for weddings. A video that runs as a paid ad has more value
            to the client than one posted once on a company page, and many videographers price broad or paid-media usage
            higher. Write the license into the quote so there&apos;s no argument later.
          </p>
          <p>
            If you are still setting up, our guide to{" "}
            <BlogLink slug="how-to-start-videography-business">starting a videography business</BlogLink> covers gear and
            setup costs, and{" "}
            <BlogLink slug="how-to-get-videography-clients">how to get videography clients</BlogLink> covers finding the
            buyers for these packages.
          </p>
        </>
      ),
    },
    {
      id: "quote",
      title: "What should a videography quote include?",
      tocLabel: "What goes on the quote",
      body: (ctx) => (
        <>
          <p>A good quote prevents most pricing disputes. Include:</p>
          <ul>
            <li>
              <strong>Deliverables:</strong> number of videos, length, aspect ratios (16:9, 9:16), resolution and file
              format.
            </li>
            <li>
              <strong>Coverage:</strong> shoot date, hours on site, number of operators and cameras, drone if included.
            </li>
            <li>
              <strong>Revision rounds:</strong> how many are included, and the price of an extra round.
            </li>
            <li>
              <strong>Music and usage:</strong> who <BlogLink slug="royalty-free-music-real-estate-video">licenses the music</BlogLink> and where the client may use the video.
            </li>
            <li>
              <strong>Raw footage:</strong> included, extra, or not available.
            </li>
            <li>
              <strong>Travel and rush fees:</strong> on their own lines, so the base price stays comparable.
            </li>
            <li>
              <strong>Deposit and payment terms:</strong> Thumbtack&apos;s guide notes percentage deposits average about
              20%, and wedding videography deposits are often about 50%. Our{" "}
              <BlogLink slug="photography-deposit-and-cancellation-policy">deposit and cancellation policy guide</BlogLink>{" "}
              has wording you can use.
            </li>
          </ul>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote a video job, take the deposit and run revisions in one place"
            body="ShootPortal turns your services into itemized proposals with travel priced from real driving distance, collects the deposit when the client approves, and keeps time-stamped video comments across numbered versions on the same project as the invoice."
          />
          <p>
            Revision rounds are where video margins disappear. See how{" "}
            <SiteLink href="/video-review-approval-software">video review and approval</SiteLink> keeps feedback in one
            thread with time-stamped comments, so round two doesn&apos;t become round five.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much should a beginner videographer charge?",
      answerText:
        "Start from your costs, not the lowest price you see. Work out your hourly cost from your income goal, business costs and realistic billable hours, then price jobs by the hours they take, including editing. Thumbtack's national data puts a typical videography project at $570 to $1,251, so a beginner can sit at the lower end while building a portfolio without working below cost.",
      answer: (
        <p>
          Start from your costs, not the lowest price you see. Work out your hourly cost from your income goal, business
          costs and realistic billable hours, then price jobs by the hours they take, including editing. Thumbtack&apos;s
          national data puts a typical videography project at $570 to $1,251, so a beginner can sit at the lower end
          while building a portfolio without working below cost.
        </p>
      ),
    },
    {
      question: "How much does a videographer charge per hour?",
      answerText:
        "There is no reliable national hourly survey for freelance videographers. Thumbtack's guide quotes individual businesses, such as one charging $95 an hour for filming and $75 an hour for post-production. Most videographers quote by the project or day and use an hourly rate internally to build that price.",
      answer: (
        <p>
          There is no reliable national hourly survey for freelance videographers. Thumbtack&apos;s guide quotes
          individual businesses, such as one charging $95 an hour for filming and $75 an hour for post-production. Most
          videographers quote by the project or day and use an hourly rate internally to build that price.
        </p>
      ),
    },
    {
      question: "How much does a wedding videographer cost?",
      answerText:
        "The Knot's Real Weddings Study, based on 10,474 couples married in 2025, reports an average of $2,300 and a median of $1,900, with the lower quartile at $1,000 and the upper quartile at $3,300. It also reports that 37% of couples book a videographer.",
      answer: (
        <p>
          The Knot&apos;s Real Weddings Study, based on 10,474 couples married in 2025, reports an average of $2,300 and
          a median of $1,900, with the lower quartile at $1,000 and the upper quartile at $3,300. It also reports that
          37% of couples book a videographer.
        </p>
      ),
    },
    {
      question: "Should I charge for raw footage?",
      answerText:
        "Many videographers either don't offer raw footage or sell it as an add-on, because it takes storage, transfer time and can be cut into work that doesn't reflect your editing. Whatever you choose, put it on the quote so the client knows before booking.",
      answer: (
        <p>
          Many videographers either don&apos;t offer raw footage or sell it as an add-on, because it takes storage,
          transfer time and can be cut into work that doesn&apos;t reflect your editing. Whatever you choose, put it on
          the quote so the client knows before booking.
        </p>
      ),
    },
    {
      question: "How many revisions should a video quote include?",
      answerText:
        "Pick a number, often one or two rounds, and price extra rounds on the quote. Ask for all feedback in one place per round, with time-stamped comments, so each round is one consolidated list rather than scattered emails.",
      answer: (
        <p>
          Pick a number, often one or two rounds, and price extra rounds on the quote. Ask for all feedback in one place
          per round, with <BlogLink slug="best-video-review-approval-software">time-stamped comments</BlogLink>, so each round is one consolidated list rather than scattered emails.
        </p>
      ),
    },
  ],
  related: ["how-much-to-charge-for-real-estate-video", "drone-videography-pricing", "how-to-start-videography-business"],
  cta: {
    title: "Turn your video rate card into quotes clients approve and pay",
    body: "Itemized proposals with driving-distance travel fees, deposits collected on approval, time-stamped video revisions and delivery from your branded client portal. ShootPortal takes 0% of your payments.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};
