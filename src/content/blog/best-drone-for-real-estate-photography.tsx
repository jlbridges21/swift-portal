import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  InlineCta,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { TrialCard } from "@/components/blog/conversion-parts";

// Manufacturer spec pages (checked December 16, 2026).
const DJI_MINI4 = "https://www.dji.com/mini-4-pro/specs";
const DJI_MINI5 = "https://www.dji.com/ca/mini-5-pro/specs";
const DJI_AIR3S = "https://www.dji.com/air-3s/specs";
const DJI_MAVIC4 = "https://www.dji.com/ca/mavic-4-pro/specs";
// DJI US launch announcements (launch prices).
const DJI_MINI4_LAUNCH = "https://www.dji.com/media-center/announcements/unlock-creativity-with-dji-mini-4-pro-all-in-one-aerial-solution";
const DJI_AIR3S_LAUNCH = "https://www.dji.com/media-center/announcements/dji-release-air-3s-us";
// Regulators.
const FCC_COVERED = "https://www.fcc.gov/supplychain/coveredlist";
const FCC_UAS_FAQ = "https://www.fcc.gov/covered-list-faqs-uas-and-uas-critical-components";
const FCC_DEC2025 = "https://docs.fcc.gov/public/attachments/DA-25-1086A1.pdf";
const FCC_MILGRADE = "https://docs.fcc.gov/public/attachments/DA-26-758A1.pdf";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const ECFR_107_110 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.110";
// Press and vendor notices.
const ENGADGET_DEC2026 = "https://www.engadget.com/2338746/things-to-know-before-buying-drone/";
const DRONEDJ_FEB2026 = "https://dronedj.com/2026/02/26/djis-most-capable-drones-are-still-finding-their-way-to-us-third-party-retailers/";
const AUTEL_EOL = "https://www.autelrobotics.com/news/20250718/";
const SKYDIO_CONSUMER = "https://www.skydio.com/blog/skydio-to-sunset-consumer-drone-offerings";
const FCC_DEC2026 = "https://docs.fcc.gov/public/attachments/DA-26-1284A1.pdf";

