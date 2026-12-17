import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  PickGrid,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const HOMMATI = "https://www.hommati.com/top-franchise-opportunity";
const SNAPHOUSS = "https://snaphouss.com/franchise";
const FTC_GUIDE = "https://www.ftc.gov/business-guidance/resources/consumers-guide-buying-franchise";
const THUMBTACK_PHOTO = "https://thumbtack.com/p/commercial-photography-prices";

export const article: BlogArticle = {
  slug: "real-estate-photography-franchise",
  title: "Real estate photography franchise vs going independent",
  seoTitle: "Real estate photography franchise vs going independent",
  description:
    "Hommati lists a total investment of about $39,872 to $74,223 on its franchise page. Compare franchise fees, royalties and support with starting on your own.",
  excerpt:
    "A real estate photography franchise sells you a brand, training and systems for an upfront fee plus ongoing fees. Going independent costs less to start but you build everything yourself. This guide compares published franchise costs, what the FTC says to check in the disclosure document, and who each path suits.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-29",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography franchise",
  secondaryKeywords: [
    "real estate photography franchise cost",
    "hommati franchise",
    "snaphouss franchise",
    "photography franchise opportunities",
    "real estate media franchise",
    "is a photography franchise worth it",
    "start a real estate photography business",
  ],
  readingMinutes: 7,
  cover: {
    variant: "versus",
    tint: "indigo",
    label: "Comparison",
    alt: "Illustration of two options side by side on an indigo background, representing franchise versus independent",
  },
  quickAnswer: {
    heading: "Should you buy a real estate photography franchise or go independent?",
    points: [
      <>
        <strong>A franchise costs tens of thousands up front.</strong> Hommati&apos;s franchise page lists total
        investments of about $39,872 to $74,223, depending on the option, plus a monthly technology fee.
      </>,
      <>
        <strong>You get a brand, training, a territory and systems,</strong> and you pay ongoing fees (typically
        royalties) for as long as the agreement runs.
      </>,
      <>
        <strong>Independent costs far less to start</strong> (camera, lenses, drone, insurance, software), but you build
        clients, pricing and processes yourself.
      </>,
      <>
        <strong>Read the Franchise Disclosure Document first.</strong> The FTC says you must get it at least 14 days
        before you sign or pay, and to talk to current and former franchisees.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>real estate photography franchise</strong> lets you open a business under an established brand, with
        its training, systems and territory, in exchange for an upfront franchise fee and ongoing fees. Going
        independent costs far less to start, but you build the brand, the client list and the systems yourself.
      </p>
      <p>
        Both paths can work. The right one depends on how much capital you have, how much you value a playbook, and
        whether you want to own every decision. This guide compares the published costs from franchise brands, the
        documents the FTC says to read before signing, what you actually need to start on your own, and a checklist to
        decide. I run my own independent media business, Swift Aerial Media, on the Gulf Coast of Alabama, so I&apos;ll
        say where that experience applies, but the numbers here come from the franchisors and the FTC.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-you-get",
      title: "What do you get from a real estate photography franchise?",
      tocLabel: "What a franchise includes",
      body: () => (
        <>
          <p>
            Franchisors sell a ready-made business model. Going by what two brands publish on their own franchise
            pages, the package usually includes:
          </p>
          <ul>
            <li>
              <strong>Training.</strong> Hommati lists 30 days of virtual pre-training, a one-week program at its
              headquarters, 30 days of start-up support and a 90-day fast-track program, and says training includes
              your FAA remote pilot license (<Ext href={HOMMATI}>Hommati franchise page</Ext>). SnapHouss lists virtual
              training, 30-day start-up support and a 90-day business training program (
              <Ext href={SNAPHOUSS}>SnapHouss franchise page</Ext>).
            </li>
            <li>
              <strong>A territory.</strong> Hommati describes &quot;one franchisee per 200K population&quot;; SnapHouss
              advertises large exclusive territories.
            </li>
            <li>
              <strong>A service menu and brand.</strong> Hommati lists 3D tours, aerial video and stills, photography,
              virtual staging, <BlogLink slug="how-to-make-floor-plans-real-estate">floor plans</BlogLink> and more.
            </li>
            <li>
              <strong>Systems and support:</strong> ordering, marketing and ongoing operations help, typically paid for
              through monthly fees.
            </li>
          </ul>
          <p>
            What you don&apos;t get is control over everything. Pricing, branding, services, suppliers and territory are
            governed by the franchise agreement.
          </p>
        </>
      ),
    },
    {
      id: "costs",
      title: "How much does a real estate photography franchise cost?",
      tocLabel: "Franchise costs",
      body: () => (
        <>
          <p>
            Only one of the brands we checked publishes numbers on its own site. Third-party franchise directories
            list figures too, but they disagree with each other and often come from older disclosure documents, so we
            left them out.
          </p>
          <ComparisonTable
            caption="Published franchise costs on the franchisors' own pages (checked Dec. 16, 2026)"
            columns={["", "Hommati", "SnapHouss"]}
            rows={[
              ["Franchise fee", "\"As low as $19,900\"; Option 1 fee $44,900", "Not published on its franchise page"],
              ["Total initial investment", "Option 1: $64,372 to $74,223; Option 2: $39,872 to $49,223", "Not published; page points to its FDD"],
              ["Monthly technology fee", "$195 (Option 1) or $495 (Option 2)", "Not published"],
              ["Royalty", "Not stated on the page; see the FDD", "Not stated on the page; see the FDD"],
              ["Territory", "One franchisee per 200K population", "\"Large exclusive territories\""],
            ]}
            note={
              <>
                Sources: <Ext href={HOMMATI}>Hommati franchise page</Ext>, <Ext href={SNAPHOUSS}>SnapHouss franchise
                page</Ext>. Figures change; the current Franchise Disclosure Document is the only reliable source.
              </>
            }
          />
          <p>
            To put an investment in perspective, divide it by what a typical job brings in. Thumbtack&apos;s consumer
            data list real estate photography at an average of $305 a job (
            <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, updated Oct. 28, 2026). At that price,
            the low end of Hommati&apos;s Option 1 investment ($64,372) equals about 211 jobs of gross revenue, before
            royalties, fees, gas, editing or your own pay. That is an illustration, not a forecast: your prices and
            costs will differ.
          </p>
        </>
      ),
    },
    {
      id: "fdd",
      title: "What should you check in the Franchise Disclosure Document?",
      tocLabel: "Reading the FDD",
      body: () => (
        <>
          <p>
            Under the FTC&apos;s Franchise Rule, a franchisor must give you its Franchise Disclosure Document (FDD) at
            least 14 days before you are asked to sign a contract or pay any money (
            <Ext href={FTC_GUIDE}>FTC, A Consumer&apos;s Guide to Buying a Franchise</Ext>). The FTC&apos;s guide
            points buyers to these parts:
          </p>
          <Steps
            items={[
              {
                title: "Items 3 and 4: litigation and bankruptcy",
                body: "Prior lawsuits and any bankruptcy history of the franchisor or its predecessors.",
              },
              {
                title: "Items 5 to 7: what it costs",
                body: "The initial fee (which may be non-refundable), other fees, and the estimated initial investment.",
              },
              {
                title: "Items 8 and 12: suppliers and territory",
                body: "Whether you must buy from approved suppliers, and whether the franchisor limits where and to whom you can sell.",
              },
              {
                title: "Item 19: financial performance",
                body: "Any sales or earnings claims the franchisor chooses to make. If there is no Item 19, ask why, and don't rely on verbal promises.",
              },
              {
                title: "Item 20: current and former franchisees",
                body: "Names and contact details. Call several, including ones who left. The FTC suggests talking to franchisees who have been in business just over a year.",
              },
            ]}
          />
          <Callout tone="warning" title="Royalties don't stop when revenue does">
            <p>
              The FTC notes that you typically must pay royalties for the right to use the franchisor&apos;s name even
              if you are losing money. Model your slow months with the fees included. Several states also have their
              own franchise registration or disclosure laws. This is general information, not legal or financial
              advice; have a franchise attorney review the FDD and agreement before you sign.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "comparison",
      title: "Franchise vs independent: how do they compare?",
      tocLabel: "Side-by-side comparison",
      body: () => (
        <>
          <ComparisonTable
            caption="Real estate photography franchise vs independent business"
            columns={["", "Franchise", "Independent"]}
            rows={[
              ["Upfront cost", "Franchise fee plus required equipment and setup", "Your gear, insurance, website and software"],
              ["Ongoing fees", "Royalties, technology and marketing fees per the FDD", "Software subscriptions and payment processing"],
              ["Brand", "Established name from day one", "You build it, with your own name and reviews"],
              ["Training", "Structured program", "Self-taught, courses, mentors"],
              ["Territory", "Defined by the agreement", "Anywhere you're willing to drive"],
              ["Pricing and services", "Set or guided by the franchisor", "Entirely yours"],
              ["Systems", "Provided", "You pick and pay for your own tools"],
              ["Leaving", "Governed by renewal, transfer and termination terms", "Close or sell when you choose"],
            ]}
          />
          <p>
            A third path is working as a contractor for a national platform before deciding; we compare those in{" "}
            <BlogLink slug="real-estate-photography-contractor-platforms">HomeJab and other contractor platforms</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "independent",
      title: "What do you need to start a real estate photography business on your own?",
      tocLabel: "Starting independent",
      body: (ctx) => (
        <>
          <p>
            The franchise package is really four things: skills, gear, a brand and systems. On your own you assemble
            them piece by piece:
          </p>
          <ul>
            <li>
              <strong>Gear:</strong> a camera, wide lens, tripod and flash, plus a drone if you fly. See the{" "}
              <BlogLink slug="real-estate-photography-equipment-list">real estate photography equipment list</BlogLink>.
            </li>
            <li>
              <strong>Licensing and protection:</strong> a Part 107 certificate for drone work, <BlogLink slug="photography-business-insurance">business insurance</BlogLink> and
              possibly an LLC. See <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
            </li>
            <li>
              <strong>A plan and prices:</strong> our free{" "}
              <SiteLink href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</SiteLink>{" "}
              and{" "}
              <BlogLink slug="real-estate-photography-business-plan-template">business plan template</BlogLink> help.
            </li>
            <li>
              <strong>Systems:</strong> a website that books shoots, scheduling, delivery, invoicing and payments. This
              is what franchises charge technology fees for.
            </li>
          </ul>
          <p>
            In my own business, the system that made the biggest difference was a free instant quote on my website:
            agents could see a price without calling, and that set me apart from photographers who made them ask. The
            other was delivery. Sending agents a <BlogLink slug="google-drive-alternative-for-photographers">Google Drive folder</BlogLink> looked unprofessional next to a branded gallery,
            which is part of why I started building ShootPortal.
          </p>
          <ProductCallout title="Get the systems a franchise sells, without the franchise fee">
            <p>
              ShootPortal gives an independent photographer a booking website with instant quotes, scheduling with
              real drive times, branded client galleries, proposals, invoices and card payments in one account, for{" "}
              {ctx.studioMonthly ? `${ctx.studioMonthly} a month` : "one monthly plan"} with 0% taken from your payments.
              It doesn&apos;t provide training, a brand name or leads the way a franchise does.
            </p>
          </ProductCallout>
          <p>
            For the full walkthrough, read{" "}
            <BlogLink slug="start-real-estate-media-company">how to start a real estate media company</BlogLink> or see{" "}
            <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "who-should-choose",
      title: "Who should buy a franchise, and who should go independent?",
      tocLabel: "Which path fits you",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "You have capital, little industry experience and want a playbook",
                pick: "Consider a franchise",
                why: "Training and a brand shorten the learning curve, if the FDD and franchisee calls hold up.",
              },
              {
                who: "You already shoot and have a few agent clients",
                pick: "Go independent",
                why: "You've done the hardest part; royalties would tax revenue you already earn.",
              },
              {
                who: "You want to test the work before investing",
                pick: "Contract for a platform or a local company first",
                why: "Learn the pace and the market, then decide with real numbers.",
              },
              {
                who: "You want full control of pricing and services",
                pick: "Go independent",
                why: "No franchisor approval for what you sell or what you charge.",
              },
            ]}
          />
          <p>
            Whichever you choose, start with realistic income expectations; our guide to{" "}
            <BlogLink slug="how-much-do-real-estate-photographers-make">what real estate photographers make</BlogLink>{" "}
            collects the sourced figures.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does a Hommati franchise cost?",
      answerText:
        "Hommati's franchise page (checked Dec. 16, 2026) lists a franchise fee as low as $19,900, with Option 1 at $44,900, total investments of $64,372 to $74,223 for Option 1 and $39,872 to $49,223 for Option 2, and a monthly technology fee of $195 or $495. Confirm current figures in its FDD.",
      answer: (
        <p>
          Hommati&apos;s franchise page (checked Dec. 16, 2026) lists a franchise fee as low as $19,900, with Option 1 at
          $44,900, total investments of $64,372 to $74,223 for Option 1 and $39,872 to $49,223 for Option 2, and a
          monthly technology fee of $195 or $495. Confirm current figures in its FDD.
        </p>
      ),
    },
    {
      question: "Do real estate photography franchises charge royalties?",
      answerText:
        "Most franchises charge ongoing royalties and other fees, disclosed in the FDD. Neither Hommati's nor SnapHouss's franchise page states a royalty rate, so read the FDD. The FTC notes royalties are usually owed even if you are losing money.",
      answer: (
        <p>
          Most franchises charge ongoing royalties and other fees, disclosed in the FDD. Neither Hommati&apos;s nor
          SnapHouss&apos;s franchise page states a royalty rate, so read the FDD. The FTC notes royalties are usually
          owed even if you are losing money.
        </p>
      ),
    },
    {
      question: "When do I get the Franchise Disclosure Document?",
      answerText:
        "Under the FTC's Franchise Rule, at least 14 days before you are asked to sign any contract or pay any money to the franchisor or an affiliate. You can ask for it earlier, once the franchisor is considering your application.",
      answer: (
        <p>
          Under the FTC&apos;s Franchise Rule, at least 14 days before you are asked to sign any contract or pay any money
          to the franchisor or an affiliate. You can ask for it earlier, once the franchisor is considering your
          application.
        </p>
      ),
    },
    {
      question: "Is a real estate photography franchise worth it?",
      answerText:
        "It can be if you have capital, lack experience and value a structured program, and if current and former franchisees confirm the numbers. If you already have skills and some clients, going independent usually keeps more of each job, since you avoid the franchise fee and royalties.",
      answer: (
        <p>
          It can be if you have capital, lack experience and value a structured program, and if current and former
          franchisees confirm the numbers. If you already have skills and some clients, going independent usually keeps
          more of each job, since you avoid the franchise fee and royalties.
        </p>
      ),
    },
    {
      question: "Do I need a Part 107 license with a franchise?",
      answerText:
        "Yes, if you fly drones for business, franchise or not. The FAA requires a remote pilot certificate for commercial drone work. Hommati says its training includes getting your FAA remote pilot license.",
      answer: (
        <p>
          Yes, if you fly drones for business, franchise or not. The FAA requires a remote pilot certificate for
          commercial drone work. Hommati says its training includes getting your FAA remote pilot license.
        </p>
      ),
    },
  ],
  related: ["start-real-estate-media-company", "how-to-start-real-estate-photography-business", "real-estate-photography-contractor-platforms"],
  cta: {
    title: "Run an independent real estate photography business with the systems franchises charge for.",
    body: "A booking website with instant quotes, drive-time scheduling, branded galleries, proposals and card payments in one account, with 0% taken from your payments.",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  },
};
