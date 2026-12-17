import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  PickGrid,
  SiteLink,
} from "@/components/blog/article-parts";

// Manufacturer spec pages, checked 2026-12-16.
const DJI_MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const DJI_AIR3S_SPECS = "https://www.dji.com/air-3s/specs";
const DJI_MAVIC3PRO_SPECS = "https://www.dji.com/mavic-3-pro/specs";
const DJI_M3E_SPECS = "https://enterprise.dji.com/mavic-3-enterprise/specs";
const DJI_M4_SPECS = "https://enterprise.dji.com/matrice-4-series/specs";
const SKYDIO_X10 = "https://www.skydio.com/x10";
// Regulators.
const FCC_UAS_FAQ = "https://www.fcc.gov/covered-list-faqs-uas-and-uas-critical-components";
const FCC_MILGRADE = "https://docs.fcc.gov/public/attachments/DA-26-758A1.pdf";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";

export const article: BlogArticle = {
  slug: "best-drone-for-roof-inspections",
  title: "Best drone for roof inspections: 6 models compared for zoom, wind and thermal",
  seoTitle: "Best drone for roof inspection: 6 models compared",
  description:
    "The best drone for roof inspection jobs usually has a 70 mm or longer zoom camera, like the Air 3S. Compare 6 models on zoom, wind, thermal and US rules.",
  excerpt:
    "Six drones compared for residential and commercial roof inspections, using manufacturer specs: zoom reach, sensor size, wind resistance, flight time and thermal resolution. Plus which one fits which kind of roof work, what the FCC rules mean for buying thermal drones, and what you still need beyond the aircraft.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-27",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best drone for roof inspection",
  secondaryKeywords: [
    "best drone for roof inspections",
    "roof inspection drone",
    "drone for roofing contractors",
    "thermal drone for roof inspection",
    "dji drone for roof inspection",
    "best drone for roofers",
    "mavic 3 thermal roof inspection",
  ],
  readingMinutes: 9,
  cover: {
    variant: "versus",
    tint: "emerald",
    label: "Gear Comparison",
    alt: "Illustration of two products compared side by side on an emerald background",
  },
  quickAnswer: {
    heading: "What is the best drone for roof inspections?",
    points: [
      <>
        <strong>Best all-round:</strong> DJI Air 3S, with a 1-inch wide camera, a 70 mm 48 MP tele for close detail from
        a safe distance, and 12 m/s wind resistance.
      </>,
      <>
        <strong>Most zoom:</strong> DJI Mavic 3 Pro, with a 166 mm tele camera for steep or tall roofs.
      </>,
      <>
        <strong>For thermal work:</strong> DJI Mavic 3T or Matrice 4T (640 × 512 thermal). A pending FCC proposal could
        stop new sales of foreign thermal drones.
      </>,
      <>
        <strong>For clients that require US-made:</strong> Skydio X10, designed and assembled in the US, sold through
        Skydio&apos;s sales team.
      </>,
      <>
        <strong>Budget:</strong> DJI Mini 4 Pro works for simple residential roofs, but has no tele camera and less wind
        margin.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>
          The best drone for roof inspection work is one with a real telephoto camera, steady handling in wind and enough
          flight time to cover every slope in one battery.
        </strong>{" "}
        For most residential roofs that&apos;s the DJI Air 3S, whose 70 mm 48 MP tele camera lets you see shingles and
        flashing from a safe distance (<Ext href={DJI_AIR3S_SPECS}>DJI specs</Ext>). Add a thermal drone only when
        clients pay for moisture or heat-loss surveys.
      </p>
      <p>
        This comparison uses only manufacturer spec pages, checked December 16, 2026. It covers six aircraft from a
        budget Mini to enterprise thermal drones, the specs that matter on a roof, what the FCC&apos;s rules on
        foreign-made drones mean for buying one, and what to have in place before your first paid roof job. If you&apos;re
        still setting rates, read <BlogLink slug="drone-roof-inspection-pricing">drone roof inspection pricing</BlogLink>{" "}
        alongside it.
      </p>
      <Callout tone="note" title="Availability changes">
        <p>
          US rules on foreign-made drones changed in 2026 and a proposal on thermal drones is pending. Confirm the
          model&apos;s US availability, warranty and FCC status with the seller before you buy. Prices change too, so we
          link the official pages instead of quoting them.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-matters",
      title: "What makes a good roof inspection drone?",
      tocLabel: "What matters",
      body: () => (
        <>
          <p>
            Roof work is close, detailed and often windy. Five specs decide whether a drone is up to it:
          </p>
          <ul>
            <li>
              <strong>A telephoto camera.</strong> Zoom is the most useful roof feature. It lets you see lifted shingles,
              cracked boots and hail marks while staying clear of the roof, chimneys, trees and wires. Optical tele
              cameras beat digital zoom on a wide camera, which only crops the image.
            </li>
            <li>
              <strong>Sensor size.</strong> A bigger sensor holds detail in shaded valleys and bright metal flashing in
              the same frame.
            </li>
            <li>
              <strong><BlogLink slug="drone-wind-limits">Wind resistance</BlogLink>.</strong> Roofs sit above the tree line and catch gusts. DJI lists maximum wind
              resistance for each model; more margin means steadier close shots.
            </li>
            <li>
              <strong>Flight time.</strong> A full roof with every slope, penetration and gutter run takes time. Plan for
              less than the listed number, which DJI measures in a wind tunnel.
            </li>
            <li>
              <strong>Thermal, only if you sell it.</strong> A thermal camera finds trapped moisture and heat loss, but it
              adds cost and needs the right weather and timing. The guide to{" "}
              <BlogLink slug="thermal-drone-inspections">thermal drone inspections</BlogLink> covers when it works.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "comparison",
      title: "How do the top roof inspection drones compare?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="Roof inspection drones compared (manufacturer specs, checked December 16, 2026)"
            columns={["Drone", "Main camera", "Zoom camera", "Thermal", "Max wind", "Flight time"]}
            rows={[
              [
                <Ext key="mini" href={DJI_MINI4_SPECS}>DJI Mini 4 Pro</Ext>,
                "1/1.3-inch, 48 MP",
                "None (digital zoom only)",
                "No",
                "10.7 m/s",
                "34 min",
              ],
              [
                <Ext key="air" href={DJI_AIR3S_SPECS}>DJI Air 3S</Ext>,
                "1-inch, 50 MP",
                "70 mm, 48 MP",
                "No",
                "12 m/s",
                "45 min",
              ],
              [
                <Ext key="m3p" href={DJI_MAVIC3PRO_SPECS}>DJI Mavic 3 Pro</Ext>,
                "4/3 CMOS, 20 MP",
                "70 mm 48 MP and 166 mm 12 MP",
                "No",
                "12 m/s",
                "43 min",
              ],
              [
                <Ext key="m3t" href={DJI_M3E_SPECS}>DJI Mavic 3T</Ext>,
                "1/2-inch, 48 MP",
                "162 mm, 12 MP (56x hybrid)",
                "640 × 512",
                "12 m/s",
                "45 min",
              ],
              [
                <Ext key="m4t" href={DJI_M4_SPECS}>DJI Matrice 4T</Ext>,
                "1/1.3-inch, 48 MP",
                "70 mm and tele, both 48 MP",
                "640 × 512, plus laser rangefinder",
                "12 m/s",
                "49 min",
              ],
              [
                <Ext key="x10" href={SKYDIO_X10}>Skydio X10</Ext>,
                "Depends on sensor package",
                "Up to 190 mm, 48 MP",
                "640 × 512 radiometric (some packages)",
                "Not listed on main page",
                "40 min",
              ],
            ]}
            note={
              <>
                Flight times are manufacturer figures in still air. The Mavic 3 Enterprise page also covers the Mavic 3E,
                whose 4/3 wide camera has a mechanical shutter for mapping. Skydio specs are for its VT300-Z sensor
                package, from <Ext href={SKYDIO_X10}>skydio.com</Ext>.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "picks",
      title: "Which roof inspection drone should you buy?",
      tocLabel: "Picks by job",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Most residential roof jobs",
                pick: "DJI Air 3S",
                why: <>A 1-inch wide camera for overview shots and a 70 mm tele for detail, at 724 g.</>,
              },
              {
                who: "Tall, steep or commercial roofs",
                pick: "DJI Mavic 3 Pro",
                why: <>The 166 mm camera reads damage from farther out, which helps around tall buildings and trees.</>,
              },
              {
                who: "Moisture and insulation surveys",
                pick: "DJI Mavic 3T or Matrice 4T",
                why: <>640 × 512 thermal with spot and area temperature readings, plus long zoom.</>,
              },
              {
                who: "Government, utility or contractor clients",
                pick: "Skydio X10",
                why: <>Skydio says it&apos;s designed, assembled and supported in the US and NDAA compliant.</>,
              },
              {
                who: "Starting out on simple houses",
                pick: "DJI Mini 4 Pro",
                why: <>Light and inexpensive, but no tele camera, so you fly closer for the same detail.</>,
              },
            ]}
          />
          <h3>DJI Air 3S: the best fit for most roof jobs</h3>
          <p>
            The Air 3S pairs a 1-inch 50 MP wide camera with a 1/1.3-inch 48 MP medium tele at 70 mm, and DJI rates it for
            12 m/s wind and 45 minutes of flight (<Ext href={DJI_AIR3S_SPECS}>DJI</Ext>). The tele is the reason to buy it:
            you can frame a single pipe boot or ridge cap from well off the roof. If you also shoot listings, it&apos;s
            the same drone recommended in the guide to the{" "}
            <BlogLink slug="best-drone-for-real-estate-photography">best drone for real estate photography</BlogLink>, so
            one aircraft covers both kinds of work.
          </p>
          <h3>DJI Mavic 3 Pro: the most reach without going enterprise</h3>
          <p>
            Three cameras: a 4/3 Hasselblad wide with a variable f/2.8 to f/11 aperture, a 70 mm medium tele and a 166 mm
            tele (<Ext href={DJI_MAVIC3PRO_SPECS}>DJI</Ext>). The 166 mm camera has a smaller 1/2-inch sensor, so it works
            best in good light, but it lets you inspect a tall commercial roof edge without climbing to it.
          </p>
          <h3>DJI Mavic 3T and Matrice 4T: thermal inspection drones</h3>
          <p>
            Both carry an uncooled 640 × 512 thermal camera with spot and area temperature measurement. DJI lists the
            Mavic 3T&apos;s accuracy as ±2°C or ±2% in high gain mode (<Ext href={DJI_M3E_SPECS}>DJI</Ext>). The Matrice
            4T adds a laser rangefinder and longer flight time (<Ext href={DJI_M4_SPECS}>DJI</Ext>). These are enterprise
            aircraft, sold through DJI enterprise dealers rather than camera stores, and they&apos;re the models most
            exposed to the FCC proposal below.
          </p>
          <h3>Skydio X10: the US-made option</h3>
          <p>
            Skydio says the X10 is designed, assembled and supported in the US, rates it at 40 minutes and IP55 against
            dust and water, and offers sensor packages with a 190 mm 48 MP telephoto and a radiometric 640 × 512 thermal
            camera (<Ext href={SKYDIO_X10}>Skydio</Ext>). It&apos;s sold through Skydio&apos;s sales team, priced for
            enterprise buyers. Choose it when a client contract requires a non-Chinese or NDAA-compliant drone.
          </p>
          <h3>DJI Mini 4 Pro: the budget choice</h3>
          <p>
            Under 249 g with a 48 MP 1/1.3-inch camera, 34 minutes of flight and 10.7 m/s wind resistance (
            <Ext href={DJI_MINI4_SPECS}>DJI</Ext>). It can document a simple single-story roof, but without a tele camera
            you have to fly closer for the same detail, and it gets pushed around by gusts sooner than heavier drones. Being
            under 250 g doesn&apos;t change the rules for paid work: it still needs Part 107 registration (
            <Ext href={FAA_REGISTER}>FAA</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "fcc-rules",
      title: "Can you still buy a DJI drone for roof inspections in the US?",
      tocLabel: "US buying rules",
      body: () => (
        <>
          <p>
            Yes, for models the FCC authorized before December 22, 2025. Since that date, new foreign-made drone models
            can&apos;t get FCC equipment authorization, but previously authorized models can still be imported, sold and
            used (<Ext href={FCC_UAS_FAQ}>FCC FAQ</Ext>).
          </p>
          <p>
            The catch for roof work is a July 2026 proposal that would stop import and marketing of previously authorized
            foreign drones with thermal imaging or LiDAR sensors (<Ext href={FCC_MILGRADE}>FCC DA 26-758</Ext>). That
            covers thermal inspection drones like the Mavic 3T and Matrice 4T, and could reach the Air 3S, whose obstacle
            sensing includes a forward-facing LiDAR (<Ext href={DJI_AIR3S_SPECS}>DJI specs</Ext>). The proposal says it
            wouldn&apos;t affect drones people already own. We found no final order as of December 16, 2026. The full
            picture is in <BlogLink slug="dji-drone-ban-explained">the DJI ban explained</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "beyond-the-drone",
      title: "What else do you need for paid roof inspections?",
      tocLabel: "Beyond the drone",
      body: (ctx) => (
        <>
          <p>The aircraft is one part of the job. Before your first paid roof, have these in place:</p>
          <ul>
            <li>
              <strong>Part 107 and registration.</strong> Every paid flight needs a remote pilot certificate and a
              <BlogLink slug="how-to-register-drone-faa">registered, labeled drone</BlogLink>. See <SiteLink href="/glossary#part-107">Part 107</SiteLink> in the glossary.
            </li>
            <li>
              <strong>Liability insurance.</strong> Roofers, insurers and property managers often ask for a certificate.
              The <BlogLink slug="drone-insurance-for-business">drone insurance guide</BlogLink> covers what to buy.
            </li>
            <li>
              <strong>A plan for people on site.</strong> Roof jobs often have crews and homeowners nearby. Read up on{" "}
              <BlogLink slug="drone-operations-over-people">drone operations over people</BlogLink> before you fly over
              them.
            </li>
            <li>
              <strong>Software for measurements or 3D models,</strong> if clients want them. That&apos;s mapping
              software, not the drone; see <BlogLink slug="drone-mapping-software">drone mapping software</BlogLink>.
            </li>
            <li>
              <strong><BlogLink slug="drone-battery-care">Spare batteries</BlogLink>.</strong> Two or three per job lets you re-fly a slope without rescheduling.
            </li>
          </ul>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote roof jobs with travel and a deposit built in"
            body="ShootPortal turns your roof inspection menu into services clients can request, adds a travel fee from real driving distance to the instant estimate, and keeps the photo gallery's downloads locked until the invoice is paid. It doesn't measure roofs or write inspection reports; you deliver your own report as a file."
          />
          <p>
            The rest of the business side is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page,
            and the <SiteLink href="/tools/drone-photography-pricing-calculator">drone pricing calculator</SiteLink> helps
            you set a base rate.
          </p>
          <KeyTakeaways
            items={[
              <>A telephoto camera matters more than anything else on a roof drone.</>,
              <>The Air 3S fits most residential roofs; the Mavic 3 Pro reaches farthest without going enterprise.</>,
              <>Buy thermal (Mavic 3T, Matrice 4T, Skydio X10) only when clients pay for thermal surveys.</>,
              <>A pending FCC proposal targets foreign thermal and LiDAR drones; check status before you buy.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a thermal drone for roof inspections?",
      answerText:
        "No. Most residential roof inspections are visual: shingles, flashing, gutters and storm damage, which a good zoom camera covers. Thermal adds moisture and heat-loss detection, which some roofers and insurers pay extra for, but it needs suitable weather and timing.",
      answer: (
        <p>
          No. Most residential roof inspections are visual: shingles, flashing, gutters and storm damage, which a good zoom
          camera covers. Thermal adds moisture and heat-loss detection, which some roofers and insurers pay extra for, but
          it needs suitable weather and timing. See{" "}
          <BlogLink slug="thermal-drone-inspections">thermal drone inspections</BlogLink>.
        </p>
      ),
    },
    {
      question: "Is the DJI Mini 4 Pro good enough for roof inspections?",
      answerText:
        "For simple single-story homes, yes. It has a 48 MP camera and 34 minutes of flight, but no telephoto camera and 10.7 m/s wind resistance, so you fly closer and have less margin in gusts than with an Air 3S or Mavic 3 Pro.",
      answer: (
        <p>
          For simple single-story homes, yes. It has a 48 MP camera and 34 minutes of flight, but no telephoto camera and
          10.7 m/s wind resistance (<Ext href={DJI_MINI4_SPECS}>DJI</Ext>), so you fly closer and have less margin in
          gusts than with an Air 3S or Mavic 3 Pro.
        </p>
      ),
    },
    {
      question: "Do I need a Part 107 license to inspect roofs with a drone?",
      answerText:
        "Yes, if the inspection is for a client or for your own business. Any non-recreational flight is a Part 107 operation, which needs a remote pilot certificate and a registered, labeled drone, whatever its weight.",
      answer: (
        <p>
          Yes, if the inspection is for a client or for your own business. Any non-recreational flight is a Part 107
          operation, which needs a remote pilot certificate and a registered, labeled drone, whatever its weight (
          <Ext href={FAA_REGISTER}>FAA</Ext>). The steps are in{" "}
          <BlogLink slug="how-to-get-part-107-license">how to get your Part 107 license</BlogLink>.
        </p>
      ),
    },
    {
      question: "Will the FCC ban my thermal drone?",
      answerText:
        "The pending FCC proposal would stop import and marketing of previously authorized foreign drones with thermal or LiDAR sensors, but it says it wouldn't affect continued use of drones people already own. No final order had been published as of December 16, 2026.",
      answer: (
        <p>
          The pending FCC proposal would stop import and marketing of previously authorized foreign drones with thermal or
          LiDAR sensors, but it says it wouldn&apos;t affect continued use of drones people already own (
          <Ext href={FCC_MILGRADE}>FCC DA 26-758</Ext>). No final order had been published as of December 16, 2026.
        </p>
      ),
    },
    {
      question: "What zoom do I need for roof inspections?",
      answerText:
        "An optical tele camera around 70 mm equivalent, like the Air 3S, handles most homes. Longer tele cameras, such as the Mavic 3 Pro's 166 mm or the Mavic 3T's 162 mm, help on tall or commercial buildings where you need to stay farther away.",
      answer: (
        <p>
          An optical tele camera around 70 mm equivalent, like the <Ext href={DJI_AIR3S_SPECS}>Air 3S</Ext>, handles most
          homes. Longer tele cameras, such as the Mavic 3 Pro&apos;s 166 mm or the Mavic 3T&apos;s 162 mm, help on tall or
          commercial buildings where you need to stay farther away.
        </p>
      ),
    },
  ],
  related: ["drone-roof-inspection-pricing", "thermal-drone-inspections", "best-drone-for-real-estate-photography"],
  cta: {
    title: "Turn roof inspections into a booked, paid workflow.",
    body: "Clients request the roof job and see an instant estimate with travel from real drive time, you book it around your other shoots, and the photos go out in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
