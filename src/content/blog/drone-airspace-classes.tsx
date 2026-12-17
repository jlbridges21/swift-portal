import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  SiteLink,
} from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";

const FAA_STUDY_GUIDE = "https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf";
const FAA_PHAK_AIRSPACE = "https://www.faa.gov/sites/faa.gov/files/17_phak_ch15.pdf";
const FAA_CHART_GUIDE = "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/";
const FAA_VFR_CHARTS = "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/vfr/";
const FAA_B4UFLY = "https://www.faa.gov/uas/getting_started/b4ufly";
const FAA_UASFM = "https://www.faa.gov/uas/commercial_operators/uas_facility_maps";
const FAA_TFR = "https://www.faa.gov/uas/getting_started/temporary_flight_restrictions";
const TFR_LIST = "https://tfr.faa.gov/tfr3/?page=list";
const ECFR_107_41 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.41";
const ECFR_107_45 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.45";
const ECFR_107_47 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.47";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";

export const article: BlogArticle = {
  slug: "drone-airspace-classes",
  title: "Drone Airspace Classes: A, B, C, D, E and G Explained for Part 107 Pilots",
  seoTitle: "Drone Airspace Classes: A Through G for Part 107 Pilots",
  description:
    "Part 107 pilots need FAA authorization in Class B, C, D and surface-area E airspace; Class G needs none. See every class in one table and how to check yours.",
  excerpt:
    "A plain guide to the U.S. airspace classes for drone pilots: what Class A, B, C, D, E and G mean under Part 107, which need authorization, how to spot each on a sectional chart, the 400-foot rule and its structure exception, special use airspace and TFRs, and how to check a location before every shoot.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "drone airspace classes",
  secondaryKeywords: [
    "airspace classes for drones",
    "part 107 airspace",
    "class g airspace drone",
    "class d airspace drone",
    "class e airspace drone",
    "can i fly a drone in class b airspace",
    "drone airspace map",
    "controlled airspace drone",
  ],
  readingMinutes: 7,
  cover: {
    variant: "layers",
    tint: "emerald",
    label: "Airspace Guide",
    alt: "Illustration of stacked layers representing airspace on an emerald background",
  },
  quickAnswer: {
    heading: "Which airspace classes can a drone fly in?",
    points: [
      <>
        <strong>Class G</strong> (uncontrolled): no airspace authorization needed. All other Part 107 rules apply.
      </>,
      <>
        <strong>Class B, C, D and surface-area Class E</strong> (controlled, around airports): you need prior ATC
        authorization, usually through LAANC (14 CFR 107.41).
      </>,
      <>
        <strong>Class E that starts at 700 or 1,200 feet AGL</strong> is usually above a drone flying at 400 feet, so no
        authorization is normally needed.
      </>,
      <>
        <strong>Class A</strong> starts at 18,000 feet MSL, far above the Part 107 limit.
      </>,
      <>
        <strong>Always check</strong> special use airspace, TFRs and NOTAMs too, whatever the class.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>drone airspace classes</strong> in the U.S. are A, B, C, D, E and G, and for Part 107 pilots the key
        split is simple: Class B, C, D and the surface area of Class E around an airport need prior FAA authorization, while
        Class G needs none. Class A begins at 18,000 feet MSL, so a drone limited to 400 feet above the ground never reaches
        it.
      </p>
      <p>
        This guide explains each class in drone terms, how to spot it on a sectional chart, how the 400-foot rule works,
        what special use airspace and TFRs add on top, and how to check a location before a shoot. When a job does fall in
        controlled airspace, the next read is <BlogLink slug="laanc-explained">LAANC explained</BlogLink>, which walks
        through getting authorization.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Everything here is cited to FAA.gov or the eCFR as of December 2026. Airspace and rules change, and charts are
          updated on a regular cycle, so always check current FAA sources before a flight. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "classes-table",
      title: "What are the airspace classes, and which need authorization?",
      tocLabel: "The classes at a glance",
      body: () => (
        <>
          <p>
            Controlled airspace is airspace where Air Traffic Control provides service: Classes A, B, C, D and E. Class G is
            uncontrolled. The rule for drones is <Ext href={ECFR_107_41}>14 CFR 107.41</Ext>: no flying in Class B, C or D,
            or within the lateral boundaries of the surface area of Class E designated for an airport, without prior ATC
            authorization.
          </p>
          <ComparisonTable
            caption="U.S. airspace classes for Part 107 drone pilots"
            columns={["Class", "Where it is (typical)", "On a sectional chart", "Part 107 authorization?"]}
            rows={[
              ["A", "18,000 feet MSL up to and including FL600", "Not shown", "Not reachable under the 400-foot limit"],
              [
                "B",
                "Surface to 10,000 feet MSL around the busiest airports, in layers",
                "Blue boundaries, solid blue altitude figures",
                "Yes, prior ATC authorization",
              ],
              [
                "C",
                "Surface to 4,000 feet above airport elevation; 5 NM core, 10 NM shelf from 1,200 feet",
                "Magenta boundaries and altitude figures",
                "Yes, prior ATC authorization",
              ],
              [
                "D",
                "Surface to 2,500 feet above airport elevation around towered airports",
                "Dashed blue line",
                "Yes, prior ATC authorization",
              ],
              ["E (surface area)", "Starts at the surface around some airports", "Dashed magenta line", "Yes, prior ATC authorization"],
              [
                "E (700 or 1,200 ft AGL floor)",
                "Starts 700 or 1,200 feet above ground; covers much of the country",
                "Faded magenta band marks a 700-foot floor",
                "Usually no, since the floor is above 400 feet AGL",
              ],
              ["G", "Surface up to the floor of the Class E above it", "Not outlined itself: the airspace below the Class E floor", "No"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_STUDY_GUIDE}>FAA Remote Pilot Study Guide</Ext> (chapter 2),{" "}
                <Ext href={FAA_PHAK_AIRSPACE}>FAA Pilot&apos;s Handbook, chapter 15</Ext>,{" "}
                <Ext href={FAA_CHART_GUIDE}>FAA Aeronautical Chart User&apos;s Guide</Ext>, and 14 CFR 107.41.
              </>
            }
          />
          <p>
            The glossary entry on <SiteLink href="/glossary#controlled-airspace">controlled airspace</SiteLink> sums up the
            authorization side in one paragraph.
          </p>
        </>
      ),
    },
    {
      id: "each-class",
      title: "What does each airspace class mean for drone pilots?",
      tocLabel: "Each class explained",
      body: () => (
        <>
          <h3>Class A</h3>
          <p>
            From 18,000 feet MSL up to and including flight level 600, and flown under instrument flight rules, according to
            the FAA&apos;s <Ext href={FAA_PHAK_AIRSPACE}>Pilot&apos;s Handbook of Aeronautical Knowledge</Ext>. Sectional
            charts don&apos;t depict it. It matters for the test, not for your shoots.
          </p>
          <h3>Class B</h3>
          <p>
            Around the busiest airports, generally from the surface to 10,000 feet MSL, shaped like an upside-down wedding
            cake with a surface area and wider layers above. Each layer&apos;s floor and ceiling are printed in hundreds of
            feet MSL. Under an outer layer, the airspace below its floor is not Class B, so check the floor against the
            ground elevation where you&apos;ll fly. In the surface area, you need authorization.
          </p>
          <h3>Class C</h3>
          <p>
            Around busy airports with a tower and radar approach control, generally from the surface to 4,000 feet above the
            airport. The FAA&apos;s <Ext href={FAA_STUDY_GUIDE}>Remote Pilot Study Guide</Ext> describes a typical shape: a
            5 nautical mile surface area, and a shelf out to 10 nautical miles from 1,200 to 4,000 feet above the airport
            elevation. The surface area needs authorization; under the shelf, compare its floor with the ground and your
            altitude.
          </p>
          <h3>Class D</h3>
          <p>
            Around airports with an operating control tower, generally from the surface to 2,500 feet above the airport
            elevation. The whole area inside the dashed blue line needs authorization. Some towers don&apos;t operate around the clock; the chart notes
            when Class D is part-time, so check what applies at the hour you&apos;ll fly.
          </p>
          <h3>Class E</h3>
          <p>
            All controlled airspace that isn&apos;t A, B, C or D. The study guide notes that in most areas its floor is 1,200
            feet AGL, and in many others 700 feet AGL or the surface. Only the surface area around an airport needs drone
            authorization under 107.41; the FAA&apos;s study guide says that in most cases a remote pilot doesn&apos;t need
            ATC authorization in Class E.
          </p>
          <h3>Class G</h3>
          <p>
            Uncontrolled airspace: everything not designated A through E, from the surface up to the Class E above it. No
            airspace authorization is needed. More in the glossary entry on{" "}
            <SiteLink href="/glossary#class-g-airspace">Class G airspace</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "altitude-limits",
      title: "How high can a drone fly under Part 107?",
      tocLabel: "The 400-foot rule",
      body: () => (
        <>
          <p>
            Under <Ext href={ECFR_107_51}>14 CFR 107.51(b)</Ext>, <BlogLink slug="drone-altitude-limit-400-feet">no higher than 400 feet above ground level</BlogLink>, in any class.
            The one exception: within a 400-foot radius of a structure, you may fly up to 400 feet above the structure&apos;s
            highest point. A 150-foot building lets you fly up to 550 feet AGL as long as you stay within 400 feet of it.
          </p>
          <p>The same section sets the other limits that apply everywhere:</p>
          <ul>
            <li>Maximum groundspeed of 87 knots (100 mph).</li>
            <li>Flight visibility of at least 3 statute miles from the control station.</li>
            <li>At least 500 feet below clouds and 2,000 feet horizontally from them.</li>
          </ul>
          <p>
            Two caveats. In controlled airspace, the altitude in your authorization is your limit, even if the structure rule
            would allow more. And whatever the class, you must keep the drone within{" "}
            <SiteLink href="/glossary#vlos">visual line of sight</SiteLink>, close enough that you can see its position,
            attitude and direction with your own eyes.
          </p>
        </>
      ),
    },
    {
      id: "special-use-tfr",
      title: "What about special use airspace and TFRs?",
      tocLabel: "Special use airspace and TFRs",
      body: () => (
        <>
          <p>
            The class tells you whether ATC authorization is needed. Special use airspace and temporary restrictions sit on
            top of the class, and they can apply in Class G too.
          </p>
          <ul>
            <li>
              <strong>Prohibited and restricted areas</strong> (charted as P- and R- followed by a number): you need
              permission from the using or controlling agency (<Ext href={ECFR_107_45}>14 CFR 107.45</Ext>).
            </li>
            <li>
              <strong>Military operations areas, warning areas and alert areas:</strong> charted so pilots know about
              military training or unusual activity. The study guide explains each.
            </li>
            <li>
              <strong>Temporary flight restrictions (TFRs):</strong> short-term restrictions published through NOTAMs, for
              reasons such as wildfires, hurricanes, emergencies and national security. Part 107 pilots must comply (
              <Ext href={ECFR_107_47}>14 CFR 107.47</Ext>), and the FAA&apos;s <Ext href={FAA_TFR}>TFR page</Ext> says to
              check NOTAMs before every flight. Active TFRs are on the <Ext href={TFR_LIST}>FAA TFR list</Ext>. See the{" "}
              <SiteLink href="/glossary#tfr">TFR</SiteLink> glossary entry for a short definition.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "check-before-shoot",
      title: "How do you check the airspace before a drone shoot?",
      tocLabel: "How to check",
      body: (ctx) => (
        <>
          <p>Use more than one source. Each answers a different question.</p>
          <ChecklistCard
            groups={[
              {
                title: "When the job is booked",
                items: [
                  <>
                    Look up the address in a <Ext href={FAA_B4UFLY}>B4UFLY</Ext> app. The FAA approves six companies to
                    provide B4UFLY, with maps of controlled and special use airspace, TFRs and a fly or don&apos;t-fly status.
                  </>,
                  <>
                    Check the current sectional chart from the FAA&apos;s <Ext href={FAA_VFR_CHARTS}>VFR charts page</Ext>{" "}
                    for the class, floors and nearby obstacles.
                  </>,
                  <>
                    If it&apos;s controlled airspace, read the grid altitude on the{" "}
                    <Ext href={FAA_UASFM}>UAS Facility Map</Ext> and plan your shots under it.
                  </>,
                  <>File a LAANC request, or a further coordination request at least 72 hours ahead if you need to go higher.</>,
                ],
              },
              {
                title: "On the day",
                items: [
                  <>Check the TFR list and NOTAMs for new restrictions.</>,
                  <>Confirm your authorization covers the actual time, area and altitude.</>,
                  <>Check visibility and cloud clearance against 107.51.</>,
                  <>Note nearby heliports and airports whose traffic you need to watch for.</>,
                ],
              },
            ]}
          />
          <p>
            If you are studying for the test, airspace questions make up 15 to 25% of it, and the{" "}
            <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> covers chart reading in more depth.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote simple jobs instantly, and hand-quote the tricky ones"
            body="ShootPortal's request form shows clients an instant estimate with travel by driving distance, and addresses outside your area can require a manual quote, so you check the airspace before you commit."
          />
          <p>
            See the rest of what it does for pilots on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I fly a drone in Class G airspace without permission?",
      answerText:
        "You don't need airspace authorization in Class G. You still follow every other Part 107 rule, such as the 400-foot limit, visual line of sight and any TFR or restricted area that applies.",
      answer: (
        <p>
          You don&apos;t need airspace authorization in Class G. You still follow every other <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> rule, such as the
          400-foot limit (<Ext href={ECFR_107_51}>14 CFR 107.51</Ext>), visual line of sight and any TFR or restricted area
          that applies.
        </p>
      ),
    },
    {
      question: "Do I need authorization for Class E airspace?",
      answerText:
        "Only in the surface area of Class E designated for an airport (14 CFR 107.41). Class E that starts at 700 or 1,200 feet above the ground is normally above a drone flying at or below 400 feet.",
      answer: (
        <p>
          Only in the surface area of Class E designated for an airport (<Ext href={ECFR_107_41}>14 CFR 107.41</Ext>). Class
          E that starts at 700 or 1,200 feet above the ground is normally above a drone flying at or below 400 feet.
        </p>
      ),
    },
    {
      question: "How do I know what airspace class I'm in?",
      answerText:
        "Check a B4UFLY app or a LAANC app for the address, then confirm on the current sectional chart. Blue boundaries are Class B, magenta Class C, dashed blue Class D and dashed magenta Class E surface areas.",
      answer: (
        <p>
          Check a <BlogLink slug="b4ufly-app-guide">B4UFLY app</BlogLink> or a LAANC app for the address, then confirm on the current sectional chart. Blue boundaries
          are Class B, magenta Class C, dashed blue Class D and dashed magenta Class E surface areas, per the FAA&apos;s{" "}
          <Ext href={FAA_CHART_GUIDE}>Chart User&apos;s Guide</Ext>.
        </p>
      ),
    },
    {
      question: "Can I fly higher than 400 feet next to a tall building?",
      answerText:
        "Yes, within a 400-foot radius of the structure you may fly up to 400 feet above its highest point (14 CFR 107.51(b)). In controlled airspace, the altitude in your authorization still applies.",
      answer: (
        <p>
          Yes, within a 400-foot radius of the structure you may fly up to 400 feet above its highest point (
          <Ext href={ECFR_107_51}>14 CFR 107.51(b)</Ext>). In controlled airspace, the altitude in your authorization still
          applies.
        </p>
      ),
    },
    {
      question: "Is airspace authorization the same as a waiver?",
      answerText:
        "No. An airspace authorization lets you fly in controlled airspace. A waiver lets you deviate from certain Part 107 rules. If a flight needs both, the FAA says to apply for both through FAADroneZone.",
      answer: (
        <p>
          No. An airspace authorization lets you fly in controlled airspace. A <BlogLink slug="part-107-waiver-how-to-apply">waiver</BlogLink> lets you deviate from certain Part 107
          rules. If a flight needs both, the FAA says to apply for both through FAADroneZone; see{" "}
          <BlogLink slug="laanc-explained">LAANC explained</BlogLink>.
        </p>
      ),
    },
  ],
  related: ["laanc-explained", "part-107-study-guide", "how-to-get-part-107-license"],
  cta: {
    title: "Know the airspace. Let the admin run itself.",
    body: "Clients request the shoot and see an instant estimate with travel, you book it around real drive time, and the finished aerials go out in a branded gallery that unlocks downloads once the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
