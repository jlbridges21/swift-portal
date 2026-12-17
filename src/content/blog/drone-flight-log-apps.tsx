import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const ECFR_107_7 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.7";
const ECFR_107_9 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.9";
const ECFR_107_49 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.49";
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const DJI_SYNC = "https://viewpoints.dji.com/blog/download-your-data-before-it-gets-deleted";
const AIRDATA_PRICING = "https://airdata.com/pricing";
const DLB_PRICING = "https://www.dronelogbook.com/hp/1/pricing.php";
const ALOFT_AIR_CONTROL = "https://www.aloft.ai/air-control/";

export const article: BlogArticle = {
  slug: "drone-flight-log-apps",
  title: "Drone flight log app guide: what Part 107 requires and 5 options compared",
  seoTitle: "Drone flight log app: what Part 107 requires (2026)",
  description:
    "Part 107 has no flight log rule, but you must report some accidents within 10 days. Compare AirData, DroneLogbook, Aloft and a free log with prices.",
  excerpt:
    "Part 107 doesn't require a flight log, but accident reports, recurrent training, waivers, insurers and clients all go easier when you keep one, and DJI no longer syncs U.S. flight records to its servers. Here is what the rules actually require, what to record, and how AirData UAV, DroneLogbook, Aloft Air Control, your flight app and a plain spreadsheet compare.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-24",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone flight log app",
  secondaryKeywords: [
    "drone logbook app",
    "part 107 record keeping",
    "part 107 flight log requirements",
    "drone flight logging software",
    "airdata uav pricing",
    "dronelogbook pricing",
    "does part 107 require a flight log",
    "dji flight records backup",
  ],
  readingMinutes: 8,
  cover: {
    variant: "timeline",
    tint: "indigo",
    label: "Comparison",
    alt: "Illustration of a timeline of entries on an indigo background",
  },
  quickAnswer: {
    heading: "Do you need a drone flight log app?",
    points: [
      <>
        <strong>Part 107 doesn&apos;t require a flight log,</strong> but you must report serious injury or property damage
        over $500 to the FAA within 10 calendar days.
      </>,
      <>
        <strong>DJI stopped syncing U.S. flight records</strong> to its servers in 2024; records stay only on your phone or
        controller unless you back them up.
      </>,
      <>
        <strong>AirData UAV</strong> has a free tier and paid plans from $2.99 a month; <strong>DroneLogbook</strong> has a
        free plan and paid seats from $6.95 a month.
      </>,
      <>
        <strong>Aloft Air Control</strong> suits teams that also want LAANC and fleet tools; pricing isn&apos;t published.
      </>,
      <>
        <strong>A spreadsheet works</strong> for a light solo workload if you fill it in after every flight.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A drone flight log app records each flight&apos;s date, location, duration, aircraft and battery, usually by
        importing the log file your drone already writes. Part 107 doesn&apos;t require you to keep a flight log, but it
        does require accident reports within 10 calendar days and records you can show the FAA on request, and a log app
        makes both easy.
      </p>
      <p>
        There&apos;s a second reason: DJI no longer syncs U.S. flight records to its servers, so if your phone dies, your
        flight history can go with it. This guide covers what Part 107 actually requires, what a useful log contains, and
        how five ways of logging compare on price and features.
      </p>
      <Callout tone="note" title="Rules and prices change">
        <p>
          Rules checked on the eCFR and FAA.gov, and prices checked on each vendor&apos;s own pricing page, on December
          16, 2026. Confirm on the linked pages before you buy or rely on a rule. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-part-107-requires",
      title: "Does Part 107 require you to keep a flight log?",
      tocLabel: "What Part 107 requires",
      body: () => (
        <>
          <p>
            No section of <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> requires a flight-by-flight logbook. What it does require is narrower, and a log helps
            with every item:
          </p>
          <ul>
            <li>
              <strong>Show records on request.</strong> Under <Ext href={ECFR_107_7}>14 CFR 107.7</Ext>, you must carry
              your remote pilot certificate and ID when flying, and make available to the FAA, on request, any document,
              record or report the regulations require you to keep.
            </li>
            <li>
              <strong>Report safety events within 10 days.</strong>{" "}
              <Ext href={ECFR_107_9}>14 CFR 107.9</Ext> requires a report to the FAA within 10 calendar days of any
              operation involving serious injury, loss of consciousness, or damage to property other than the drone,
              unless repair costs or fair market value don&apos;t exceed $500. A log gives you the time, place, aircraft
              and conditions you need for that report.
            </li>
            <li>
              <strong>Preflight every flight.</strong> <Ext href={ECFR_107_49}>14 CFR 107.49</Ext> requires you to assess
              weather, <BlogLink slug="drone-airspace-classes">airspace and restrictions</BlogLink>, people and property, and to confirm enough power for the flight. A
              checklist logged with the flight is your proof you did it.
            </li>
            <li>
              <strong>Stay current.</strong> The FAA requires recurrent training every 24 calendar months (
              <Ext href={FAA_BECOME_PILOT}>FAA</Ext>), and registration lasts three years (
              <Ext href={FAA_REGISTER}>FAA</Ext>). Logging those dates keeps you from flying a paid job on a lapsed
              credential.
            </li>
          </ul>
          <p>
            <BlogLink slug="part-107-waiver-how-to-apply">Waivers</BlogLink> and some authorizations come with their own written conditions. If yours asks for records, those
            become required for you; read the conditions before you fly under it. Our guide to{" "}
            <BlogLink slug="part-107-recurrent-training">Part 107 recurrent training</BlogLink> covers the 24-month cycle,
            and the glossary entry on <SiteLink href="/glossary#recurrent-training">recurrent training</SiteLink> has the
            short version.
          </p>
        </>
      ),
    },
    {
      id: "dji-records",
      title: "Why can't you rely on your drone's own flight records?",
      tocLabel: "DJI flight records",
      body: () => (
        <>
          <p>
            Your flight app already records every flight, but in the U.S. those records now live only on your device. DJI
            announced in 2024 that U.S. operators could no longer sync flight records to DJI&apos;s servers, and that
            previously synced U.S. records would be deleted; records saved locally on the smartphone or remote controller
            are not affected (<Ext href={DJI_SYNC}>DJI</Ext>). Third-party apps built on DJI&apos;s Mobile SDK were not
            affected by the change, DJI said.
          </p>
          <p>
            So the risk is simple: lose the phone, reset the controller or reinstall the app, and the history can be gone.
            I once lost a drone when return-to-home climbed into a tree canopy after an antenna fault. That is exactly the
            moment you want the flight record already copied somewhere safe, for the insurer, the repair shop and possibly
            an FAA report. Our guide on <BlogLink slug="drone-crash-flyaway-what-to-do">what to do after a drone crash
            or flyaway</BlogLink> covers the rest of that checklist.
          </p>
        </>
      ),
    },
    {
      id: "what-to-log",
      title: "What should a drone flight log include?",
      tocLabel: "What to log",
      body: () => (
        <>
          <p>
            Whether you use an app or a sheet, these fields cover the rules above and the questions insurers and clients
            tend to ask:
          </p>
          <ComparisonTable
            caption="Fields for a Part 107 flight log"
            columns={["Field", "Example", "Why it matters"]}
            rows={[
              ["Date, start and end time", "Dec 16, 2:10 to 2:24 pm", "Flight time totals; matches an authorization window"],
              ["Location", "Address or coordinates", "Airspace, TFR and accident reports"],
              ["Remote pilot in command", "Name, certificate number", "Who was responsible (14 CFR 107.19)"],
              ["Aircraft and registration", "Model, FAA registration number", "Fleet hours, registration renewals"],
              ["Battery ID and cycles", "Battery B, cycle 87", "Spot weak packs before they fail"],
              ["Airspace and authorization", "Class D, LAANC reference", "Proof you were approved"],
              ["Purpose and client", "Listing shoot for an agent", "Ties the flight to the job and invoice"],
              ["Preflight and weather", "Checklist done, wind 9 mph", "Shows the 107.49 assessment"],
              ["Incidents and maintenance", "Prop replaced; none", "Safety event reports, repairs, insurance"],
            ]}
          />
          <p>
            Battery records pay off fastest. Our <BlogLink slug="drone-battery-care">drone battery care</BlogLink> guide
            explains what cycle counts and swelling tell you.
          </p>
        </>
      ),
    },
    {
      id: "compare-apps",
      title: "Which drone flight log app should you use?",
      tocLabel: "Apps compared",
      body: () => (
        <>
          <ComparisonTable
            caption="Drone flight log options (prices from each vendor's site, checked December 16, 2026)"
            columns={["Option", "Free option", "Paid from", "Best for"]}
            rows={[
              ["AirData UAV", "Entry: 100 active flights, 6-month archive", "Lite $2.99/mo or $32.89/yr", "Solo pilots who want automatic analysis and battery health"],
              ["DroneLogbook", "Standard: one organization, up to 3 users", "Professional $6.95/mo per pilot seat", "Compliance reports, checklists, customers and missions"],
              ["Aloft Air Control", "Not listed", "Not published; contact Aloft", "Teams that want LAANC, fleet management and logging in one app"],
              ["Your flight app's records", "Yes", "Free", "A starting point only; stored on your device"],
              ["Spreadsheet or paper", "Yes", "Free", "Light solo workloads, if you are disciplined"],
            ]}
            note={
              <>
                Sources: <Ext href={AIRDATA_PRICING}>AirData pricing</Ext>,{" "}
                <Ext href={DLB_PRICING}>DroneLogbook pricing</Ext>,{" "}
                <Ext href={ALOFT_AIR_CONTROL}>Aloft Air Control</Ext>, <Ext href={DJI_SYNC}>DJI</Ext>.
              </>
            }
          />
          <h3>AirData UAV</h3>
          <p>
            AirData&apos;s free Entry plan includes 100 active flights, battery efficiency and deviation diagnostics, volts
            and amps reports, CSV and KML export and a 6-month archive. Lite ($2.99 a month, or $32.89 a year) adds wind
            data and a 12-month archive. Gold ($6.99 a month, or $76.89 a year) adds battery trends, maintenance tracking,
            up to 8 drones and 16 batteries, two shared pilots and downloads of the original log files. Pro ($14.99 a
            month, or $164.89 a year) adds regulatory reports, alerts and up to 16 drones and 48 batteries (
            <Ext href={AIRDATA_PRICING}>AirData</Ext>). It is the strongest choice if you mainly want to understand your
            flights and batteries.
          </p>
          <h3>DroneLogbook</h3>
          <p>
            DroneLogbook&apos;s pricing page lists a free Standard plan for one organization with up to three users, then
            per-pilot seats: Professional at $6.95 a month, Pro+ at $12.95, Enterprise at $19.95 and Enterprise+ at $24.95,
            with 10% off quarterly and 20% off annual billing and a two-month free trial for new users. It imports more than
            70 log formats, syncs DJI Go flights, and adds FAA compliance reporting, mission planning, customer management
            and custom forms on the higher plans (<Ext href={DLB_PRICING}>DroneLogbook</Ext>). It leans toward compliance
            paperwork, which makes it a good fit once you have more than one pilot.
          </p>
          <h3>Aloft Air Control</h3>
          <p>
            Aloft describes Air Control as fleet management and flight operations software covering preflight checklists,
            flight planning, airspace authorization, live streaming, flight logging and reporting, on iOS and Android (
            <Ext href={ALOFT_AIR_CONTROL}>Aloft</Ext>). Aloft is also an FAA-approved LAANC supplier. Its site doesn&apos;t
            publish Air Control pricing, so contact Aloft for a quote. Our roundup of{" "}
            <BlogLink slug="best-laanc-apps">LAANC apps</BlogLink> compares it with the other authorization apps.
          </p>
          <h3>Your flight app, plus a spreadsheet</h3>
          <p>
            For a solo pilot flying a few jobs a month, the honest minimum is a spreadsheet with the fields above, filled in
            the same day, plus a regular backup of the flight app&apos;s records to a computer or cloud drive. It costs
            nothing. The weakness is discipline: the log is only as good as the habit, and nothing alerts you when a
            battery or a credential is due.
          </p>
        </>
      ),
    },
    {
      id: "jobs-and-logs",
      title: "How do you connect flight logs to client jobs?",
      tocLabel: "Logs and client jobs",
      body: () => (
        <>
          <p>
            A flight log answers &quot;what happened in the air.&quot; It doesn&apos;t answer &quot;which client was that
            for, what did I quote, and did they pay?&quot; Keep a job reference in the purpose field of every flight, and
            keep <BlogLink slug="best-drone-business-management-software">the business side in one place</BlogLink>.
          </p>
          <ProductCallout title="Keep the job record next to the flight record" href="/how-it-works">
            <p>
              ShootPortal doesn&apos;t log flights, so pair it with one of the apps above. It holds the job: the
              client&apos;s request and address, the estimate they approved, the shoot date on your calendar, the invoice
              and the delivered aerials. Put the ShootPortal project name in your flight log&apos;s purpose field and you
              can trace any flight to its client in seconds.
            </p>
          </ProductCallout>
          <p>
            See how quoting, booking and delivery work for aerial jobs on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page, and
            check what coverage questions to expect in our guide to{" "}
            <BlogLink slug="drone-insurance-for-business">drone insurance for business</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>Part 107 has no logbook rule, but requires 10-day safety event reports and records on request.</>,
              <>U.S. DJI flight records stay on your device; back them up or import them into a log app.</>,
              <>AirData is best for flight and battery analysis; DroneLogbook for compliance paperwork; Aloft for teams.</>,
              <>A same-day spreadsheet is a valid free log for light solo work.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is a drone flight log required by the FAA?",
      answerText:
        "Not under Part 107 as a general rule. You must carry your certificate, report qualifying accidents within 10 calendar days, and make required records available to the FAA on request. Waivers and authorizations can add their own conditions.",
      answer: (
        <p>
          Not under Part 107 as a general rule. You must carry your certificate, report qualifying accidents within 10
          calendar days (<Ext href={ECFR_107_9}>14 CFR 107.9</Ext>), and make required records available to the FAA on
          request (<Ext href={ECFR_107_7}>14 CFR 107.7</Ext>). Waivers and authorizations can add their own conditions.
        </p>
      ),
    },
    {
      question: "What is the best free drone flight log app?",
      answerText:
        "AirData's free Entry plan covers 100 active flights with battery diagnostics and a 6-month archive, and DroneLogbook's free Standard plan covers one organization with up to three users. Both list these on their pricing pages as of December 2026.",
      answer: (
        <p>
          AirData&apos;s free Entry plan covers 100 active flights with battery diagnostics and a 6-month archive, and
          DroneLogbook&apos;s free Standard plan covers one organization with up to three users. Both list these on their
          pricing pages as of December 2026 (<Ext href={AIRDATA_PRICING}>AirData</Ext>,{" "}
          <Ext href={DLB_PRICING}>DroneLogbook</Ext>).
        </p>
      ),
    },
    {
      question: "Can I still get my DJI flight records in the U.S.?",
      answerText:
        "Yes, from the device. DJI says records stored locally on the smartphone or remote controller are not affected; only cloud sync was removed for U.S. operators. Back them up or import them into a log app regularly.",
      answer: (
        <p>
          Yes, from the device. DJI says records stored locally on the smartphone or remote controller are not affected;
          only cloud sync was removed for U.S. operators (<Ext href={DJI_SYNC}>DJI</Ext>). Back them up or import them into
          a log app regularly.
        </p>
      ),
    },
    {
      question: "How long should I keep drone flight logs?",
      answerText:
        "Part 107 doesn't set a general retention period. A sensible default is to keep them at least as long as a related insurance claim, client dispute or tax record might need them. Check your waiver conditions and ask your insurer and accountant.",
      answer: (
        <p>
          Part 107 doesn&apos;t set a general retention period. A sensible default is to keep them at least as long as a related
          insurance claim, client dispute or tax record might need them. Check your waiver conditions and ask your insurer and
          accountant.
        </p>
      ),
    },
    {
      question: "Does a flight log count as proof of recurrent training?",
      answerText:
        "No. Recurrent training is the FAA's free online course, and the completion certificate from it is your proof. Log the completion date so you know when the next one is due within 24 calendar months.",
      answer: (
        <p>
          No. Recurrent training is the FAA&apos;s free online course, and the completion certificate from it is your
          proof. Log the completion date so you know when the next one is due within 24 calendar months (
          <Ext href={FAA_BECOME_PILOT}>FAA</Ext>).
        </p>
      ),
    },
  ],
  related: ["part-107-recurrent-training", "drone-crash-flyaway-what-to-do", "best-laanc-apps"],
  cta: {
    title: "Log the flight in your app. Run the job in ShootPortal.",
    body: "Clients request the shoot and see an instant estimate, you book it around real drive time, and the aerials go out in a branded gallery that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
