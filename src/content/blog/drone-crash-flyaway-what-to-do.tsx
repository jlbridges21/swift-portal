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

const ECFR_107_9 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.9";
const FAA_FAQ_ACCIDENT = "https://www.faa.gov/faq/when-do-i-need-report-accident";
const FAA_AIM_11_8 = "https://www.faa.gov/air_traffic/publications/aim_html/chap11_section_8.html";
const FAA_ASRP = "https://www.faa.gov/uas/getting_started/asrp";
const FAADRONEZONE = "https://faadronezone.faa.gov/";
const MINI4PRO_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/20231221/DJI_Mini_4_Pro_User_Manual-EN.pdf";
const DJI_CARE_FAQ = "https://www.dji.com/support/service/djicare-refresh/faq";

export const article: BlogArticle = {
  slug: "drone-crash-flyaway-what-to-do",
  title: "Drone crash what to do: FAA reporting, insurance and recovery after a crash or flyaway",
  seoTitle: "Drone crash, what to do: FAA reporting, insurance, recovery",
  description:
    "After a drone crash, Part 107 pilots must report to the FAA within 10 days if someone is badly hurt or other damage tops $500. Read the step-by-step plan.",
  excerpt:
    "A calm, ordered plan for the first hour and the next ten days after a drone crash or flyaway: securing the scene and the battery, saving flight data, searching with the last known position, when Part 107 requires an FAA report, the NTSB and NASA reporting options, insurance and manufacturer claims, and what to check before you fly again.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-02",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone crash what to do",
  secondaryKeywords: [
    "what to do after a drone crash",
    "drone flyaway what to do",
    "do i need to report a drone crash to the faa",
    "part 107 accident reporting",
    "lost drone what to do",
    "find my drone",
    "drone crash insurance claim",
    "drone accident report $500",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "rose",
    label: "After a Crash",
    alt: "Illustration of a checklist with ticked items on a rose background",
  },
  quickAnswer: {
    heading: "What should you do after a drone crash?",
    points: [
      <>
        <strong>Make it safe first:</strong> check people, stop the motors, and keep a damaged battery away from anything that
        can burn.
      </>,
      <>
        <strong>Save the evidence:</strong> screenshot the last known position, keep the flight record and photograph the
        scene before you move anything.
      </>,
      <>
        <strong>Report if required:</strong> Part 107 pilots report to the FAA within 10 calendar days if anyone is seriously
        injured or loses consciousness, or other property damage exceeds $500 (14 CFR 107.9).
      </>,
      <>
        <strong>Call your insurer and the manufacturer</strong> before you repair or replace anything, and follow their
        claim steps.
      </>,
      <>
        <strong>Don&apos;t refly the damaged aircraft</strong> until it is inspected or repaired.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Drone crash what to do</strong>, in short: make the scene safe, save the flight data and the last known
        position, then decide whether the FAA needs a report. Part 107 pilots must report within 10 calendar days if anyone is
        seriously injured or loses consciousness, or if damage to property other than the drone costs more than $500 to repair
        or replace.
      </p>
      <p>
        I learned the recovery side the hard way. On one flight an antenna fault cost me the control link, return-to-home
        kicked in, and the climb took the drone straight up into a tree canopy. That drone didn&apos;t come back. This guide
        is the plan I wish I&apos;d had in my pocket: what to do in the first minutes, how to search for a flyaway, when to
        report, how insurance and manufacturer claims work, and what to check before the next job.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          The reporting rules here come from <Ext href={ECFR_107_9}>14 CFR 107.9</Ext>, the FAA&apos;s{" "}
          <Ext href={FAA_FAQ_ACCIDENT}>accident reporting FAQ</Ext> and the{" "}
          <Ext href={FAA_AIM_11_8}>Aeronautical Information Manual</Ext>, checked December 16, 2026. Confirm on those pages
          before you rely on them. Not legal or insurance advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "first-minutes",
      title: "What should you do in the first minutes after a crash?",
      tocLabel: "The first minutes",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Check people before the drone",
                body: (
                  <>
                    If anyone is hurt, call for help first. Everything else waits, including the shot and the hardware.
                  </>
                ),
              },
              {
                title: "Stop the motors and power down",
                body: (
                  <>
                    If the drone is on the ground with props spinning, stop the motors the way your manual describes. On DJI
                    aircraft that is holding the throttle down or the same stick command that starts them, per the{" "}
                    <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext>.
                  </>
                ),
              },
              {
                title: "Treat the battery as a hazard",
                body: (
                  <>
                    <BlogLink slug="drone-battery-care">A lithium battery</BlogLink> that hit hard, got wet or is swelling can overheat. Move it away from dry grass, cars
                    and buildings using gloves, and don&apos;t charge it again. Follow the manufacturer&apos;s disposal
                    instructions.
                  </>
                ),
              },
              {
                title: "Photograph the scene before moving anything",
                body: (
                  <>
                    Wide shots of where it came down, close-ups of any damage to other property, and the drone itself. Your
                    insurer will ask.
                  </>
                ),
              },
              {
                title: "Talk to the property owner",
                body: (
                  <>
                    If it landed on someone else&apos;s roof, car or yard, knock and explain. Get their contact details. Don&apos;t
                    climb roofs or trees to retrieve it; a lost drone is cheaper than an injury.
                  </>
                ),
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "flyaway-search",
      title: "How do you find a drone after a flyaway?",
      tocLabel: "Finding a flyaway",
      body: () => (
        <>
          <p>
            A flyaway is when the drone leaves your control: a lost link, a positioning fault, wind or a return-to-home that
            goes somewhere you didn&apos;t expect. The search works best when you start it immediately.
          </p>
          <ul>
            <li>
              <strong>Screenshot the map right away.</strong> The app&apos;s last known position and altitude are your best
              lead, and they can be overwritten when you reconnect or restart the app.
            </li>
            <li>
              <strong>Use the app&apos;s locator.</strong> DJI Fly includes Find My Drone, which according to the{" "}
              <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext> helps you locate the aircraft by making it flash or beep, or
              by using the map. Other brands have similar tools.
            </li>
            <li>
              <strong>Walk toward the last position with the controller on.</strong> If the link comes back, you may get live
              telemetry or a camera view that shows exactly where it is.
            </li>
            <li>
              <strong>Listen, then look up.</strong> Beeping drones end up in gutters, tree crowns and pool covers. Check the
              area on the far side of anything tall between you and the last position.
            </li>
          </ul>
          <p>
            Know what your drone does when the signal drops before it happens. The Mini 4 Pro manual says the signal-lost action
            can be set to return to home, land or hover, and that failsafe return-to-home starts after more than six seconds
            without a controller signal. It also says the default return altitude is 100 m and that the aircraft can&apos;t sense
            obstacles during failsafe RTH if its vision systems are unavailable. Since my tree-canopy loss, I check what is
            above the drone wherever a{" "}
            <SiteLink href="/glossary#return-to-home">return-to-home</SiteLink> climb could start, and set the return altitude
            above the tallest trees around the launch point. The{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> post covers how
            to pick it on a listing.
          </p>
        </>
      ),
    },
    {
      id: "faa-reporting",
      title: "Do you need to report a drone crash to the FAA?",
      tocLabel: "FAA reporting",
      body: () => (
        <>
          <p>
            For <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> operations, yes, when the crash crosses a threshold. Under{" "}
            <Ext href={ECFR_107_9}>14 CFR 107.9</Ext>, the remote pilot in command must report to the FAA, no later than 10
            calendar days after the operation, any flight involving at least:
          </p>
          <ul>
            <li>serious injury to any person, or any loss of consciousness; or</li>
            <li>
              damage to any property other than the drone, unless the repair cost (materials and labor) is $500 or less, or the
              property&apos;s fair market value is $500 or less if it is a total loss.
            </li>
          </ul>
          <ComparisonTable
            caption="Who reports what after a drone crash"
            columns={["Situation", "FAA report", "Other reporting"]}
            rows={[
              [
                "Part 107: drone damaged, nothing else",
                "Not required by 107.9 (damage to the drone itself doesn't count)",
                "Optional NASA ASRS report",
              ],
              [
                "Part 107: other property damage over $500",
                "Required within 10 calendar days",
                "Tell your insurer",
              ],
              [
                "Part 107: serious injury or loss of consciousness",
                "Required within 10 calendar days",
                "Check NTSB immediate-notification rules (49 CFR 830.5)",
              ],
              [
                "Recreational flyer under 49 USC 44809",
                "Not required by the FAA, per the AIM",
                "NTSB reporting still applies if its criteria are met",
              ],
            ]}
            note={
              <>
                Sources: <Ext href={ECFR_107_9}>14 CFR 107.9</Ext>, <Ext href={FAA_FAQ_ACCIDENT}>FAA accident FAQ</Ext> and{" "}
                <Ext href={FAA_AIM_11_8}>AIM chapter 11, section 8</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            Part 107 reports are filed online through <Ext href={FAADRONEZONE}>FAADroneZone</Ext>. The{" "}
            <Ext href={FAA_AIM_11_8}>AIM</Ext> notes that NTSB requirements are separate: the NTSB treats a UAS occurrence as an
            accident when anyone suffers death or serious injury, or when a drone that holds an airworthiness certificate is
            substantially damaged, and any midair collision must be reported.
          </p>
          <Callout tone="tip" title="Consider a NASA ASRS report too">
            <p>
              The FAA&apos;s <Ext href={FAA_ASRP}>Aviation Safety Reporting Program page</Ext> explains that UAS pilots can file
              confidential reports with NASA&apos;s Aviation Safety Reporting System. If you filed within 10 days and the
              violation was inadvertent, the FAA generally won&apos;t impose a civil penalty or suspension, with exceptions,
              including anything that involves an accident or a criminal offense. Read the page for the full conditions.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "insurance-and-manufacturer",
      title: "How do insurance and manufacturer claims work after a crash?",
      tocLabel: "Insurance and claims",
      body: () => (
        <>
          <p>
            There are usually two separate questions: who pays for damage you caused, and who pays for your drone. They are
            often different policies.
          </p>
          <ul>
            <li>
              <strong>Liability coverage</strong> pays for injuries or damage to other people&apos;s property. Call your
              insurer before you promise a homeowner anything, and send them the photos and your notes.
            </li>
            <li>
              <strong>Hull coverage</strong> pays to repair or replace your own aircraft, if your policy includes it. The
              guide to <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> explains the
              difference and what clients ask for.
            </li>
            <li>
              <strong>Manufacturer protection plans</strong> can cover crashes and, sometimes, flyaways, but read the
              conditions. DJI&apos;s <Ext href={DJI_CARE_FAQ}>DJI Care Refresh FAQ</Ext>, for example, says flyaway replacement
              works only if the aircraft was bound to your account and remote controller before the flyaway, only the bound
              account owner can apply, and a replacement fee applies. The post on whether{" "}
              <BlogLink slug="dji-care-refresh-worth-it">DJI Care Refresh is worth it</BlogLink> goes deeper.
            </li>
          </ul>
          <p>
            Keep the flight data. DJI&apos;s manual says flight telemetry and aircraft status are saved to the aircraft&apos;s
            internal recorder and can be read with DJI Assistant 2, and your app keeps its own flight records. Manufacturers and
            insurers may ask for them, and a{" "}
            <BlogLink slug="drone-flight-log-apps">drone flight log app</BlogLink> makes it easier to show what happened.
          </p>
        </>
      ),
    },
    {
      id: "before-flying-again",
      title: "What should you check before you fly again?",
      tocLabel: "Before you fly again",
      body: () => (
        <>
          <p>
            DJI&apos;s <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext> is blunt: don&apos;t use an aircraft that has crashed
            or been accidentally damaged, or one that isn&apos;t in good condition. Use this list before any test flight:
          </p>
          <ul>
            <li>Arms, motors and the gimbal move freely with no grinding or play.</li>
            <li>New propellers. Never refly chipped or bent ones.</li>
            <li>The camera, lenses and vision sensors are clean and uncracked.</li>
            <li>A healthy battery, not the one that was in the crash.</li>
            <li>Firmware current, compass and IMU calibrated if the app asks.</li>
            <li>A short hover test in an open area, low and away from people, before any real job.</li>
          </ul>
          <p>
            Then work out why it happened. Was the return altitude too low? Was the antenna damaged? Was the <BlogLink slug="drone-wind-limits">wind stronger
            aloft</BlogLink>? A crash you understand is a crash you won&apos;t repeat. Fix the cause in your checklist, not just the
            hardware.
          </p>
        </>
      ),
    },
    {
      id: "the-client",
      title: "What do you tell the client when a shoot goes wrong?",
      tocLabel: "Handling the client",
      body: () => (
        <>
          <p>
            Tell them the same day, plainly: what happened, whether anyone or anything was affected, what you already captured
            and when you can come back. Most agents care far more about getting the aerials before the listing goes live than
            about the details of your crash. Offer the ground photos on schedule and a date for the aerial reshoot.
          </p>
          <ProductCallout title="Reschedule the aerials without losing the thread" href="/how-it-works">
            <p>
              In ShootPortal, move the reshoot on the Shoot Calendar, keep the message history on the same project, and deliver
              the ground photos now and the aerials later in the same branded gallery, so the agent never has to piece the job
              together from separate links.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>People first, then the motors and the battery, then the evidence.</>,
              <>Screenshot the last known position immediately; use Find My Drone or your app&apos;s locator.</>,
              <>Part 107: report within 10 calendar days for serious injury, loss of consciousness or over $500 of other damage.</>,
              <>Call the insurer and manufacturer before repairs, and don&apos;t refly a damaged aircraft.</>,
            ]}
          />
          <p>
            For the business side of aerial jobs, including scheduling and delivery, see{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I have to report a drone crash if only my drone was damaged?",
      answerText:
        "Not under 14 CFR 107.9. The rule counts damage to property other than the drone, plus serious injury or loss of consciousness. Your insurer or the manufacturer may still need a report for a claim.",
      answer: (
        <p>
          Not under <Ext href={ECFR_107_9}>14 CFR 107.9</Ext>. The rule counts damage to property other than the drone, plus
          serious injury or loss of consciousness. Your insurer or the manufacturer may still need a report for a claim.
        </p>
      ),
    },
    {
      question: "How long do I have to report a drone accident to the FAA?",
      answerText:
        "No later than 10 calendar days after the operation, for Part 107 accidents that meet the 107.9 thresholds. Reports are filed through FAADroneZone.",
      answer: (
        <p>
          No later than 10 calendar days after the operation, for Part 107 accidents that meet the{" "}
          <Ext href={ECFR_107_9}>107.9</Ext> thresholds. Reports are filed through{" "}
          <Ext href={FAADRONEZONE}>FAADroneZone</Ext>.
        </p>
      ),
    },
    {
      question: "Do recreational flyers have to report crashes?",
      answerText:
        "Not to the FAA, according to the Aeronautical Information Manual, if they fully comply with the recreational exception in 49 USC 44809. NTSB reporting requirements still apply when a crash meets the NTSB's criteria.",
      answer: (
        <p>
          Not to the FAA, according to the <Ext href={FAA_AIM_11_8}>Aeronautical Information Manual</Ext>, if they fully
          comply with the <BlogLink slug="do-you-need-license-to-fly-drone">recreational exception</BlogLink> in 49 USC 44809. NTSB reporting requirements still apply when a crash meets
          the NTSB&apos;s criteria.
        </p>
      ),
    },
    {
      question: "Why do drones fly away?",
      answerText:
        "Common causes include a lost control link, positioning or compass problems, strong wind and return-to-home settings that don't fit the site. DJI's Mini 4 Pro manual notes that failsafe RTH starts after more than six seconds without a signal and can't sense obstacles if the vision systems are unavailable, so set the signal-lost action and RTH altitude before every flight.",
      answer: (
        <p>
          Common causes include a lost control link, positioning or compass problems, strong wind and return-to-home settings
          that don&apos;t fit the site. DJI&apos;s <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext> notes that failsafe
          RTH starts after more than six seconds without a signal and can&apos;t sense obstacles if the vision systems are
          unavailable, so set the signal-lost action and RTH altitude before every flight.
        </p>
      ),
    },
    {
      question: "Does DJI Care Refresh cover flyaways?",
      answerText:
        "Some plans include flyaway replacement, but DJI's FAQ says it only works if the aircraft was bound to your account and remote controller before the flyaway, only the bound account owner can apply, and a replacement fee applies. Coverage varies by product and region, so check the terms for your drone.",
      answer: (
        <p>
          Some plans include flyaway replacement, but DJI&apos;s <Ext href={DJI_CARE_FAQ}>FAQ</Ext> says it only works if the
          aircraft was bound to your account and remote controller before the flyaway, only the bound account owner can apply,
          and a replacement fee applies. Coverage varies by product and region, so check the terms for your drone.
        </p>
      ),
    },
  ],
  related: ["drone-insurance-for-business", "real-estate-drone-photography-tips", "dji-care-refresh-worth-it"],
  cta: {
    title: "Keep the job on track when the flight doesn't go to plan.",
    body: "Run every shoot as one project: the estimate, the schedule, the messages and the branded gallery that delivers ground photos now and aerials after the reshoot.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
