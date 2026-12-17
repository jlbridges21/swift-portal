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

// Official sources (checked December 16, 2026).
const DJI_M4_SPECS = "https://enterprise.dji.com/matrice-4-series/specs";
const DJI_M3E_SPECS = "https://enterprise.dji.com/mavic-3-enterprise/specs";
const SKYDIO_X10 = "https://www.skydio.com/x10";
const FCC_UAS_FACT_SHEET = "https://docs.fcc.gov/public/attachments/DOC-416839A1.pdf";
const ITC_SUAS = "https://www.infraredtraining.com/home/training/level-i-thermography/level-i-suas/";
const ITC_CERT = "https://www.infraredtraining.com/home/about/certification/";
const IEC_62446_3 = "https://webstore.iec.ch/en/publication/28628";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const DRONE_U = "https://www.thedroneu.com/?p=42749";

export const article: BlogArticle = {
  slug: "thermal-drone-inspections",
  title: "Thermal drone inspections: equipment, certification and pricing",
  seoTitle: "Thermal Drone Inspection: Equipment, Training and Pricing",
  description:
    "Drone U lists thermal drone inspections at $300 to $700 an hour. Compare radiometric drones, the training clients expect, night rules and report pricing.",
  excerpt:
    "What a thermal drone inspection finds, which radiometric drones pilots use and what their spec sheets say, the certification clients look for beyond Part 107, the FAA rules for dawn and night flights, and how to price thermal work by site and by report.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-31",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "thermal drone inspection",
  secondaryKeywords: [
    "thermal drone inspections",
    "drone thermal imaging inspection",
    "thermal drone roof inspection",
    "solar panel drone thermal inspection",
    "radiometric thermal drone",
    "drone thermography certification",
    "thermal drone inspection cost",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "amber",
    label: "Guide",
    alt: "Illustration of a drone over a grid on an amber background",
  },
  quickAnswer: {
    heading: "What do you need to offer thermal drone inspections?",
    points: [
      <>
        <strong>A radiometric thermal drone,</strong> which records a temperature for each pixel, not just a heat picture.
        Current inspection models list 640 &times; 512 thermal sensors.
      </>,
      <>
        <strong>A Part 107 certificate</strong> for any paid flight, plus night-flight rules for the dawn and evening
        flights thermal work often needs.
      </>,
      <>
        <strong>Thermography training.</strong> It isn&apos;t an FAA requirement, but commercial clients expect it; the
        Infrared Training Center offers a Level I sUAS certification.
      </>,
      <>
        <strong>A report, not just images:</strong> findings, location, temperatures and conditions at capture.
      </>,
      <>
        <strong>Pricing by site and report tier.</strong> Drone U lists thermal and infrared work at $300 to $700 an hour
        as illustrative rates (May 2026).
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>thermal drone inspection</strong> uses a drone with an infrared camera to find temperature differences
        that point to problems: wet roof insulation, failing solar cells, overheating electrical parts or heat escaping
        from a building. To sell it, you need a radiometric thermal drone, a <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink>, thermography training
        that clients will trust, and a report format that turns images into findings.
      </p>
      <p>
        It pays more per hour than photo work because the skill is in interpretation, not flying. It also carries more
        risk: a missed defect or a wrong call costs the client money. This guide covers what thermal inspections find,
        the equipment and what its spec sheets mean, certification, the FAA rules that come up, and how to price the
        work. If you mostly do roofs, the companion guide on{" "}
        <BlogLink slug="drone-roof-inspection-pricing">drone roof inspection pricing</BlogLink> covers visual roof work and
        thermal as an add-on.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-it-finds",
      title: "What can a thermal drone inspection find?",
      tocLabel: "What it finds",
      body: () => (
        <>
          <p>
            Thermal cameras see surface temperature, not what&apos;s behind it. A finding is a pattern that differs from
            its surroundings, and it usually needs confirming on the ground. Each market has its own buyers and timing.
          </p>
          <ComparisonTable
            caption="Common thermal drone inspection markets"
            columns={["Inspection", "What it can show", "Who pays", "Timing"]}
            rows={[
              ["Flat and low-slope roofs", "Areas of wet insulation that hold heat differently", "Building owners, roofers, property managers", "Often after sunset on a clear day, as the roof cools"],
              ["Solar panels and farms", "Hot cells, failed strings, damaged modules", "Installers, operations and maintenance firms, owners", "In strong sun, with the system producing power"],
              ["Building envelopes", "Missing insulation, air leaks, moisture in walls", "Owners, energy auditors, contractors", "When inside and outside temperatures differ a lot"],
              ["Electrical and substations", "Overheating connections and components", "Utilities, industrial sites", "Under load; usually specialist work"],
              ["Search, wildlife and agriculture", "Warm bodies, livestock, irrigation problems", "Landowners, agencies, farms", "Cool hours with good contrast"],
            ]}
          />
          <p>
            Solar work has its own standard. IEC TS 62446-3 (
            <Ext href={IEC_62446_3}>IEC webstore</Ext>) sets requirements for outdoor infrared thermography of operating PV
            modules and plants, covering equipment, ambient conditions, procedures, reporting and inspector
            qualifications. Large solar clients may ask whether your work follows it.
          </p>
        </>
      ),
    },
    {
      id: "equipment",
      title: "What thermal drone do you need for inspections?",
      tocLabel: "Equipment",
      body: () => (
        <>
          <p>
            For paid inspections, you want a <strong>radiometric</strong> camera: one that stores a temperature value for
            every pixel, so you can measure spots and areas after the flight. A non-radiometric camera only gives you a
            heat picture. Resolution matters too, because more thermal pixels let you fly higher and still see a single
            solar cell or a small wet area. Here is what three current inspection drones list on their makers&apos; spec
            pages.
          </p>
          <ComparisonTable
            caption="Thermal specs from manufacturer pages (checked December 16, 2026)"
            columns={["Drone", "Thermal resolution", "Temperature data", "Source"]}
            rows={[
              [
                "DJI Matrice 4T",
                "640 × 512 (1280 × 1024 with Super Resolution)",
                "Spot and area measurement; high gain -20 to 150°C, accuracy ±2°C or ±2%",
                <Ext key="m4" href={DJI_M4_SPECS}>DJI Matrice 4 specs</Ext>,
              ],
              [
                "DJI Mavic 3T",
                "640 × 512",
                "R-JPEG (16-bit); -20 to 150°C high gain, 0 to 500°C low gain",
                <Ext key="m3" href={DJI_M3E_SPECS}>DJI Mavic 3 Enterprise specs</Ext>,
              ],
              [
                "Skydio X10 (VT300 sensor packages)",
                "640 × 512 radiometric",
                "Listed sensitivity under 30 mK",
                <Ext key="sk" href={SKYDIO_X10}>Skydio X10</Ext>,
              ],
            ]}
            note="Specs as listed by each manufacturer. Prices change often and vary by dealer and bundle, so get a current quote. Listing a model is not a recommendation."
          />
          <p>
            Beyond the aircraft, budget for thermal analysis software (the maker&apos;s own or a third-party tool), spare
            <BlogLink slug="drone-battery-care">batteries</BlogLink> for dawn and dusk windows, and a handheld thermal camera for ground confirmation.
          </p>
          <Callout tone="note" title="Check what you can still buy">
            <p>
              In December 2025 the FCC added foreign-produced drones and critical components to its Covered List. Its{" "}
              <Ext href={FCC_UAS_FACT_SHEET}>fact sheet</Ext> says the restrictions apply to new device models, and that
              drones already purchased and models previously authorized can still be used and sold. Check availability
              and support for any model before you buy. The details are in{" "}
              <BlogLink slug="dji-drone-ban-explained">the DJI drone ban explained</BlogLink>, and roof-specific picks are
              in <BlogLink slug="best-drone-for-roof-inspections">the best drone for roof inspections</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "certification",
      title: "What certification do you need for thermal drone inspections?",
      tocLabel: "Certification",
      body: () => (
        <>
          <p>There are two layers, and only one is a legal requirement.</p>
          <ul>
            <li>
              <strong>FAA Part 107 (required).</strong> Any paid drone flight needs a Remote Pilot Certificate. The
              FAA&apos;s <Ext href={FAA_PILOT}>become a drone pilot page</Ext> lists the steps, and certificate holders
              must complete free online{" "}
              <SiteLink href="/glossary#recurrent-training">recurrent training</SiteLink> every 24 calendar months.
            </li>
            <li>
              <strong>Thermography training (expected).</strong> No FAA rule requires it, but commercial and solar clients
              will ask. The Infrared Training Center offers a{" "}
              <Ext href={ITC_SUAS}>Level I sUAS Thermography Certification</Ext> covering aerial mission planning, thermal
              data capture and inspection reporting. ITC says its{" "}
              <Ext href={ITC_CERT}>Level I and Level II courses</Ext> meet ASNT SNT-TC-1A guidelines, and certified
              thermographers must meet recertification requirements to keep their level.
            </li>
          </ul>
          <p>
            Some inspection types have their own licensing outside aviation. Home inspection and electrical work are
            regulated by states, so check with your state before you sell a report that looks like either one. And
            don&apos;t present thermal findings as a roof or building diagnosis you&apos;re not qualified to make; report
            what you saw and recommend confirmation by the right trade.
          </p>
        </>
      ),
    },
    {
      id: "faa-rules",
      title: "What FAA rules apply to thermal flights at dawn and night?",
      tocLabel: "Night and twilight rules",
      body: () => (
        <>
          <p>
            Many thermal jobs happen when the sun is low or down, because that&apos;s when temperature differences show
            best. Under <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>:
          </p>
          <ul>
            <li>
              To fly at night, the remote pilot must have completed the initial knowledge test or training under 107.65
              after April 6, 2021, and the drone must have lighted anti-collision lighting visible for at least 3 statute
              miles with a flash rate sufficient to avoid a collision.
            </li>
            <li>
              The same anti-collision lighting is required during civil twilight.
            </li>
            <li>
              You may dim the lighting for safety, but you may not turn it off.
            </li>
          </ul>
          <p>
            Many inspection drones have a built-in beacon; check that yours meets the 3-mile requirement or add one.{" "}
            <BlogLink slug="part-107-night-flying-rules">Part 107 night flying rules</BlogLink> covers the rest, including
            airspace and visual line of sight in the dark. Rules change, so check the eCFR and FAA pages before you fly.
            This is general information, not legal advice.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for a thermal drone inspection?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Public rate data for thermal work is thin. Drone U&apos;s{" "}
            <Ext href={DRONE_U}>drone service pricing guide</Ext> (May 30, 2026) lists thermal and infrared inspections at
            $300 to $700 an hour, against $200 to $500 for roof and building inspections, and calls its figures
            illustrative examples rather than standards. Most clients don&apos;t want an hourly bill, so <BlogLink slug="commercial-drone-photography-pricing">price by site</BlogLink>
            and by report tier.
          </p>
          <ComparisonTable
            caption="Thermal inspection pricing structure"
            columns={["Tier", "What the client gets", "What drives your time"]}
            rows={[
              ["Data only", "Radiometric images and an overview map or set, no analysis", "Flying, conditions, file handling"],
              ["Summary report", "Marked-up findings with locations and temperatures", "Analysis time per finding"],
              ["Full report", "Findings, conditions at capture, method, recommendations", "Analysis, writing, review"],
              ["Re-fly or comparison", "A repeat inspection compared with a previous one", "Matching conditions, side-by-side analysis"],
            ]}
          />
          <p>
            Add travel, any after-hours premium for dawn or night windows, and a <BlogLink slug="drone-rain-cold-weather">weather clause</BlogLink>, because thermal jobs
            cancel more often than photo jobs. To turn your hours into a quote, use the{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>.
          </p>
          <Steps
            items={[
              {
                title: "Set your hourly floor",
                body: "Include the aircraft, software, training, insurance and analysis time, not just flight time.",
              },
              {
                title: "Price each tier by typical hours",
                body: "Time a few jobs: flying, analysis per finding and report writing. Price each tier from those hours.",
              },
              {
                title: "Quote conditions, not just a date",
                body: "Write the required conditions (sun, wind, temperature difference) into the quote, and say what happens if they aren't met.",
              },
              {
                title: "Charge for re-flies",
                body: "A comparison inspection is a separate job with its own analysis, even on the same site.",
              },
            ]}
          />
          <p>
            Inspection clients often need higher liability limits and sometimes errors and omissions cover; see{" "}
            <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "report-and-delivery",
      title: "What should a thermal inspection report include?",
      tocLabel: "The report",
      body: () => (
        <>
          <ul>
            <li>Site, client, date, time and who flew it</li>
            <li>Conditions at capture: air temperature, wind, sky, sun or load, and time since sunset if relevant</li>
            <li>Equipment: aircraft, thermal camera, and whether images are radiometric</li>
            <li>An overview showing where each finding is</li>
            <li>Each finding: thermal image with temperature scale, matching visual image, measured temperatures, location</li>
            <li>What the finding may indicate, and a recommendation to confirm on site</li>
            <li>Limits of the method: what thermal can&apos;t see</li>
          </ul>
          <ProductCallout title="Quote thermal tiers and deliver the report when the invoice is paid" href="/how-it-works">
            <p>
              In ShootPortal, send an estimate with a line for each tier and add-on; the client approves online and you can
              take a deposit on approval. Upload the report PDF and image set to the project, and set downloads to unlock
              when the project is Delivered, which full payment through Stripe can trigger. ShootPortal doesn&apos;t
              analyze thermal images or write reports; it handles the quote, delivery and payment. More on running aerial
              jobs is on the{" "}
              <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Use a radiometric thermal camera; 640 × 512 is the listed resolution on current inspection models.</>,
              <>Part 107 is required; thermography training isn&apos;t, but clients expect it.</>,
              <>Dawn and night flights need anti-collision lighting visible for 3 statute miles (14 CFR 107.29).</>,
              <>Price by site and report tier, with conditions and re-flies written into the quote.</>,
              <>Report findings and recommend confirmation; don&apos;t diagnose outside your qualifications.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a special license for thermal drone inspections?",
      answerText:
        "The FAA requires a Part 107 Remote Pilot Certificate for paid flights. Thermography certification is not an FAA requirement, but commercial clients often expect it, and some inspection types, such as home inspection or electrical work, are regulated by states.",
      answer: (
        <p>
          The FAA requires a Part 107 Remote Pilot Certificate for paid flights. Thermography certification is not an FAA
          requirement, but commercial clients often expect it, and some inspection types, such as home inspection or
          electrical work, are regulated by states.
        </p>
      ),
    },
    {
      question: "What is a radiometric thermal camera?",
      answerText:
        "A radiometric camera stores a temperature value for every pixel, so you can measure spots and areas after the flight. A non-radiometric camera records a heat picture without measurable temperatures, which limits it for paid inspections.",
      answer: (
        <p>
          A radiometric camera stores a temperature value for every pixel, so you can measure spots and areas after the
          flight. A non-radiometric camera records a heat picture without measurable temperatures, which limits it for paid
          inspections.
        </p>
      ),
    },
    {
      question: "Can I fly thermal inspections at night?",
      answerText:
        "Yes, under Part 107, if you completed the initial knowledge test or training after April 6, 2021, and the drone has anti-collision lighting visible for at least 3 statute miles (14 CFR 107.29). The same lighting is required during civil twilight.",
      answer: (
        <p>
          Yes, under Part 107, if you completed the initial knowledge test or training after April 6, 2021, and the drone
          has anti-collision lighting visible for at least 3 statute miles (<Ext href={ECFR_107_29}>14 CFR 107.29</Ext>).
          The same lighting is required during civil twilight.
        </p>
      ),
    },
    {
      question: "How much does a thermal drone inspection cost?",
      answerText:
        "There's no national survey. Drone U lists thermal and infrared inspections at $300 to $700 an hour as illustrative operator rates (May 2026). Most pilots price by site and report tier, plus travel and any after-hours premium.",
      answer: (
        <p>
          There&apos;s no national survey. <Ext href={DRONE_U}>Drone U</Ext> lists thermal and infrared inspections at $300
          to $700 an hour as illustrative operator rates (May 2026). Most pilots price by site and report tier, plus travel
          and any after-hours premium.
        </p>
      ),
    },
    {
      question: "Can a thermal drone see through walls or roofs?",
      answerText:
        "No. It measures surface temperature. Moisture, missing insulation or air leaks show up only when they change the surface temperature, which is why timing, conditions and ground confirmation matter.",
      answer: (
        <p>
          No. It measures surface temperature. Moisture, missing insulation or air leaks show up only when they change the
          surface temperature, which is why timing, conditions and ground confirmation matter.
        </p>
      ),
    },
  ],
  related: ["drone-roof-inspection-pricing", "best-drone-for-roof-inspections", "drone-business-ideas"],
  cta: {
    title: "Quote the inspection, deliver the report, get paid first.",
    body: "Send tiered thermal estimates clients approve online, take a deposit, and release the report and images when the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
