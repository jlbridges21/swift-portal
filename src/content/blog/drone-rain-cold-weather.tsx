import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const DJI_MINI4_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/DJI_Mini_4_Pro_User_Manual_EN.pdf";
const DJI_MINI4 = "https://www.dji.com/mini-4-pro/specs";
const DJI_M400 = "https://enterprise.dji.com/matrice-400/specs";
const SKYDIO_X10 = "https://www.skydio.com/x10/technical-specs";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const DJI_AFTER_SALES = "https://us.store.dji.com/pages/after-sales-policy";
const DJI_CARE =
  "https://support.dji.com/help/content?customId=en-us03400006861&spaceId=34&re=US&lang=en&documentType=artical&paperDocType=paper";

export const article: BlogArticle = {
  slug: "drone-rain-cold-weather",
  title: "Can you fly a drone in the rain? Rain, cold and heat limits explained",
  seoTitle: "Can you fly a drone in the rain? Rain, cold and heat limits",
  description:
    "Most consumer drones can't fly in rain: DJI tells Mini 4 Pro pilots not to fly in rain, snow or fog. See the cold and heat limits and what voids coverage.",
  excerpt:
    "Most camera drones have no water rating, and DJI's own manual says not to fly them in rain, snow or fog. Here is what an IP rating changes, the official cold and heat limits, how batteries behave in each, and what happens to your warranty after water damage.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-05",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "can you fly a drone in the rain",
  secondaryKeywords: [
    "flying a drone in the rain",
    "can you fly a drone in the cold",
    "drone operating temperature",
    "waterproof drone",
    "drone ip rating",
    "flying a drone in snow",
    "drone water damage warranty",
  ],
  readingMinutes: 4,
  cover: {
    variant: "checklist",
    tint: "rose",
    label: "Quick Answer",
    alt: "Illustration of a checklist on a rose background",
  },
  quickAnswer: {
    heading: "Can you fly a drone in the rain?",
    points: [
      <>
        <strong>Most consumer drones: no.</strong> They have no water rating, and DJI&apos;s manual says not to fly in
        rain, snow or fog.
      </>,
      <>
        <strong>IP55 enterprise drones</strong> such as the DJI Matrice 400 and Skydio X10 are built to handle rain.
      </>,
      <>
        <strong>Cold:</strong> a DJI Mini 4 Pro is rated down to -10 °C (14 °F), with much less battery below 5 °C (41
        °F).
      </>,
      <>
        <strong>Heat:</strong> the same drone tops out at 40 °C (104 °F).
      </>,
      <>
        <strong>Water damage</strong> falls outside DJI&apos;s standard replacement policy; a care plan is the usual
        cover.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Can you fly a drone in the rain?</strong> Not most camera drones: they have no water protection, and DJI
        tells Mini 4 Pro pilots not to fly in rain, snow or fog. Only drones with an ingress protection (IP) rating, such
        as IP55 enterprise models, are built for wet weather.
      </p>
      <p>
        Cold and heat have their own limits, mostly set by the battery. This answer gives the official numbers, a table
        by condition, and what water damage does to your coverage.
      </p>
    </>
  ),
  sections: [
    {
      id: "rain",
      title: "What happens if you fly a drone in the rain?",
      tocLabel: "Rain",
      body: () => (
        <>
          <p>
            Water gets into motors, vents and circuit boards, and wet lenses and vision sensors stop obstacle avoidance
            working properly. DJI&apos;s <Ext href={DJI_MINI4_MANUAL}>Mini 4 Pro user manual</Ext> says not to operate in
            severe weather including rain, snow and fog, and not to fly when visibility is under 100 m. The{" "}
            <Ext href={DJI_MINI4}>spec page</Ext> lists no IP rating at all.
          </p>
          <p>
            Rated drones are different. DJI lists the <Ext href={DJI_M400}>Matrice 400</Ext> at IP55 and notes the rating
            is not permanent and can drop with wear. Skydio lists the <Ext href={SKYDIO_X10}>X10</Ext> at IP55 too. Rain
            also brings low cloud and poor visibility, and <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> still requires 3 statute miles of visibility and
            clearance of 500 feet below clouds under <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>. Low visibility also
            makes it hard to keep <SiteLink href="/glossary#vlos">visual line of sight</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "limits",
      title: "What are the rain, cold and heat limits by drone?",
      tocLabel: "Limits table",
      body: () => (
        <>
          <ComparisonTable
            caption="Weather limits from official spec pages (checked December 2026)"
            columns={["Condition", "DJI Mini 4 Pro", "DJI Matrice 400", "Skydio X10"]}
            rows={[
              ["Rain", "No rating; manual says don't fly", "IP55", "IP55"],
              ["Lowest temperature", "-10 °C (14 °F)", "-20 °C (-4 °F)", "-20 °C (-4 °F)"],
              ["Highest temperature", "40 °C (104 °F)", "50 °C (122 °F)", "45 °C (113 °F)"],
            ]}
          />
          <p>
            Most <BlogLink slug="best-drone-for-real-estate-photography">real estate pilots fly something</BlogLink> closer to the first column. If you need a drone that works in light
            rain, you are shopping in the enterprise tier.
          </p>
        </>
      ),
    },
    {
      id: "cold-heat",
      title: "Can you fly a drone in the cold or the heat?",
      tocLabel: "Cold and heat",
      body: () => (
        <>
          <p>
            <strong>Cold.</strong> The battery is the weak point. DJI&apos;s manual says capacity is significantly reduced
            from -10 °C to 5 °C, the battery cannot be used below -10 °C, and it should be kept above 20 °C (68 °F) for best
            performance. Cold also cuts the drone&apos;s wind resistance, so a breezy winter day is riskier than the
            forecast suggests; see <BlogLink slug="drone-wind-limits">drone wind limits by class</BlogLink>. Keep spare
            batteries warm in the car, fully charge them, and let the drone warm the battery before takeoff.
          </p>
          <p>
            <strong>Heat.</strong> Stay under the rated maximum, keep the drone out of direct sun between flights, and
            let batteries cool before charging: DJI says not to charge right after a flight, and charging stops
            when the battery is outside 5 °C to 40 °C. Our <BlogLink slug="drone-battery-care">drone battery care guide</BlogLink> covers
            storage and charging.
          </p>
        </>
      ),
    },
    {
      id: "warranty",
      title: "Does water damage void a drone warranty?",
      tocLabel: "Warranty",
      body: () => (
        <>
          <p>
            For DJI, standard coverage won&apos;t help. Its <Ext href={DJI_AFTER_SALES}>after-sales policy</Ext> excludes
            exposure to moisture and entry of water from refunds and replacements. DJI Care Refresh is the exception: DJI
            lists water damage among the <Ext href={DJI_CARE}>covered scenarios</Ext> for camera drones, using one of
            the plan&apos;s replacements. Read the current terms, and see{" "}
            <BlogLink slug="dji-care-refresh-worth-it">whether DJI Care Refresh is worth it</BlogLink>.
          </p>
          <Callout tone="note" title="Not legal or insurance advice">
            <p>
              Warranty and care plan terms change and vary by product and country. Check the manufacturer&apos;s current
              terms and your drone insurance policy.
            </p>
          </Callout>
          <ProductCallout
            title="Move a rained-out shoot without the phone tag"
            href="/signup"
            linkLabel="Try it on your next weather delay"
          >
            <p>
              ShootPortal doesn&apos;t read the forecast, so <BlogLink slug="real-estate-photography-bad-weather">the weather call</BlogLink> is yours. Once you make it, move the shoot
              on the Shoot Calendar, email the client the new time, and the change pushes to your connected Google
              Calendar. See <SiteLink href="/photography-booking-software">booking software for photographers</SiteLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can you fly a DJI Mini in light rain?",
      answerText:
        "DJI says not to. The Mini 4 Pro has no IP rating, and its manual says not to operate in rain, snow or fog. Even a drizzle can reach the motors and electronics.",
      answer: (
        <p>
          DJI says not to. The Mini 4 Pro has no IP rating, and its manual says not to operate in rain, snow or fog. Even
          a drizzle can reach the motors and electronics.
        </p>
      ),
    },
    {
      question: "What does IP55 mean on a drone?",
      answerText:
        "IP ratings come from the IEC 60529 standard. The first digit covers dust and the second covers water; a 5 for water means protection against water jets. DJI notes the rating can decrease with wear, so it is not a promise the drone survives any storm.",
      answer: (
        <p>
          IP ratings come from the IEC 60529 standard. The first digit covers dust and the second covers water; a 5 for
          water means protection against water jets. DJI notes the rating can decrease with wear, so it is not a promise
          the drone survives any storm.
        </p>
      ),
    },
    {
      question: "What should I do if my drone gets wet?",
      answerText:
        "Land and power it off right away, remove the battery, and let it dry fully before powering it on again. Contact the manufacturer for an inspection if water got inside, and see our guide on what to do after a drone crash or flyaway.",
      answer: (
        <p>
          Land and power it off right away, remove the battery, and let it dry fully before powering it on again. Contact
          the manufacturer for an inspection if water got inside, and see our guide on{" "}
          <BlogLink slug="drone-crash-flyaway-what-to-do">what to do after a drone crash or flyaway</BlogLink>.
        </p>
      ),
    },
    {
      question: "Can you fly a drone in snow?",
      answerText:
        "Not a consumer DJI drone: the Mini 4 Pro manual lists snow alongside rain and fog as conditions not to fly in. Snow also confuses downward vision sensors and precision landing.",
      answer: (
        <p>
          Not a consumer DJI drone: the Mini 4 Pro manual lists snow alongside rain and fog as conditions not to fly in.
          Snow also confuses downward vision sensors and precision landing.
        </p>
      ),
    },
  ],
  related: ["drone-wind-limits", "drone-battery-care", "dji-care-refresh-worth-it"],
  cta: {
    title: "Keep rain delays organized",
    body: "One calendar for every shoot, emails to clients when a time moves, and delivery in a client portal once the weather clears.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
