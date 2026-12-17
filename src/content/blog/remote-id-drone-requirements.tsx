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

const FAA_RID = "https://www.faa.gov/uas/getting_started/remote_id";
const FAA_FRIA = "https://www.faa.gov/uas/getting_started/remote_id/fria";
const FRIA_MAP = "https://faa.maps.arcgis.com/apps/webappviewer/index.html?id=8f274117010f4eb1a50f64c1719be12b";
const DOC_LIST = "https://uasdoc.faa.gov/listDocs?docType=rid&status=accepted";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const ECFR_89 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-89";
const ECFR_89_105 = "https://www.ecfr.gov/current/title-14/section-89.105";
const ECFR_89_110 = "https://www.ecfr.gov/current/title-14/section-89.110";
const ECFR_89_115 = "https://www.ecfr.gov/current/title-14/section-89.115";
const ECFR_89_305 = "https://www.ecfr.gov/current/title-14/section-89.305";
const ECFR_89_315 = "https://www.ecfr.gov/current/title-14/section-89.315";
const ECFR_89_320 = "https://www.ecfr.gov/current/title-14/section-89.320";

export const article: BlogArticle = {
  slug: "remote-id-drone-requirements",
  title: "Remote ID drone requirements: who must comply, broadcast modules and how to register",
  seoTitle: "Remote ID Drone Requirements: 3 Ways to Comply",
  description:
    "Since September 16, 2023, every drone that must be FAA-registered has to broadcast Remote ID. See the 3 ways to comply, what it sends and how to register.",
  excerpt:
    "Remote ID explained for working drone pilots: who must comply, the three ways to do it (Standard Remote ID, a broadcast module or a FRIA), exactly what each one broadcasts, how to add the serial number to your FAA registration, and what to do if the broadcast fails mid-flight.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-18",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "remote id drone",
  secondaryKeywords: [
    "remote id requirements",
    "faa remote id",
    "remote id broadcast module",
    "standard remote id",
    "fria drone",
    "does my drone have remote id",
    "remote id serial number registration",
    "remote id under 250 grams",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "indigo",
    label: "Drone Rules",
    alt: "Illustration of a drone over a map grid on an indigo background for the Remote ID guide",
  },
  quickAnswer: {
    heading: "What does the Remote ID rule require?",
    points: [
      <>
        <strong>Who:</strong> every drone that is required to be registered with the FAA, or is registered, whether it
        flies for fun, for business or for public safety.
      </>,
      <>
        <strong>Three ways to comply:</strong> fly a Standard Remote ID drone, attach a Remote ID broadcast module, or fly
        inside an FAA-Recognized Identification Area (FRIA).
      </>,
      <>
        <strong>What&apos;s broadcast:</strong> the drone&apos;s ID, position, altitude and speed, plus the control station
        location (Standard) or the takeoff location (module).
      </>,
      <>
        <strong>Registration:</strong> list the Remote ID serial number in FAADroneZone. Part 107 pilots register each
        Remote ID device separately.
      </>,
      <>
        <strong>If the broadcast stops in flight,</strong> land as soon as practicable.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Remote ID</strong> is the FAA rule that makes a drone broadcast its identity and location while it flies,
        and since September 16, 2023 every drone that must be FAA-registered has to comply. For a Remote ID drone pilot that
        means one of three things: fly a drone with Remote ID built in, add a broadcast module, or fly only inside an
        FAA-Recognized Identification Area.
      </p>
      <p>
        This guide covers who the rule applies to, how each option works, exactly what each one broadcasts, how to put the
        Remote ID serial number on your registration, and the mistakes that trip up commercial pilots. For the one-line
        definition, see <SiteLink href="/glossary#remote-id">Remote ID</SiteLink> in the glossary.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on the FAA&apos;s <Ext href={FAA_RID}>Remote ID page</Ext> and{" "}
          <Ext href={ECFR_89}>14 CFR Part 89</Ext> as checked on December 16, 2026. Check them before you rely on any
          detail here. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "who-must-comply",
      title: "Which drones need Remote ID?",
      tocLabel: "Who must comply",
      body: () => (
        <>
          <p>
            The FAA&apos;s <Ext href={FAA_RID}>Remote ID page</Ext> sets the scope in one sentence: drones that are required
            to be registered, or are registered, must comply, including those flown for recreation, business or public
            safety. The operating requirement itself is in <Ext href={ECFR_89_105}>14 CFR 89.105</Ext>, which applies after
            September 16, 2023.
          </p>
          <p>So the question &quot;does my drone need Remote ID?&quot; comes down to registration:</p>
          <ul>
            <li>
              <strong>Any drone flown under <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> must be registered</strong>, whatever it weighs, so it needs Remote ID.
              That includes a sub-250-gram drone used for a real estate listing.
            </li>
            <li>
              <strong>Recreational drones under 250 grams (0.55 lb)</strong> don&apos;t have to be registered (
              <Ext href={FAA_REGISTER}>FAA registration page</Ext>), so they don&apos;t need Remote ID unless you register
              them anyway.
            </li>
            <li>
              <strong>Recreational drones of 250 grams or more</strong> must be registered and must broadcast Remote ID or
              fly in a FRIA.
            </li>
          </ul>
          <p>
            Remote ID also matters for flying over people. According to the FAA&apos;s{" "}
            <Ext href={FAA_OOP}>operations over people overview</Ext>, Category 1, 2 and 4 operations can&apos;t include
            sustained flight over open-air assemblies unless the operation is Remote ID compliant. More on the categories is
            in <BlogLink slug="drone-operations-over-people">drone operations over people</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "three-ways",
      title: "What are the three ways to comply with Remote ID?",
      tocLabel: "Three ways to comply",
      body: () => (
        <>
          <ComparisonTable
            caption="The three Remote ID options (FAA Remote ID page and 14 CFR 89.110 and 89.115)"
            columns={["", "Standard Remote ID drone", "Broadcast module", "FRIA (no Remote ID)"]}
            rows={[
              ["What it is", "Drone built with Remote ID broadcast", "Add-on device that retrofits an older drone", "A mapped area where drones without Remote ID may fly"],
              ["Broadcasts", "Drone and control station location", "Drone and takeoff location", "Nothing"],
              ["Line of sight", "Normal Part 107 or recreational rules apply", "You must be able to see the drone at all times", "Drone and pilot stay inside the FRIA, drone always in sight"],
              ["Good for", "Most current commercial work", "Older or custom drones", "Club fields, schools, older aircraft"],
              ["Works for client jobs?", "Yes", "Yes, within line of sight", "Only if the job sits inside a FRIA"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_RID}>FAA Remote ID</Ext>, <Ext href={ECFR_89_110}>14 CFR 89.110</Ext>,{" "}
                <Ext href={ECFR_89_115}>14 CFR 89.115</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            <strong>Standard Remote ID drones</strong> are built with Remote ID. Their serial number must be on an
            FAA-accepted Declaration of Compliance, and the Remote ID function can&apos;t have been disabled (
            <Ext href={ECFR_89_110}>14 CFR 89.110</Ext>). Check yours in the FAA&apos;s{" "}
            <Ext href={DOC_LIST}>Declaration of Compliance list</Ext> rather than relying on a box label or a forum post.
          </p>
          <p>
            <strong>Broadcast modules</strong> bolt onto a drone that lacks Remote ID. The module&apos;s serial number must be
            on an accepted Declaration of Compliance too, and the person flying must be able to see the drone throughout the
            flight. Before takeoff you confirm the module is working (<Ext href={ECFR_89_115}>14 CFR 89.115</Ext>).
          </p>
          <p>
            <strong>FRIAs</strong> are the exception. Only FAA-recognized community-based organizations and educational
            institutions can apply for one, and both the drone and the pilot must stay inside its boundary with the drone in
            sight (<Ext href={FAA_FRIA}>FAA FRIA page</Ext>). You can find them on the FAA&apos;s{" "}
            <Ext href={FRIA_MAP}>FRIA map</Ext>. For a working pilot shooting at a client&apos;s address, a FRIA almost never
            helps.
          </p>
        </>
      ),
    },
    {
      id: "what-is-broadcast",
      title: "What does a Remote ID drone broadcast?",
      tocLabel: "What gets broadcast",
      body: () => (
        <>
          <p>
            Part 89 lists the minimum message elements. The two options differ in one important way: a Standard Remote ID
            drone reports where the pilot&apos;s control station is, and a module reports where the drone took off.
          </p>
          <ComparisonTable
            caption="Minimum Remote ID message elements"
            columns={["Element", "Standard Remote ID (89.305)", "Broadcast module (89.315)"]}
            rows={[
              ["Identity", "Drone serial number or a session ID", "The module's serial number"],
              ["Drone position", "Latitude, longitude and geometric altitude", "Latitude, longitude and geometric altitude"],
              ["Drone velocity", "Yes", "Yes"],
              ["Pilot side", "Control station latitude, longitude and altitude", "Takeoff location latitude, longitude and altitude"],
              ["Time mark", "UTC time mark", "UTC time mark"],
              ["Emergency status", "Yes", "Not required"],
            ]}
            note={
              <>
                Sources: <Ext href={ECFR_89_305}>14 CFR 89.305</Ext> and <Ext href={ECFR_89_315}>14 CFR 89.315</Ext>.
              </>
            }
          />
          <p>
            Modules also have performance minimums in <Ext href={ECFR_89_320}>14 CFR 89.320</Ext>: at least one message per
            second, drone position accurate to within 100 feet and altitude to within 150 feet (each with 95% probability),
            a self-test before takeoff, and a non-proprietary broadcast on frequencies compatible with personal wireless
            devices. In plain terms, people nearby can pick it up on a phone.
          </p>
          <p>
            That is worth knowing on a residential shoot. With a Standard Remote ID drone, a curious neighbor with a receiver
            app can see roughly where you&apos;re standing. Introduce yourself before you launch; it heads off most
            conversations. The FAA says that in the future, Standard Remote ID operators may be able to broadcast a session
            ID instead of the serial number.
          </p>
        </>
      ),
    },
    {
      id: "register-remote-id",
      title: "How do you add Remote ID to your FAA registration?",
      tocLabel: "Registering Remote ID",
      body: () => (
        <>
          <p>
            The FAA&apos;s <Ext href={FAA_RID}>Remote ID page</Ext> walks through the FAADroneZone steps. For a Part 107
            pilot adding a new device, it looks like this:
          </p>
          <Steps
            items={[
              {
                title: "Find the Remote ID serial number",
                body: (
                  <>
                    On a module it&apos;s usually printed on the device. On a Standard Remote ID drone it may be on the
                    aircraft, on the controller, or in a start-up menu. Confirm it appears on the{" "}
                    <Ext href={DOC_LIST}>Declaration of Compliance list</Ext>.
                  </>
                ),
              },
              {
                title: "Open the Part 107 dashboard in FAADroneZone",
                body: <>Log in, launch the Drone Owners and Pilots Dashboard, and make sure you&apos;re on Part 107, not Recreational.</>,
              },
              {
                title: "Add or edit the device",
                body: (
                  <>
                    Under Manage Device Inventory, add a device (or edit an existing one), answer Yes to the Remote ID
                    question, and choose Standard Remote ID or broadcast module. For a module, enter the drone&apos;s make
                    and model with the module&apos;s serial number.
                  </>
                ),
              },
              {
                title: "Save and finish registration",
                body: (
                  <>
                    Each Part 107 device gets its own registration number. Mark the drone with it, as for any registration.
                  </>
                ),
              },
            ]}
          />
          <p>
            Recreational flyers get one advantage here: they register once and can list the same module serial number for
            several drones in their inventory, then move the module between them. The FAA says that is not the case for Part
            107 pilots, who register each Remote ID device separately. Fees and the rest of the process are in{" "}
            <BlogLink slug="how-to-register-drone-faa">how to register a drone with the FAA</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "in-the-field",
      title: "What should you do if Remote ID fails during a shoot?",
      tocLabel: "When the broadcast fails",
      body: () => (
        <>
          <p>
            Land. Both options carry the same rule: if the drone stops broadcasting the required message elements, the person
            on the controls must land as soon as practicable (<Ext href={ECFR_89_110}>89.110</Ext>,{" "}
            <Ext href={ECFR_89_115}>89.115</Ext>). A short preflight habit avoids most of it:
          </p>
          <ul>
            <li>Check the Remote ID status in your <BlogLink slug="drone-flight-log-apps">flight app</BlogLink> or the module&apos;s indicator before every launch.</li>
            <li>Charge module batteries with the drone batteries; a dead module grounds the drone.</li>
            <li>After a firmware update, confirm Remote ID still reports as active.</li>
            <li>Keep the serial number and registration details in your flight kit notes.</li>
          </ul>
          <p>
            If you have a reason to fly without Remote ID, such as aeronautical research or a waivered light show, the FAA
            says you can request a Remote ID Letter of Authorization by emailing RIDAuthorizations@faa.gov. Typical real
            estate work doesn&apos;t qualify.
          </p>
          <p>
            Remote ID is one line on a long preflight list for client work. The others include <BlogLink slug="drone-airspace-classes">airspace</BlogLink>, covered in{" "}
            <BlogLink slug="laanc-explained">LAANC explained</BlogLink>, and picking an aircraft that handles all of it,
            covered in <BlogLink slug="best-drone-for-real-estate-photography">the best drones for real estate photography</BlogLink>.
          </p>
          <ProductCallout title="Keep the paperwork in the cockpit, and the business paperwork in one place" href="/how-it-works">
            <p>
              ShootPortal doesn&apos;t touch Remote ID or log flights. What it does is the client side of a drone job: an
              estimate the agent approves online, a booked shoot time that accounts for drive time, and aerials delivered in a
              branded gallery that can unlock downloads once the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            More on that is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>If a drone must be registered, it must broadcast Remote ID. Every Part 107 drone counts.</>,
              <>Comply with a Standard Remote ID drone, a broadcast module (always in sight) or a FRIA.</>,
              <>Check serial numbers against the FAA&apos;s Declaration of Compliance list and add them in FAADroneZone.</>,
              <>If the broadcast drops mid-flight, land as soon as practicable.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does a drone under 250 grams need Remote ID?",
      answerText:
        "Only if it has to be registered. A recreational drone under 250 grams doesn't need registration, so it doesn't need Remote ID. Any drone flown under Part 107 must be registered, whatever its weight, so it does.",
      answer: (
        <p>
          Only if it has to be registered. A recreational drone under 250 grams doesn&apos;t need registration (
          <Ext href={FAA_REGISTER}>FAA</Ext>), so it doesn&apos;t need Remote ID. Any drone flown under Part 107 must be
          registered, whatever its weight, so it does.
        </p>
      ),
    },
    {
      question: "How do I know if my drone has Standard Remote ID?",
      answerText:
        "Search the FAA's Declaration of Compliance system for your make and model. If it isn't on an FAA-accepted declaration, it isn't a Standard Remote ID drone, and you need a broadcast module or a FRIA.",
      answer: (
        <p>
          Search the FAA&apos;s <Ext href={DOC_LIST}>Declaration of Compliance system</Ext> for your make and model. If it
          isn&apos;t on an FAA-accepted declaration, it isn&apos;t a Standard Remote ID drone, and you need a broadcast
          module or a FRIA.
        </p>
      ),
    },
    {
      question: "Can I fly beyond visual line of sight with a broadcast module?",
      answerText:
        "No. The rule requires the person manipulating the controls to be able to see a module-equipped drone at all times throughout the operation (14 CFR 89.115). BVLOS under Part 107 also needs a waiver.",
      answer: (
        <p>
          No. The rule requires the person manipulating the controls to be able to see a module-equipped drone at all times
          throughout the operation (<Ext href={ECFR_89_115}>14 CFR 89.115</Ext>). BVLOS under Part 107 also needs a waiver;
          see <BlogLink slug="part-107-waiver-how-to-apply">how to apply for a Part 107 waiver</BlogLink>.
        </p>
      ),
    },
    {
      question: "Can one broadcast module move between drones?",
      answerText:
        "For recreational flyers, yes, as long as each drone's make and model is listed with that module's serial number in the same inventory. Part 107 pilots register each Remote ID device separately, per the FAA.",
      answer: (
        <p>
          For recreational flyers, yes, as long as each drone&apos;s make and model is listed with that module&apos;s serial
          number in the same inventory. Part 107 pilots register each Remote ID device separately, per the FAA&apos;s{" "}
          <Ext href={FAA_RID}>Remote ID page</Ext>.
        </p>
      ),
    },
    {
      question: "Can the public see my name through Remote ID?",
      answerText:
        "The minimum broadcast is a serial number or session ID, location, altitude, velocity and a time mark, not your name. Under 14 CFR 89.305 a Standard Remote ID drone also broadcasts the control station location, so people nearby can see roughly where you are.",
      answer: (
        <p>
          The minimum broadcast is a serial number or session ID, location, altitude, velocity and a time mark, not your
          name. Under <Ext href={ECFR_89_305}>14 CFR 89.305</Ext> a Standard Remote ID drone also broadcasts the control
          station location, so people nearby can see roughly where you are.
        </p>
      ),
    },
  ],
  related: ["how-to-register-drone-faa", "drone-operations-over-people", "laanc-explained"],
  cta: {
    title: "Compliance handled. Now make the job easy to book.",
    body: "Let agents see an instant estimate and book the aerials online, schedule around real drive time, and deliver in a branded gallery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
