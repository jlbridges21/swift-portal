import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { CostBreakdown } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const THUMBTACK_VIDEO = "https://www.thumbtack.com/p/videography-prices";
const DRONE_U = "https://www.thedroneu.com/blog/drone-service-cost-guide/";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";

export const article: BlogArticle = {
  slug: "drone-videography-pricing",
  title: "Drone videography pricing: rates for aerial video by job type",
  seoTitle: "Drone videography pricing: aerial video rates by job",
  description:
    "Thumbtack lists a 60 to 90 second edited drone video at $400 to $450 and Drone U puts aerial video at $150 to $400 an hour. See rates by job and a quote.",
  excerpt:
    "Drone videography pricing by job type, from published sources: real estate clips, weddings and events, commercial and brand films, construction and long-form 4K. Plus how to split capture from editing, what raises the price, a worked quote and how to stop revision rounds eating the margin.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-19",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone videography pricing",
  secondaryKeywords: [
    "drone video rates",
    "aerial videography rates",
    "how much to charge for drone video",
    "drone videographer cost",
    "aerial video pricing",
    "drone video price per hour",
    "drone video editing rates",
  ],
  readingMinutes: 8,
  cover: {
    variant: "pricetag",
    tint: "rose",
    label: "Pricing Guide",
    alt: "Illustration of a price tag on a rose background",
  },
  quickAnswer: {
    heading: "What should you charge for drone video?",
    points: [
      <>
        <strong>Short edited clips:</strong> Thumbtack lists a 60 to 90 second edited aerial video, typical for real
        estate, at $400 to $450.
      </>,
      <>
        <strong>Hourly:</strong> Drone U puts aerial photo and video at $150 to $400 an hour and event coverage at $150 to
        $350 an hour.
      </>,
      <>
        <strong>Long-form and productions:</strong> Thumbtack cites a 30-minute 4K video with editing at $5,000 to
        $7,000.
      </>,
      <>
        <strong>Price capture and editing separately,</strong> then quote one total with the final length, music and
        revision rounds written down.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Drone videography pricing typically runs $150 to $400 an hour for aerial video, or about $400 to $450 for a short
        edited real estate clip, according to Drone U and Thumbtack. Weddings, brand films and long-form 4K projects climb
        into the thousands, because editing time, <BlogLink slug="royalty-free-music-real-estate-video">music licensing</BlogLink> and revision rounds grow faster than flight time.
      </p>
      <p>
        Most pricing guides are photo-first and treat video as an add-on. This one is about <BlogLink slug="fpv-real-estate-video">aerial video only</BlogLink>: published
        rates by job type, how to split a quote into capture and post-production, the rules and risks that change the
        price, and a worked example you can copy. For still photography rates, see the{" "}
        <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "rates-by-job",
      title: "How much does drone videography cost by job type?",
      tocLabel: "Rates by job type",
      body: () => (
        <>
          <p>
            Published rates come from two directions: consumer cost guides (what customers report paying) and operator
            guides (what pilots recommend charging). Here&apos;s what each says about aerial video.
          </p>
          <ComparisonTable
            caption="Published drone videography rates by job type"
            columns={["Job type", "Published price", "Source"]}
            rows={[
              ["Aerial photo and video, hourly", "$150 to $400 an hour, including editing and basic post", <Ext key="1" href={DRONE_U}>Drone U</Ext>],
              ["Real estate clip, 60 to 90 seconds", "$400 to $450 including editing", <Ext key="2" href={THUMBTACK_AERIAL}>Thumbtack (Flight 1 example)</Ext>],
              ["Real estate photo and video package", "$600 example", <Ext key="3" href={DRONE_U}>Drone U</Ext>],
              ["Aerial footage added to a wedding film", "From $200", <Ext key="4" href={THUMBTACK_AERIAL}>Thumbtack (Steady State example)</Ext>],
              ["Event coverage", "$150 to $350 an hour; half day with a short highlight edit, $500 example", <Ext key="5" href={DRONE_U}>Drone U</Ext>],
              ["Full-day event", "$800 a day example", <Ext key="6" href={DRONE_U}>Drone U</Ext>],
              ["Long-form 4K video, 30 minutes", "$5,000 to $7,000 including editing", <Ext key="7" href={THUMBTACK_AERIAL}>Thumbtack (Flight 1 example)</Ext>],
              ["Videographer, any kind (for context)", "$570 to $1,251 national average range", <Ext key="8" href={THUMBTACK_VIDEO}>Thumbtack</Ext>],
            ]}
            note="Thumbtack pages updated October 28, 2026; Drone U guide updated November 12, 2026; all checked December 16, 2026. Examples are single businesses or illustrative figures, not market averages."
          />
          <p>
            Two things stand out. First, a finished edit costs far more than raw flight time: a 90-second clip at $400 to
            $450 is several times Thumbtack&apos;s $125 average hourly rate for aerial photography. Second, the spread for
            productions is huge, which tells you scope (final length, number of locations, crew) matters more than any
            &quot;going rate.&quot;
          </p>
        </>
      ),
    },
    {
      id: "capture-vs-edit",
      title: "Should you charge for flying and editing separately?",
      tocLabel: "Capture vs editing",
      body: () => (
        <>
          <p>
            Yes, at least in your own math. Clients want one price, but aerial video has two cost centers that scale
            differently:
          </p>
          <ul>
            <li>
              <strong>Capture</strong> scales with locations, flights, battery swaps, waiting for light and travel. It&apos;s
              easy to estimate once you know the site.
            </li>
            <li>
              <strong>Post-production</strong> scales with final length, number of versions (16:9, vertical, a 15-second
              cut), color grading, music, titles and revision rounds. This is where jobs go over.
            </li>
          </ul>
          <p>
            Thumbtack&apos;s <Ext href={THUMBTACK_VIDEO}>videography guide</Ext> notes that some videographers bill one
            hourly rate for everything while others bill different rates for filming and editing; it gives examples of $50
            an hour flat and $95 an hour for on-site filming. Whichever you use, write the hours down per job so you know
            what a 60-second edit really costs you.
          </p>
          <CostBreakdown
            totalLabel="Example quote: 90-second edited listing video"
            items={[
              { label: "Capture: 1.5 hours on site", amount: 225, note: "Example rate $150 an hour" },
              { label: "Editing: 3 hours", amount: 300, note: "Example rate $100 an hour; color, music, titles" },
              { label: "Travel", amount: 40, note: "Example: priced from driving distance" },
              { label: "Licensed music track", amount: 25, note: "Example: per-project share of a license" },
              { label: "Vertical social cut", amount: 60, note: "Example add-on" },
            ]}
          />
          <p>
            The example lands at $650, above Thumbtack&apos;s $400 to $450 clip example because it includes travel, music
            and a vertical cut. Your numbers will differ; the point is that each line is visible, so you can explain the
            price and cut scope instead of your rate when a client pushes back. The{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            runs this cost-plus math with your own hours and overhead.
          </p>
        </>
      ),
    },
    {
      id: "what-raises-price",
      title: "What makes aerial video cost more?",
      tocLabel: "What raises the price",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Final length and versions.</strong> Each extra minute and each extra aspect ratio is more edit time.
            </li>
            <li>
              <strong>Low light.</strong> <BlogLink slug="part-107-night-flying-rules">Twilight and night video</BlogLink> need anti-collision lighting: under{" "}
              <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>, flying during civil twilight or at night requires lighting
              visible for at least 3 statute miles, and night flight requires the updated knowledge test or training.
              Planning and waiting for the light add time.
            </li>
            <li>
              <strong>People below.</strong> Weddings, festivals and sports <BlogLink slug="drone-operations-over-people">put people under the flight path</BlogLink>.{" "}
              <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> bars flying over people who aren&apos;t directly participating
              unless they&apos;re under cover or the operation meets one of the FAA&apos;s{" "}
              <Ext href={FAA_OOP}>operations over people</Ext> categories. Working around that takes planning, spotters or
              a different aircraft, and the price should reflect it.
            </li>
            <li>
              <strong>Airspace.</strong> Jobs near airports may need a LAANC authorization or a further coordination
              request filed days ahead; see <BlogLink slug="laanc-explained">LAANC explained</BlogLink>.
            </li>
            <li>
              <strong>Rush delivery.</strong> Same-day or next-morning edits push other work aside. Charge for it.
            </li>
            <li>
              <strong>Usage.</strong> A listing video and a paid ad campaign aren&apos;t the same license. Broader or
              exclusive use should cost more.
            </li>
          </ul>
          <Callout tone="note" title="Rules change">
            <p>
              FAA rules cited here are from the eCFR and FAA.gov as of December 16, 2026. Check the official pages before
              you plan a flight. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing-by-client",
      title: "How should you price drone video for each kind of client?",
      tocLabel: "Pricing by client",
      body: () => (
        <>
          <h3>Real estate listings</h3>
          <p>
            Agents want speed and a fixed price. Sell a short aerial clip or a combined ground and aerial video as a
            package add-on, with a set length (60 to 90 seconds), one round of changes and a <BlogLink slug="real-estate-reels-vertical-video">vertical cut for social</BlogLink>.
            Our guide to{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            covers full listing videos.
          </p>
          <h3>Weddings and events</h3>
          <p>
            Price by coverage time (half day or full day) plus the edit. If you&apos;re a sub to a wedding filmmaker, a
            flat aerial add-on (Thumbtack&apos;s example starts at $200) is simpler. See{" "}
            <BlogLink slug="wedding-drone-videography">wedding drone videography</BlogLink> for the planning side.
          </p>
          <h3>Commercial, brand and tourism</h3>
          <p>
            Quote per project with a creative brief, a shot list, locations, deliverables, usage and a revision limit.
            Productions with several locations or crew are where five-figure totals live. For aerial stills for the same
            clients, see{" "}
            <BlogLink slug="commercial-drone-photography-pricing">commercial drone photography pricing</BlogLink>.
          </p>
          <h3>Construction progress video</h3>
          <p>
            Sell a <BlogLink slug="construction-drone-photography">recurring visit</BlogLink> (monthly or biweekly) with the same flight path each time, so edits get faster. Drone
            U&apos;s guide shows a pilot raising a progress flight from $300 to $450 after counting site wait time.
          </p>
        </>
      ),
    },
    {
      id: "revisions",
      title: "How do you stop revision rounds from eating the margin?",
      tocLabel: "Revision rounds",
      body: () => (
        <>
          <p>
            Revisions are where aerial video profit leaks. A texted &quot;can we lose the part over the road?&quot; means
            finding the clip, guessing which part they meant, exporting again and repeating when you guessed wrong.
          </p>
          <Steps
            items={[
              {
                title: "Write the revision limit into the quote",
                body: <>For example: one round of changes included, extra rounds billed hourly. Clients rarely argue with a written limit.</>,
              },
              {
                title: "Collect all notes in one pass",
                body: <>Ask for every change at once, tied to a timestamp, instead of a trickle of texts.</>,
              },
              {
                title: "Version every export",
                body: <>Label cuts v1, v2, v3 so nobody reviews an old file.</>,
              },
              {
                title: "Get a clear approval before final delivery",
                body: <>Approval closes the round and is the point to send the balance due.</>,
              },
            ]}
          />
          <ProductCallout title="Quote aerial video jobs with travel priced in, then review cuts with time-stamped notes">
            <p>
              In ShootPortal, clients request a shoot from your website and see an instant estimate with travel priced
              from the real driving distance. Once they approve and pay the deposit, you upload each cut (videos up to 5
              GB per file); clients leave time-stamped comments, optionally pinned to a spot on the frame, and you reply
              and resolve them. Full-resolution downloads can stay locked until the project is paid and delivered. See
              the details on the{" "}
              <SiteLink href="/video-review-approval-software">video review and approval</SiteLink> page.
            </p>
          </ProductCallout>
          <Figure caption="A real ShootPortal screen from the demo business: video review with time-stamped comments, replies and Resolve buttons.">
            <AppScreen
              view="video-review"
              alt="ShootPortal video review screen with a property video, time-stamped client comments and Resolve buttons"
            />
          </Figure>
        </>
      ),
    },
    {
      id: "set-your-rate",
      title: "How do you set your own drone video rate?",
      tocLabel: "Set your rate",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Time three real jobs",
                body: <>Log capture, travel and editing hours separately. Most new pilots underestimate editing by half.</>,
              },
              {
                title: "Add your yearly overhead per job",
                body: <>Insurance, software, music licenses, gear replacement and your website, divided by jobs per year.</>,
              },
              {
                title: "Set an hourly target and a margin",
                body: <>Then compare the result with the published ranges above. If you&apos;re far below, raise it.</>,
              },
              {
                title: "Package the common jobs",
                body: <>Turn your three most frequent requests into fixed-price packages with length, versions and revisions spelled out.</>,
              },
            ]}
          />
          <KeyTakeaways
            items={[
              <>Published aerial video rates run $150 to $400 an hour; a short edited real estate clip is about $400 to $450.</>,
              <>Editing, music, versions and revisions drive the price more than flight time.</>,
              <>Twilight, people below, controlled airspace, rush and broad usage all justify a higher quote.</>,
              <>Write length, versions and the revision limit into every quote.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does a drone videographer charge per hour?",
      answerText:
        "Drone U puts aerial photography and videography at $150 to $400 an hour, including editing and basic post-processing, and event coverage at $150 to $350 an hour. Specialized work such as inspections and mapping is priced higher.",
      answer: (
        <p>
          <Ext href={DRONE_U}>Drone U</Ext> puts aerial photography and videography at $150 to $400 an hour, including
          editing and basic post-processing, and event coverage at $150 to $350 an hour. Specialized work such as
          inspections and mapping is priced higher.
        </p>
      ),
    },
    {
      question: "How much should I charge for a 1-minute drone video?",
      answerText:
        "Thumbtack's example for a 60 to 90 second edited aerial clip, the typical real estate length, is $400 to $450. Add travel, licensed music, extra versions and rush delivery as separate lines if they apply.",
      answer: (
        <p>
          <Ext href={THUMBTACK_AERIAL}>Thumbtack&apos;s</Ext> example for a 60 to 90 second edited aerial clip, the typical
          real estate length, is $400 to $450. Add travel, licensed music, extra versions and rush delivery as separate
          lines if they apply.
        </p>
      ),
    },
    {
      question: "Should drone video include raw footage?",
      answerText:
        "Only if you price it in. Raw footage takes storage and transfer time, and clients may use it in ways your license doesn't cover. Many pilots sell raw clips as an add-on with stated usage terms.",
      answer: (
        <p>
          Only if you price it in. Raw footage takes storage and transfer time, and clients may use it in ways your
          license doesn&apos;t cover. Many pilots sell raw clips as an add-on with stated usage terms. For moving big files,
          see <BlogLink slug="how-to-send-large-video-files-to-clients">how to send large video files to clients</BlogLink>.
        </p>
      ),
    },
    {
      question: "Do I need special permission to film weddings or events with a drone?",
      answerText:
        "You need a Part 107 certificate for any paid flight, and 14 CFR 107.39 limits flying over people who aren't directly participating unless they're under cover or the operation meets an FAA operations-over-people category. Check the FAA's operations over people page before you plan the shots. Not legal advice.",
      answer: (
        <p>
          You need a Part 107 certificate for any paid flight, and <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> limits
          flying over people who aren&apos;t directly participating unless they&apos;re under cover or the operation meets
          an FAA operations-over-people category. Check the FAA&apos;s <Ext href={FAA_OOP}>operations over people</Ext>{" "}
          page before you plan the shots. Not legal advice.
        </p>
      ),
    },
    {
      question: "Is drone video priced differently from drone photos?",
      answerText:
        "Usually yes. Capture time can be similar, but editing a finished video takes far longer than editing a set of stills, and video adds music licensing, versions and revision rounds. That's why a short edited aerial clip often costs more than an aerial photo package.",
      answer: (
        <p>
          Usually yes. Capture time can be similar, but editing a finished video takes far longer than editing a set of
          stills, and video adds music licensing, versions and revision rounds. That&apos;s why a short edited aerial clip
          often costs more than an aerial photo package.
        </p>
      ),
    },
  ],
  related: ["drone-photography-pricing-guide", "how-much-to-charge-for-real-estate-video", "commercial-drone-photography-pricing"],
  cta: {
    title: "Quote, review and deliver aerial video on one project.",
    body: "Instant estimates with travel from real driving distance, deposits on approval, time-stamped video review, and downloads that unlock when the job is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
