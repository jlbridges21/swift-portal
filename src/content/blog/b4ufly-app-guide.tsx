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

const FAA_B4UFLY = "https://www.faa.gov/uas/getting_started/b4ufly";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FAA_RECREATIONAL = "https://www.faa.gov/uas/recreational_flyers";
const FAA_TFR = "https://www.faa.gov/uas/getting_started/temporary_flight_restrictions";
const TFR_LIST = "https://tfr.faa.gov/tfr3/?page=list";
const ECFR_107_41 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.41";
const ECFR_107_49 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.49";
const NPS_UAS = "https://www.nps.gov/articles/unmanned-aircraft-in-the-national-parks.htm";
const FAA_STATE_LOCAL = "https://www.faa.gov/sites/faa.gov/files/State-Local-Regulation-of-Unmanned-Aircraft-Systems-Fact-Sheet.pdf";

export const article: BlogArticle = {
  slug: "b4ufly-app-guide",
  title: "B4UFLY app: how to check where you can fly a drone",
  seoTitle: "B4UFLY app: how to check where you can fly a drone",
  description:
    "B4UFLY is the FAA's free airspace check, offered through six approved apps since 2024. It shows where you can fly but grants no authorization. Steps inside.",
  excerpt:
    "B4UFLY is the FAA service that shows recreational flyers where they can and can't fly. Since February 2024 it comes through six FAA-approved apps instead of one FAA app. Here is which apps offer it, how to run a check step by step, what the result means, and what B4UFLY doesn't do, including authorization near airports.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-30",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "b4ufly",
  secondaryKeywords: [
    "b4ufly app",
    "b4ufly faa",
    "where can i fly my drone",
    "faa drone map app",
    "b4ufly app replacement",
    "can i fly my drone here",
    "drone no fly zone app",
  ],
  readingMinutes: 7,
  cover: {
    variant: "checklist",
    tint: "amber",
    label: "How-to",
    alt: "Illustration of a checklist on an amber background",
  },
  quickAnswer: {
    heading: "What is B4UFLY?",
    points: [
      <>
        <strong>B4UFLY</strong> is the FAA&apos;s service that shows recreational flyers where they can and can&apos;t
        fly.
      </>,
      <>
        <strong>Since February 1, 2024</strong> it comes through six FAA-approved providers: Airspace Link, Aloft,
        AutoPylot, Avision, FlightLoop and UASidekick.
      </>,
      <>
        <strong>It shows</strong> controlled and special use airspace, airports, TFRs, national parks, critical
        infrastructure and military training routes.
      </>,
      <>
        <strong>It doesn&apos;t authorize anything.</strong> Near airports you still need LAANC or DroneZone approval.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>B4UFLY</strong> is the FAA&apos;s free service that shows where recreational drone flyers can and
        can&apos;t fly. Since February 1, 2024, you get it through apps from six FAA-approved companies rather than a
        single FAA app; each shows airspace, airports, flight restrictions and a status that tells you whether it&apos;s
        safe to fly at a spot.
      </p>
      <p>
        B4UFLY is situational awareness, not permission. This guide lists the approved apps, walks through a check step
        by step, explains what the result means and what B4UFLY doesn&apos;t cover, and shows how <BlogLink slug="how-to-get-part-107-license">Part 107 pilots</BlogLink> use it
        alongside LAANC.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on FAA.gov, the eCFR and NPS.gov as of December 16, 2026. The FAA updates its list of B4UFLY providers, so
          check the FAA&apos;s <Ext href={FAA_B4UFLY}>B4UFLY page</Ext> before relying on any detail here. Not legal
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "which-app",
      title: "Which apps offer B4UFLY now?",
      tocLabel: "Approved apps",
      body: () => (
        <>
          <p>
            The FAA used to publish one B4UFLY app. Now, according to the FAA&apos;s{" "}
            <Ext href={FAA_B4UFLY}>B4UFLY page</Ext>, six approved companies provide B4UFLY on mobile and desktop. Every one
            of them is also an FAA-approved LAANC supplier, so the same app that tells you where you can fly can usually
            request authorization near an airport too.
          </p>
          <ComparisonTable
            caption="FAA-approved B4UFLY providers (FAA B4UFLY page, checked December 16, 2026)"
            columns={["Provider", "iOS", "Android", "Desktop"]}
            rows={[
              ["Airspace Link", "Yes", "Yes", "Yes"],
              ["Aloft", "Yes", "Yes", "Yes"],
              ["AutoPylot", "Yes", "Yes", "Yes"],
              ["Avision", "Yes", "Yes", "Yes"],
              ["FlightLoop", "No", "No", "Yes"],
              ["UASidekick", "Yes", "Yes", "Yes"],
            ]}
            note={
              <>
                Source: <Ext href={FAA_B4UFLY}>FAA B4UFLY</Ext>. The FAA links each provider from that page; start there
                so you download the right app.
              </>
            }
          />
          <p>
            Which one you pick matters less than using one every time. If you&apos;re a Part 107 pilot, choose the one
            whose LAANC workflow you like; our roundup of the{" "}
            <BlogLink slug="best-laanc-apps">best LAANC apps</BlogLink> compares them for working pilots.
          </p>
        </>
      ),
    },
    {
      id: "what-it-shows",
      title: "What does B4UFLY show you?",
      tocLabel: "What it shows",
      body: () => (
        <>
          <p>The FAA lists these key features of every B4UFLY service:</p>
          <ul>
            <li>Controlled airspace, special use airspace, critical infrastructure, airports, national parks and military training routes.</li>
            <li>Temporary flight restrictions for special events.</li>
            <li>
              A clear status indicator that tells you whether it&apos;s safe to fly, for example that flying in the Special
              Flight Rules Area around Washington, D.C. is prohibited.
            </li>
            <li>Interactive maps with filters, and a search or movable pin to check any location.</li>
            <li>Links to other FAA drone resources.</li>
          </ul>
          <p>
            Each provider designs its own screens, so colors and labels differ from app to app. What doesn&apos;t change is
            the data underneath, which comes from the FAA. If you need a refresher on what each airspace class means, read{" "}
            <BlogLink slug="drone-airspace-classes">drone airspace classes explained</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "how-to-check",
      title: "How do you check a location with B4UFLY?",
      tocLabel: "Step-by-step check",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Download a B4UFLY app from the FAA's list",
                body: (
                  <>
                    Open the FAA&apos;s <Ext href={FAA_B4UFLY}>B4UFLY page</Ext> and follow the link for the provider you
                    chose, so you know the app is an approved one.
                  </>
                ),
              },
              {
                title: "Search the exact spot you'll launch from",
                body: (
                  <>
                    Type the address or move the pin to your takeoff point, not just the town. Airspace edges can run
                    through a neighborhood.
                  </>
                ),
              },
              {
                title: "Read the status, then the layers",
                body: (
                  <>
                    Look at the status first, then check which layers touch the spot: an airport&apos;s controlled
                    airspace, a TFR, a national park, a stadium or other restricted area.
                  </>
                ),
              },
              {
                title: "If it's controlled airspace, request authorization",
                body: (
                  <>
                    Near airports you need prior authorization. Request it through{" "}
                    <Ext href={FAA_LAANC}>LAANC</Ext> in an approved app or through DroneZone, and fly at or below the
                    altitude you&apos;re approved for.
                  </>
                ),
              },
              {
                title: "Check again on the day",
                body: (
                  <>
                    TFRs can appear at short notice. Re-run the check before you launch, and look at the FAA&apos;s{" "}
                    <Ext href={TFR_LIST}>TFR list</Ext> if anything is nearby.
                  </>
                ),
              },
              {
                title: "Then check the ground rules",
                body: (
                  <>
                    Confirm you&apos;re allowed to take off and land where you&apos;re standing: <BlogLink slug="fly-drone-over-private-property">private land needs the
                    owner&apos;s OK</BlogLink>, and parks and cities can set their own rules for launch sites.
                  </>
                ),
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "what-it-doesnt-do",
      title: "What doesn't B4UFLY do?",
      tocLabel: "What it doesn't do",
      body: () => (
        <>
          <ul>
            <li>
              <strong>It doesn&apos;t authorize flights.</strong> Recreational flyers need FAA authorization to fly in
              controlled airspace (Class B, C, D and surface Class E at airports), through LAANC or DroneZone, according to
              the FAA&apos;s <Ext href={FAA_RECREATIONAL}>recreational flyers page</Ext>. Part 107 pilots need it under{" "}
              <Ext href={ECFR_107_41}>14 CFR 107.41</Ext>. LAANC is covered in depth in{" "}
              <BlogLink slug="laanc-explained">LAANC explained</BlogLink>.
            </li>
            <li>
              <strong>It doesn&apos;t override a TFR.</strong> The FAA&apos;s <Ext href={FAA_TFR}>TFR page</Ext> explains
              how pilots who need to fly inside one apply. A <SiteLink href="/glossary#tfr">temporary flight
              restriction</SiteLink> beats whatever was true yesterday.
            </li>
            <li>
              <strong>It doesn&apos;t give land permission.</strong> National parks are a common trap: under an NPS policy
              memo still in force, superintendents prohibit launching, landing or operating drones on park lands and
              waters, with some exceptions (<Ext href={NPS_UAS}>NPS</Ext>). See{" "}
              <BlogLink slug="fly-drone-national-parks">flying a drone in national parks</BlogLink>.
            </li>
            <li>
              <strong>It doesn&apos;t cover <BlogLink slug="drone-laws-by-state">state and local law</BlogLink>.</strong> The FAA says states and cities can still regulate
              takeoff and landing sites, privacy and trespass (<Ext href={FAA_STATE_LOCAL}>FAA fact sheet</Ext>).
            </li>
            <li>
              <strong>It doesn&apos;t replace your preflight.</strong> Part 107 pilots must assess weather, local airspace,
              flight restrictions, and people and property on the ground before every flight (
              <Ext href={ECFR_107_49}>14 CFR 107.49</Ext>).
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "part-107-pilots",
      title: "Should Part 107 pilots use B4UFLY?",
      tocLabel: "For Part 107 pilots",
      body: () => (
        <>
          <p>
            The FAA describes B4UFLY as built for recreational flyers, but it says the service gives situational awareness
            to recreational flyers and other drone users. For a commercial pilot, a B4UFLY check is a fast first look when a
            job comes in; the actual work is in the authorization and the preflight. Because every B4UFLY provider is also a
            LAANC supplier, many working pilots simply use one app for both.
          </p>
          <p>
            On real estate jobs, check the address the day the request comes in, not the day of the shoot. If the listing
            sits in controlled airspace, you know before you quote whether the agent&apos;s high wide shot will fit under
            the altitude LAANC can approve, or whether you need to file early and plan a fallback.
          </p>
          <ProductCallout title="Check airspace when the request lands, not on shoot day" href="/how-it-works">
            <p>
              ShootPortal collects the property address with every booking request, so you can run your airspace check
              before you confirm. Quote any airspace planning as its own line on the estimate, and the client approves it
              online.
            </p>
          </ProductCallout>
          <p>
            The rest of the job, from booking to paid delivery, is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page. And
            if you&apos;re <BlogLink slug="part-107-study-guide">studying for your certificate</BlogLink>, airspace classification is one of the FAA&apos;s listed test topics; try the free{" "}
            <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>B4UFLY is the FAA&apos;s where-can-I-fly service, delivered by six approved apps since February 2024.</>,
              <>It shows airspace, airports, TFRs, national parks and more, with a status for each location.</>,
              <>It grants no authorization: use LAANC or DroneZone in controlled airspace.</>,
              <>Check the exact launch point, re-check on the day, and confirm land permission separately.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is the B4UFLY app free?",
      answerText:
        "The FAA describes B4UFLY as its service and lists six approved providers, but each provider runs its own app and sets its own terms. Check the provider's site from the FAA's B4UFLY page.",
      answer: (
        <p>
          The FAA describes B4UFLY as its service and lists six approved providers, but each provider runs its own app and
          sets its own terms. Check the provider&apos;s site from the FAA&apos;s <Ext href={FAA_B4UFLY}>B4UFLY page</Ext>.
        </p>
      ),
    },
    {
      question: "What happened to the original FAA B4UFLY app?",
      answerText:
        "Since February 1, 2024, the FAA delivers B4UFLY through approved companies instead. Its B4UFLY page lists Airspace Link, Aloft, AutoPylot, Avision, FlightLoop and UASidekick.",
      answer: (
        <p>
          Since February 1, 2024, the FAA delivers B4UFLY through approved companies instead. Its{" "}
          <Ext href={FAA_B4UFLY}>B4UFLY page</Ext> lists Airspace Link, Aloft, AutoPylot, Avision, FlightLoop and
          UASidekick.
        </p>
      ),
    },
    {
      question: "Does a green status in B4UFLY mean I'm authorized to fly?",
      answerText:
        "No. B4UFLY gives situational awareness. You still follow every rule for your type of flight, need LAANC or DroneZone authorization in controlled airspace, and need permission to take off and land where you are.",
      answer: (
        <p>
          No. B4UFLY gives situational awareness. You still follow every rule for your type of flight, need LAANC or
          DroneZone authorization in controlled airspace, and need permission to take off and land where you are.
        </p>
      ),
    },
    {
      question: "Can recreational flyers use LAANC?",
      answerText:
        "Yes. The FAA says recreational flyers can fly in controlled airspace only with prior authorization through LAANC or DroneZone. All six B4UFLY providers are also LAANC suppliers.",
      answer: (
        <p>
          Yes. The FAA says <BlogLink slug="trust-certificate-drone-test">recreational flyers</BlogLink> can fly in controlled airspace only with prior authorization through LAANC
          or DroneZone (<Ext href={FAA_RECREATIONAL}>FAA</Ext>). All six B4UFLY providers are also LAANC suppliers.
        </p>
      ),
    },
    {
      question: "Does B4UFLY show Remote ID requirements?",
      answerText:
        "The FAA's feature list doesn't include Remote ID. Separately, any drone that must be registered must broadcast Remote ID unless flown in an FAA-recognized identification area (FRIA).",
      answer: (
        <p>
          The FAA&apos;s feature list doesn&apos;t include Remote ID. Separately, any drone that must be registered must
          broadcast Remote ID unless flown in an FAA-recognized identification area (FRIA); see our{" "}
          <BlogLink slug="remote-id-drone-requirements">Remote ID requirements</BlogLink> guide.
        </p>
      ),
    },
  ],
  related: ["best-laanc-apps", "drone-airspace-classes", "laanc-explained"],
  cta: {
    title: "From airspace check to paid delivery",
    body: "Clients request the shoot with an instant estimate, you book it around real drive time, and the aerials go out in a branded gallery that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
