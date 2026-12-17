import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const NPS_ARTICLE = "https://www.nps.gov/articles/uncrewed-aircraft-in-the-national-parks.htm";
const NPS_UAS = "https://www.nps.gov/subjects/sound/uas.htm";
const FWS_FAQ = "https://www.fws.gov/faq/may-i-fly-drone-national-wildlife-refuge";
const USFS_TIPS = "https://www.fs.usda.gov/visit/know-before-you-go/recreational-drone-tips";
const CA_PARKS = "https://parks.ca.gov/?page_id=29229";
const PA_PARKS =
  "https://www.pa.gov/agencies/dcnr/recreation/where-to-go/state-parks/rules-and-regulations/unmanned-aerial-systems-and-drones.html";

export const article: BlogArticle = {
  slug: "fly-drone-national-parks",
  title: "Can you fly a drone in national parks, state parks and beaches?",
  seoTitle: "Can you fly a drone in national parks? Parks and beaches",
  description:
    "No: the National Park Service bans launching, landing or operating drones in its parks without a permit. See the rules for state parks, forests and beaches.",
  excerpt:
    "National parks ban drones unless you hold a permit, wildlife refuges ban takeoff and landing, national forests allow them outside wilderness, and state parks and beaches each set their own rules. Here is who controls what, with the official sources.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-03",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "can you fly a drone in national parks",
  secondaryKeywords: [
    "drones in national parks",
    "can you fly a drone in state parks",
    "can you fly a drone on the beach",
    "national park drone permit",
    "drone national forest rules",
    "drone wildlife refuge",
    "nps drone ban",
  ],
  readingMinutes: 4,
  cover: {
    variant: "checklist",
    tint: "emerald",
    label: "Quick Answer",
    alt: "Illustration of a checklist on an emerald background",
  },
  quickAnswer: {
    heading: "Can you fly a drone in national parks?",
    points: [
      <>
        <strong>National parks: no,</strong> unless the park grants a permit. Launching, landing or operating a drone
        on NPS land and water is banned.
      </>,
      <>
        <strong>Wildlife refuges: no</strong> takeoff or landing on refuge land.
      </>,
      <>
        <strong>National forests: usually yes,</strong> except in designated wilderness.
      </>,
      <>
        <strong>State parks and beaches:</strong> each state, park or city sets its own rule. Check before you go.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Can you fly a drone in national parks?</strong> No, not without permission: the National Park Service
        prohibits launching, landing or operating drones on the land and water it manages. State parks, national
        forests and beaches are different, and each answers to a different landowner.
      </p>
      <p>
        The key idea: the FAA controls the airspace, but whoever owns the ground decides whether you can take off and
        land there. That is why one beach allows drones and the next one does not.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on NPS.gov, FWS.gov, FS.usda.gov and state park sites as of December 2026. Park rules change and
          individual units add their own, so check the official page for the exact place you plan to fly. Not legal
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "national-parks",
      title: "Why are drones banned in national parks?",
      tocLabel: "National parks",
      body: () => (
        <>
          <p>
            A 2014 NPS policy memorandum (14-05) directed superintendents to use their authority under 36 CFR 1.5 to
            prohibit launching, landing or operating drones. The NPS says in its{" "}
            <Ext href={NPS_ARTICLE}>uncrewed aircraft article</Ext> that the memo is still in force with a few
            exceptions, and that a violation is a misdemeanor with a maximum penalty of six months in jail and a $5,000
            fine.
          </p>
          <p>
            The ban covers national seashores, lakeshores, monuments and historic sites too, because they are NPS units.
            Exceptions exist: the NPS <Ext href={NPS_UAS}>UAS page</Ext> lists research permits, agreements and special
            use permits. Ask the park itself, and expect most commercial filming requests to be refused or to take time.
          </p>
          <p>
            NPS jurisdiction ends at the park boundary. Flying from outside the park follows normal FAA rules, but still
            check for a <SiteLink href="/glossary#tfr">TFR</SiteLink> and avoid disturbing wildlife or visitors.
          </p>
        </>
      ),
    },
    {
      id: "by-land-type",
      title: "Where can you fly? Rules by type of land",
      tocLabel: "Rules by land type",
      body: () => (
        <>
          <ComparisonTable
            caption="Drone rules by landowner (verified December 2026)"
            columns={["Land", "Drones allowed?", "Official source"]}
            rows={[
              ["National parks, seashores, monuments", "No, unless the park permits it", <Ext key="n" href={NPS_ARTICLE}>NPS</Ext>],
              ["National wildlife refuges", "No takeoff or landing", <Ext key="f" href={FWS_FAQ}>FWS FAQ</Ext>],
              [
                "National forests",
                "Yes, but not from, in or over wilderness areas",
                <Ext key="u" href={USFS_TIPS}>Forest Service</Ext>,
              ],
              [
                "California state parks and beaches",
                "Yes, unless a posted order bans them; not in wilderness or preserves",
                <Ext key="c" href={CA_PARKS}>CA State Parks</Ext>,
              ],
              [
                "Pennsylvania state parks",
                "Only at designated sites in six parks",
                <Ext key="p" href={PA_PARKS}>PA DCNR</Ext>,
              ],
            ]}
          />
          <p>
            The two state rows show the range: California allows drones by default, Pennsylvania only at a handful of
            flying sites. Other states fall in between, so look up the park agency in your state. Our guide to{" "}
            <BlogLink slug="drone-laws-by-state">drone laws by state</BlogLink> collects the state rules we could verify.
          </p>
        </>
      ),
    },
    {
      id: "beaches",
      title: "Can you fly a drone on the beach?",
      tocLabel: "Beaches",
      body: () => (
        <>
          <p>
            It depends who manages that stretch of sand. A national seashore is an NPS unit, so drones are out. A state
            beach follows the state park rules. A city or county beach follows local ordinances, which in some beach towns
            limit takeoff and landing on public sand. Private property owners can let you launch from their own
            land, but that never overrides FAA rules; see{" "}
            <BlogLink slug="fly-drone-over-private-property">flying a drone over private property</BlogLink>.
          </p>
          <p>
            I shoot <BlogLink slug="real-estate-drone-photography-tips">beach and condo listings</BlogLink> on the Alabama Gulf Coast, and the practical answer there is the same as
            anywhere: check the city code, check the airspace in a{" "}
            <BlogLink slug="b4ufly-app-guide">B4UFLY-style app</BlogLink>, and launch from the client&apos;s property
            when you can.
          </p>
          <ProductCallout
            title="Price beach and park-adjacent shoots before you drive out"
            href="/signup"
            linkLabel="Quote your next aerial job"
          >
            <p>
              ShootPortal builds an instant estimate from your own service prices and adds a travel fee from real
              driving miles, so <BlogLink slug="real-estate-drone-photography-pricing">remote listings are priced right</BlogLink>. It does not check airspace or park rules: that part
              stays with you.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> for
            the rest of the workflow, and <BlogLink slug="drone-airspace-classes">drone airspace classes</BlogLink> for
            the FAA side.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I get a permit to fly a drone in a national park?",
      answerText:
        "Sometimes. The NPS lists research permits, agreements and special use permits as exceptions. Contact the specific park, since the superintendent decides and many parks refuse recreational use.",
      answer: (
        <p>
          Sometimes. The NPS lists research permits, agreements and special use permits as exceptions. Contact the
          specific park, since the superintendent decides and many parks refuse recreational use.
        </p>
      ),
    },
    {
      question: "Does a Part 107 certificate let me fly in national parks?",
      answerText:
        "No. Part 107 is an FAA certificate for the airspace. The NPS ban is about launching, landing and operating on park land and water, and it applies to commercial pilots too.",
      answer: (
        <p>
          No. <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> is an FAA certificate for the airspace. The NPS ban is about launching, landing and operating on
          park land and water, and it applies to commercial pilots too.
        </p>
      ),
    },
    {
      question: "Can I fly over a national park from outside its boundary?",
      answerText:
        "NPS jurisdiction ends at the park boundary, so the ban covers park land and water. FAA rules, TFRs and wildlife-disturbance rules still apply, and some parks sit under restricted airspace, so check before you fly.",
      answer: (
        <p>
          NPS jurisdiction ends at the park boundary, so the ban covers park land and water. FAA rules, TFRs and
          wildlife-disturbance rules still apply, and some parks sit under restricted airspace, so check before you fly.
        </p>
      ),
    },
    {
      question: "Can I fly a drone in a national forest?",
      answerText:
        "Yes for recreation in most areas, but not from, in or over designated wilderness, and never in a wildfire TFR. Commercial use may need a Forest Service permit, so ask the local forest office.",
      answer: (
        <p>
          Yes for recreation in most areas, but not from, in or over designated wilderness, and never in a wildfire TFR.
          Commercial use may need a Forest Service permit, so ask the local forest office.
        </p>
      ),
    },
  ],
  related: ["drone-laws-by-state", "fly-drone-over-private-property", "drone-airspace-classes"],
  cta: {
    title: "Book and deliver aerial jobs without the back-and-forth",
    body: "Instant estimates from your own prices, travel fees from real driving miles, and a client portal for delivery and payment.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
