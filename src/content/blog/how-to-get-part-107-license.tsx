import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";

const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_TEST_COST = "https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const FAA_ACS = "https://www.faa.gov/sites/faa.gov/files/training_testing/testing/acs/uas_acs.pdf";
const IACRA = "https://iacra.faa.gov/IACRA/";
const PSI = "https://faa.psiexams.com/faa/login";
const FAADRONEZONE = "https://faadronezone-access.faa.gov/";
const ALC_677 = "https://www.faasafety.gov/gslac/ALC/CourseLanding.aspx?cID=677";
const ECFR_107_61 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.61";
const ECFR_107_64 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.64";
const ECFR_107_65 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.65";
const ECFR_107_71 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.71";
const ECFR_107_12 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.12";

export const article: BlogArticle = {
  slug: "how-to-get-part-107-license",
  title: "How to Get a Part 107 License: The FAA Remote Pilot Certificate in 8 Steps",
  seoTitle: "How to Get Part 107 License: Steps, Costs and Timeline",
  description:
    "To get a Part 107 license you need an FAA Tracking Number, a passed knowledge test (about $175, per the FAA) and an IACRA application. See each step and cost.",
  excerpt:
    "Every step to the FAA Remote Pilot Certificate, the credential people call a Part 107 license: eligibility, your FAA Tracking Number, booking and passing the knowledge test, the IACRA application and TSA check, then drone registration, Remote ID and recurrent training, with official costs and timing in one table.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to get part 107 license",
  secondaryKeywords: [
    "how to get a part 107 license",
    "part 107 license cost",
    "how to get remote pilot certificate",
    "faa drone license",
    "part 107 certification steps",
    "how long does it take to get part 107",
    "part 107 iacra application",
    "commercial drone license",
  ],
  readingMinutes: 8,
  cover: {
    variant: "roadmap",
    tint: "teal",
    label: "How-To Guide",
    alt: "Illustration of a step-by-step roadmap with milestones on a teal background",
  },
  quickAnswer: {
    heading: "How do you get a Part 107 license?",
    points: [
      <>
        <strong>Be eligible:</strong> at least 16, able to read, speak, write and understand English, and in a condition
        to fly safely.
      </>,
      <>
        <strong>Get an FAA Tracking Number</strong> by creating an IACRA profile, then book the knowledge test with the
        FAA&apos;s testing vendor, PSI.
      </>,
      <>
        <strong>Pass the test:</strong> 60 questions, 70% to pass. The FAA says testing centers charge about $175.
      </>,
      <>
        <strong>Apply in IACRA</strong> (FAA Form 8710-13). After the TSA background check, you print a temporary
        certificate; the permanent card comes by mail.
      </>,
      <>
        <strong>Then register each drone</strong> ($5, valid three years), meet Remote ID, and complete free recurrent
        training every 24 calendar months.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To get a Part 107 license, you create an FAA Tracking Number in IACRA, pass the FAA&apos;s aeronautical knowledge
        test at an approved testing center, and apply for your certificate in IACRA; after a TSA security check, you print a
        temporary certificate and the permanent card arrives by mail. The FAA doesn&apos;t call it a license: the official
        name is a Remote Pilot Certificate with a small UAS rating.
      </p>
      <p>
        So if you&apos;re looking up how to get Part 107 license approval, this is the process, and the steps below
        follow the FAA&apos;s own <Ext href={FAA_BECOME_PILOT}>Become a Drone Pilot</Ext> page. I&apos;m Jackson, a Part
        107 pilot and real estate photographer on the Gulf Coast of Alabama; I studied for one to two weeks and scored 92 on
        the test, where 70 passes. Below you&apos;ll find each step with where to do it, the official cost and how long it
        takes, plus what you need after the certificate: registration, Remote ID and recurrent training.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Every requirement here is cited to FAA.gov or the eCFR as of December 2026. Fees, forms and processes change, so
          confirm each step on the FAA&apos;s current pages. This is a guide, not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "license-or-certificate",
      title: "Is a Part 107 license the same as a Remote Pilot Certificate?",
      tocLabel: "License or certificate?",
      body: () => (
        <>
          <p>
            Yes. Part 107 is the FAA rule for flying small drones (under 55 pounds) for work or business. Under{" "}
            <Ext href={ECFR_107_12}>14 CFR 107.12</Ext>, the person acting as remote pilot in command needs a remote pilot
            certificate with a small UAS rating and must be current. Pilots, clients and insurers shorten that to a
            &quot;Part 107 license&quot; or &quot;drone license&quot;. When you deal with the FAA, look for the official
            name. The glossary has a short definition of the{" "}
            <SiteLink href="/glossary#remote-pilot-certificate">Remote Pilot Certificate</SiteLink>.
          </p>
          <p>
            If you already hold a pilot certificate under Part 61 and have a current flight review, there is a different
            path: an FAA online course instead of the knowledge test, then an application verified in person. It&apos;s
            described on the same <Ext href={FAA_BECOME_PILOT}>FAA page</Ext>. The rest of this guide covers first-time
            pilots.
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "What are the steps to get a Part 107 license?",
      tocLabel: "The 8 steps",
      body: () => (
        <>
          <p>
            Check yourself before test day with our free <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink>.
          </p>
          <Steps
            items={[
              {
                title: "Check that you're eligible",
                body: (
                  <>
                    Under <Ext href={ECFR_107_61}>14 CFR 107.61</Ext> you must be at least 16, able to read, speak, write
                    and understand English, and not know of a physical or mental condition that would stop you flying
                    safely. You can sit the test at 14, according to the FAA&apos;s{" "}
                    <Ext href={FAA_ACS}>Airman Certification Standards</Ext>, but the certificate needs you to be 16.
                  </>
                ),
              },
              {
                title: "Get an FAA Tracking Number (FTN) in IACRA",
                body: (
                  <>
                    Create a profile in <Ext href={IACRA}>IACRA</Ext>, the FAA&apos;s Integrated Airman Certification and
                    Rating Application. Your profile gives you an FTN, which you need before you can register for the test.
                  </>
                ),
              },
              {
                title: "Book the knowledge test",
                body: (
                  <>
                    The test is Unmanned Aircraft General, Small (UAG). Book it at an FAA-approved testing center through
                    the FAA&apos;s testing vendor, <Ext href={PSI}>PSI</Ext>. The FAA&apos;s{" "}
                    <Ext href={FAA_TEST_COST}>cost FAQ</Ext> says testing centers charge approximately $175; confirm the fee
                    when you book. Bring a government-issued photo ID on the day.
                  </>
                ),
              },
              {
                title: "Pass the test",
                body: (
                  <>
                    60 multiple-choice questions, up to two hours, 70% to pass (<Ext href={FAA_ACS}>ACS</Ext>). You get
                    your test report when you finish. If you fail, you can retest after 14 calendar days (
                    <Ext href={ECFR_107_71}>14 CFR 107.71</Ext>). The{" "}
                    <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> has a two-week plan and practice
                    questions.
                  </>
                ),
              },
              {
                title: "Apply in IACRA with FAA Form 8710-13",
                body: (
                  <>
                    Log in to IACRA, start a new application (Pilot, then Remote Pilot), and enter the 17-digit Knowledge
                    Test Exam ID from your test report. The FAA notes it can take up to 48 hours after the test for your
                    result to show in IACRA. Sign electronically and submit.
                  </>
                ),
              },
              {
                title: "Clear the TSA background check and print your temporary certificate",
                body: (
                  <>
                    When the TSA security check is complete, the FAA emails you instructions to print a temporary
                    certificate from IACRA. A temporary certificate is issued for up to 120 calendar days (
                    <Ext href={ECFR_107_64}>14 CFR 107.64</Ext>).
                  </>
                ),
              },
              {
                title: "Receive the permanent card by mail",
                body: (
                  <>
                    The FAA mails the permanent certificate once its internal processing is done. Keep your certificate
                    easily accessible whenever you fly.
                  </>
                ),
              },
              {
                title: "Register your drone and confirm Remote ID",
                body: (
                  <>
                    Register every drone you fly under Part 107 in FAADroneZone and make sure it meets Remote ID. Details
                    are in the next sections.
                  </>
                ),
              },
            ]}
          />
          <p>
            Your passing test report is valid for 24 calendar months for applying, per the{" "}
            <Ext href={FAA_ACS}>ACS</Ext>, so don&apos;t sit on it.
          </p>
        </>
      ),
    },
    {
      id: "cost-and-time",
      title: "How much does a Part 107 license cost, and how long does it take?",
      tocLabel: "Cost and timeline",
      body: () => (
        <>
          <p>
            The knowledge test is the only large fee. Everything else is either free or a few dollars, based on the
            FAA&apos;s pages as of December 2026.
          </p>
          <ComparisonTable
            caption="Part 107 steps: where, cost and time (FAA sources, checked December 16, 2026)"
            columns={["Step", "Where", "Cost", "Time"]}
            rows={[
              ["FAA Tracking Number", "IACRA", "No fee listed by the FAA", "One sitting"],
              [
                "Knowledge test",
                "PSI testing center",
                <span key="fee">
                  About $175 (<Ext href={FAA_TEST_COST}>FAA FAQ</Ext>); confirm when booking
                </span>,
                "Up to 2 hours; study time on top",
              ],
              ["Test result in IACRA", "IACRA", "Included", "Up to 48 hours after the test"],
              [
                "Certificate application (Form 8710-13)",
                "IACRA",
                "No fee listed by the FAA",
                "One sitting",
              ],
              [
                "TSA check, temporary certificate",
                "Email, then print from IACRA",
                "No fee listed by the FAA",
                "The FAA doesn't publish a set time",
              ],
              ["Permanent certificate", "U.S. mail", "No fee listed by the FAA", "After FAA processing"],
              [
                "Drone registration",
                "FAADroneZone",
                <span key="reg">
                  $5 per drone (<Ext href={FAA_REGISTER}>FAA</Ext>)
                </span>,
                "Valid 3 years",
              ],
              [
                "Recurrent training (ALC-677)",
                "FAA Safety Team website",
                "Free",
                "Every 24 calendar months",
              ],
            ]}
            note="Remote ID may add the cost of a broadcast module if your drone doesn't have Standard Remote ID built in. Module prices vary by manufacturer."
          />
          <p>
            Most of the calendar time is study. I needed one to two weeks; how long you need depends on how familiar you
            already are with aviation charts and weather.
          </p>
        </>
      ),
    },
    {
      id: "register-drone",
      title: "Do you need to register your drone for Part 107?",
      tocLabel: "Drone registration",
      body: () => (
        <>
          <p>
            Yes. According to the FAA&apos;s <Ext href={FAA_REGISTER}>registration page</Ext>, every drone flown under Part
            107 <BlogLink slug="how-to-register-drone-faa">must be registered</BlogLink> in <Ext href={FAADRONEZONE}>FAADroneZone</Ext>, whatever its weight. The only drones
            exempt from registration are those 0.55 pounds (250 grams) or less flown purely for recreation.
          </p>
          <ul>
            <li>Part 107 registration costs $5 per drone and is valid for three years.</li>
            <li>You need a physical and mailing address, email, phone, the drone&apos;s make and model, its Remote ID serial number if it has one, and a credit or debit card.</li>
            <li>Label the drone with its registration number before you fly, and carry the registration certificate (paper or digital).</li>
            <li>A drone registered as recreational can&apos;t be flown under Part 107; registration doesn&apos;t transfer between the two.</li>
          </ul>
        </>
      ),
    },
    {
      id: "remote-id",
      title: "How do you meet Remote ID?",
      tocLabel: "Remote ID",
      body: () => (
        <>
          <p>
            Any drone that must be registered must also <BlogLink slug="remote-id-drone-requirements">comply with Remote ID</BlogLink>, which broadcasts identification and location
            in flight. The FAA&apos;s <Ext href={FAA_REMOTE_ID}>Remote ID page</Ext> lists three ways to comply:
          </p>
          <ul>
            <li>Fly a Standard Remote ID drone, with broadcast built in by the manufacturer.</li>
            <li>Attach a Remote ID broadcast module, and keep the drone in sight for the whole flight.</li>
            <li>Fly without Remote ID only inside an FAA-Recognized Identification Area (FRIA), within visual line of sight.</li>
          </ul>
          <p>
            Part 107 pilots register each Standard Remote ID drone or broadcast module separately, and enter its Remote ID
            serial number in FAADroneZone. The glossary entry on <SiteLink href="/glossary#remote-id">Remote ID</SiteLink>{" "}
            sums it up in a paragraph.
          </p>
        </>
      ),
    },
    {
      id: "recurrent-training",
      title: "How do you keep a Part 107 license current?",
      tocLabel: "Staying current",
      body: (ctx) => (
        <>
          <p>
            Under <Ext href={ECFR_107_65}>14 CFR 107.65</Ext>, you can only act as remote pilot in command if, within the
            previous 24 calendar months, you passed the initial knowledge test or <BlogLink slug="part-107-recurrent-training">completed recurrent training</BlogLink>. The FAA&apos;s{" "}
            <Ext href={ALC_677}>Part 107 Small UAS Recurrent course (ALC-677)</Ext> is online and free. Set a reminder a
            couple of months before your 24 months run out. More in the glossary entry on{" "}
            <SiteLink href="/glossary#recurrent-training">recurrent training</SiteLink>.
          </p>
          <p>
            Being certified is what lets you fly in controlled airspace with authorization, too. Before your first job near
            an airport, read <BlogLink slug="drone-airspace-classes">drone airspace classes explained</BlogLink> and{" "}
            <BlogLink slug="laanc-explained">how LAANC authorization works</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>The FAA calls it a Remote Pilot Certificate with a small UAS rating.</>,
              <>FTN in IACRA, test through PSI (about $175 per the FAA), Form 8710-13 in IACRA, TSA check.</>,
              <>Register each drone for $5 (three years) and meet Remote ID.</>,
              <>Complete free recurrent training every 24 calendar months.</>,
            ]}
          />
          <p>
            With the certificate in hand, the next job is turning it into paid work. The guide on{" "}
            <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>{" "}
            covers insurance, pricing, a website and your first clients.
          </p>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Turn your new certificate into booked aerial jobs"
            body="List your drone services once, and clients get an instant estimate with travel by driving distance, can book an open time, and pay the deposit online when they approve your proposal."
          />
          <p>
            See the full toolkit on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does it cost to get a Part 107 license?",
      answerText:
        "The main cost is the knowledge test: the FAA says testing centers charge approximately $175. Registering a drone for Part 107 is $5 per drone for three years, and the FAA's recurrent training course is free. Study materials from the FAA are free too.",
      answer: (
        <p>
          The main cost is the knowledge test: the <Ext href={FAA_TEST_COST}>FAA says</Ext> testing centers charge
          approximately $175. Registering a drone for Part 107 is $5 per drone for three years, and the FAA&apos;s recurrent
          training course is free. Study materials from the FAA are free too.
        </p>
      ),
    },
    {
      question: "How old do you have to be to get a Part 107 license?",
      answerText:
        "At least 16 to hold the Remote Pilot Certificate (14 CFR 107.61). The FAA's Airman Certification Standards say you can take the knowledge test at 14.",
      answer: (
        <p>
          At least 16 to hold the Remote Pilot Certificate (<Ext href={ECFR_107_61}>14 CFR 107.61</Ext>). The FAA&apos;s{" "}
          <Ext href={FAA_ACS}>Airman Certification Standards</Ext> say you can take the knowledge test at 14.
        </p>
      ),
    },
    {
      question: "Can I take the Part 107 test online?",
      answerText:
        "First-time pilots take the knowledge test in person at an FAA-approved testing center, booked through PSI. The online course route is only for pilots who already hold a Part 61 certificate and a current flight review.",
      answer: (
        <p>
          First-time pilots take the knowledge test in person at an FAA-approved testing center, booked through{" "}
          <Ext href={PSI}>PSI</Ext>. The online course route is only for pilots who already hold a Part 61 certificate and
          a current flight review, per the <Ext href={FAA_BECOME_PILOT}>FAA</Ext>.
        </p>
      ),
    },
    {
      question: "Can I fly for money with my temporary certificate?",
      answerText:
        "Yes. The temporary remote pilot certificate is issued for up to 120 calendar days while the FAA prepares your permanent card (14 CFR 107.64), and it expires on its date, when the permanent card arrives, or if the application is denied. Keep it with you when you fly, and make sure your drone is registered and Remote ID compliant.",
      answer: (
        <p>
          Yes. The temporary remote pilot certificate is issued for up to 120 calendar days while the FAA prepares your
          permanent card (<Ext href={ECFR_107_64}>14 CFR 107.64</Ext>), and it expires on its date, when the permanent
          card arrives, or if the application is denied. Keep it with you when you fly, and make sure your drone is
          registered and Remote ID compliant.
        </p>
      ),
    },
    {
      question: "Do I have to retake the test every two years?",
      answerText:
        "No. To stay current, you complete the FAA's free online recurrent training (ALC-677) within every 24 calendar months. Passing the initial test also counts for the 24 months after you pass it.",
      answer: (
        <p>
          No. To stay current, you complete the FAA&apos;s free online <Ext href={ALC_677}>recurrent training (ALC-677)</Ext>{" "}
          within every 24 calendar months. Passing the initial test also counts for the 24 months after you pass it (
          <Ext href={ECFR_107_65}>14 CFR 107.65</Ext>).
        </p>
      ),
    },
  ],
  related: ["part-107-study-guide", "how-to-start-drone-photography-business", "drone-airspace-classes"],
  cta: {
    title: "Licensed and ready to fly for clients?",
    body: "Give clients an instant drone quote with travel included, book shoots around the drive time between them, and deliver aerials in a branded portal that can unlock downloads once they pay.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
