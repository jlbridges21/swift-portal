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

const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FAA_AIRSPACE_AUTH = "https://www.faa.gov/uas/commercial_operators/part_107_airspace_authorizations";
const FAA_UASFM = "https://www.faa.gov/uas/commercial_operators/uas_facility_maps";
const UASFM_VIEWER = "https://faa.maps.arcgis.com/apps/webappviewer/index.html?id=9c2e4406710048e19806ebf6a06754ad";
const FAA_TFR = "https://www.faa.gov/uas/getting_started/temporary_flight_restrictions";
const TFR_LIST = "https://tfr.faa.gov/tfr3/?page=list";
const ECFR_107_41 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.41";
const ECFR_107_45 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.45";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";

export const article: BlogArticle = {
  slug: "laanc-explained",
  title: "LAANC Explained: How Drone Pilots Get Airspace Authorization Near Airports",
  seoTitle: "LAANC Explained: Drone Authorization Near Airports",
  description:
    "LAANC gives drone pilots near-real-time FAA authorization in controlled airspace up to UAS Facility Map altitudes. See how to request it, step by step.",
  excerpt:
    "What LAANC is and what it isn't: the controlled airspace it covers, how UAS Facility Map altitudes work, near-real-time requests versus further coordination, the FAA-approved apps you request it through, what it doesn't cover, and a step-by-step example for a real estate shoot near an airport.",
  category: "drone-business",
  authorId: "jackson-bridges",
  updatedAt: "2026-12-16",
  publishedAt: "2026-12-16",
  primaryKeyword: "laanc",
  secondaryKeywords: [
    "laanc authorization",
    "what is laanc",
    "laanc drone",
    "how to get laanc authorization",
    "laanc further coordination",
    "uas facility map",
    "laanc apps",
    "part 107 airspace authorization",
  ],
  readingMinutes: 7,
  cover: {
    variant: "drone",
    tint: "amber",
    label: "Airspace Guide",
    alt: "Illustration of a drone flying over a map grid on an amber background",
  },
  quickAnswer: {
    heading: "What is LAANC?",
    points: [
      <>
        <strong>LAANC</strong> (Low Altitude Authorization and Notification Capability) is the FAA system that gives drone
        pilots airspace authorization in controlled airspace near airports, often in near real time.
      </>,
      <>
        <strong>It covers</strong> Class B, C, D and surface-area Class E, at or below 400 feet, where Part 107 requires
        prior ATC authorization.
      </>,
      <>
        <strong>Near-real-time approval</strong> works up to the altitude on the FAA&apos;s UAS Facility Map grid. Higher
        (up to 400 feet) needs a further coordination request, filed at least 72 hours ahead.
      </>,
      <>
        <strong>You request it through FAA-approved apps</strong> (UAS Service Suppliers), such as Aloft, Airspace Link,
        AutoPylot or UASidekick.
      </>,
      <>
        <strong>It doesn&apos;t cover</strong> TFRs, restricted areas, waivers or any other Part 107 rule.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>LAANC</strong> is the FAA&apos;s Low Altitude Authorization and Notification Capability: a system that lets
        drone pilots request authorization to fly in controlled airspace around airports through FAA-approved apps, and
        often get it in near real time. It covers flights <BlogLink slug="drone-altitude-limit-400-feet">at or below 400 feet</BlogLink>, and the quick approvals go up to the
        altitudes shown on the FAA&apos;s UAS Facility Maps.
      </p>
      <p>
        For real estate and other commercial pilots, LAANC is what turns a listing three miles from a towered airport from
        a weeks-long paperwork job into a request you can file from your phone. This guide explains which airspace it
        covers, how the two kinds of request work, what LAANC doesn&apos;t do, and a step-by-step example of a listing
        shoot near an airport. If you need a refresher on which classes need authorization at all, start with{" "}
        <BlogLink slug="drone-airspace-classes">drone airspace classes</BlogLink>.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          This guide is based on FAA.gov and the eCFR as of December 2026. The FAA updates LAANC, its list of approved
          suppliers and its processing times, so check the FAA&apos;s <Ext href={FAA_LAANC}>LAANC page</Ext> before you
          rely on any detail here. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-laanc",
      title: "What is LAANC, and why do drone pilots need it?",
      tocLabel: "What LAANC is",
      body: () => (
        <>
          <p>
            Under <Ext href={ECFR_107_41}>14 CFR 107.41</Ext>, you can&apos;t fly a small drone in Class B, Class C or
            Class D airspace, or within the surface area of Class E airspace designated for an airport, without prior
            authorization from Air Traffic Control. That is what the glossary calls{" "}
            <SiteLink href="/glossary#controlled-airspace">controlled airspace</SiteLink>, and it covers the land around a
            lot of airports, including neighborhoods full of listings.
          </p>
          <p>
            LAANC automates that authorization. According to the FAA&apos;s <Ext href={FAA_LAANC}>LAANC page</Ext>, your
            request is checked against several FAA data sources, including UAS Facility Maps, special use airspace,
            airports and airspace classes, temporary flight restrictions and NOTAMs. If it fits, you can be approved in near
            real time. Unless your authorization says so, you don&apos;t need to call the tower before you fly.
          </p>
          <p>
            LAANC is available to Part 107 pilots and to recreational flyers, though only Part 107 pilots can use further
            coordination requests.
          </p>
        </>
      ),
    },
    {
      id: "facility-maps",
      title: "What altitudes can LAANC approve? UAS Facility Maps explained",
      tocLabel: "UAS Facility Maps",
      body: () => (
        <>
          <p>
            The FAA divides the controlled airspace around each airport into a grid. Each square on the{" "}
            <Ext href={FAA_UASFM}>UAS Facility Map</Ext> shows the maximum altitude, in feet above ground, at which the FAA
            may authorize Part 107 flights there without extra safety analysis. Values run from 0 feet up to 400 feet, and
            they can change from one square to the next.
          </p>
          <p>
            Two points matter. First, the maps are informational: they don&apos;t authorize anything on their own, and you
            still need a request through LAANC or FAADroneZone. Second, the grid altitude decides which kind of LAANC request
            you file. You can browse every map in the FAA&apos;s <Ext href={UASFM_VIEWER}>UAS Facility Map viewer</Ext>, and
            <BlogLink slug="best-laanc-apps">LAANC apps</BlogLink> show the grid value for your location automatically.
          </p>
        </>
      ),
    },
    {
      id: "request-types",
      title: "What's the difference between near-real-time and further coordination?",
      tocLabel: "Two request types",
      body: () => (
        <>
          <ComparisonTable
            caption="LAANC request types (FAA LAANC and Part 107 Airspace Authorizations pages)"
            columns={["", "Near-real-time request", "Further coordination request"]}
            rows={[
              ["Altitude", "At or below the UAS Facility Map grid value", "Above the grid value, up to 400 feet"],
              ["Who can use it", "Part 107 pilots and recreational flyers", "Part 107 pilots only"],
              ["Who approves", "Automated", "Reviewed by the Air Traffic Manager for that airspace"],
              ["When to file", "Up to 90 days ahead, or on the day you fly", "At least 72 hours before, and up to 90 days ahead"],
              ["Typical answer", "Near real time", "Manual; if denied, the facility may say what to change"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_LAANC}>FAA LAANC</Ext> and{" "}
                <Ext href={FAA_AIRSPACE_AUTH}>Part 107 Airspace Authorizations</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            Further coordination also covers 0-foot grids, except for flights on the airport itself, according to the
            FAA&apos;s <Ext href={FAA_AIRSPACE_AUTH}>airspace authorization page</Ext>. If an airport isn&apos;t
            LAANC-enabled, you apply through FAADroneZone instead. Those requests are processed by hand, and the FAA says
            they have historically taken up to eight weeks, so plan well ahead.
          </p>
        </>
      ),
    },
    {
      id: "how-to-request",
      title: "How do you request LAANC authorization?",
      tocLabel: "How to request",
      body: () => (
        <>
          <p>
            You don&apos;t request LAANC from the FAA directly. You use an app or website from a company the FAA has
            approved as a UAS Service Supplier (USS). The FAA&apos;s <Ext href={FAA_LAANC}>LAANC page</Ext> lists them;
            as of December 2026, suppliers offering public LAANC services include Aloft, Airspace Link, AutoPylot, Avision,
            FlightLoop, UASidekick and Wing, among others. Each listing shows whether it supports near-real-time requests,
            further coordination, iOS, Android or desktop. The FAA notes that listing a company isn&apos;t an endorsement.
          </p>
          <p>
            The FAA&apos;s <Ext href={FAA_AIRSPACE_AUTH}>instructions</Ext> boil a request down to three choices: the exact
            time, the altitude and the location where you&apos;ll fly. Keep the altitude at or below the grid value for a
            near-real-time approval; the app shows that value for you. Approval comes back through the app, and you fly
            inside the area, altitude and time window it gives you.
          </p>
        </>
      ),
    },
    {
      id: "what-laanc-doesnt-cover",
      title: "What doesn't LAANC cover?",
      tocLabel: "What it doesn't cover",
      body: () => (
        <>
          <p>
            The FAA is direct about this: LAANC provides airspace authorizations only. You still check NOTAMs and weather and
            follow every airspace restriction. In practice, an approved LAANC request does not:
          </p>
          <ul>
            <li>
              <strong>Override a TFR.</strong> A{" "}
              <SiteLink href="/glossary#tfr">temporary flight restriction</SiteLink> can appear after you file, for
              example around a disaster response or a security event. Check the FAA&apos;s <Ext href={TFR_LIST}>TFR list</Ext>{" "}
              on the day; the FAA&apos;s <Ext href={FAA_TFR}>TFR page</Ext> explains how pilots who need to fly in one apply.
            </li>
            <li>
              <strong>Open prohibited or restricted areas.</strong> Those need permission from the using or controlling
              agency (<Ext href={ECFR_107_45}>14 CFR 107.45</Ext>).
            </li>
            <li>
              <strong>Waive other Part 107 rules.</strong> Altitude, visibility and cloud limits (
              <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>), visual line of sight, night lighting and operations over people
              all still apply. If a flight <BlogLink slug="part-107-waiver-how-to-apply">needs a waiver</BlogLink> and an airspace authorization, apply for the waiver in the FAA&apos;s
              AIS Services portal and for the authorization through FAADroneZone, which the FAA says still handles
              authorizations.
            </li>
            <li>
              <strong>Replace <BlogLink slug="fly-drone-over-private-property">landowner permission</BlogLink> or local rules.</strong> LAANC is about airspace. Where you take off and
              land, and what the client and neighbors expect, is still on you.
            </li>
          </ul>
          <p>
            And in Class G airspace, you don&apos;t need LAANC at all, because no airspace authorization is required there.
          </p>
        </>
      ),
    },
    {
      id: "real-estate-example",
      title: "How do you use LAANC for a real estate shoot near an airport?",
      tocLabel: "Real estate example",
      body: () => (
        <>
          <p>
            Here&apos;s how a typical request goes for a listing near a towered airport. The grid values are an example;
            your map will show the real ones for your address.
          </p>
          <Steps
            items={[
              {
                title: "Check the address when the agent books",
                body: (
                  <>
                    Drop the address into your LAANC app or a sectional chart. Say it falls inside the dashed blue Class D
                    boundary, in a grid square marked 100 feet.
                  </>
                ),
              },
              {
                title: "Match the shot list to the grid",
                body: (
                  <>
                    If the elevated front, rear and neighborhood shots work at 100 feet or lower, you can use a
                    near-real-time request. If the agent wants a high wide shot that needs 200 feet, you&apos;ll need
                    further coordination.
                  </>
                ),
              },
              {
                title: "File the right request",
                body: (
                  <>
                    For 100 feet, submit a near-real-time request for the shoot date and window, drawn tightly around the
                    property. For 200 feet, file a further coordination request at least 72 hours before the shoot, and have
                    a backup plan at 100 feet in case it&apos;s denied.
                  </>
                ),
              },
              {
                title: "Re-check on the day",
                body: (
                  <>
                    Before launch, check for new TFRs and NOTAMs, the weather, and that your authorization still matches the
                    time you&apos;ll actually fly. If the shoot slips outside the window, file a new request.
                  </>
                ),
              },
              {
                title: "Fly inside the box",
                body: (
                  <>
                    Stay within the authorized area, altitude and time, keep the drone in sight, and watch for manned
                    aircraft, which always have the right of way.
                  </>
                ),
              },
            ]}
          />
          <p>
            Airport-area jobs take extra planning time, and sometimes a second trip when a request is denied or a TFR pops
            up. That time belongs in the price; the guide to{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink> shows how
            to put airspace work on its own line.
          </p>
          <ProductCallout title="Quote the airport-area shoot before you file" href="/how-it-works">
            <p>
              In ShootPortal, send an estimate with a separate line for airspace planning, show a valid-until date, and let the
              agent approve it online. If the plan changes after a denied request, send a new version instead of starting
              over.
            </p>
          </ProductCallout>
          <p>
            More on running aerial jobs end to end is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page. And
            if you&apos;re still working toward your certificate, the{" "}
            <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> covers LAANC and airspace as they appear
            on the test.
          </p>
          <KeyTakeaways
            items={[
              <>LAANC handles ATC authorization for Class B, C, D and surface-area E, at or below 400 feet.</>,
              <>At or below the UAS Facility Map grid: near-real-time approval. Above it: further coordination, 72 hours ahead.</>,
              <>Request through an FAA-approved UAS Service Supplier app.</>,
              <>It&apos;s airspace authorization only. TFRs, NOTAMs and every other Part 107 rule still apply.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is LAANC free?",
      answerText:
        "The FAA doesn't list a fee for LAANC authorizations, but you request them through a third-party app, and each supplier sets its own terms. Check the supplier's site; the FAA's LAANC page links to each one.",
      answer: (
        <p>
          The FAA doesn&apos;t list a fee for LAANC authorizations, but you request them through a third-party app, and
          each supplier sets its own terms. Check the supplier&apos;s site; the FAA&apos;s{" "}
          <Ext href={FAA_LAANC}>LAANC page</Ext> links to each one.
        </p>
      ),
    },
    {
      question: "How far in advance can I request LAANC?",
      answerText:
        "Up to 90 days before the flight, according to the FAA. Further coordination requests (above the UAS Facility Map altitude) must be filed at least 72 hours before the start time.",
      answer: (
        <p>
          Up to 90 days before the flight, according to the FAA. Further coordination requests (above the UAS Facility Map
          altitude) must be filed at least 72 hours before the start time (
          <Ext href={FAA_AIRSPACE_AUTH}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Do I need LAANC in Class G airspace?",
      answerText:
        "No. Part 107 requires prior ATC authorization only in Class B, C, D and the surface area of Class E around an airport (14 CFR 107.41). In Class G, all other Part 107 rules still apply.",
      answer: (
        <p>
          No. Part 107 requires prior ATC authorization only in Class B, C, D and the surface area of Class E around an
          airport (<Ext href={ECFR_107_41}>14 CFR 107.41</Ext>). In Class G, all other Part 107 rules still apply.
        </p>
      ),
    },
    {
      question: "What if the airport isn't LAANC-enabled?",
      answerText:
        "Apply for a Part 107 airspace authorization through FAADroneZone. Those requests are processed manually, and the FAA says processing has historically taken up to eight weeks.",
      answer: (
        <p>
          Apply for a Part 107 airspace authorization through FAADroneZone. Those requests are processed manually, and the
          FAA says processing has historically taken up to eight weeks (<Ext href={FAA_AIRSPACE_AUTH}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Do I have to call the tower after I get LAANC approval?",
      answerText:
        "Not unless your authorization specifically asks you to, according to the FAA's LAANC page. Follow any conditions written in the authorization.",
      answer: (
        <p>
          Not unless your authorization specifically asks you to, according to the FAA&apos;s{" "}
          <Ext href={FAA_LAANC}>LAANC page</Ext>. Follow any conditions written in the authorization.
        </p>
      ),
    },
  ],
  related: ["drone-airspace-classes", "real-estate-drone-photography-pricing", "part-107-study-guide"],
  cta: {
    title: "Spend your time on the airspace, not the admin.",
    body: "Clients request the shoot and see an instant estimate, you book it around real drive time, and the aerials go out in a branded gallery that can unlock downloads when the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
