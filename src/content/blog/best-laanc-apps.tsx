import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  Steps,
  ToolCard,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FAA_AIRSPACE_AUTH = "https://www.faa.gov/uas/commercial_operators/part_107_airspace_authorizations";
const ALOFT_LAANC = "https://www.aloft.ai/feature/laanc/";
const ALOFT_FREE = "https://www.aloft.ai/?p=84636";
const AIRSPACE_LINK = "https://airspacelink.com/laanc-for-pilots";
const AUTOPYLOT_LAANC = "https://www.autopylot.io/laanc/";
const AUTOPYLOT_PLUS = "https://www.autopylot.io/autopylot-plus/";
const UASIDEKICK_APP = "https://apps.apple.com/us/app/uasidekick/id1125028941";
const AVISION_PRICING = "https://avision.io/pricing/";
const WING_OPENSKY = "https://wing.com/opensky/";

export const article: BlogArticle = {
  slug: "best-laanc-apps",
  title: "Best LAANC app: Aloft, Airspace Link, AutoPylot and more compared",
  seoTitle: "Best LAANC App: 6 FAA-Approved Apps Compared (2026)",
  description:
    "The FAA lists 12 public LAANC suppliers, and Aloft, Airspace Link and AutoPylot approve Part 107 requests for free. Compare cost, platforms and features.",
  excerpt:
    "Which LAANC app should a Part 107 pilot use? A side-by-side look at Aloft, Airspace Link's AirHub Portal, AutoPylot, UASidekick, Avision and Wing OpenSky: what each costs for commercial requests, which support further coordination, which run on iOS, Android and desktop, and how to pick one for real estate and client work.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-20",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best laanc app",
  secondaryKeywords: [
    "laanc apps",
    "aloft app",
    "aloft air control",
    "airhub portal laanc",
    "autopylot laanc",
    "free laanc app",
    "laanc app for part 107",
    "faa approved laanc providers",
  ],
  readingMinutes: 10,
  cover: {
    variant: "versus",
    tint: "teal",
    label: "App Comparison",
    alt: "Illustration of two app panels compared side by side on a teal background",
  },
  quickAnswer: {
    heading: "Which LAANC app is best?",
    points: [
      <>
        <strong>Best free all-rounder: Aloft Air Control.</strong> Free for individual pilots, near-real-time LAANC, iOS,
        Android and web.
      </>,
      <>
        <strong>Best on a laptop: Airspace Link&apos;s AirHub Portal.</strong> Free Personal tier, runs in a browser and on
        both phone platforms, and the FAA lists it for further coordination.
      </>,
      <>
        <strong>Simplest free phone app: AutoPylot.</strong> Free Part 107 LAANC; it says it doesn&apos;t offer further
        coordination right now.
      </>,
      <>
        <strong>Paid but focused: UASidekick and Avision Pro</strong> charge for commercial LAANC and add logs, weather and
        team tools.
      </>,
      <>
        <strong>Any of them</strong> gets the same FAA answer. The app changes the workflow, not the approval.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>best LAANC app</strong> for most <BlogLink slug="how-to-get-part-107-license">Part 107 pilots</BlogLink> is a free one from an FAA-approved supplier: Aloft Air
        Control, Airspace Link&apos;s AirHub Portal or AutoPylot all file near-real-time LAANC requests at no cost. Pick
        between them on platform (phone, tablet or desktop), whether you need further coordination above the UAS Facility
        Map altitude, and what else you want in the same app, such as logs or weather.
      </p>
      <p>
        Every supplier sends your request to the same FAA system and gets the same automated answer, so no app gets you
        approved faster or higher than another. What differs is cost, how quickly you can draw the area on a small screen,
        and whether the app also handles the further coordination requests real estate pilots need near busy airports. This
        guide compares six apps from the FAA&apos;s approved list using each company&apos;s own pages. If you&apos;re new to
        how LAANC works, read <BlogLink slug="laanc-explained">LAANC explained</BlogLink> first.
      </p>
      <Callout tone="note" title="Checked December 16, 2026">
        <p>
          Supplier lists, prices and features change. The FAA&apos;s <Ext href={FAA_LAANC}>LAANC page</Ext> is the
          official list of approved suppliers, and the FAA notes that listing a company isn&apos;t an endorsement. Confirm
          prices on each app&apos;s own page before you subscribe. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-makes-a-good-laanc-app",
      title: "What should you look for in a LAANC app?",
      tocLabel: "What to look for",
      body: () => (
        <>
          <p>
            LAANC itself is an FAA service. The apps are front ends built by companies the FAA calls UAS Service Suppliers
            (USS). According to the FAA&apos;s <Ext href={FAA_LAANC}>LAANC page</Ext>, LAANC is available at 726 airports,
            requests are checked against UAS Facility Maps, special use airspace, TFRs and NOTAMs, and approved requests can
            come back in near real time. Because the approval logic is the FAA&apos;s, judge an app on these five things:
          </p>
          <ul>
            <li>
              <strong>Approved for what you fly.</strong> Part 107 near-real-time requests, Part 107 further coordination,
              and recreational (Section 44809) requests are separate checkboxes on the FAA list. Commercial pilots need the
              first two.
            </li>
            <li>
              <strong>Platforms.</strong> A phone app for the field, a desktop or web version for planning at your desk.
              Several suppliers offer only one or the other.
            </li>
            <li>
              <strong>Cost for Part 107 use.</strong> Some apps are free for commercial requests; others reserve Part 107
              LAANC for a paid plan.
            </li>
            <li>
              <strong>Area drawing and scheduling.</strong> How easy it is to draw a tight polygon around a listing and set
              the exact time window you&apos;ll fly.
            </li>
            <li>
              <strong>Extras.</strong> Weather, <BlogLink slug="drone-flight-log-apps">flight logs</BlogLink>, checklists, team accounts. Useful, but only if you&apos;d
              otherwise pay for them somewhere else.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "How do the LAANC apps compare side by side?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="Six FAA-approved LAANC apps compared (official sites and FAA LAANC list, December 16, 2026)"
            columns={["App", "Part 107 LAANC cost", "Further coordination", "iOS / Android / desktop"]}
            rows={[
              ["Aloft Air Control", "Free for individual pilots; Enterprise by quote", "Listed by FAA", "Yes / Yes / Yes"],
              ["Airspace Link AirHub Portal", "Free Personal tier; paid tiers for organizations", "Listed by FAA", "Yes / Yes / Yes"],
              ["AutoPylot", "Free; AutoPylot+ $3.99/month or $39.99/year adds weather and reports", "Says not offered at this time", "Yes / Yes / Yes"],
              ["UASidekick", "Commercial subscription $5.99/month or $59.99/year", "Listed by FAA", "Yes / Yes / Yes"],
              ["Avision", "Pro plan $10/month (free Basic is recreational only)", "Included in Pro", "Yes / Yes / Yes"],
              ["Wing OpenSky", "Free app", "Not listed by FAA", "Yes / Yes / No"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_LAANC}>FAA LAANC supplier table</Ext>, <Ext href={ALOFT_FREE}>Aloft</Ext>,{" "}
                <Ext href={AIRSPACE_LINK}>Airspace Link</Ext>, <Ext href={AUTOPYLOT_PLUS}>AutoPylot+</Ext>,{" "}
                <Ext href={UASIDEKICK_APP}>UASidekick App Store listing</Ext>, <Ext href={AVISION_PRICING}>Avision pricing</Ext>,{" "}
                <Ext href={WING_OPENSKY}>Wing OpenSky</Ext>. Prices exclude tax.
              </>
            }
          />
          <p>
            The FAA&apos;s table also lists AirMatrix, AstraUTM, FlightLoop, FlightReady, FlyFreely and SkedFlex as public
            LAANC suppliers. Most of those are built for organizations or offer only a desktop or only a mobile version, so
            they aren&apos;t reviewed one by one here.
          </p>
        </>
      ),
    },
    {
      id: "app-reviews",
      title: "Which LAANC app should you use? Each one reviewed",
      tocLabel: "Each app reviewed",
      body: () => (
        <>
          <ToolCard
            rank={1}
            id="app-aloft"
            name="Aloft Air Control"
            url={ALOFT_LAANC}
            tagline="The best-known free LAANC app, with planning and logging in the same account"
            pricing={
              <>
                Free for individual pilots, including near-real-time LAANC, airspace advisories and mission checklists.
                Enterprise plans are by quote. <Ext href={ALOFT_FREE}>Aloft FAQ</Ext>
              </>
            }
            bestFor="Solo Part 107 pilots who want one free app on the phone and the web."
            pros={[
              "Free for individuals, on iOS, Android and the web",
              "FAA lists it for near-real-time and further coordination requests",
              "Authorization areas up to 10 miles and up to five overlapping requests, per Aloft",
              "Night LAANC requests supported since 2021",
            ]}
            cons={[
              "Many features are pitched at enterprise fleets, so the app can feel busy for a single listing",
              "Some integrations are Enterprise only; check what your plan includes",
            ]}
          >
            <p>
              Aloft is the default pick for good reason: it&apos;s free for an individual pilot, it runs on every platform
              the FAA tracks, and its <Ext href={ALOFT_LAANC}>LAANC page</Ext> covers further coordination for flights
              above the grid altitude. It&apos;s also the app most other pilots will recognize if you ever need to share an
              authorization with a client or another operator.
            </p>
          </ToolCard>

          <ToolCard
            rank={2}
            id="app-airhub"
            name="Airspace Link AirHub Portal"
            url={AIRSPACE_LINK}
            tagline="A free airspace map and LAANC tool that works as well in a browser as on a phone"
            pricing={
              <>
                Free Personal tier covers airspace checks and simple operations; Starter, Team and Advanced tiers for
                organizations are priced on request. <Ext href={AIRSPACE_LINK}>Airspace Link</Ext>
              </>
            }
            bestFor="Pilots who plan jobs at a desk before they drive, and government or team operators."
            pros={[
              "Web, iOS and Android from one account",
              "Also an FAA-approved B4UFLY provider, so airspace awareness is built in",
              "FAA lists it for near-real-time and further coordination requests",
            ]}
            cons={[
              "Paid tiers are aimed at organizations and don't list prices publicly",
              "A similarly named app from another publisher exists; check the publisher before installing",
            ]}
          >
            <p>
              AirHub Portal shines when you plan from a laptop: you can map the listing, check the grid altitude and file
              the request with a mouse, then fly with the approval on your phone.
            </p>
          </ToolCard>

          <ToolCard
            rank={3}
            id="app-autopylot"
            name="AutoPylot"
            url={AUTOPYLOT_LAANC}
            tagline="A simple free LAANC and B4UFLY app with an optional paid weather upgrade"
            pricing={
              <>
                LAANC free for recreational, commercial and government operators. AutoPylot+ is $3.99/month or $39.99/year
                for advanced weather, PDF mission reports and CSV export. <Ext href={AUTOPYLOT_PLUS}>AutoPylot+</Ext>
              </>
            }
            bestFor="Pilots who mostly fly below the grid altitude and want the fewest taps."
            pros={[
              "Free Part 107 LAANC on web, iOS and Android",
              "Mission planning and custom checklists stay free",
              "Cheap optional upgrade for wind maps and reports",
            ]}
            cons={[
              "AutoPylot's LAANC page says it does not offer further coordination at this time, even though the FAA table lists it",
              "You'll need a second app for jobs above the grid altitude",
            ]}
          />

          <ToolCard
            rank={4}
            id="app-uasidekick"
            name="UASidekick"
            url={UASIDEKICK_APP}
            tagline="A paid subscription app that bundles LAANC with logs, NOTAM requests and weather"
            pricing={
              <>
                Commercial subscription $5.99/month, $32.99 for 6 months or $59.99/year; Hobby from $2.99/month. Without a
                subscription you keep the map and past logs. <Ext href={UASIDEKICK_APP}>App Store listing</Ext>
              </>
            }
            bestFor="Pilots who want LAANC, a logbook and micro weather in one paid tool."
            pros={[
              "FAA lists it on every platform and for further coordination",
              "Flight logging and reports included in the subscription",
            ]}
            cons={["LAANC requests need a paid subscription", "Overlaps with free apps if all you need is the authorization"]}
          />

          <ToolCard
            rank={5}
            id="app-avision"
            name="Avision"
            url={AVISION_PRICING}
            tagline="A web and mobile operations app with LAANC built in"
            pricing={
              <>
                Basic is free but includes recreational LAANC only. Pro is $10/month and adds Part 107 LAANC and further
                coordination. Enterprise is custom. <Ext href={AVISION_PRICING}>Avision pricing</Ext>
              </>
            }
            bestFor="Small teams that want flight plans, logs and pilot roles in one place."
            pros={["Team management and a cloud logbook", "Further coordination included in Pro"]}
            cons={["Commercial LAANC is paid", "More platform than a solo real estate pilot needs"]}
          />

          <ToolCard
            rank={6}
            id="app-opensky"
            name="Wing OpenSky"
            url={WING_OPENSKY}
            tagline="Wing's free airspace app for the U.S. and Australia"
            pricing={
              <>
                Free app. <Ext href={WING_OPENSKY}>Wing OpenSky</Ext>
              </>
            }
            bestFor="Pilots who want a clean free map and quick near-real-time requests on a phone."
            pros={["Free", "Near-real-time LAANC on iOS and Android, per the FAA table"]}
            cons={["The FAA table doesn't list it for further coordination", "No desktop version listed"]}
          />
        </>
      ),
    },
    {
      id: "best-for-each-pilot",
      title: "Which LAANC app fits your kind of flying?",
      tocLabel: "Picks by pilot type",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Solo real estate pilot",
                pick: "Aloft Air Control",
                why: "Free, every platform, and it covers further coordination when an agent wants the high shot.",
              },
              {
                who: "Plans jobs on a laptop",
                pick: "AirHub Portal",
                why: "The browser version makes drawing a tight area around a listing easy before you drive out.",
              },
              {
                who: "Mostly flies under the grid",
                pick: "AutoPylot",
                why: "Free and quick. Keep a second app installed for further coordination.",
              },
              {
                who: "Small team with shared logs",
                pick: "Avision Pro or UASidekick",
                why: "Paid, but logs, roles and LAANC live together, which can replace a separate logbook.",
              },
            ]}
          />
          <p>
            Many working pilots keep two LAANC apps installed. If one is down or misbehaving at the curb, the other files the
            same request, and you don&apos;t lose the shoot window.
          </p>
        </>
      ),
    },
    {
      id: "how-to-file",
      title: "How do you file a LAANC request in any app?",
      tocLabel: "Filing a request",
      body: () => (
        <>
          <p>
            The FAA&apos;s <Ext href={FAA_AIRSPACE_AUTH}>airspace authorization page</Ext> boils a request down to the time,
            the altitude and the location. Every app on this list follows the same pattern:
          </p>
          <Steps
            items={[
              {
                title: "Create an account with your Part 107 details",
                body: <>Have your remote pilot certificate number and your <BlogLink slug="how-to-register-drone-faa">drone&apos;s FAA registration</BlogLink> ready.</>,
              },
              {
                title: "Draw the operating area",
                body: (
                  <>
                    Keep it tight around the property and launch point. Bigger areas are more likely to cross a lower grid
                    square.
                  </>
                ),
              },
              {
                title: "Check the grid altitude the app shows",
                body: (
                  <>
                    At or below it, you can get a near-real-time answer. Above it, up to 400 feet, you file further
                    coordination at least 72 hours ahead.
                  </>
                ),
              },
              {
                title: "Set the time window you'll actually fly",
                body: <>Requests can be made up to 90 days ahead, according to the FAA. Leave room for the shoot to slip.</>,
              },
              {
                title: "Submit, then re-check on the day",
                body: (
                  <>
                    An approval covers airspace only. Check TFRs, NOTAMs and weather before launch, and file again if your
                    time changes.
                  </>
                ),
              },
            ]}
          />
          <p>
            For a walk-through of how a request plays out on a real listing near a towered airport, see the example in{" "}
            <BlogLink slug="laanc-explained">LAANC explained</BlogLink>. For a refresher on which airspace needs a request at
            all, read <BlogLink slug="drone-airspace-classes">drone airspace classes</BlogLink> or look up{" "}
            <SiteLink href="/glossary#controlled-airspace">controlled airspace</SiteLink> in the glossary.
          </p>
        </>
      ),
    },
    {
      id: "what-apps-dont-do",
      title: "What don't LAANC apps do for you?",
      tocLabel: "What apps don't do",
      body: () => (
        <>
          <p>
            A LAANC approval is an airspace authorization and nothing more. The FAA says pilots must still check NOTAMs and
            weather and follow every airspace restriction. Your flight app (DJI Fly, for example) isn&apos;t a LAANC
            supplier, and a DJI geofence unlock isn&apos;t an FAA authorization. Waivers, such as for <BlogLink slug="drone-operations-over-people">flights over people</BlogLink>
            beyond the standard rules, still go through FAADroneZone.
          </p>
          <p>
            None of these apps quote, book or bill the client either. Airport-area jobs take extra planning, and sometimes a
            second trip when further coordination is denied. Price that in: the guide to{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink> shows
            how, and the <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            does the math.
          </p>
          <ProductCallout title="Quote the airport-area job before you file the request" href="/how-it-works">
            <p>
              With ShootPortal, agents request the shoot from your website and see an estimate with travel priced by real
              driving distance. Add an airspace-planning line for jobs near airports, and deliver the aerials in a branded gallery
              that unlocks downloads when the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            The rest of the business side of drone work is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>Every LAANC app sends requests to the same FAA system; none gets faster or higher approvals.</>,
              <>Aloft, AirHub Portal and AutoPylot file Part 107 near-real-time requests free.</>,
              <>For further coordination, use an app the FAA lists for it and confirm on the app&apos;s own page.</>,
              <>Keep a second app installed as a backup for shoot day.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is there a free LAANC app for Part 107 pilots?",
      answerText:
        "Yes. Aloft Air Control is free for individual pilots, Airspace Link's AirHub Portal has a free Personal tier, and AutoPylot offers LAANC free to recreational, commercial and government operators. Wing's OpenSky app is also free.",
      answer: (
        <p>
          Yes. <Ext href={ALOFT_FREE}>Aloft Air Control</Ext> is free for individual pilots, Airspace Link&apos;s AirHub
          Portal has a free Personal tier, and <Ext href={AUTOPYLOT_LAANC}>AutoPylot</Ext> offers LAANC free to recreational,
          commercial and government operators. Wing&apos;s OpenSky app is also free.
        </p>
      ),
    },
    {
      question: "Does the app I use change whether I get approved?",
      answerText:
        "No. Every approved supplier submits to the FAA's UAS Data Exchange, and requests are checked against the same UAS Facility Maps, airspace data, TFRs and NOTAMs. The app only changes the workflow and extras.",
      answer: (
        <p>
          No. Every approved supplier submits to the FAA&apos;s UAS Data Exchange, and requests are checked against the same
          UAS Facility Maps, airspace data, TFRs and NOTAMs (<Ext href={FAA_LAANC}>FAA</Ext>). The app only changes the
          workflow and extras.
        </p>
      ),
    },
    {
      question: "Can I get LAANC in the DJI Fly app?",
      answerText:
        "No. DJI isn't on the FAA's list of LAANC suppliers. Use an approved app such as Aloft or AirHub Portal for the authorization, then fly with DJI Fly. A DJI geofence unlock is not an FAA authorization.",
      answer: (
        <p>
          No. DJI isn&apos;t on the FAA&apos;s <Ext href={FAA_LAANC}>list of LAANC suppliers</Ext>. Use an approved app such
          as Aloft or AirHub Portal for the authorization, then fly with DJI Fly. A DJI geofence unlock is not an FAA
          authorization.
        </p>
      ),
    },
    {
      question: "Which LAANC apps handle further coordination?",
      answerText:
        "On the FAA's December 2026 table, Aloft, Airspace Link, AstraUTM, Avision, FlightReady, FlyFreely, SkedFlex, UASidekick and AirMatrix are marked for Part 107 further coordination. AutoPylot is marked too, but its own LAANC page says it doesn't offer it at this time, so check before relying on it.",
      answer: (
        <p>
          On the FAA&apos;s <Ext href={FAA_LAANC}>December 2026 table</Ext>, Aloft, Airspace Link, AstraUTM, Avision,
          FlightReady, FlyFreely, SkedFlex, UASidekick and AirMatrix are marked for Part 107 further coordination. AutoPylot
          is marked too, but its own <Ext href={AUTOPYLOT_LAANC}>LAANC page</Ext> says it doesn&apos;t offer it at this
          time, so check before relying on it.
        </p>
      ),
    },
    {
      question: "Can recreational flyers use these apps?",
      answerText:
        "Yes, most of them. LAANC is open to Part 107 pilots and recreational flyers under the Section 44809 exception, but further coordination is for Part 107 pilots only. The FAA table shows which suppliers support recreational requests.",
      answer: (
        <p>
          Yes, most of them. LAANC is open to Part 107 pilots and <BlogLink slug="trust-certificate-drone-test">recreational flyers under the Section 44809 exception</BlogLink>, but
          further coordination is for Part 107 pilots only. The FAA <Ext href={FAA_LAANC}>table</Ext> shows which suppliers
          support recreational requests.
        </p>
      ),
    },
  ],
  related: ["laanc-explained", "drone-airspace-classes", "b4ufly-app-guide"],
  cta: {
    title: "Airspace sorted. Now quote, book and deliver the job.",
    body: "Agents request the shoot and see an instant estimate with travel priced by real driving distance, and the aerials go out in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
