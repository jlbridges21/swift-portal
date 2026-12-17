import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";

const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_ACS = "https://www.faa.gov/sites/faa.gov/files/training_testing/testing/acs/uas_acs.pdf";
const FAA_STUDY_GUIDE = "https://www.faa.gov/sites/faa.gov/files/uas/resources/policy_library/remote_pilot_study_guide.pdf";
const FAA_SUPPLEMENT =
  "https://www.faa.gov/sites/faa.gov/files/training_testing/testing/supplements/sport_rec_private_akts.pdf";
const FAA_CHART_GUIDE = "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/aero_guide/";
const FAA_VFR_CHARTS = "https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/vfr/";
const FAA_TESTING = "https://www.faa.gov/training_testing/testing";
const ECFR_PART_107 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107";
const ECFR_107_9 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.9";
const ECFR_107_41 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.41";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const ECFR_107_67 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.67";
const ECFR_107_71 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.71";

export const article: BlogArticle = {
  slug: "part-107-study-guide",
  title: "Part 107 Study Guide: What's on the Test, a 2-Week Plan and Practice Questions",
  seoTitle: "Part 107 Study Guide: 2-Week Plan and Practice Questions",
  description:
    "The FAA's Part 107 test has 60 questions, a two-hour limit and a 70% pass mark. Get a 2-week study plan, the free FAA materials and practice questions.",
  excerpt:
    "A Part 107 study guide built from the FAA's own test standards: the five knowledge areas and how much of the test each one covers, sectional chart basics, a 14-day study plan, the free FAA materials worth your time, test-day rules and five original practice questions with the regulation behind each answer.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "part 107 study guide",
  secondaryKeywords: [
    "how to study for part 107",
    "part 107 test topics",
    "part 107 practice questions",
    "part 107 exam study plan",
    "remote pilot study guide",
    "faa part 107 study materials",
    "part 107 sectional chart",
    "part 107 passing score",
  ],
  readingMinutes: 11,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Study Guide",
    alt: "Illustration of a study checklist with ticked items on an indigo background",
  },
  quickAnswer: {
    heading: "How do you study for the Part 107 test?",
    points: [
      <>
        <strong>Know the format:</strong> 60 multiple-choice questions, up to two hours, and 70% to pass, per the
        FAA&apos;s Airman Certification Standards.
      </>,
      <>
        <strong>Weight your time:</strong> operations is 35 to 45% of the test; regulations and airspace are 15 to 25%
        each; weather 11 to 16%; loading and performance 7 to 11%.
      </>,
      <>
        <strong>Use the free FAA materials:</strong> the Remote Pilot Study Guide (FAA-G-8082-22), the Airman
        Certification Standards (FAA-S-ACS-10B) and the testing supplement with the chart figures.
      </>,
      <>
        <strong>Practice sectional charts most:</strong> airspace boundaries, altitudes in MSL versus AGL, and obstacle
        heights.
      </>,
      <>
        <strong>Plan about two weeks</strong> of steady study if you&apos;re new to aviation, then book the test.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A good <strong>Part 107 study guide</strong> starts with what the FAA actually tests: 60 multiple-choice questions
        on regulations, airspace, weather, loading and performance, and operations, with two hours to finish and 70% to
        pass. Study the FAA&apos;s free Remote Pilot Study Guide and Airman Certification Standards, spend extra time on
        sectional charts, and most people new to aviation can be ready in about two weeks.
      </p>
      <p>
        I&apos;m Jackson, a Part 107 pilot and real estate photographer on the Gulf Coast of Alabama. I studied for one to
        two weeks and scored 92, where 70 passes. This guide is the plan I&apos;d hand a friend: what each knowledge area
        covers, how to read a sectional chart, a day-by-day schedule, the official materials, test-day rules and a few
        practice questions with the regulation behind each answer. If you haven&apos;t looked at the whole licensing
        process yet, start with <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Everything here is cited to FAA.gov or the eCFR as of December 2026. The FAA updates its rules, test standards
          and guidance, so check the FAA&apos;s current pages before you test or fly. This is study help, not legal
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "whats-on-the-test",
      title: "What's on the Part 107 test?",
      tocLabel: "What's on the test",
      body: () => (
        <>
          <p>
            The test is called Unmanned Aircraft General, Small (UAG), and you take it at an FAA-approved testing center.
            The FAA&apos;s <Ext href={FAA_ACS}>Remote Pilot Airman Certification Standards</Ext> (FAA-S-ACS-10B) set out
            every topic it can ask about and how much of the test each area makes up. The rule that sets the knowledge
            areas is <Ext href={ECFR_PART_107}>14 CFR 107.73</Ext>.
          </p>
          <ComparisonTable
            caption="Part 107 knowledge test areas and their share of the 60 questions (FAA-S-ACS-10B, Appendix 1)"
            columns={["Knowledge area", "Share of test", "What it covers"]}
            rows={[
              [
                "I. Regulations",
                "15 to 25%",
                "Part 107 and Part 89 rules: registration, the remote pilot in command, visual line of sight, night and twilight, operations over people, waivers, Remote ID and accident reporting",
              ],
              [
                "II. Airspace and requirements",
                "15 to 25%",
                "Classes B, C, D, E and G, special use airspace, TFRs and NOTAMs, ATC authorization, weather minimums, flight hazards and lighting",
              ],
              [
                "III. Weather",
                "11 to 16%",
                "Weather sources (METARs, TAFs, charts, ASOS and AWOS) and effects on performance: density altitude, wind, stability, fronts, thunderstorms, fog",
              ],
              [
                "IV. Loading and performance",
                "7 to 11%",
                "Weight, balance, center of gravity, load factors and using performance data",
              ],
              [
                "V. Operations",
                "35 to 45%",
                "Radio procedures, airport operations and charts, emergency procedures, lithium batteries, decision-making, crew resource management, physiology, maintenance and preflight",
              ],
            ]}
            note={<>Total: 60 questions. Source: <Ext href={FAA_ACS}>FAA-S-ACS-10B</Ext>.</>}
          />
          <p>
            Two things stand out. Operations is the biggest slice, and it&apos;s broad: radio phraseology, airport traffic
            patterns, battery safety and aeronautical decision-making all live there. And airport and airspace questions
            usually come with a chart figure, so chart reading shows up across several areas, not just airspace.
          </p>
          <h3>Regulations</h3>
          <p>
            Read <Ext href={ECFR_PART_107}>Part 107</Ext> itself; it is short. Know the numbers cold: the 400-foot
            <BlogLink slug="drone-altitude-limit-400-feet">altitude limit</BlogLink> and its structure exception, 100 mph (87 knots) maximum groundspeed, 3 statute miles of
            visibility, and 500 feet below and 2,000 feet horizontally from clouds, all in{" "}
            <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>. Then the paperwork rules: reporting an accident within 10
            calendar days (<Ext href={ECFR_107_9}>14 CFR 107.9</Ext>), recency every 24 calendar months (<BlogLink slug="part-107-recurrent-training">recurrent training</BlogLink>), and what changes
            at night and during civil twilight (see <BlogLink slug="part-107-night-flying-rules">Part 107 night flying</BlogLink>). The <SiteLink href="/glossary#part-107">Part 107</SiteLink> glossary entry
            is a one-paragraph refresher.
          </p>
          <h3>Airspace and requirements</h3>
          <p>
            You need to identify each class on a chart and know which ones need authorization. Under{" "}
            <Ext href={ECFR_107_41}>14 CFR 107.41</Ext>, that is Class B, C, D and the surface area of Class E around an
            airport. The full breakdown, with a table, is in{" "}
            <BlogLink slug="drone-airspace-classes">drone airspace classes explained</BlogLink>. Know what{" "}
            <SiteLink href="/glossary#laanc">LAANC</SiteLink> does too, since it&apos;s how most pilots get that
            authorization; <BlogLink slug="laanc-explained">LAANC explained</BlogLink> walks through a request.
          </p>
          <h3>Weather</h3>
          <p>
            Expect to decode a METAR or TAF and to reason about performance. The study guide&apos;s chapter on density
            altitude is worth reading twice: high elevation, low pressure, high temperature and high humidity all mean
            thinner air and less performance.
          </p>
          <h3>Loading and performance</h3>
          <p>
            The smallest area. Know how added weight and a shifted center of gravity affect stability and flight time, and
            what load factor means in a turn.
          </p>
          <h3>Operations</h3>
          <p>
            Learn the phonetic alphabet, how pilots announce position on a CTAF at an airport without a tower, runway
            numbering and traffic patterns, lithium battery handling, lost-link and fly-away procedures, the hazardous
            attitudes in aeronautical decision-making, and the effects of drugs, alcohol, fatigue and dehydration.
          </p>
        </>
      ),
    },
    {
      id: "sectional-charts",
      title: "How do you read a sectional chart for Part 107?",
      tocLabel: "Sectional chart basics",
      body: () => (
        <>
          <p>
            Sectional charts are the VFR maps pilots use, at a scale of 1:500,000, or about 8 statute miles to the inch,
            according to the FAA&apos;s <Ext href={FAA_STUDY_GUIDE}>Remote Pilot Study Guide</Ext>. On the test you read
            excerpts from the testing supplement. These are the basics to learn first, all from the FAA&apos;s{" "}
            <Ext href={FAA_CHART_GUIDE}>Aeronautical Chart User&apos;s Guide</Ext>:
          </p>
          <ul>
            <li>
              <strong>Class B</strong> is drawn in blue, with each sector&apos;s ceiling and floor in solid blue figures in
              hundreds of feet MSL. A figure of 40 over 15 means 4,000 feet MSL down to 1,500 feet MSL.
            </li>
            <li>
              <strong>Class C</strong> is drawn in magenta, with altitudes in solid magenta figures. SFC as the floor
              means it starts at the surface.
            </li>
            <li>
              <strong>Class D</strong> is a dashed blue line around a towered airport, with its ceiling shown in hundreds
              of feet MSL.
            </li>
            <li>
              <strong>Class E surface area</strong> is a dashed magenta line. A faded magenta band (vignette) marks Class E
              starting at 700 feet above the ground; outside it, Class E usually starts at 1,200 feet AGL.
            </li>
            <li>
              <strong>Obstacles</strong> such as towers show two heights: the top above sea level (MSL), and the height
              above ground (AGL) in parentheses below it.
            </li>
            <li>
              <strong>Latitude and longitude</strong> lines locate a point. Chart questions can point you to a spot by its
              coordinates, so practice finding them quickly.
            </li>
          </ul>
          <Callout tone="tip" title="The MSL trap">
            <p>
              Chart altitudes are almost always above mean sea level, while your 400-foot limit is above ground level. To
              tell whether a Class E floor of 700 feet AGL is above your flight, you don&apos;t need to convert; to compare
              a tower&apos;s MSL top with a Class D ceiling, you do. Mixing up the two is an easy way to lose points.
            </p>
          </Callout>
          <p>
            The FAA posts current sectional charts as digital files on its <Ext href={FAA_VFR_CHARTS}>VFR charts page</Ext>.
            Open the one for your area and find the airports you&apos;d actually fly near. It makes the test figures feel
            familiar.
          </p>
        </>
      ),
    },
    {
      id: "two-week-plan",
      title: "What's a good 2-week Part 107 study plan?",
      tocLabel: "2-week study plan",
      body: () => (
        <>
          <p>
            This plan assumes about an hour or two a day and no aviation background. It front-loads the areas with the most
            questions and leaves the last days for <SiteLink href="/tools/part-107-practice-test">full practice tests</SiteLink> and weak spots.
          </p>
          <ComparisonTable
            caption="A 14-day Part 107 study plan"
            columns={["Days", "Focus", "What to do"]}
            rows={[
              [
                "1",
                "Set up",
                "Skim the ACS topic list. Download the study guide and testing supplement. Create your IACRA profile to get an FAA Tracking Number.",
              ],
              [
                "2 to 3",
                "Regulations",
                "Read Part 107 subparts A to D. Make flash cards for every number: altitudes, speeds, visibility, cloud clearance, reporting deadlines.",
              ],
              [
                "4 to 6",
                "Airspace and charts",
                "Study guide chapter 2, then practice on testing supplement figures: class boundaries, floors and ceilings, obstacles, coordinates.",
              ],
              ["7 to 8", "Weather", "METARs and TAFs, density altitude, fronts, thunderstorms, fog and wind effects."],
              ["9", "Loading and performance", "Weight, balance, center of gravity and load factors."],
              [
                "10 to 11",
                "Operations",
                "Radio procedures, airport operations, emergency procedures, batteries, ADM and CRM, physiology, maintenance.",
              ],
              ["12", "Full practice test", "Take a timed 60-question practice test. Note every topic you miss."],
              ["13", "Weak areas", "Re-read those sections in the study guide and redo chart questions."],
              ["14", "Light review, then test", "Flash cards and a second practice test. Book the test for the next day or two."],
            ]}
          />
          <p>
            If you already fly manned aircraft or know charts, you can compress days 4 to 8. If you&apos;re scoring under
            80% on practice tests by day 12, push the test date back a few days rather than retaking: after a failure you
            have to wait 14 calendar days before testing again (<Ext href={ECFR_107_71}>14 CFR 107.71</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "free-faa-materials",
      title: "Which free FAA study materials should you use?",
      tocLabel: "Free FAA materials",
      body: () => (
        <>
          <p>All of these are free on FAA.gov, and they are what the test is written from.</p>
          <ul>
            <li>
              <Ext href={FAA_STUDY_GUIDE}>Remote Pilot, Small Unmanned Aircraft Systems Study Guide (FAA-G-8082-22)</Ext>:
              the core textbook, organized by knowledge area. It dates from 2016, so pair it with the current rule text for
              newer topics such as night operations, <BlogLink slug="drone-operations-over-people">operations over people</BlogLink> and <BlogLink slug="remote-id-drone-requirements">Remote ID</BlogLink>.
            </li>
            <li>
              <Ext href={FAA_ACS}>Remote Pilot Airman Certification Standards (FAA-S-ACS-10B)</Ext>: the topic list and
              test weighting. Your test report lists ACS codes for missed questions, which map back to this document.
            </li>
            <li>
              <Ext href={FAA_SUPPLEMENT}>Airman Knowledge Testing Supplement (FAA-CT-8080-2H)</Ext>: the book of charts
              and figures. The proctor gives you a copy at the test, so practicing with it means no surprises.
            </li>
            <li>
              <Ext href={ECFR_PART_107}>14 CFR Part 107 on the eCFR</Ext>: the current rule text.
            </li>
            <li>
              The FAA&apos;s <Ext href={FAA_TESTING}>Airman Testing page</Ext> links to sample tests from its testing
              vendor, PSI.
            </li>
          </ul>
          <p>
            Paid courses and practice-question apps can help with pacing, but nothing on the test comes from outside these
            sources. If a paid course disagrees with the eCFR, the eCFR wins.
          </p>
        </>
      ),
    },
    {
      id: "practice-questions",
      title: "What do Part 107 practice questions look like?",
      tocLabel: "Practice questions",
      body: () => (
        <>
          <p>
            These five questions are my own, written in the style of the real test. They are not actual test questions.
            Each answer names the rule or FAA source it comes from.
          </p>
          <h3>1. Flying near a tall building</h3>
          <p>
            You&apos;re photographing a 180-foot condo tower and stay within 400 feet of it horizontally. Without a <BlogLink slug="part-107-waiver-how-to-apply">Part 107 waiver</BlogLink>,
            what is the highest you may fly? A) 400 feet AGL. B) 580 feet AGL. C) 500 feet AGL.
          </p>
          <p>
            <strong>Answer: B.</strong> Within a 400-foot radius of a structure you may fly up to 400 feet above its top,
            so 180 + 400 = 580 feet AGL. Source: <Ext href={ECFR_107_51}>14 CFR 107.51(b)</Ext>.
          </p>
          <h3>2. Visibility</h3>
          <p>
            What is the minimum flight visibility from your control station? A) 1 statute mile. B) 3 statute miles. C) 5
            statute miles.
          </p>
          <p>
            <strong>Answer: B.</strong> Source: <Ext href={ECFR_107_51}>14 CFR 107.51(c)</Ext>.
          </p>
          <h3>3. A listing inside a dashed blue line</h3>
          <p>
            On the sectional, the house you&apos;re hired to shoot sits inside a dashed blue line around a towered airport.
            What do you need before flying? A) Nothing below 400 feet. B) A call to the tower on the day. C) Prior
            authorization from ATC, for example through LAANC.
          </p>
          <p>
            <strong>Answer: C.</strong> A dashed blue line marks Class D airspace (FAA{" "}
            <Ext href={FAA_CHART_GUIDE}>Chart User&apos;s Guide</Ext>), and Class D needs prior ATC authorization under{" "}
            <Ext href={ECFR_107_41}>14 CFR 107.41</Ext>.
          </p>
          <h3>4. A damaged car</h3>
          <p>
            Your drone hits a parked car during a shoot. No one is hurt; the repair estimate is $750. What must you do? A)
            Nothing, no one was injured. B) Report it to the FAA within 10 calendar days. C) Report it within 30 days.
          </p>
          <p>
            <strong>Answer: B.</strong> Property damage must be reported within 10 calendar days unless the repair cost or
            the property&apos;s value is $500 or less. Source: <Ext href={ECFR_107_9}>14 CFR 107.9</Ext>.
          </p>
          <h3>5. A hot, humid afternoon</h3>
          <p>
            Compared with a cool, dry morning at the same site, how will your drone perform on a hot, humid afternoon? A)
            Better, because warm air rises. B) Worse, because density altitude is higher. C) The same.
          </p>
          <p>
            <strong>Answer: B.</strong> High temperature and high humidity raise density altitude, and performance drops as
            density altitude rises. Source: FAA <Ext href={FAA_STUDY_GUIDE}>Remote Pilot Study Guide</Ext>, chapter 3b.
          </p>
        </>
      ),
    },
    {
      id: "test-day",
      title: "What should you know on test day?",
      tocLabel: "Test-day tips",
      body: (ctx) => (
        <>
          <ul>
            <li>
              <strong>Bring a government-issued photo ID</strong> (<Ext href={FAA_BECOME_PILOT}>FAA</Ext>). It must show
              your photo, signature, date of birth and address (<Ext href={ECFR_107_67}>14 CFR 107.67</Ext>).
            </li>
            <li>
              <strong>Bring your FAA Tracking Number.</strong> You need it to register for the test.
            </li>
            <li>
              <strong>Use the tutorial.</strong> The testing center lets you practice the software before the clock
              starts, per the ACS.
            </li>
            <li>
              <strong>Mark and move on.</strong> The software lets you flag hard questions and come back. With two hours for
              60 questions, you have time to review.
            </li>
            <li>
              <strong>Ask for a printed figure</strong> on chart and graph questions so you can mark it up. The proctor
              provides the supplement book; your own notes and printed materials aren&apos;t allowed, and the proctor
              decides which calculators are.
            </li>
            <li>
              <strong>Read every option.</strong> The ACS notes that only one answer is complete and correct; the others
              are incomplete or wrong.
            </li>
          </ul>
          <p>
            You get your score report as soon as you finish. Keep it: you need the 17-digit exam ID from it to apply for
            your certificate in IACRA. The next steps are in{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>60 questions, two hours, 70% to pass. Operations is the biggest area.</>,
              <>Study from the FAA&apos;s own study guide, ACS and testing supplement; they&apos;re free.</>,
              <>Practice sectional charts until MSL versus AGL questions feel routine.</>,
              <>Take a timed practice test before booking, and wait if you&apos;re under about 80%.</>,
            ]}
          />
          <p>
            Once you pass, the work turns into running jobs: quoting, scheduling and delivering. The guide to{" "}
            <BlogLink slug="how-to-start-drone-photography-business">starting a drone photography business</BlogLink>{" "}
            covers what comes after the certificate.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Certified? Quote your first drone jobs with travel built in"
            body="ShootPortal turns your service menu into a request form with an instant estimate, including travel fees by driving distance, then books, invoices and delivers each job."
          />
          <p>
            See everything it does for pilots on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many questions are on the Part 107 test, and what score passes?",
      answerText:
        "The FAA's Remote Pilot Airman Certification Standards say the test has 60 multiple-choice questions, you have up to two hours, and a score of 70% or better passes.",
      answer: (
        <p>
          The FAA&apos;s <Ext href={FAA_ACS}>Remote Pilot Airman Certification Standards</Ext> say the test has 60
          multiple-choice questions, you have up to two hours, and a score of 70% or better passes.
        </p>
      ),
    },
    {
      question: "How long should I study for Part 107?",
      answerText:
        "There is no FAA minimum. With no aviation background, about two weeks of steady study is a realistic target; I studied for one to two weeks and scored 92. If you already read sectional charts, you may need less.",
      answer: (
        <p>
          There is no FAA minimum. With no aviation background, about two weeks of steady study is a realistic target; I
          studied for one to two weeks and scored 92. If you already read sectional charts, you may need less.
        </p>
      ),
    },
    {
      question: "Is the FAA's Remote Pilot Study Guide enough to pass?",
      answerText:
        "It covers most of the material, but it dates from 2016. Pair it with the current Part 107 text on the eCFR and the Airman Certification Standards, which add newer topics such as night operations, operations over people and Remote ID.",
      answer: (
        <p>
          It covers most of the material, but it dates from 2016. Pair it with the current{" "}
          <Ext href={ECFR_PART_107}>Part 107 text</Ext> and the <Ext href={FAA_ACS}>Airman Certification Standards</Ext>,
          which add newer topics such as night operations, operations over people and Remote ID.
        </p>
      ),
    },
    {
      question: "What happens if I fail the Part 107 test?",
      answerText:
        "You can retake it after 14 calendar days (14 CFR 107.71). The ACS says no instructor endorsement is needed to retest, but you bring the failed test report to the testing center.",
      answer: (
        <p>
          You can retake it after 14 calendar days (<Ext href={ECFR_107_71}>14 CFR 107.71</Ext>). The ACS says no
          instructor endorsement is needed to retest, but you bring the failed test report to the testing center.
        </p>
      ),
    },
    {
      question: "Can I use my own notes or a calculator during the test?",
      answerText:
        "No notes: handwritten, printed or electronic materials are not allowed. The proctor provides the testing supplement, and simple or aviation calculators are allowed if the proctor approves them.",
      answer: (
        <p>
          No notes: handwritten, printed or electronic materials are not allowed. The proctor provides the testing
          supplement, and simple or aviation calculators are allowed if the proctor approves them, per the{" "}
          <Ext href={FAA_ACS}>ACS</Ext>.
        </p>
      ),
    },
  ],
  related: ["how-to-get-part-107-license", "drone-airspace-classes", "laanc-explained"],
  cta: {
    title: "Passed Part 107? Start taking drone jobs the professional way.",
    body: "Publish your services with instant quotes that include travel, book shoots around drive time, and deliver aerials through a branded portal that unlocks downloads when the client pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
