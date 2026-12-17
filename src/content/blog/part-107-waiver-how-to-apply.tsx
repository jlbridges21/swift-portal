import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const FAA_WAIVERS = "https://www.faa.gov/uas/commercial_operators/part_107_waivers";
const FAA_AIS = "https://www.faa.gov/ais_services";
const AIS_PORTAL = "https://aviationsafetyhub.faa.gov/external-home";
const FAA_WSEG = "https://www.faa.gov/sites/faa.gov/files/107%20WSEGs%20and%20GQs%20-%20%2806-14-2024%29%20-%20%28TOC%29.pdf";
const FAA_TREND = "https://www.faa.gov/uas/commercial_operators/part_107_waivers/waiver_trend_analysis";
const FAA_WAIVERS_ISSUED = "https://www.faa.gov/uas/commercial_operators/part_107_waivers/waivers_issued";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_COMMERCIAL = "https://www.faa.gov/uas/commercial_operators";
const ECFR_107_200 = "https://www.ecfr.gov/current/title-14/section-107.200";
const ECFR_107_205 = "https://www.ecfr.gov/current/title-14/section-107.205";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/section-107.29";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/section-107.39";
const FR_PART_108 =
  "https://www.federalregister.gov/documents/2025/08/07/2025-14992/normalizing-unmanned-aircraft-systems-beyond-visual-line-of-sight-operations";