export const article: BlogArticle = {
  slug: "best-drone-for-real-estate-photography",
  title: "Best Drone for Real Estate Photography in 2026: 4 Models Compared, Plus What You Can Buy in the US",
  seoTitle: "Best Drone for Real Estate Photography (2026): 4 Picks",
  description:
    "The DJI Air 3S, with a 1-inch 50 MP camera and 12 m/s wind resistance, is the best all-round listing drone. Compare 4 models and the 2026 US buying rules.",
  excerpt:
    "Four drones real estate photographers actually fly, compared on the specs that matter for listings: sensor size, bracketing, weight, flight time and wind resistance. Plus a dated, sourced look at what the FCC's Covered List means for buying a DJI drone in the US, and why sub-250 g doesn't skip registration for paid work.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best drone for real estate photography",
  secondaryKeywords: [
    "best drone for real estate",
    "best real estate drone",
    "drone for real estate photography",
    "dji air 3s real estate",
    "dji mini 4 pro real estate",
    "best drone for real estate video",
    "can you buy dji drones in the us",
    "sub 250g drone commercial use",
  ],
  readingMinutes: 11,
  cover: {
    variant: "drone",
    tint: "teal",
    label: "Buyer's Guide",
    alt: "Illustration of a camera drone above a house on a teal background",
  },
  quickAnswer: {
    heading: "Which drone is best for real estate photography?",
    points: [
      <>
        <strong>Best all-round: DJI Air 3S.</strong> A 1-inch 50 MP main camera, a 70 mm second camera, 45-minute
        rated flights and 12 m/s wind resistance, per DJI&apos;s spec sheet.
      </>,
      <>
        <strong>Best on a budget: DJI Mini 4 Pro.</strong> A 1/1.3-inch 48 MP camera under 249 g. Smaller sensor, but
        it bracket-shoots and is easy to carry to every job.
      </>,
      <>
        <strong>Best image quality: DJI Mavic 4 Pro.</strong> A 4/3 100 MP camera with an adjustable aperture, for luxury
        listings and print. DJI has not launched it officially in the US.
      </>,
      <>
        <strong>Check US availability first.</strong> Since December 22, 2025 new foreign-made drone models can&apos;t
        get FCC authorization. Previously authorized models can still be sold, but a pending FCC proposal targets
        models with LiDAR.
      </>,
      <>
        <strong>Sub-250 g doesn&apos;t skip the paperwork for paid work.</strong> Every drone flown under Part 107 must
        be registered and broadcast Remote ID.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>best drone for real estate photography</strong> in 2026 is the DJI Air 3S for most photographers:
        its 1-inch 50 MP camera handles bright skies and shaded yards, and its 12 m/s wind rating keeps it steady on
        breezy days. The DJI Mini 4 Pro is the budget pick, and the Mavic 4 Pro is the image-quality pick if you can
        find one, because buying any DJI drone in the US now comes with FCC caveats this guide explains.
      </p>
      <p>
        Every spec below comes from the manufacturer&apos;s own spec page, and every regulatory statement links to the
        FCC or FAA. Prices are DJI&apos;s US launch prices where DJI published one; current retail prices move with
        stock. This is a comparison of aircraft, not software, and nothing here is sponsored.
      </p>
      <Callout tone="note" title="Status checked December 16, 2026">
        <p>
          US drone rules and availability changed several times in 2026. Before you buy, check the FCC&apos;s{" "}
          <Ext href={FCC_COVERED}>Covered List page</Ext> and the retailer&apos;s stock and warranty terms. This is not
          legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "spec-comparison",
      title: "Which drones do real estate photographers use, and how do they compare?",
      tocLabel: "Spec comparison",
      body: () => (
        <>
          <p>
            Four DJI models cover most listing work: two light Mini models, the mid-size Air 3S and the flagship Mavic 4
            Pro. The table compares the numbers that change your results on a shoot. Flight times are DJI&apos;s
            wind-tunnel figures at constant speed; expect less on a real job with hovering, climbing and wind.
          </p>
          <ComparisonTable
            caption="Real estate drone specs from DJI's official spec pages"
            columns={["Spec", "DJI Mini 4 Pro", "DJI Mini 5 Pro", "DJI Air 3S", "DJI Mavic 4 Pro"]}
            rows={[
              ["Main sensor", "1/1.3-inch, 48 MP", "1-inch, 50 MP", "1-inch, 50 MP", "4/3, 100 MP"],
              ["Other cameras", "None", "None", "70 mm, 1/1.3-inch, 48 MP", "70 mm 48 MP and 168 mm 50 MP"],
              ["Aperture (main)", "f/1.7 fixed", "f/1.8 fixed", "f/1.8 fixed", "f/2.0 to f/11 adjustable"],
              ["Takeoff weight", "Under 249 g (standard battery)", "249.9 g, plus or minus 4 g", "724 g", "About 1,063 g"],
              ["Rated flight time", "34 min (45 with Plus battery)", "36 min (52 with Plus battery)", "45 min", "51 min"],
              ["Max wind resistance", "10.7 m/s (about 24 mph)", "12 m/s (about 27 mph)", "12 m/s (about 27 mph)", "12 m/s (about 27 mph)"],
              ["Auto bracketing (AEB)", "3, 5 or 7 frames, 0.7 EV steps", "3, 5 or 7 frames, 0.7 EV steps", "3, 5 or 7 frames, 0.7 EV steps", "3, 5 or 7 frames, 0.7 EV steps"],
              ["Top video", "4K", "4K up to 120 fps", "4K up to 120 fps", "6K up to 60 fps"],
              ["Forward LiDAR", "No", "Yes", "Yes", "Yes"],
              [
                "US price and status",
                <span key="p1">
                  $759 at launch with RC-N2 (<Ext href={DJI_MINI4_LAUNCH}>DJI, Sept. 2023</Ext>); FCC-authorized
                </span>,
                <span key="p2">
                  Not officially launched in the US by DJI (<Ext href={DRONEDJ_FEB2026}>DroneDJ, Feb. 2026</Ext>)
                </span>,
                <span key="p3">
                  $1,099 at launch (<Ext href={DJI_AIR3S_LAUNCH}>DJI, Oct. 2024</Ext>); FCC-authorized
                </span>,
                <span key="p4">
                  Not officially launched in the US by DJI (<Ext href={DRONEDJ_FEB2026}>DroneDJ, Feb. 2026</Ext>)
                </span>,
              ],
            ]}
            note={
              <>
                Specs from DJI&apos;s spec pages for the <Ext href={DJI_MINI4}>Mini 4 Pro</Ext>,{" "}
                <Ext href={DJI_MINI5}>Mini 5 Pro</Ext>, <Ext href={DJI_AIR3S}>Air 3S</Ext> and{" "}
                <Ext href={DJI_MAVIC4}>Mavic 4 Pro</Ext>, checked December 16, 2026. In 12 MP mode the Mini and Air models
                bracket 3, 5 or 7 frames; at full resolution, 3 or 5. Current US retail prices vary by seller.
              </>
            }
          />
          <p>
            Two numbers matter more than the rest for listings. Sensor size decides how much detail survives in a bright
            sky and a shaded front porch in the same frame. Bracketing decides whether you can fix what the sensor
            can&apos;t: all four models shoot automatic brackets, so all four can produce clean HDR aerials. How to shoot
            and merge those brackets is covered in the{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> guide.
          </p>
        </>
      ),
    },
    {
      id: "best-for",
      title: "Which drone is best for each kind of listing work?",
      tocLabel: "Best for each job",
      body: () => (
        <>
          <ComparisonTable
            caption="Best drone for real estate photography by job"
            columns={["Job", "Best pick", "Why"]}
            rows={[
              ["Everyday residential listings", "Air 3S", "Large sensor, 45-minute rated battery, 12 m/s wind rating"],
              ["Lowest cost per kit", "Mini 4 Pro", "$759 launch price; bracketing and 48 MP stills"],
              ["Waterfront, golf and amenity context", "Air 3S or Mavic 4 Pro", "70 mm (and 168 mm on the Mavic) compresses distance to a landmark"],
              ["Luxury homes and land", "Mavic 4 Pro", "4/3 sensor, 100 MP, f/2.0 to f/11"],
              ["Windy coast or open land", "Air 3S or Mavic 4 Pro", "12 m/s rated; heavier aircraft tend to hold position better"],
              ["Backup aircraft", "Mini 4 Pro", "Small, cheaper to keep in the truck so one failure doesn't cancel a job"],
            ]}
            note="Recommendations are editorial judgments based on the published specs above."
          />
        </>
      ),
    },
    {
      id: "model-notes",
      title: "What are the trade-offs of each model?",
      tocLabel: "Trade-offs by model",
      body: () => (
        <>
          <h3>DJI Air 3S</h3>
          <p>
            The Air 3S fixes the Mini line&apos;s biggest weakness, the smaller sensor, without the cost and bulk of a
            Mavic. Its 70 mm camera shows how close the beach or golf course really is, instead of a speck on a
            wide-angle horizon. The catch: its forward LiDAR puts it inside a pending FCC proposal described below.
          </p>
          <h3>DJI Mini 4 Pro</h3>
          <p>
            The Mini 4 Pro does what a listing needs: 48 MP stills, brackets and 4K video. Its 1/1.3-inch sensor is fine
            in daylight but noisier at dusk than a 1-inch camera. It&apos;s the only model here without LiDAR, and a
            <BlogLink slug="how-to-fly-a-drone-beginners">sensible first drone</BlogLink> or backup.
          </p>
          <h3>DJI Mini 5 Pro</h3>
          <p>
            A 1-inch 50 MP sensor in a Mini body closes most of the gap to the Air 3S. DJI lists it at 249.9 g, plus or
            minus 4 g, so it isn&apos;t a guaranteed sub-250 g drone. DJI hasn&apos;t launched it in the US, so units here
            are imports, which can complicate warranty and repair.
          </p>
          <h3>DJI Mavic 4 Pro</h3>
          <p>
            The largest sensor here, three cameras and an adjustable aperture. For an MLS gallery the 100 MP is mostly
            headroom; it earns its price on <BlogLink slug="luxury-real-estate-photography">luxury listings</BlogLink>, land, print and crops. Like the Mini 5 Pro, DJI hasn&apos;t
            launched it in the US.
          </p>
        </>
      ),
    },
    {
      id: "us-availability",
      title: "Can you still buy a DJI drone in the US?",
      tocLabel: "US availability",
      body: () => (
        <>
          <p>
            Yes, with limits. Here is <BlogLink slug="dji-drone-ban-explained">what the official record says</BlogLink>, in date order, as of December 16, 2026.
          </p>
          <ul>
            <li>
              <strong>December 22, 2025:</strong> the FCC added all uncrewed aircraft systems and critical components
              produced in a foreign country to its Covered List, along with equipment named in section 1709 of the FY2025
              NDAA (<Ext href={FCC_DEC2025}>FCC Public Notice DA 25-1086</Ext>). Equipment on the Covered List can&apos;t
              get new FCC equipment authorization, so new foreign-made drone models can&apos;t be approved for the US.
            </li>
            <li>
              <strong>Existing models:</strong> the FCC&apos;s <Ext href={FCC_UAS_FAQ}>Covered List FAQ</Ext> says the
              listing doesn&apos;t prohibit the import, sale or use of device models it had already authorized. That is
              why the Mini 4 Pro and Air 3S can still be sold, and why drones you already own can keep flying.
            </li>
            <li>
              <strong>July 21, 2026:</strong> the FCC proposed stopping further import and marketing of previously
              authorized foreign-made drones it calls &quot;military-grade&quot;, a definition that includes drones with
              LiDAR or thermal sensors (<Ext href={FCC_MILGRADE}>FCC Public Notice DA 26-758</Ext>). The proposal says it
              would not affect continued use of drones already bought. The Mini 5 Pro, Air 3S and Mavic 4 Pro all list a
              forward LiDAR sensor. We found no final order on this proposal as of December 16, 2026.
            </li>
            <li>
              <strong>October 2026:</strong> the FCC extended its rules to new products with &quot;logic-bearing&quot;
              hardware from Covered List companies, aimed at rebranded drones, and{" "}
              <Ext href={ENGADGET_DEC2026}>Engadget reported on December 12, 2026</Ext> that you can still buy existing
              DJI, Autel and other foreign drones currently sold by US retailers.
            </li>
          </ul>
          <p>
            When we checked DJI&apos;s US online store on December 16, 2026, it listed cameras and gimbals but no drones,
            so US buyers go through third-party retailers. Before you pay, confirm the unit is a US model and who honors
            the warranty and repairs.
          </p>
          <Callout tone="warning" title="Buy for the next two years, not just today">
            <p>
              A pending proposal can change what retailers may sell, and parts may get harder to find. If one aircraft
              pays your bills, budget for a backup. Check the <Ext href={FCC_COVERED}>FCC Covered List</Ext> for the
              current status.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "non-dji",
      title: "Are there good non-DJI drones for real estate?",
      tocLabel: "Non-DJI options",
      body: () => (
        <>
          <p>
            Fewer than there used to be, and none we could verify as a like-for-like replacement at these prices.
          </p>
          <ul>
            <li>
              <strong>Autel:</strong> Autel discontinued its EVO Nano and EVO Lite consumer series and stopped selling them
              (<Ext href={AUTEL_EOL}>Autel notice, July 18, 2025</Ext>), with service promised until 2030. Autel is also a
              Covered List company, so the same FCC limits apply to its new models. Leftover stock is the only route.
            </li>
            <li>
              <strong>Skydio:</strong> the US maker <Ext href={SKYDIO_CONSUMER}>ended its consumer drones</Ext> to focus on
              enterprise and public-sector customers. Its current aircraft, such as the X10, are sold for inspection and
              public-safety work, not as listing cameras.
            </li>
            <li>
              <strong>Blue UAS drones:</strong> aircraft on the Defense Contract Management Agency&apos;s Blue UAS Cleared
              List are exempt from the Covered List addition until January 1, 2028 (
              <Ext href={FCC_DEC2026}>FCC Public Notice DA 26-1284, Dec. 2, 2026</Ext>). They are built for government
              and enterprise buyers and are usually priced and sold that way.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "sub-250",
      title: "Does a sub-250 g drone matter for commercial real estate work?",
      tocLabel: "Sub-250 g and the FAA",
      body: () => (
        <>
          <p>
            Less than the marketing suggests. The 250 g line mostly matters to recreational flyers. For paid work under{" "}
            <SiteLink href="/glossary#part-107">Part 107</SiteLink>, the FAA rules are the same at any weight under 55
            pounds:
          </p>
          <ul>
            <li>
              <strong>Registration:</strong> the FAA&apos;s{" "}
              <Ext href={FAA_REGISTER}>registration page</Ext> says all drones must be registered except those that weigh
              less than 250 grams and are flown under the recreational exception. <BlogLink slug="how-to-register-drone-faa">Part 107 registration costs $5 per
              drone</BlogLink> and lasts three years.
            </li>
            <li>
              <strong><BlogLink slug="remote-id-drone-requirements">Remote ID</BlogLink>:</strong> drones that are required to be registered, or are registered, must comply with
              the <SiteLink href="/glossary#remote-id">Remote ID</SiteLink> rule (
              <Ext href={FAA_REMOTE_ID}>FAA Remote ID page</Ext>). A sub-250 g Mini flown for a client still needs to
              broadcast.
            </li>
            <li>
              <strong><BlogLink slug="drone-operations-over-people">Flying over people</BlogLink>:</strong> Part 107&apos;s Category 1 allows some operations over people with a drone
              of 0.55 pounds or less, but it also requires no exposed rotating parts that would lacerate skin (
              <Ext href={ECFR_107_110}>14 CFR 107.110</Ext>). Bare propellers don&apos;t meet that, so a light drone
              doesn&apos;t by itself let you fly over the neighbors.
            </li>
          </ul>
          <p>
            Low weight still helps: easier to carry and less harm if something goes wrong. Note that the Plus battery
            pushes both Minis over 249 g.
          </p>
        </>
      ),
    },
    {
      id: "buying-criteria",
      title: "What should you look for when buying a real estate drone?",
      tocLabel: "Buying criteria",
      body: (ctx) => (
        <>
          <ol>
            <li>
              <strong>Sensor size first.</strong> 1-inch or larger for cleaner skies, shadows and dusk shots.
            </li>
            <li>
              <strong>Automatic bracketing.</strong> 5 frames at 0.7 EV covers most exteriors.
            </li>
            <li>
              <strong><BlogLink slug="drone-wind-limits">Wind rating</BlogLink>.</strong> Coastal and open-land work needs margin. A 12 m/s rating gives more than 10.7
              m/s, and a heavier aircraft tends to drift less during a bracket.
            </li>
            <li>
              <strong>A second focal length</strong> to show how close the water or downtown really is.
            </li>
            <li>
              <strong>Enough batteries</strong> to finish a listing without rushing the last shots.
            </li>
            <li>
              <strong>US warranty, repair and FCC status</strong> of the exact model, plus a backup aircraft.
            </li>
            <li>
              <strong>Total kit cost.</strong> Add <BlogLink slug="best-nd-filters-drone">ND filters for video</BlogLink>, extra batteries, a landing pad, a car charger and
              liability insurance to the aircraft price. Startup costs are broken down in{" "}
              <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>.
            </li>
          </ol>
          <InlineCta
            trialDays={ctx.trialDays}
            title="Quote your first aerial package the same day you unbox the drone"
            body="ShootPortal gives clients an instant estimate with travel by driving distance, takes the deposit on approval, and delivers your aerials in a branded portal that can unlock downloads when the invoice is paid."
          />
          <p>
            For the business side of flying, from booking to the paid download, see{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>The DJI Air 3S is the best all-round real estate drone; the Mini 4 Pro is the budget pick.</>,
              <>The Mavic 4 Pro has the best image quality but isn&apos;t officially sold by DJI in the US.</>,
              <>New foreign-made models can&apos;t get FCC approval; previously authorized ones can still be sold.</>,
              <>A pending FCC proposal targets drones with LiDAR, including the Air 3S and Mini 5 Pro.</>,
              <>Under Part 107, every drone must be registered and broadcast Remote ID, even under 250 g.</>,
            ]}
          />
          <TrialCard
            trialDays={ctx.trialDays}
            title="Set up your aerial packages before your first listing shoot"
            body={
              <>
                Add your drone services and travel rule, then send a test request from your own Book a Shoot form to see
                the instant estimate, approval and paid delivery your agents will get.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best drone for real estate photography?",
      answerText:
        "For most photographers, the DJI Air 3S: a 1-inch 50 MP main camera, a 70 mm second camera, 45-minute rated flight time and 12 m/s wind resistance per DJI's specs. The DJI Mini 4 Pro is the budget pick, and the Mavic 4 Pro has the best image quality but isn't officially sold by DJI in the US.",
      answer: (
        <p>
          For most photographers, the DJI Air 3S: a 1-inch 50 MP main camera, a 70 mm second camera, 45-minute rated
          flight time and 12 m/s wind resistance per DJI&apos;s specs. The DJI Mini 4 Pro is the budget pick, and the
          Mavic 4 Pro has the best image quality but isn&apos;t officially sold by DJI in the US.
        </p>
      ),
    },
    {
      question: "Are DJI drones banned in the US?",
      answerText:
        "Not to own or fly. On December 22, 2025 the FCC added foreign-made drones to its Covered List, which blocks FCC authorization of new models. The FCC says this doesn't prohibit the import, sale or use of models it already authorized. A July 2026 FCC proposal would stop further sales of previously authorized drones with LiDAR or thermal sensors; we found no final order as of December 16, 2026.",
      answer: (
        <p>
          Not to own or fly. On December 22, 2025 the FCC added foreign-made drones to its Covered List, which blocks FCC
          authorization of new models. The FCC says this doesn&apos;t prohibit the import, sale or use of models it already
          authorized. A July 2026 FCC proposal would stop further sales of previously authorized drones with LiDAR or
          thermal sensors; we found no final order as of December 16, 2026.
        </p>
      ),
    },
    {
      question: "Do I need to register a sub-250 g drone for real estate work?",
      answerText:
        "Yes. The FAA exempts drones under 250 grams from registration only when they are flown under the recreational exception. Any drone flown under Part 107, including for paid real estate work, must be registered ($5 per drone, valid three years) and must comply with Remote ID.",
      answer: (
        <p>
          Yes. The FAA exempts drones under 250 grams from registration only when they are flown under the recreational
          exception. Any drone flown under Part 107, including for paid real estate work, must be registered ($5 per
          drone, valid three years) and must comply with Remote ID.
        </p>
      ),
    },
    {
      question: "Is the DJI Mini 4 Pro good enough for real estate photography?",
      answerText:
        "Yes for most MLS and web use in good light. It shoots 48 MP stills and automatic brackets of 3 to 7 frames. Its 1/1.3-inch sensor shows more noise at dusk and in deep shade than the 1-inch sensors on the Air 3S and Mini 5 Pro.",
      answer: (
        <p>
          Yes for most MLS and web use in good light. It shoots 48 MP stills and automatic brackets of 3 to 7 frames. Its
          1/1.3-inch sensor shows more noise at dusk and in deep shade than the 1-inch sensors on the Air 3S and Mini 5
          Pro.
        </p>
      ),
    },
  ],
  related: [
    "real-estate-drone-photography-tips",
    "how-to-start-drone-photography-business",
    "real-estate-drone-photography-pricing",
  ],
  cta: {
    title: "Turn the new drone into booked aerial jobs.",
    body: "Instant estimates with travel by driving distance, deposits on approval, and aerial delivery that unlocks when the invoice is paid, in one app. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
