import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const ECFR_107_205 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.205";
const FAA_STRUCTURE_FAQ =
  "https://www.faa.gov/faq/if-i-operate-my-drone-within-400-ft-radius-or-400-ft-above-structure-do-i-still-need";
const FAA_REC = "https://www.faa.gov/uas/recreational_flyers";
const FAA_AIRSPACE_AUTH = "https://www.faa.gov/uas/commercial_operators/part_107_airspace_authorizations";

export const article: BlogArticle = {
  slug: "drone-altitude-limit-400-feet",
  title: "Drone altitude limit: the 400-foot rule and its exceptions",
  seoTitle: "Drone altitude limit: the 400-foot rule and exceptions",
  description:
    "The FAA drone altitude limit is 400 feet above ground level, or 400 feet above a structure you fly within 400 feet of. See every exception in one table.",
  excerpt:
    "The FAA caps small drones at 400 feet above ground level. Part 107 pilots get one built-in exception near tall structures, controlled airspace can cap them lower, and a waiver can lift the limit. Here is how each rule works, with the official sources.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-28",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone altitude limit",
  secondaryKeywords: [
    "how high can a drone fly legally",
    "faa drone height limit",
    "400 foot rule drones",
    "part 107 altitude limit",
    "drone 400 feet above structure",
    "recreational drone altitude limit",
    "drone max altitude faa",
  ],
  readingMinutes: 4,
  cover: {
    variant: "drone",
    tint: "indigo",
    label: "Quick Answer",
    alt: "Illustration of a drone flying above a map grid on an indigo background",
  },
  quickAnswer: {
    heading: "What is the drone altitude limit?",
    points: [
      <>
        <strong>400 feet above ground level (AGL)</strong> for both Part 107 and recreational flyers.
      </>,
      <>
        <strong>Part 107 structure exception:</strong> within a 400-foot radius of a structure, you may fly up to 400 feet
        above its highest point.
      </>,
      <>
        <strong>Controlled airspace can cap you lower:</strong> your LAANC or FAA authorization sets the ceiling there.
      </>,
      <>
        <strong>Higher than that</strong> needs a Part 107 waiver of section 107.51.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The FAA <strong>drone altitude limit</strong> is 400 feet above ground level for small drones, whether you fly
        under Part 107 or as a recreational flyer. Part 107 pilots may go higher only near a tall structure, up to 400
        feet above its top, or with an FAA waiver.
      </p>
      <p>
        That is the short version. The details matter on real jobs: a hillside listing, a condo tower, or a house three
        miles from a towered airport each change what &quot;400 feet&quot; means for you. This answer covers each case.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on the eCFR and FAA.gov as of December 2026. Check the official pages linked below before you fly. Not
          legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "rule",
      title: "What does the 400-foot rule actually say?",
      tocLabel: "The 400-foot rule",
      body: () => (
        <>
          <p>
            For <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> pilots the rule is <Ext href={ECFR_107_51}>14 CFR 107.51(b)</Ext>: the drone cannot be higher
            than 400 feet above ground level unless it is flown within a 400-foot radius of a structure and does not fly
            more than 400 feet above that structure&apos;s immediate uppermost limit. The same section caps groundspeed
            at 87 knots (100 mph) and requires 3 statute miles of visibility.
          </p>
          <p>
            For recreational flyers, the FAA&apos;s <Ext href={FAA_REC}>recreational flyer rules</Ext> say to fly at or
            below 400 feet in Class G (uncontrolled) airspace. Recreational flyers get no structure exception.
          </p>
          <p>
            &quot;Above ground level&quot; means the ground directly below the drone, not your takeoff point. Fly off a
            ridge or over a valley and your height above the ground changes even if the altitude readout in your app
            does not, because most apps show height above the takeoff point.
          </p>
        </>
      ),
    },
    {
      id: "exceptions",
      title: "When can a drone fly higher than 400 feet?",
      tocLabel: "Exceptions",
      body: () => (
        <>
          <ComparisonTable
            caption="Drone altitude limits by situation (FAA rules, December 2026)"
            columns={["Situation", "Ceiling", "Source"]}
            rows={[
              ["Part 107, open area, Class G", "400 ft AGL", "14 CFR 107.51(b)"],
              [
                "Part 107, within 400 ft of a structure",
                "400 ft above the structure's top",
                "14 CFR 107.51(b)(1)-(2)",
              ],
              [
                "Part 107, controlled airspace (B, C, D, surface E)",
                "The altitude on your authorization",
                "14 CFR 107.41, LAANC",
              ],
              ["Recreational, Class G", "400 ft AGL, no structure exception", "FAA recreational flyer rules"],
              ["Part 107 with a 107.51 waiver", "Whatever the waiver allows", "14 CFR 107.205(i)"],
            ]}
          />
          <p>
            <strong>Near structures.</strong> Shooting a 300-foot condo tower, a Part 107 pilot may fly up to 700 feet
            AGL while staying within 400 feet of the building. The FAA&apos;s{" "}
            <Ext href={FAA_STRUCTURE_FAQ}>structure FAQ</Ext> adds a catch: the allowance applies in Class G and Class E
            airspace, and you still need an authorization in Class D and other controlled airspace.
          </p>
          <p>
            <strong>Near airports.</strong> In controlled airspace, the{" "}
            <SiteLink href="/glossary#laanc">LAANC</SiteLink> grid may cap you at 100 or 200 feet, or zero. You can ask
            for more through further coordination or the FAA&apos;s{" "}
            <Ext href={FAA_AIRSPACE_AUTH}>airspace authorization</Ext> process. Our guides to{" "}
            <BlogLink slug="laanc-explained">how LAANC authorization works</BlogLink> and{" "}
            <BlogLink slug="drone-airspace-classes">drone airspace classes</BlogLink> cover both.
          </p>
          <p>
            <strong>With a waiver.</strong> Section 107.51 is on the list of rules the FAA can waive under{" "}
            <Ext href={ECFR_107_205}>14 CFR 107.205</Ext>. You apply through FAADroneZone with a safety case; see{" "}
            <BlogLink slug="part-107-waiver-how-to-apply">how to apply for a Part 107 waiver</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "real-estate",
      title: "How high do you need to fly for real estate?",
      tocLabel: "Real estate heights",
      body: () => (
        <>
          <p>
            Rarely anywhere near the drone altitude limit. Listing aerials sell the house, the lot and what is nearby, and
            the house gets small fast as you climb. Most sets lean on lower oblique angles of the home, plus one or two higher
            frames that show the location, such as the distance to a beach, park or downtown. Plan the
            height of each shot before you launch, and <BlogLink slug="b4ufly-app-guide">check the airspace first</BlogLink>. Our{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> go shot by
            shot.
          </p>
          <ProductCallout
            title="Quote aerial listing shoots with travel priced from real drive time"
            href="/signup"
            linkLabel="Try it on your next drone quote"
          >
            <p>
              ShootPortal gives agents an instant estimate from your own service prices, adds a travel fee from real
              driving miles, and delivers the finished aerials in your client portal, with downloads that can unlock once the invoice is paid in full. It does not check airspace or log
              flights, so keep using your <BlogLink slug="best-laanc-apps">LAANC app</BlogLink> for that.
            </p>
          </ProductCallout>
          <p>
            More on running the business side: <SiteLink href="/drone-business-management-software">drone business
            management software</SiteLink>, or test your rules knowledge with the free{" "}
            <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is the 400-foot limit measured from where I take off?",
      answerText:
        "No. It is measured above ground level, meaning the ground under the drone. Most drone apps show height above the takeoff point, so over a slope or valley the two numbers differ.",
      answer: (
        <p>
          No. It is measured above ground level, meaning the ground under the drone. Most drone apps show height above
          the takeoff point, so over a slope or valley the two numbers differ.
        </p>
      ),
    },
    {
      question: "Can recreational flyers use the structure exception?",
      answerText:
        "No. The structure exception is in Part 107. Recreational flyers must stay at or below 400 feet in Class G airspace, per the FAA's recreational flyer rules.",
      answer: (
        <p>
          No. The structure exception is in Part 107. Recreational flyers must stay at or below 400 feet in Class G
          airspace, per the FAA&apos;s recreational flyer rules.
        </p>
      ),
    },
    {
      question: "If I take off from a roof, can I climb 400 feet above it?",
      answerText:
        "Under Part 107, only while you stay within 400 feet horizontally of that building, and only in Class G or Class E airspace without other authorization. Elsewhere the 400 feet is measured from the ground.",
      answer: (
        <p>
          Under Part 107, only while you stay within 400 feet horizontally of that building, and only in Class G or Class
          E airspace without other authorization. Elsewhere the 400 feet is measured from the ground.
        </p>
      ),
    },
    {
      question: "Why does my drone let me fly higher than 400 feet?",
      answerText:
        "Many drones allow a higher maximum altitude in their app settings because the limit is a legal rule, not a hardware one. Set your app's height limit to 400 feet (120 m) or lower so the drone enforces the rule for you.",
      answer: (
        <p>
          Many drones allow a higher maximum altitude in their app settings because the limit is a legal rule, not a
          hardware one. Set your app&apos;s height limit to 400 feet (120 m) or lower so the drone enforces the rule for
          you.
        </p>
      ),
    },
    {
      question: "Does LAANC ever allow 400 feet near an airport?",
      answerText:
        "Yes, where the UAS Facility Map grid shows 400. Where the grid is lower, you can file a further coordination request for up to 400 feet, which takes longer to process.",
      answer: (
        <p>
          Yes, where the UAS Facility Map grid shows 400. Where the grid is lower, you can file a further coordination
          request for up to 400 feet, which takes longer to process.
        </p>
      ),
    },
  ],
  related: ["drone-airspace-classes", "laanc-explained", "part-107-waiver-how-to-apply"],
  cta: {
    title: "Run your drone jobs from quote to paid delivery",
    body: "Instant estimates from your own prices, travel priced from real driving miles, and a client portal where downloads unlock once the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
