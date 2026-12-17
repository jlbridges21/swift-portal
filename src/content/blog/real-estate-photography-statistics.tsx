import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const NAR_2024_HIGHLIGHTS =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const NAR_2026_RELEASE =
  "https://www.nar.realtor/newsroom/first-time-home-buyer-share-inches-up-to-22-median-age-remains-at-record-high-of-40";
const NAR_STAGING_2025 = "https://www.nar.realtor/sites/default/files/2025-05/2025-profile-of-home-staging-05-06-2025.pdf";
const NAR_PHOTOS_2013 = "https://www.nar.realtor/news/styled-staged-sold/why-you-need-to-add-more-photos-to-your-listing-now";
const NAR_SPENDING = "https://www.nar.realtor/magazine/real-estate-news/technology/real-estate-pros-up-spending-on-photos-videos";
const REDFIN_2013 = "https://www.redfin.com/blog/professional-photos-2013";
const ZG_2024 =
  "https://zillow.mediaroom.com/2024-04-16-Showcase-listings-on-Zillow-are-more-than-just-cutting-edge-featured-homes-sell-faster-and-for-more-money";
const ZG_2025 =
  "https://zillow.mediaroom.com/2025-09-30-More-than-50-brokerages-adopt-Zillow-Showcase-as-go-to-tool-for-listing-marketing-innovation";
const FAA_NUMBERS = "https://www.faa.gov/node/54496";
const FAA_SURVEY =
  "https://www.faa.gov/data_research/aviation/aerospace_forecasts/Small-Unmanned-Aircraft-Systems-Survey-Report-2025.pdf";
const BLS = "https://www.bls.gov/ooh/media-and-communication/photographers.htm";
const THUMBTACK = "https://www.thumbtack.com/p/real-estate-photography-prices";

