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

const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/section-107.29";
const ECFR_107_31 = "https://www.ecfr.gov/current/title-14/section-107.31";
const ECFR_107_33 = "https://www.ecfr.gov/current/title-14/section-107.33";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/section-107.51";
const ECFR_107_65 = "https://www.ecfr.gov/current/title-14/section-107.65";
const ECFR_107_205 = "https://www.ecfr.gov/current/title-14/section-107.205";
const ECFR_1_1 = "https://www.ecfr.gov/current/title-14/section-1.1";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_COMMERCIAL = "https://www.faa.gov/uas/commercial_operators";
const FAA_WAIVERS = "https://www.faa.gov/uas/commercial_operators/part_107_waivers";
const ALC_677 = "https://www.faasafety.gov/gslac/ALC/CourseLanding.aspx?cID=677";

export const article: BlogArticle = {
  slug: "part-107-night-flying-rules",
  title: "Part 107 night flying: lighting, training and rules for drones after dark",
  seoTitle: "Part 107 Night Flying: Lights, Training and Rules",
  description:
    "Part 107 night flying needs no waiver if you've done post-April 2021 training and fly with anti-collision lights visible for 3 miles. See the full checklist.",
  excerpt:
    "What Part 107 actually requires to fly at night and during civil twilight: the training requirement, the 3-statute-mile anti-collision light rule, how civil twilight is defined, what still needs authorization or a waiver, and a practical checklist for twilight real estate shoots.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-22",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "part 107 night flying",
  secondaryKeywords: [
    "part 107 night operations",
    "can you fly a drone at night part 107",
    "drone anti collision light 3 miles",
    "civil twilight drone rules",
    "night drone waiver",
    "107.29 operation at night",
    "drone night flying requirements",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "amber",
    label: "Night Operations",
    alt: "Illustration of a drone over a map grid on an amber background for the Part 107 night flying guide",
  },
  quickAnswer: {
    heading: "Can you fly a drone at night under Part 107?",
    points: [
      <>
        <strong>Yes, without a waiver,</strong> since April 21, 2021, if you meet two conditions in 14 CFR 107.29.
      </>,
      <>
        <strong>Training:</strong> you passed the initial knowledge test or completed the online training after April 6,
        2021 (the versions that include night operations).
      </>,
      <>
        <strong>Lighting:</strong> the drone shows lit anti-collision lighting visible for at least 3 statute miles, with a
        flash rate sufficient to avoid a collision.
      </>,
      <>
        <strong>Civil twilight</strong> (30 minutes either side of sunrise and sunset, outside Alaska) needs the same
        lighting.
      </>,
      <>
        <strong>Everything else still applies:</strong> line of sight, airspace authorization, visibility and cloud limits.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Part 107 night flying</strong> has been allowed without a waiver since April 21, 2021, as long as you meet
        two conditions: you completed the current <BlogLink slug="how-to-get-part-107-license">knowledge test</BlogLink> or online recurrent training after April 6, 2021, and the
        drone carries lit anti-collision lighting visible for at least 3 statute miles. The same lighting is required during
        civil twilight, the 30 minutes before sunrise and after sunset.
      </p>
      <p>
        That matters for anyone selling <BlogLink slug="real-estate-drone-photography-tips">real estate drone</BlogLink> twilight aerials, because the best dusk light falls right inside civil twilight.
        This guide covers the rule text, how twilight and night are defined, what still needs a waiver or airspace
        authorization, and a checklist for an evening real estate flight. For timing the shot itself, see the guide to{" "}
        <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink>.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on <Ext href={ECFR_107_29}>14 CFR 107.29</Ext> and FAA.gov as checked on December 16, 2026. Check the
          current text before you fly. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "the-rule",
      title: "What does Part 107 require to fly at night?",
      tocLabel: "The night rule",
      body: () => (
        <>
          <p>
            <Ext href={ECFR_107_29}>Section 107.29(a)</Ext> says no one may operate a small drone at night unless both of
            these are true:
          </p>
          <ol>
            <li>
              <strong>The remote pilot in command has completed the initial knowledge test or training</strong> under{" "}
              <Ext href={ECFR_107_65}>107.65</Ext> after April 6, 2021. The FAA updated both to include an operation-at-night
              knowledge area, according to its <Ext href={FAA_OOP}>operations over people overview</Ext>.
            </li>
            <li>
              <strong>The drone has lighted anti-collision lighting visible for at least 3 statute miles</strong> that has a
              flash rate sufficient to avoid a collision. The pilot may reduce the intensity if that&apos;s safer in the
              conditions, but may not turn the lights off.
            </li>
          </ol>
          <p>
            If you passed your initial test before April 6, 2021 and haven&apos;t done recurrent training since, the fix is
            free: the FAA&apos;s online <Ext href={ALC_677}>Part 107 Small UAS Recurrent course (ALC-677)</Ext> covers night
            operations and is open to every Part 107 certificate holder. You need it every 24 calendar months anyway; see{" "}
            <BlogLink slug="part-107-recurrent-training">Part 107 recurrent training</BlogLink>.
          </p>
          <p>
            Old night waivers no longer count. Under <Ext href={ECFR_107_29}>107.29(d)</Ext>, night waivers issued before the
            rule change stopped working after May 17, 2021.
          </p>
        </>
      ),
    },
    {
      id: "twilight-vs-night",
      title: "What counts as civil twilight and night for drone pilots?",
      tocLabel: "Twilight vs night",
      body: () => (
        <>
          <p>
            Part 107 uses two definitions, and the lighting rule covers both. Outside Alaska,{" "}
            <Ext href={ECFR_107_29}>107.29(c)</Ext> defines civil twilight as a fixed window tied to official sunrise and
            sunset. Night is defined in <Ext href={ECFR_1_1}>14 CFR 1.1</Ext> as the time between the end of evening civil
            twilight and the beginning of morning civil twilight, as published in the Air Almanac and converted to local time.
          </p>
          <ComparisonTable
            caption="When anti-collision lights are required (outside Alaska)"
            columns={["Period", "Definition", "What you need"]}
            rows={[
              ["Day", "From official sunrise to official sunset", "Standard Part 107 rules"],
              ["Evening civil twilight", "Official sunset to 30 minutes after", "Anti-collision lights visible 3 statute miles"],
              ["Night", "End of evening civil twilight to start of morning civil twilight (Air Almanac)", "Lights plus post-April 6, 2021 test or training"],
              ["Morning civil twilight", "30 minutes before official sunrise to sunrise", "Anti-collision lights visible 3 statute miles"],
            ]}
            note={
              <>
                Sources: <Ext href={ECFR_107_29}>14 CFR 107.29</Ext> and <Ext href={ECFR_1_1}>14 CFR 1.1</Ext>. Alaska uses the
                Air Almanac for civil twilight too.
              </>
            }
          />
          <p>
            The practical rule: lights go on at official sunset and stay on until official sunrise. Use the{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> to get sunset
            and the dusk window for the property&apos;s location, then plan the flight around it. The glossary entry on{" "}
            <SiteLink href="/glossary#twilight-photography">twilight photos</SiteLink> covers the photography side.
          </p>
        </>
      ),
    },
    {
      id: "anti-collision-lights",
      title: "What anti-collision light do you need for night drone flights?",
      tocLabel: "Anti-collision lights",
      body: () => (
        <>
          <p>
            The regulation sets a performance standard, not a product: visible for at least 3 statute miles, with a flash
            rate sufficient to avoid a collision. It doesn&apos;t name a color, brand or wattage. Two things follow from that:
          </p>
          <ul>
            <li>
              <strong>Navigation or status LEDs are not the same thing.</strong> Most drones have small lights for
              orientation. Unless the manufacturer states that a light is visible for 3 statute miles, treat it as not
              meeting 107.29 and add a strobe whose maker specifies 3-statute-mile visibility.
            </li>
            <li>
              <strong>Mount it where it shows.</strong> A strobe hidden under the airframe or blocked by a gimbal doesn&apos;t
              help other aircraft see you. Check it from the ground before takeoff.
            </li>
          </ul>
          <p>
            Strobes can show up in long exposures and video near the drone. If a strobe catches the frame, the rule still
            says you may dim it but not switch it off, so plan your angles rather than killing the light.
          </p>
        </>
      ),
    },
    {
      id: "rules-that-still-apply",
      title: "Which Part 107 rules still apply at night?",
      tocLabel: "Rules that still apply",
      body: () => (
        <>
          <p>All of them. Night operations don&apos;t relax any other limit, and some get harder to meet in the dark:</p>
          <ul>
            <li>
              <strong>Visual line of sight</strong> (<Ext href={ECFR_107_31}>107.31</Ext>). You or a visual observer must be
              able to see the drone well enough to know its location, attitude, altitude and direction. A blinking dot
              doesn&apos;t tell you much about attitude, so keep night flights closer than daytime ones.
            </li>
            <li>
              <strong>Visibility and clouds</strong> (<Ext href={ECFR_107_51}>107.51</Ext>): at least 3 statute miles of
              flight visibility, 500 feet below and 2,000 feet horizontally from clouds, 400 feet above ground unless within
              400 feet of a structure.
            </li>
            <li>
              <strong>Airspace authorization.</strong> The FAA&apos;s <Ext href={FAA_COMMERCIAL}>Part 107 overview</Ext>{" "}
              notes that airspace authorizations are still required for night operations in controlled airspace. See{" "}
              <BlogLink slug="laanc-explained">LAANC explained</BlogLink> for how to request one.
            </li>
            <li>
              <strong>Visual observers</strong> (<Ext href={ECFR_107_33}>107.33</Ext>) must keep effective communication with
              you at all times. A second set of eyes is worth more at night than at noon.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "when-you-need-a-waiver",
      title: "When do you still need a night waiver?",
      tocLabel: "When you need a waiver",
      body: () => (
        <>
          <p>
            Only when you can&apos;t meet the lighting requirement, or when the flight breaks some other rule. Under{" "}
            <Ext href={ECFR_107_205}>107.205(b)</Ext>, the anti-collision lighting requirement for night and civil twilight is
            waivable. The FAA&apos;s <Ext href={FAA_WAIVERS}>waiver page</Ext> warns that if you plan to use any waiver at
            night or in twilight, you must explain how you&apos;ll handle the added risk, or you may be limited to daylight.
          </p>
          <p>
            For most real estate and event work, buying a compliant strobe is far faster than a waiver. The step-by-step
            process, if you do need one, is in{" "}
            <BlogLink slug="part-107-waiver-how-to-apply">how to apply for a Part 107 waiver</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "twilight-checklist",
      title: "How do you plan a twilight or night real estate drone flight?",
      tocLabel: "Twilight shoot checklist",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Confirm your training date",
                body: <>Your last initial test or recurrent training must be after April 6, 2021, and within 24 calendar months.</>,
              },
              {
                title: "Look up sunset and the dusk window",
                body: (
                  <>
                    Get official sunset for the address. Everything after it is civil twilight or night, so lights are on for
                    the whole flight.
                  </>
                ),
              },
              {
                title: "Scout in daylight",
                body: (
                  <>
                    Arrive early. Note trees, wires, poles and light posts while you can still see them, and pick a takeoff
                    spot with a clear view of the whole flight path.
                  </>
                ),
              },
              {
                title: "Check airspace and authorization for the actual time",
                body: <>If the property is in controlled airspace, make sure the authorization window covers the evening slot.</>,
              },
              {
                title: "Mount and test the strobe",
                body: <>Turn it on, walk back and confirm it&apos;s visible and unobstructed before the drone leaves the ground.</>,
              },
              {
                title: "Fly closer and slower",
                body: (
                  <>
                    Keep the drone where you can judge its orientation, and set return-to-home altitude above the tallest
                    obstacle you noted in daylight.
                  </>
                ),
              },
            ]}
          />
          <p>
            That last step is personal (see <BlogLink slug="drone-crash-flyaway-what-to-do">what to do after a drone crash or flyaway</BlogLink>). I lost a drone when return-to-home climbed into a tree canopy after an antenna fault,
            and that was in daylight. At dusk the trees are harder to judge, so check the RTH altitude every time.
          </p>
          <ProductCallout title="Sell the twilight aerial as its own line item" href="/how-it-works">
            <p>
              A twilight flight is a separate trip at a fixed time of day. In ShootPortal you can put it on its own estimate line,
              send an estimate the agent approves online, book the evening slot on your shoot calendar with drive time accounted for,
              and deliver the dusk set in a branded gallery that unlocks when the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            For pricing evening aerials, see{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>, and for
            the full aerial workflow, the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>No waiver needed at night if your training is post-April 6, 2021 and you fly with compliant lights.</>,
              <>Lights must be visible for 3 statute miles; dim them if needed, never switch them off.</>,
              <>Civil twilight needs the same lights, so lights go on at official sunset.</>,
              <>Line of sight, visibility, cloud and airspace rules don&apos;t change after dark.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a waiver to fly a drone at night under Part 107?",
      answerText:
        "No, not since April 21, 2021, if you completed the initial test or training after April 6, 2021 and the drone has anti-collision lighting visible for at least 3 statute miles (14 CFR 107.29). You need a waiver only to fly without that lighting.",
      answer: (
        <p>
          No, not since April 21, 2021, if you completed the initial test or training after April 6, 2021 and the drone has
          anti-collision lighting visible for at least 3 statute miles (<Ext href={ECFR_107_29}>14 CFR 107.29</Ext>). You
          need a waiver only to fly without that lighting.
        </p>
      ),
    },
    {
      question: "Do I need anti-collision lights during civil twilight?",
      answerText:
        "Yes. 107.29(b) requires the same lighting during civil twilight, which outside Alaska runs from official sunset to 30 minutes after, and from 30 minutes before official sunrise to sunrise.",
      answer: (
        <p>
          Yes. <Ext href={ECFR_107_29}>107.29(b)</Ext> requires the same lighting during civil twilight, which outside Alaska
          runs from official sunset to 30 minutes after, and from 30 minutes before official sunrise to sunrise.
        </p>
      ),
    },
    {
      question: "Are my drone's built-in lights enough for night flying?",
      answerText:
        "Only if the manufacturer states they are visible for at least 3 statute miles with a suitable flash rate. Ordinary navigation and status LEDs usually aren't described that way, so most pilots add a separate strobe.",
      answer: (
        <p>
          Only if the manufacturer states they are visible for at least 3 statute miles with a suitable flash rate.
          Ordinary navigation and status LEDs usually aren&apos;t described that way, so most pilots add a separate strobe.
        </p>
      ),
    },
    {
      question: "How do I get the night training if I'm already certified?",
      answerText:
        "Take the FAA's free online Part 107 Small UAS Recurrent course (ALC-677) on FAASafety.gov. It includes night operations and also renews your 24-month currency.",
      answer: (
        <p>
          Take the FAA&apos;s free online <Ext href={ALC_677}>Part 107 Small UAS Recurrent course (ALC-677)</Ext> on
          FAASafety.gov. It includes night operations and also renews your 24-month currency.
        </p>
      ),
    },
    {
      question: "Can I use LAANC at night?",
      answerText:
        "Night flights in controlled airspace still need an airspace authorization, according to the FAA. Request it for the exact time window you'll fly, and check what your LAANC app allows for night requests.",
      answer: (
        <p>
          Night flights in controlled airspace still need an airspace authorization, according to the FAA&apos;s{" "}
          <Ext href={FAA_COMMERCIAL}>Part 107 overview</Ext>. Request it for the exact time window you&apos;ll fly, and check
          what your LAANC app allows for night requests.
        </p>
      ),
    },
  ],
  related: ["twilight-real-estate-photography", "part-107-waiver-how-to-apply", "laanc-explained"],
  cta: {
    title: "Turn the dusk flight into a booked job.",
    body: "Put twilight aerials on their own estimate line, let agents approve it and book the evening slot online, and deliver the finished set in a branded gallery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
