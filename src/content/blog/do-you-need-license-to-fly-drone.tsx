import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, InlineCta, SiteLink } from "@/components/blog/article-parts";

const FAA_RECREATIONAL = "https://www.faa.gov/uas/recreational_flyers";
const FAA_TRUST = "https://www.faa.gov/uas/recreational_fliers/knowledge_test_updates";
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const USC_44809 = "https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title49-section44809&num=0&edition=prelim";

export const article: BlogArticle = {
  slug: "do-you-need-license-to-fly-drone",
  title: "Do I need a license to fly a drone? Recreational vs commercial rules",
  seoTitle: "Do I need a license to fly a drone? Fun vs work rules",
  description:
    "Flying only for fun needs the free TRUST certificate, not a license. Any work flight needs a Part 107 Remote Pilot Certificate. See which rules apply to you.",
  excerpt:
    "If you fly purely for fun, you need the free TRUST certificate, not a pilot license. If the flight helps a business in any way, including photos to sell a house, you need an FAA Part 107 Remote Pilot Certificate. Here is how to tell which one applies and what each requires.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-19",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "do i need a license to fly a drone",
  secondaryKeywords: [
    "do you need a license to fly a drone",
    "drone license requirements",
    "recreational drone license",
    "do i need a license to fly a drone for fun",
    "commercial drone license",
    "part 107 vs trust",
    "drone pilot license usa",
  ],
  readingMinutes: 4,
  cover: {
    variant: "drone",
    tint: "teal",
    label: "Quick Answer",
    alt: "Illustration of a drone over a map grid on a teal background",
  },
  quickAnswer: {
    heading: "Do you need a license to fly a drone?",
    points: [
      <>
        <strong>Just for fun:</strong> no pilot license, but you must pass the free TRUST test and carry the certificate.
      </>,
      <>
        <strong>For any work or business:</strong> you need an FAA Remote Pilot Certificate under Part 107.
      </>,
      <>
        <strong>Getting paid isn&apos;t the test.</strong> Photos to help sell a property are Part 107 even if you
        aren&apos;t paid.
      </>,
      <>
        <strong>Registration is separate:</strong> $5 for three years; recreational drones under 250 grams are exempt.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Do I need a license to fly a drone? If you fly purely for fun, no: you need to pass the free Recreational UAS
        Safety Test (TRUST) and carry proof, but there is no pilot license. If the flight is for work or business in any
        form, yes: you need an FAA Remote Pilot Certificate, earned by passing the Part 107 knowledge test.
      </p>
      <p>
        The catch is that the FAA decides which side you are on by the purpose of the flight, not by whether money changed
        hands. Here is how to tell, and what each path requires.
      </p>
    </>
  ),
  sections: [
    {
      id: "which-rules",
      title: "How do you know if your flight is recreational or commercial?",
      tocLabel: "Recreational or commercial",
      body: () => (
        <>
          <p>
            The FAA&apos;s <Ext href={FAA_RECREATIONAL}>recreational flyers page</Ext> says compensation &quot;is not what
            determines if a flight was recreational or not.&quot; A recreational flight is one flown purely for personal
            enjoyment. The FAA&apos;s own examples of non-recreational Part 107 flights include taking photos to help sell a
            property, roof inspections, and photos of a high school game for the school&apos;s website. Volunteering your
            drone for a nonprofit can count too.
          </p>
          <p>
            The FAA&apos;s rule of thumb: when in doubt, assume Part 107. If you film your own vacation, that&apos;s
            recreational. If you film a friend&apos;s listing as a favor, that&apos;s Part 107.
          </p>
        </>
      ),
    },
    {
      id: "compare",
      title: "What does each path require?",
      tocLabel: "What each requires",
      body: () => (
        <>
          <ComparisonTable
            caption="Recreational vs Part 107 requirements (FAA.gov, checked December 16, 2026)"
            columns={["", "Recreational (49 U.S.C. 44809)", "Part 107 (work or business)"]}
            rows={[
              ["Credential", "TRUST completion certificate", "Remote Pilot Certificate"],
              ["Test", "Free online, through an FAA-approved test administrator", "Knowledge test at an FAA-approved testing center"],
              ["Minimum age", "No minimum listed for TRUST", "16"],
              ["Registration", "$5 for 3 years, covers all your drones; not required under 250 g", "$5 per drone for 3 years, any weight"],
              ["Keeping current", "Keep your certificate; if you lose it, retake TRUST", "Free online recurrent training every 24 calendar months"],
              ["Remote ID", "Required if the drone must be registered", "Required if the drone must be registered"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_RECREATIONAL}>FAA recreational flyers</Ext>,{" "}
                <Ext href={FAA_TRUST}>TRUST</Ext>, <Ext href={FAA_BECOME_PILOT}>Become a drone pilot</Ext> and{" "}
                <Ext href={FAA_REGISTER}>How to register your drone</Ext>.
              </>
            }
          />
          <p>
            Recreational flyers also follow the rules in <Ext href={USC_44809}>49 U.S.C. 44809</Ext>: fly only for
            enjoyment, follow the safety guidelines of an FAA-recognized community-based organization, keep the drone in
            visual line of sight, stay <BlogLink slug="drone-altitude-limit-400-feet">at or below 400 feet</BlogLink> in Class G airspace, and get authorization (through LAANC or
            DroneZone) before flying in controlled airspace. TRUST is free from every approved administrator, and you can
            correct answers until you pass. Our <BlogLink slug="trust-certificate-drone-test">TRUST certificate guide</BlogLink>{" "}
            walks through it.
          </p>
          <p>
            One more trap: the FAA says a drone registered as recreational can&apos;t be flown under Part 107, and a
            registration can&apos;t be switched between the two. If you move into paid work, <BlogLink slug="how-to-register-drone-faa">register it again</BlogLink> under Part
            107.
          </p>
        </>
      ),
    },
    {
      id: "part-107-path",
      title: "How do you get a Part 107 license?",
      tocLabel: "Getting Part 107",
      body: (ctx) => (
        <>
          <p>
            According to the FAA, you must be at least 16, able to read, speak, write and understand English, and fit to
            fly safely. You create an IACRA profile to get an FAA Tracking Number, book the &quot;Unmanned Aircraft General
            - Small&quot; test at an approved testing center, pass it, then apply for the{" "}
            <SiteLink href="/glossary#remote-pilot-certificate">Remote Pilot Certificate</SiteLink> in IACRA. After a TSA
            background check you can print a temporary certificate.
          </p>
          <p>
            When I took it, I passed with a 92 (70 is the passing score) after <BlogLink slug="part-107-study-guide">one to two weeks of study</BlogLink>. Our step-by-step{" "}
            <BlogLink slug="how-to-get-part-107-license">guide to getting your Part 107 license</BlogLink> covers every
            screen, and the free <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink> shows you
            where you stand before you book.
          </p>
          <InlineCta
            title="Licensed? Quote your first drone job with travel priced from real drive time"
            body="ShootPortal gives clients an instant estimate on your website, books the shoot around your calendar, and delivers the aerials in a branded gallery that can unlock downloads when the invoice is paid."
            trialDays={ctx.trialDays}
            href="/how-it-works"
            label="See how it works"
          />
          <Callout tone="note" title="Rules change">
            <p>
              Checked against FAA.gov on December 16, 2026. Always confirm on the FAA pages linked above before you fly.
              This is general information, not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a license to fly a drone under 250 grams?",
      answerText:
        "For fun, you still need to pass TRUST, but you don't have to register a drone under 250 grams. For work, you need a Part 107 certificate and must register the drone whatever it weighs.",
      answer: (
        <p>
          For fun, you still need to pass TRUST, but you don&apos;t have to register a drone under 250 grams. For work, you
          need a Part 107 certificate and must register the drone whatever it weighs (
          <Ext href={FAA_REGISTER}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Can I post my recreational drone videos on YouTube?",
      answerText:
        "The FAA judges the purpose of the flight, not where the footage ends up, and it says compensation alone doesn't decide it. If you fly to produce content for a business or channel you run, treat it as Part 107; when in doubt, the FAA says to assume Part 107.",
      answer: (
        <p>
          The FAA judges the purpose of the flight, not where the footage ends up, and it says compensation alone
          doesn&apos;t decide it. If you fly to produce content for a business or channel you run, treat it as Part 107;
          when in doubt, the FAA says to assume Part 107.
        </p>
      ),
    },
    {
      question: "How do I keep a Part 107 certificate current?",
      answerText:
        "To fly under Part 107, you must have completed the FAA's free online recurrent training within the previous 24 calendar months, and keep the certificate with you when you fly.",
      answer: (
        <p>
          To fly under Part 107, you must have completed the FAA&apos;s free online{" "}
          <BlogLink slug="part-107-recurrent-training">recurrent training</BlogLink> within the previous 24 calendar
          months, and keep the certificate with you when you fly (<Ext href={FAA_BECOME_PILOT}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Is the TRUST test really free?",
      answerText:
        "Yes. The FAA says every approved TRUST test administrator offers the test free, and you can correct answers until you pass. Save or print the certificate: administrators don't keep a copy, and if you lose it you have to take TRUST again.",
      answer: (
        <p>
          Yes. The FAA says every approved <Ext href={FAA_TRUST}>TRUST test administrator</Ext> offers the test free, and
          you can correct answers until you pass. Save or print the certificate: administrators don&apos;t keep a copy, and
          if you lose it you have to take TRUST again.
        </p>
      ),
    },
  ],
  related: ["how-to-get-part-107-license", "trust-certificate-drone-test", "how-to-register-drone-faa"],
  cta: {
    title: "Turn your Part 107 into booked jobs",
    body: "An instant estimate on your website, booking around real drive time, and aerials delivered in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
