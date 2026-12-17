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

const FAA_TRUST = "https://www.faa.gov/uas/recreational_flyers/knowledge_test_updates";
const FAA_REC = "https://www.faa.gov/uas/recreational_flyers";
const FAA_AIM_11_5 = "https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap11_section_5.html";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_COMMERCIAL = "https://www.faa.gov/uas/commercial_operators";
const FAA_TEST_COST = "https://www.faa.gov/faq/how-much-does-it-cost-get-remote-pilot-certificate";
const USC_44809 = "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title49-section44809&num=0&edition=prelim";
const FAA_USER_TOOL = "https://www.faa.gov/uas/getting_started/user_identification_tool";

export const article: BlogArticle = {
  slug: "trust-certificate-drone-test",
  title: "TRUST certificate drone test: how to get it free, and when you need Part 107 instead",
  seoTitle: "TRUST Certificate Drone Test: Free FAA Test in 4 Steps",
  description:
    "The FAA's TRUST test is free, online and correctable to 100%, and recreational flyers must carry the certificate. See the steps, and when Part 107 applies.",
  excerpt:
    "How to take the FAA's Recreational UAS Safety Test (TRUST), what the certificate proves, what to do if you lose it, and the line where hobby flying ends and you need a Part 107 Remote Pilot Certificate instead.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-18",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "trust certificate drone",
  secondaryKeywords: [
    "trust drone test",
    "faa trust test",
    "recreational uas safety test",
    "trust certificate faa",
    "do i need a trust certificate",
    "trust vs part 107",
    "lost trust certificate",
    "trust test administrators",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Drone Rules",
    alt: "Checklist illustration on a teal background for the FAA TRUST drone test",
  },
  quickAnswer: {
    heading: "How do you get a TRUST certificate?",
    points: [
      <>
        <strong>Pick an FAA-approved test administrator</strong> (the FAA lists 16, including AMA, Embry-Riddle, Pilot
        Institute and UAV Coach) and take TRUST online. It is free.
      </>,
      <>
        <strong>You can&apos;t fail.</strong> Every question is correctable to 100% before the certificate is issued, and
        there&apos;s no minimum age.
      </>,
      <>
        <strong>Save or print the certificate.</strong> Administrators keep no record, so a lost certificate means taking
        the test again.
      </>,
      <>
        <strong>It never expires</strong>, but it only covers flying purely for fun. Real estate photos, inspections or any
        work flight need a Part 107 Remote Pilot Certificate.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>TRUST certificate</strong> is the proof that you passed the FAA&apos;s Recreational UAS Safety Test, and
        every recreational drone flyer in the U.S. must pass it and carry that proof when flying. The test is free, online,
        and taken through an FAA-approved administrator; you get the TRUST certificate drone hobbyists are asked for the
        moment you finish.
      </p>
      <p>
        What TRUST does not do is let you fly for work. This guide walks through taking the test step by step, what the
        certificate covers, the other rules that come with flying for fun, and the line where you need a Part 107 Remote
        Pilot Certificate instead. If you already know you want to fly commercially, skip to the guide on{" "}
        <BlogLink slug="how-to-get-part-107-license">how to get a Part 107 license</BlogLink>.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on FAA.gov and the Aeronautical Information Manual as checked on December 16, 2026. Check the FAA&apos;s{" "}
          <Ext href={FAA_TRUST}>TRUST page</Ext> before you rely on any detail. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-trust",
      title: "What is the TRUST certificate, and who needs it?",
      tocLabel: "What TRUST is",
      body: () => (
        <>
          <p>
            TRUST stands for The Recreational UAS Safety Test. Congress wrote the requirement into the law that lets people
            fly drones for fun without following Part 107, the{" "}
            <Ext href={USC_44809}>Exception for Limited Recreational Operations (49 U.S.C. 44809)</Ext>. The FAA&apos;s{" "}
            <Ext href={FAA_TRUST}>TRUST page</Ext> puts it plainly: if you fly under that exception, you must pass the test
            before you fly and provide proof if law enforcement or FAA personnel ask.
          </p>
          <p>A few details from the FAA that people often get wrong:</p>
          <ul>
            <li>
              <strong>No minimum age.</strong> The Aeronautical Information Manual (
              <Ext href={FAA_AIM_11_5}>AIM chapter 11, section 5</Ext>) says there are no minimum age or other eligibility
              requirements to take TRUST.
            </li>
            <li>
              <strong>Once and done.</strong> The AIM describes TRUST as taken on a once-and-done basis, with no recurrent
              testing.
            </li>
            <li>
              <strong>No pre-test training required.</strong> The test includes its own learning material, and it can be
              retaken at any time.
            </li>
            <li>
              <strong>Part 107 pilots flying for fun under the exception need it too.</strong> A Part 107 certificate holder
              can fly recreationally under Part 107 rules, but per the AIM must take and pass TRUST to fly under 49 U.S.C.
              44809 instead.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "how-to-take-trust",
      title: "How do you take the TRUST test, step by step?",
      tocLabel: "How to take it",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Choose an FAA-approved test administrator",
                body: (
                  <>
                    The FAA&apos;s <Ext href={FAA_TRUST}>list of TRUST test administrators</Ext> currently names 16,
                    including the Academy of Model Aeronautics, Boy Scouts of America, Embry-Riddle Aeronautical University,
                    Pilot Institute, Proctorio and UAV Coach. The FAA writes the content; the administrators host the test.
                    Start from the FAA&apos;s list rather than a search ad, so you land on an approved site.
                  </>
                ),
              },
              {
                title: "Work through the lessons and questions",
                body: (
                  <>
                    Expect short sections on airspace, flying near people and other aircraft, and the recreational rules.
                    The FAA says every question is correctable to 100% before the certificate is issued, so a wrong answer
                    only means trying again.
                  </>
                ),
              },
              {
                title: "Download, save or print your certificate",
                body: (
                  <>
                    The FAA is direct about this step: test administrators do not keep a record of your certificate. Save
                    the file somewhere you&apos;ll still have it in a year and keep a copy on your phone.
                  </>
                ),
              },
              {
                title: "Carry it every time you fly",
                body: (
                  <>
                    You must present the certificate if asked by law enforcement. If you lose it, the FAA says you&apos;ll
                    need to take TRUST again; since it&apos;s free, that costs you time, not money.
                  </>
                ),
              },
            ]}
          />
          <p>
            Most people finish in one sitting. Because the test is open to everyone and can&apos;t be failed, the value is in
            actually reading the material: it&apos;s the same airspace and right-of-way thinking that keeps you out of
            trouble later.
          </p>
        </>
      ),
    },
    {
      id: "other-recreational-rules",
      title: "What else do recreational flyers need besides TRUST?",
      tocLabel: "Other rules for fun flying",
      body: () => (
        <>
          <p>
            The certificate is one item on a list. The FAA&apos;s{" "}
            <Ext href={FAA_REC}>recreational flyers page</Ext> summarizes the rest of the exception:
          </p>
          <ul>
            <li>Fly only for recreation (personal enjoyment).</li>
            <li>Follow the safety guidelines of an FAA-recognized community-based organization.</li>
            <li>
              Keep the drone within visual line of sight, or use a visual observer standing next to you and in direct
              communication.
            </li>
            <li>Give way to, and don&apos;t interfere with, other aircraft.</li>
            <li>
              In controlled airspace (Class B, C, D and surface Class E), fly only with prior authorization through LAANC or
              DroneZone, at or below the authorized altitude. In Class G, stay at or below <BlogLink slug="drone-altitude-limit-400-feet">400 feet</BlogLink>.
            </li>
            <li>
              Register the drone if it weighs 250 grams (0.55 lb) or more, mark it with the registration number, and carry
              proof of registration.
            </li>
            <li>If the drone needs a registration number, it must also broadcast Remote ID (or fly in a FRIA).</li>
          </ul>
          <p>
            Registration for recreational flyers costs $5, covers every drone in your inventory and lasts three years,
            according to the FAA&apos;s <Ext href={FAA_REGISTER}>registration page</Ext>. Part 107 registration is $5 per
            drone. The full walkthrough is in{" "}
            <BlogLink slug="how-to-register-drone-faa">how to register a drone with the FAA</BlogLink>, and the broadcast
            rules are in <BlogLink slug="remote-id-drone-requirements">Remote ID drone requirements</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "trust-vs-part-107",
      title: "When do you need Part 107 instead of TRUST?",
      tocLabel: "TRUST vs Part 107",
      body: () => (
        <>
          <p>
            Whenever the flight isn&apos;t purely for fun. The FAA warns that payment isn&apos;t the test: &quot;Compensation,
            or the lack of it, is not what determines if a flight was recreational.&quot; Its own{" "}
            <Ext href={FAA_REC}>examples of Part 107 flights</Ext> include taking photos to help sell a property or service,
            <BlogLink slug="drone-roof-inspection-pricing">roof inspections</BlogLink>, and photographing a high school football game for the school&apos;s website. Volunteering your
            drone for a nonprofit counts as non-recreational too. The FAA&apos;s advice: when in doubt, assume Part 107.
          </p>
          <ComparisonTable
            caption="TRUST certificate vs Part 107 Remote Pilot Certificate"
            columns={["", "TRUST (recreational)", "Part 107 (commercial and other work)"]}
            rows={[
              ["Who it's for", "Flying purely for personal enjoyment", "Any flight that isn't purely recreational"],
              ["Cost", "Free", "About $175 at a testing center (FAA FAQ)"],
              ["Where you take it", "Online, through an FAA-approved administrator", "In person at an FAA-approved testing center"],
              ["Can you fail?", "No, answers are correctable to 100%", "Yes, 70% needed; wait 14 days to retake"],
              ["Minimum age", "None", "16"],
              ["Staying current", "Once and done", "Free online recurrent training every 24 calendar months"],
              ["Drone registration", "$5 for your whole inventory, 3 years", "$5 per drone, 3 years"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_TRUST}>FAA TRUST</Ext>, <Ext href={FAA_AIM_11_5}>AIM 11-5</Ext>,{" "}
                <Ext href={FAA_COMMERCIAL}>FAA Part 107 overview</Ext>, <Ext href={FAA_TEST_COST}>FAA cost FAQ</Ext> and{" "}
                <Ext href={FAA_REGISTER}>FAA registration</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            If you&apos;re not sure which side a flight falls on, the FAA has a short{" "}
            <Ext href={FAA_USER_TOOL}>user identification tool</Ext> that asks what you&apos;re doing and tells you which
            rules apply. The longer answer, with edge cases like flying a friend&apos;s listing for free, is in{" "}
            <BlogLink slug="do-you-need-license-to-fly-drone">do you need a license to fly a drone</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "moving-to-part-107",
      title: "How hard is it to go from TRUST to Part 107?",
      tocLabel: "Moving up to Part 107",
      body: () => (
        <>
          <p>
            Harder than TRUST, but very doable. To be eligible, the FAA says you must be at least 16, able to read, write,
            speak and understand English, and physically and mentally fit to fly safely. You get an FAA Tracking Number in
            IACRA, book the knowledge test, pass it, then apply for the certificate in IACRA.
          </p>
          <p>
            I passed my Part 107 test with a 92 (70 is the passing score) after one to two weeks of study. TRUST taught me
            the habits; the Part 107 material went much deeper on sectional charts, weather reports, loading and <BlogLink slug="laanc-explained">airspace
            authorizations</BlogLink>. The <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> lays out what to study,
            and the free <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink> shows where you
            stand before you pay for the real one. For the formal definition of the certificate, see{" "}
            <SiteLink href="/glossary#part-107">Part 107</SiteLink> in the glossary.
          </p>
          <ProductCallout title="Going pro after Part 107? Run the jobs in one place" href="/how-it-works">
            <p>
              Once agents start asking for aerials, ShootPortal handles the business side: a website where clients see an
              instant estimate and book, a shoot calendar that accounts for drive time, and branded galleries that can hold
              downloads until the invoice is paid. It doesn&apos;t log flights or file airspace requests; your FAA tools
              still do that.
            </p>
          </ProductCallout>
          <p>
            More on what that setup looks like for aerial work is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page, and{" "}
            <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>{" "}
            covers the steps after the certificate.
          </p>
          <KeyTakeaways
            items={[
              <>TRUST is free, online and can&apos;t be failed. Save the certificate: nobody else keeps a copy.</>,
              <>It covers flying purely for fun, never work, and it doesn&apos;t expire.</>,
              <>Photos for a listing, an inspection or a business are Part 107 flights, paid or not.</>,
              <>Registration (250 g and up) and Remote ID still apply to recreational flyers.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does the TRUST certificate expire?",
      answerText:
        "No. The FAA's Aeronautical Information Manual describes TRUST as taken on a once-and-done basis with no recurrent testing. If you lose the certificate, you have to take the test again.",
      answer: (
        <p>
          No. The FAA&apos;s <Ext href={FAA_AIM_11_5}>Aeronautical Information Manual</Ext> describes TRUST as taken on a
          once-and-done basis with no recurrent testing. If you lose the certificate, you have to take the test again.
        </p>
      ),
    },
    {
      question: "How much does the TRUST test cost?",
      answerText:
        "Nothing. The FAA says all approved TRUST test administrators offer the test free. Be wary of any site that charges for the certificate itself.",
      answer: (
        <p>
          Nothing. The FAA says all approved TRUST test administrators offer the test free (
          <Ext href={FAA_TRUST}>FAA TRUST page</Ext>). Be wary of any site that charges for the certificate itself.
        </p>
      ),
    },
    {
      question: "Can I fly real estate photos with a TRUST certificate?",
      answerText:
        "No. The FAA lists taking photos to help sell a property as a Part 107 operation, whether or not you are paid. You need a Part 107 Remote Pilot Certificate and a drone registered under Part 107.",
      answer: (
        <p>
          No. The FAA lists taking photos to help sell a property as a Part 107 operation, whether or not you are paid (
          <Ext href={FAA_REC}>FAA</Ext>). You need a Part 107 Remote Pilot Certificate and a drone registered under Part
          107.
        </p>
      ),
    },
    {
      question: "I lost my TRUST certificate. What now?",
      answerText:
        "Take the test again. The FAA says test administrators don't keep a record of certificates, so there's nothing to look up. It's free, and this time keep a saved copy on your phone.",
      answer: (
        <p>
          Take the test again. The FAA says test administrators don&apos;t keep a record of certificates, so there&apos;s
          nothing to look up. It&apos;s free, and this time keep a saved copy on your phone.
        </p>
      ),
    },
    {
      question: "Do kids need to take TRUST?",
      answerText:
        "Yes, if they fly recreationally. There is no minimum age to take TRUST, per the FAA. Note that drone registration requires the owner to be 13 or older; an adult registers for a younger child.",
      answer: (
        <p>
          Yes, if they fly recreationally. There is no minimum age to take TRUST, per the FAA (
          <Ext href={FAA_AIM_11_5}>AIM 11-5</Ext>). Note that drone registration requires the owner to be 13 or older; an
          adult registers for a younger child (<Ext href={FAA_REGISTER}>FAA</Ext>).
        </p>
      ),
    },
  ],
  related: ["how-to-get-part-107-license", "do-you-need-license-to-fly-drone", "how-to-register-drone-faa"],
  cta: {
    title: "Ready to fly for clients, not just for fun?",
    body: "Put your aerial packages on a booking site with instant estimates, schedule shoots around real drive time, and deliver the finals in a branded gallery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