export const article: BlogArticle = {
  slug: "real-estate-photography-statistics",
  title: "Real estate photography statistics for 2027 (photos, video, drones, virtual tours)",
  seoTitle: "Real Estate Photography Statistics (2027): Sourced Data",
  description:
    "43% of buyers start their search by looking at listings online (NAR). See sourced real estate photography statistics on photos, video, drones and pricing.",
  excerpt:
    "A sourced collection of real estate photography statistics: how buyers search, what photos do to price and time on market, what agents value, video and virtual tours, drone registrations and Part 107 use in real estate, and what photographers earn and charge. Every number links to its source.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-02",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography statistics",
  secondaryKeywords: [
    "real estate photography stats",
    "real estate photo statistics 2027",
    "listing photos statistics",
    "real estate video statistics",
    "real estate drone statistics",
    "virtual tour statistics real estate",
    "home buyer online search statistics",
    "real estate photography industry statistics",
  ],
  readingMinutes: 8,
  cover: {
    variant: "ranking",
    tint: "amber",
    label: "Statistics",
    alt: "Illustration of ranked bar charts on an amber background",
  },
  quickAnswer: {
    heading: "Key real estate photography statistics",
    points: [
      <>
        <strong>43% of buyers</strong> said their first step was looking at properties online, and 51% found the home they
        bought online (NAR, 2024).
      </>,
      <>
        <strong>88% of sellers&apos; agents</strong> said listing photos were more or much more important to their clients
        (NAR, 2025).
      </>,
      <>
        <strong>About 3 weeks faster:</strong> homes around $400,000 with professional photos, in Redfin&apos;s study.
      </>,
      <>
        <strong>Real estate is the second most common industry</strong> for Part 107 drone operators in the FAA&apos;s
        2025 survey.
      </>,
      <>
        <strong>$185 to $343</strong> is the typical national range for a real estate photo shoot (Thumbtack, 2026).
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The most useful real estate photography statistics show that buyers judge homes online first and agents treat
        photos as the most important listing visual: 43% of buyers start by browsing listings online, and 88% of
        sellers&apos; agents say photos matter more or much more to their clients. The rest of this page collects sourced
        numbers on sale outcomes, video, virtual tours, drones and photographer pricing.
      </p>
      <p>
        Every figure links to the report it came from, with the year of the data. Where a number comes from a vendor with
        something to sell (Zillow, Redfin, a marketplace), we say so. If you&apos;re a photographer, these are the numbers
        worth having when an agent asks whether photos matter; if you&apos;re a journalist or agent, cite the original
        sources linked here.
      </p>
      <Callout tone="note" title="Checked December 16, 2026">
        <p>
          We include only figures we could read on the source itself. Several widely shared &quot;real estate photography
          statistics&quot; online trace back to no findable study, so they&apos;re left out.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "buyers-online",
      title: "How do home buyers use listing photos?",
      tocLabel: "Buyers and online search",
      body: () => (
        <>
          <ComparisonTable
            caption="Home buyer search statistics (NAR Profile of Home Buyers and Sellers)"
            columns={["Statistic", "Figure", "Source"]}
            rows={[
              ["Buyers whose first step was looking at properties online", "43%", "NAR 2024"],
              ["Buyers who found the home they bought online", "51%", "NAR 2024"],
              ["Homes a buyer typically viewed", "7, of which 2 were viewed online only", "NAR 2024"],
              ["Buyers who found photos very useful (website features)", "41%", "NAR 2024"],
              ["Found detailed property information very useful", "39%", "NAR 2024"],
              ["Found floor plans very useful", "31%", "NAR 2024"],
              ["Median length of home search", "10 weeks", "NAR 2024"],
              ["Typical seller's time on market", "3 weeks", "NAR 2024"],
              ["Buyers who used an agent", "90%", "NAR 2026"],
              ["Sellers who used an agent", "92%", "NAR 2026"],
            ]}
            note={
              <>
                Sources: <Ext href={NAR_2024_HIGHLIGHTS}>NAR 2024 Profile highlights</Ext> (purchases July 2023 to June
                2024) and <Ext href={NAR_2026_RELEASE}>NAR 2026 Profile release</Ext> (July 2025 to June 2026, 7,125
                responses).
              </>
            }
          />
          <p>
            The takeaway for photographers: two of the seven homes a typical buyer considered were judged entirely on the
            listing. Photos decide which homes get a visit. Since 90% of buyers and 92% of sellers use an agent, the agent is
            the person who decides whether those photos are professional.
          </p>
        </>
      ),
    },
    {
      id: "sale-outcomes",
      title: "Do professional photos change sale price or time on market?",
      tocLabel: "Price and time on market",
      body: () => (
        <>
          <ComparisonTable
            caption="Listing photo and sale outcome statistics"
            columns={["Statistic", "Figure", "Source"]}
            rows={[
              ["Homes around $400,000 with professional photos: sold faster", "About 3 weeks", "Redfin (2013 study)"],
              ["Same homes: closer to list price", "Over $10,000", "Redfin (2013 study)"],
              ["Homes $200,000 to $1 million: more relative to list price", "$3,400 to $11,200", "Redfin (2013 study)"],
              ["Homes over $1 million", "No clear price difference", "Redfin (2013 study)"],
              ["Sharpest 10% of photos: sold at or above list price", "44% of the time (vs 13% for average sharpness)", "Redfin (2013 study)"],
              ["Listings with at least one photo: price effect", "Up to 3.9% higher", "Benefield, Cain and Johnson, via NAR"],
              ["Estimated value of each added photo", "About $150 to $200", "Same study, via NAR"],
              ["More photos and time on market", "About 16.5 more days", "Same study, via NAR"],
            ]}
            note={
              <>
                Sources: <Ext href={REDFIN_2013}>Redfin</Ext> and <Ext href={NAR_PHOTOS_2013}>NAR (2013)</Ext>, which
                reports the academic study of about 4,000 homes.
              </>
            }
          />
          <p>
            These are the most cited numbers in the industry and also the oldest. They&apos;re correlational, and Redfin
            sells a listing service that includes professional photos. The full discussion of what they do and don&apos;t
            prove is in{" "}
            <BlogLink slug="do-professional-photos-sell-homes-faster">do professional photos sell homes faster</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "agents",
      title: "What do agents say about photos, video and virtual tours?",
      tocLabel: "What agents value",
      body: () => (
        <>
          <ComparisonTable
            caption="Share of agents rating each listing visual more or much more important to clients (NAR 2025 Profile of Home Staging)"
            columns={["Listing visual", "Sellers' agents", "Buyers' agents"]}
            rows={[
              ["Photos", "88%", "73%"],
              ["Videos", "47%", "48%"],
              ["Virtual tours", "41%", "43%"],
              ["Traditional physical staging", "43%", "57%"],
            ]}
            note={
              <>
                Source: <Ext href={NAR_STAGING_2025}>NAR 2025 Profile of Home Staging</Ext>. Sellers&apos; agents&apos;
                virtual tour share is the sum of the report&apos;s &quot;much more&quot; (23%) and &quot;more&quot; (18%)
                bars.
              </>
            }
          />
          <p>Other figures from the same NAR report:</p>
          <ul>
            <li>76% of sellers&apos; agents recommend professional photos to sellers before listing.</li>
            <li>The median spent on a <BlogLink slug="virtual-staging-for-real-estate-photographers">staging service</BlogLink> was $1,500, against $500 when the agent staged the home personally.</li>
            <li>30% of sellers&apos; agents said staging slightly decreased time on market.</li>
          </ul>
          <p>
            Photos win by a wide margin over video and tours. That doesn&apos;t make video and tours unimportant; it means
            they&apos;re upsells on top of photos, not substitutes.
          </p>
        </>
      ),
    },
    {
      id: "tours-floor-plans",
      title: "What do the numbers say about floor plans and 3D tours?",
      tocLabel: "Floor plans and 3D tours",
      body: () => (
        <>
          <p>
            Most public data on tours and floor plans comes from Zillow, which promotes its own products. With that caveat,
            from Zillow&apos;s <Ext href={ZG_2024}>April 2024 release</Ext>:
          </p>
          <ul>
            <li>79% of surveyed buyers were more likely to view a listing with an appealing floor plan.</li>
            <li>More than half regretted visiting homes they would have skipped if they had seen the floor plan first.</li>
            <li>
              Showcase listings (large photos, interactive floor plan, <BlogLink slug="how-to-make-virtual-tour">3D tour</BlogLink>) were 20% more likely to get an accepted offer
              within 14 days, and sold for 2% more, per Zillow&apos;s own data.
            </li>
          </ul>
          <p>
            Zillow&apos;s <Ext href={ZG_2025}>September 2025 release</Ext> adds that Showcase listings get 79% more page
            views, 76% more saves and 91% more shares than similar nearby listings. Zillow doesn&apos;t publish sample sizes
            for these figures. More on the program is in{" "}
            <BlogLink slug="zillow-showcase-for-photographers">Zillow Showcase for photographers</BlogLink>, and on the
            production side in <BlogLink slug="how-to-make-floor-plans-real-estate">how to make floor plans</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "drones",
      title: "How many drone pilots work in real estate?",
      tocLabel: "Drone statistics",
      body: () => (
        <>
          <ComparisonTable
            caption="FAA drone statistics"
            columns={["Statistic", "Figure", "Source"]}
            rows={[
              ["Total drones registered", "837,513", "FAA, as of November 2025"],
              ["Commercial drone registrations", "453,635", "FAA, as of November 2025"],
              ["Certificated remote pilots", "481,760", "FAA, as of November 2025"],
              ["Estimated drone flights in 2025 (Part 107 and recreational registrants)", "57.8 million", "FAA sUAS Survey Report 2025"],
              ["Core Part 107 respondents active in real estate", "2,773 (second only to construction, 2,930)", "FAA sUAS Survey Report 2025"],
            ]}
            note={
              <>
                Sources: FAA <Ext href={FAA_NUMBERS}>Drones by the Numbers</Ext> and the{" "}
                <Ext href={FAA_SURVEY}>Small Unmanned Aircraft Systems Survey Report 2025</Ext>.
              </>
            }
          />
          <p>
            The FAA&apos;s survey says construction and real estate remained the two most common industries for core Part 107
            operators, consistent with its 2024 findings. In other words, real estate is one of the main reasons people get a
            <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink>, which also means competition for aerial listing work is real. Pricing that work is covered
            in <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "photographers",
      title: "What do real estate photographers charge and earn?",
      tocLabel: "Pricing and pay",
      body: () => (
        <>
          <ComparisonTable
            caption="Photographer pay and real estate photo pricing statistics"
            columns={["Statistic", "Figure", "Source"]}
            rows={[
              ["Typical national cost of a real estate photo shoot", "$185 to $343", "Thumbtack, updated October 2026"],
              ["Low and high end of Thumbtack's range", "$122 and $553", "Thumbtack"],
              ["Average real estate photography order (HomeJab, 43,000+ orders, 2017 to 2021)", "About $229", "Reported by NAR, 2022"],
              ["Average order in the West, highest region", "$279", "Reported by NAR, 2022"],
              ["Median pay, all photographers (U.S.)", "$44,660 a year (2025)", "BLS"],
              ["Photographer jobs (U.S.)", "145,000 (2025)", "BLS"],
              ["Projected job change, 2025 to 2035", "-1%", "BLS"],
              ["Photographers who are self-employed", "67%", "BLS"],
            ]}
            note={
              <>
                Sources: <Ext href={THUMBTACK}>Thumbtack</Ext>, <Ext href={NAR_SPENDING}>NAR (2022)</Ext>,{" "}
                <Ext href={BLS}>BLS Occupational Outlook Handbook</Ext>. BLS covers all photographers, not real estate
                only.
              </>
            }
          />
          <p>
            Two-thirds of photographers work for themselves, so most real estate photographers are <BlogLink slug="how-to-start-real-estate-photography-business">running a small business</BlogLink>
            as much as a camera. The guide on{" "}
            <BlogLink slug="how-much-do-real-estate-photographers-make">how much real estate photographers make</BlogLink>{" "}
            breaks the earnings side down, and the{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            turns your costs into a shoot price.
          </p>
          <ProductCallout title="Run the business side of those numbers" href="/how-it-works">
            <p>
              ShootPortal gives agents a booking form with an instant estimate, schedules shoots around real drive time,
              and delivers photos, video and tour links in a branded gallery with MLS-size downloads and online payment.
            </p>
          </ProductCallout>
          <p>
            See the full workflow on the{" "}
            <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page.
          </p>
        </>
      ),
    },
    {
      id: "citing",
      title: "How should you cite these statistics?",
      tocLabel: "How to cite",
      body: () => (
        <>
          <p>
            Cite the original report, not this page or a social post, and include the year of the data. A good format is
            &quot;43% of buyers started by looking at properties online (NAR, 2024 Profile of Home Buyers and Sellers).&quot;
            Be careful with three things:
          </p>
          <ul>
            <li>
              <strong>Survey year vs publication year.</strong> NAR&apos;s profiles cover purchases from the year before
              they&apos;re published.
            </li>
            <li>
              <strong>Who was surveyed.</strong> &quot;88% of sellers&apos; agents&quot; is not &quot;88% of buyers.&quot;
            </li>
            <li>
              <strong>Vendor data.</strong> Label Zillow and Redfin numbers as the company&apos;s own analysis.
            </li>
          </ul>
          <KeyTakeaways
            items={[
              <>Buyers judge listings online first: 43% start there and 51% find their home there (NAR 2024).</>,
              <>Agents rate photos far above video and tours: 88% of sellers&apos; agents (NAR 2025).</>,
              <>The best-known sale-outcome data (Redfin, 2013) is old; quote it with its date.</>,
              <>Real estate is the second most common industry for Part 107 operators (FAA 2025 survey).</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What percentage of buyers look at listing photos online?",
      answerText:
        "NAR's 2024 Profile of Home Buyers and Sellers found 43% of buyers started their search by looking at properties online and 51% found the home they bought online. Among website features, 41% of buyers rated photos very useful, the highest of any feature listed.",
      answer: (
        <p>
          NAR&apos;s <Ext href={NAR_2024_HIGHLIGHTS}>2024 Profile of Home Buyers and Sellers</Ext> found 43% of buyers
          started their search by looking at properties online and 51% found the home they bought online. Among website
          features, 41% of buyers rated photos very useful, the highest of any feature listed.
        </p>
      ),
    },
    {
      question: "Do homes with professional photos sell for more?",
      answerText:
        "Redfin's 2013 study found homes listed between $200,000 and $1 million with professional photos sold for $3,400 to $11,200 more relative to list price, with no clear difference above $1 million. The data is old and correlational.",
      answer: (
        <p>
          <Ext href={REDFIN_2013}>Redfin&apos;s 2013 study</Ext> found homes listed between $200,000 and $1 million with
          professional photos sold for $3,400 to $11,200 more relative to list price, with no clear difference above $1
          million. The data is old and correlational.
        </p>
      ),
    },
    {
      question: "How many drone pilots are certified in the U.S.?",
      answerText:
        "The FAA listed 481,760 certificated remote pilots and 837,513 registered drones as of November 2025, on its Drones by the Numbers page.",
      answer: (
        <p>
          The FAA listed 481,760 certificated remote pilots and 837,513 registered drones as of November 2025, on its{" "}
          <Ext href={FAA_NUMBERS}>Drones by the Numbers</Ext> page.
        </p>
      ),
    },
    {
      question: "How much does real estate photography cost on average?",
      answerText:
        "Thumbtack puts the typical national range at about $185 to $343 per shoot (updated October 2026). An older HomeJab analysis of more than 43,000 orders, reported by NAR in 2022, found an average of about $229 per order.",
      answer: (
        <p>
          Thumbtack puts the typical national range at about $185 to $343 per shoot (
          <Ext href={THUMBTACK}>updated October 2026</Ext>). An older HomeJab analysis of more than 43,000 orders, reported
          by NAR in 2022, found an average of about $229 per order.
        </p>
      ),
    },
    {
      question: "Do agents think video matters as much as photos?",
      answerText:
        "No. In NAR's 2025 Profile of Home Staging, 88% of sellers' agents rated photos more or much more important to their clients, against 47% for videos and 41% for virtual tours.",
      answer: (
        <p>
          No. In NAR&apos;s <Ext href={NAR_STAGING_2025}>2025 Profile of Home Staging</Ext>, 88% of sellers&apos; agents
          rated photos more or much more important to their clients, against 47% for videos and 41% for virtual tours.
        </p>
      ),
    },
  ],
  related: ["do-professional-photos-sell-homes-faster", "how-many-photos-for-real-estate-listing", "how-much-do-real-estate-photographers-make"],
  cta: {
    title: "Put the numbers to work on your next listing.",
    body: "Agents book online and see an instant estimate, you schedule around real drive time, and the photos, video and tour link arrive in a branded gallery with MLS-size downloads.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