export const article: BlogArticle = {
  slug: "part-107-waiver-how-to-apply",
  title: "Part 107 waiver: how to apply for night, over-people and BVLOS waivers, and how long approval takes",
  seoTitle: "Part 107 Waiver: How to Apply and Approval Times",
  description:
    "The FAA aims to decide Part 107 waivers within 90 days, and you now apply in AIS Services. See which rules are waivable and how to write the safety case.",
  excerpt:
    "Which Part 107 rules can be waived, why most night and over-people flights no longer need one, how to apply through the FAA's AIS Services, how to write a waiver safety explanation the FAA can approve, how long decisions take, and where BVLOS stands while Part 108 is still a proposal.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-25",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "part 107 waiver",
  secondaryKeywords: [
    "how to get a part 107 waiver",
    "part 107 waiver application",
    "bvlos waiver",
    "faa drone waiver",
    "part 107 waiver processing time",
    "107.205 waivable regulations",
    "waiver safety explanation",
    "part 108 bvlos rule",
  ],
  readingMinutes: 9,
  cover: {
    variant: "timeline",
    tint: "rose",
    label: "Drone Rules",
    alt: "Timeline illustration on a rose background for the Part 107 waiver application guide",
  },
  quickAnswer: {
    heading: "How do you get a Part 107 waiver?",
    points: [
      <>
        <strong>Check you need one.</strong> Night flights and many flights over people are allowed without a waiver since
        April 2021, if you meet the rules.
      </>,
      <>
        <strong>Find the rule you can&apos;t meet</strong> in 14 CFR 107.205, the list of waivable sections (BVLOS, visual
        observer, over people, 400 feet, moving vehicles and more).
      </>,
      <>
        <strong>Apply in the FAA&apos;s AIS Services portal</strong>, the new home for Part 107 waivers, with a detailed
        safety explanation of risks and mitigations.
      </>,
      <>
        <strong>Allow 90 days or more.</strong> The FAA says it does its best to decide within 90 days, and you must answer
        any request for information within 30 days.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>Part 107 waiver</strong> is an FAA certificate that lets you fly a specific operation outside one or more
        Part 107 rules, and you apply for it online through the FAA&apos;s AIS Services portal with a written safety case.
        The FAA says it aims to approve or disapprove waiver requests within 90 days, and only the rules listed in 14 CFR
        107.205 can be waived.
      </p>
      <p>
        This guide covers which rules are waivable, why night and over-people work usually doesn&apos;t need a waiver
        anymore, how to apply step by step, what makes a safety explanation approvable, and where beyond-visual-line-of-sight
        (BVLOS) flying stands. For the definition alone, see{" "}
        <SiteLink href="/glossary#part-107-waiver">Part 107 waiver</SiteLink> in the glossary.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on the FAA&apos;s <Ext href={FAA_WAIVERS}>Part 107 Waivers page</Ext> (updated October 29, 2026) and the
          eCFR, checked December 16, 2026. The application system changed in 2026, so check the FAA page before you apply.
          Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "do-you-need-one",
      title: "Do you need a Part 107 waiver for night or over-people flights?",
      tocLabel: "Do you need one?",
      body: () => (
        <>
          <p>
            Often not. The FAA&apos;s <Ext href={FAA_WAIVERS}>waiver page</Ext> starts with this: you don&apos;t need a
            waiver when you comply with all Part 107 rules. Since the operations over people rule took effect on April 21,
            2021, the FAA&apos;s <Ext href={FAA_COMMERCIAL}>Part 107 overview</Ext> says pilots may fly at night, over people
            and over moving vehicles without a waiver as long as they meet the rule&apos;s requirements.
          </p>
          <ul>
            <li>
              <strong>Night:</strong> allowed with post-April 6, 2021 training and anti-collision lighting visible for 3
              statute miles (<Ext href={ECFR_107_29}>107.29</Ext>). You need a waiver only to fly without that lighting.
              Details are in <BlogLink slug="part-107-night-flying-rules">Part 107 night flying rules</BlogLink>.
            </li>
            <li>
              <strong>Over people:</strong> allowed over participants, people under a covered structure or in a stationary
              vehicle, or when the drone meets one of the four operational categories (
              <Ext href={ECFR_107_39}>107.39</Ext>). A waiver is for drones that don&apos;t meet those categories. See{" "}
              <BlogLink slug="drone-operations-over-people">drone operations over people</BlogLink>.
            </li>
            <li>
              <strong>Controlled airspace</strong> isn&apos;t a waiver at all. That&apos;s an airspace authorization, usually
              through <BlogLink slug="laanc-explained">LAANC</BlogLink>, and the FAA says it stays in FAADroneZone.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "waivable-rules",
      title: "Which Part 107 rules can be waived?",
      tocLabel: "Waivable rules",
      body: () => (
        <>
          <p>
            Only those listed in <Ext href={ECFR_107_205}>14 CFR 107.205</Ext>. Anything else, such as the remote pilot
            <BlogLink slug="how-to-get-part-107-license">certificate requirement</BlogLink>, can&apos;t be waived under Part 107.
          </p>
          <ComparisonTable
            caption="Rules you can request a waiver from (14 CFR 107.205, with the FAA's plain-English description)"
            columns={["Section", "Rule", "Waive it to..."]}
            rows={[
              ["107.25", "Operation from a moving vehicle or aircraft", "Fly from a moving vehicle in a populated area"],
              ["107.29(a)(2), (b)", "Anti-collision lighting at night and civil twilight", "Fly at night or twilight without compliant lights"],
              ["107.31", "Visual line of sight", "Fly beyond visual line of sight (BVLOS)"],
              ["107.33", "Visual observer", "Use observers without meeting every VO requirement"],
              ["107.35", "Multiple small UAS", "Fly several drones with one pilot"],
              ["107.37(a)", "Yielding the right of way", "Deviate from right-of-way rules"],
              ["107.39", "Operation over people", "Fly over people with a drone outside Categories 1 to 4"],
              ["107.41", "Operation in certain airspace", "Deviate from airspace rules (authorizations are separate)"],
              ["107.51", "Operating limitations", "Exceed 100 mph, fly above 400 feet, or with under 3 miles visibility or closer to clouds"],
              ["107.145", "Operations over moving vehicles", "Fly over moving vehicles outside Categories 1 to 4"],
            ]}
            note={
              <>
                Sources: <Ext href={ECFR_107_205}>14 CFR 107.205</Ext> and the FAA&apos;s{" "}
                <Ext href={FAA_WAIVERS}>Part 107 Waivers page</Ext>, checked December 16, 2026. 107.25 and 107.31 waivers
                won&apos;t be issued to carry other people&apos;s property for compensation.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "how-to-apply",
      title: "How do you apply for a Part 107 waiver?",
      tocLabel: "How to apply",
      body: () => (
        <>
          <p>
            The FAA moved Part 107 waiver applications to{" "}
            <Ext href={FAA_AIS}>Aviation Integrated Safety (AIS) Services</Ext>, a single portal for FAA applications.
            Applications already submitted in FAADroneZone are still processed there, and airspace authorizations remain in
            FAADroneZone until further notice.
          </p>
          <Steps
            items={[
              {
                title: "Name the exact rule and the exact operation",
                body: (
                  <>
                    Pick the 107.205 section you can&apos;t meet and describe one operation: where, how high, over what kind
                    of area, with which aircraft. A waiver covers what you describe, not &quot;drone work in general.&quot;
                  </>
                ),
              },
              {
                title: "Read the FAA's guidance for that section",
                body: (
                  <>
                    The FAA publishes <Ext href={FAA_WSEG}>Waiver Safety Explanation Guidelines and guiding questions</Ext>{" "}
                    for each waivable rule, plus a <Ext href={FAA_TREND}>trend analysis</Ext> of why BVLOS applications
                    were approved or denied.
                  </>
                ),
              },
              {
                title: "Create an account in AIS Services",
                body: (
                  <>
                    Log in or create an account at the <Ext href={AIS_PORTAL}>AIS Services portal</Ext>. You don&apos;t need
                    a registered drone to apply, but <BlogLink slug="how-to-register-drone-faa">you must register</BlogLink> before you fly.
                  </>
                ),
              },
              {
                title: "Write the waiver safety explanation",
                body: (
                  <>
                    Answer every guideline for your section in detail: the operation, the aircraft, the crew and their
                    training, and each risk with how you&apos;ll reduce it. More on this below.
                  </>
                ),
              },
              {
                title: "Submit, then watch your email",
                body: (
                  <>
                    If the FAA needs more, it sends a request for information through AIS Services. Respond within 30 days,
                    or the application is canceled and you start over.
                  </>
                ),
              },
            ]}
          />
          <p>
            If the flight also needs controlled-airspace access, file that authorization separately in FAADroneZone or
            through LAANC.
          </p>
        </>
      ),
    },
    {
      id: "safety-explanation",
      title: "What should a waiver safety explanation include?",
      tocLabel: "Writing the safety case",
      body: () => (
        <>
          <p>
            This is where most applications fail. The FAA&apos;s <Ext href={FAA_TREND}>trend analysis</Ext> found that many
            applications are two sentences or less and don&apos;t give the FAA enough to assess the risk. Its{" "}
            <Ext href={FAA_WAIVERS}>waiver page</Ext> says applications that don&apos;t identify hazards and propose
            mitigations will be disapproved for insufficient information. Under{" "}
            <Ext href={ECFR_107_200}>107.200</Ext>, the request must contain a complete description of the operation and a
            justification that it can be done safely.
          </p>
          <p>The FAA&apos;s questions fall into four groups. A good application answers all of them with specifics:</p>
          <ComparisonTable
            caption="What the FAA asks about (Part 107 Waivers page)"
            columns={["Area", "Questions to answer"]}
            rows={[
              ["Operation", "Location with latitude and longitude or a map; maximum altitude; nearby airspace within 5 miles; what kind of area you fly over"],
              ["Aircraft", "Type, power source, flight time, range and speed, size, weight with payload; how you keep it contained (geofence, tether); any termination system"],
              ["Personnel", "Minimum pilot experience; how many crew; how visual observers are trained, tested and kept current"],
              ["Risks and mitigations", "What could go wrong, including unusual situations, and the limits, technology, training or equipment that address each"],
            ]}
          />
          <p>
            Two rules of thumb from the FAA&apos;s guidance: include only information relevant to the rules you&apos;re asking
            to waive, and if you&apos;ll use the waiver at night or in twilight, explain the extra mitigation, or you may be
            limited to daylight. Once approved, fly exactly to its terms; the FAA says not following a waiver&apos;s conditions
            can be a violation of the rule it waived. You can see real approvals on the FAA&apos;s{" "}
            <Ext href={FAA_WAIVERS_ISSUED}>list of valid operational waivers</Ext>.
          </p>
        </>
      ),
    },
    {
      id: "approval-times",
      title: "How long does a Part 107 waiver take to approve?",
      tocLabel: "Approval times",
      body: () => (
        <>
          <p>
            The FAA&apos;s stated target is to approve or disapprove within 90 days of submission, and it says processing time
            varies with the complexity of the request and how complete the first application is. Requests for information add
            time, and missing the 30-day response window cancels the application. Plan around these numbers:
          </p>
          <ul>
            <li>Apply at least three months before the first job that depends on the waiver.</li>
            <li>Don&apos;t quote a waiver-dependent job with a firm date until you hold the waiver.</li>
            <li>Keep a fallback plan that works under standard Part 107 rules.</li>
          </ul>
          <ProductCallout title="Quote the waiver job now, schedule it when the waiver lands" href="/how-it-works">
            <p>
              With ShootPortal you can send the client an estimate with a valid-until date and the waiver work on its own line,
              let them approve it online, and book the shoot once you have the approval. When the date firms up, the shoot
              goes on your calendar with drive time already accounted for.
            </p>
          </ProductCallout>
          <p>
            More on running aerial jobs is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page, and
            pricing specialized flights is covered in{" "}
            <BlogLink slug="commercial-drone-photography-pricing">commercial drone photography pricing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "bvlos-part-108",
      title: "What about BVLOS waivers and Part 108?",
      tocLabel: "BVLOS and Part 108",
      body: () => (
        <>
          <p>
            BVLOS is the hardest waiver to get, because the applicant has to show how the operation stays safe without anyone
            seeing the drone. The FAA&apos;s <Ext href={FAA_TREND}>BVLOS trend analysis</Ext> is the best guide to what
            approvals had in common.
          </p>
          <p>
            The FAA proposed a separate rule for routine BVLOS operations, new Part 108, in a{" "}
            <Ext href={FR_PART_108}>notice of proposed rulemaking published August 7, 2025</Ext>. As of December 16, 2026, no
            final rule has been published in the Federal Register, so a Part 107 waiver remains the path for BVLOS today.
            Check the Federal Register before you plan around Part 108.
          </p>
          <KeyTakeaways
            items={[
              <>Night and most over-people flights don&apos;t need a waiver if you meet the 2021 rules.</>,
              <>Only rules listed in 107.205 can be waived; airspace authorization is a separate request.</>,
              <>Apply through AIS Services with a detailed safety case; two-sentence applications get denied.</>,
              <>The FAA targets 90 days; answer information requests within 30 days.</>,
              <>Part 108 for BVLOS is still a proposal as of December 16, 2026.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does a Part 107 waiver cost?",
      answerText:
        "The FAA's Part 107 Waivers page doesn't list an application fee. The real cost is the time to write a detailed safety case and any equipment or crew the waiver requires.",
      answer: (
        <p>
          The FAA&apos;s <Ext href={FAA_WAIVERS}>Part 107 Waivers page</Ext> doesn&apos;t list an application fee. The real
          cost is the time to write a detailed safety case and any equipment or crew the waiver requires.
        </p>
      ),
    },
    {
      question: "Do I need a waiver to fly real estate at twilight?",
      answerText:
        "No, if you completed your Part 107 test or recurrent training after April 6, 2021 and the drone has anti-collision lighting visible for at least 3 statute miles. A waiver is only needed to fly without that lighting (14 CFR 107.29).",
      answer: (
        <p>
          No, if you completed your Part 107 test or <BlogLink slug="part-107-recurrent-training">recurrent training</BlogLink> after April 6, 2021 and the drone has anti-collision
          lighting visible for at least 3 statute miles. A waiver is only needed to fly without that lighting (
          <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>).
        </p>
      ),
    },
    {
      question: "Where do I apply for a Part 107 waiver now?",
      answerText:
        "In the FAA's Aviation Integrated Safety (AIS) Services portal. Applications submitted earlier in FAADroneZone are still processed there, and airspace authorizations stay in FAADroneZone.",
      answer: (
        <p>
          In the FAA&apos;s <Ext href={FAA_AIS}>Aviation Integrated Safety (AIS) Services</Ext> portal. Applications submitted
          earlier in FAADroneZone are still processed there, and airspace authorizations stay in FAADroneZone.
        </p>
      ),
    },
    {
      question: "What happens if my waiver application is denied?",
      answerText:
        "Read the reasons, fix the gaps in your safety explanation, and apply again. Most denials come from missing detail on risks and mitigations, according to the FAA's waiver trend analysis.",
      answer: (
        <p>
          Read the reasons, fix the gaps in your safety explanation, and apply again. Most denials come from missing detail on
          risks and mitigations, according to the FAA&apos;s <Ext href={FAA_TREND}>waiver trend analysis</Ext>.
        </p>
      ),
    },
    {
      question: "Is Part 108 BVLOS final?",
      answerText:
        "Not as of December 16, 2026. The FAA published the proposed rule on August 7, 2025, and no final rule has appeared in the Federal Register. Until it does, BVLOS under Part 107 needs a waiver.",
      answer: (
        <p>
          Not as of December 16, 2026. The FAA published the <Ext href={FR_PART_108}>proposed rule</Ext> on August 7, 2025,
          and no final rule has appeared in the Federal Register. Until it does, BVLOS under Part 107 needs a waiver. See the
          FAA&apos;s <Ext href={FAA_OOP}>operations over people overview</Ext> for what the 2021 rule already allows.
        </p>
      ),
    },
  ],
  related: ["part-107-night-flying-rules", "drone-operations-over-people", "laanc-explained"],
  cta: {
    title: "Waiver in hand? Make the job easy to book.",
    body: "Send the client an estimate with a valid-until date, book the flight around real drive time, and deliver the footage in a branded gallery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
