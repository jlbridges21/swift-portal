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

const DD_PRICING = "https://www.dronedeploy.com/pricing";
const PIX4D_PRICING = "https://www.pix4d.com/pricing/";
const PIX4DMAPPER_PRICING = "https://www.pix4d.com/pricing/pix4dmapper/";
const PIX4DMATIC_PRICING = "https://www.pix4d.com/pricing/pix4dmatic/";
const AGISOFT_STORE = "https://www.agisoft.com/buy/online-store/";
const AGISOFT_COMPARE = "https://www.agisoft.com/features/compare/";
const ODM = "https://www.opendronemap.org/";
const WEBODM_PRICING = "https://webodm.net/pricing";
const MME_PRICING = "https://www.mapsmadeeasy.com/pricing";
const DJI_TERRA = "https://enterprise.dji.com/dji-terra";
const FAA_RECREATIONAL = "https://www.faa.gov/uas/recreational_flyers";

export const article: BlogArticle = {
  slug: "drone-mapping-software",
  title: "Drone mapping software compared: DroneDeploy vs Pix4D vs others",
  seoTitle: "Drone mapping software compared: DroneDeploy vs Pix4D",
  description:
    "Drone mapping software runs from free OpenDroneMap to $4,188 a year for DroneDeploy's pilot plan. Compare 7 tools by price, outputs and who each one suits.",
  excerpt:
    "Drone mapping software turns overlapping aerial photos into orthomosaics, elevation models, point clouds and 3D models. Here is how DroneDeploy, PIX4Dmapper, PIX4Dmatic, Agisoft Metashape, DJI Terra, WebODM and Maps Made Easy compare on price, outputs and processing, with every price checked on the vendor's own site.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-29",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone mapping software",
  secondaryKeywords: [
    "dronedeploy vs pix4d",
    "best drone mapping software",
    "photogrammetry software for drones",
    "free drone mapping software",
    "dronedeploy pricing",
    "pix4d pricing",
    "agisoft metashape vs pix4d",
    "webodm",
    "orthomosaic software",
  ],
  readingMinutes: 9,
  cover: {
    variant: "layers",
    tint: "emerald",
    label: "Comparison",
    alt: "Illustration of stacked map layers on an emerald background",
  },
  quickAnswer: {
    heading: "Which drone mapping software should you use?",
    points: [
      <>
        <strong>DroneDeploy</strong> is cloud processing with flight planning and sharing; its individual pilot plan is
        $4,188 billed annually.
      </>,
      <>
        <strong>Pix4D</strong> offers desktop control: PIX4Dmapper is $3,990 a year, and PIX4Dmatic plans start at $171.75
        a month on yearly billing.
      </>,
      <>
        <strong>Agisoft Metashape</strong> sells perpetual licenses: Professional, which mapping needs, is $3,499;
        Standard is $179.
      </>,
      <>
        <strong>On a budget:</strong> OpenDroneMap is free and open source; WebODM Lightning cloud plans start at $24 a
        month billed yearly, with pay-per-map too.
      </>,
      <>
        <strong>Pick by output:</strong> survey-grade measurements need Pro-level tools and ground control; a roof or lot
        map for a client doesn&apos;t.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Drone mapping software stitches hundreds of overlapping aerial photos into measurable maps and models: orthomosaics,
        elevation models, point clouds and textured 3D meshes. Prices run from free (OpenDroneMap) to $4,188 a year for
        DroneDeploy&apos;s individual pilot plan, and the right choice depends on whether you want cloud or desktop
        processing and how accurate the result must be.
      </p>
      <p>
        This comparison covers seven tools pilots actually shortlist when they add mapping to photo and video work:
        DroneDeploy, PIX4Dmapper and PIX4Dmatic, Agisoft Metashape, DJI Terra, WebODM and Maps Made Easy. Every price comes
        from the vendor&apos;s own pricing page.
      </p>
      <Callout tone="note" title="Prices change">
        <p>
          Prices and plan limits were checked on each vendor&apos;s site on December 16, 2026, in U.S. dollars and before
          tax. Several vendors run discounts and change plans often, so confirm on the linked pricing pages before you buy.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-it-makes",
      title: "What does drone mapping software actually produce?",
      tocLabel: "What it produces",
      body: () => (
        <>
          <p>
            Mapping software uses photogrammetry: it finds the same points in many overlapping photos, works out where the
            camera was for each one, and rebuilds the scene. The common outputs are:
          </p>
          <ul>
            <li>
              <strong>Orthomosaic:</strong> one top-down, distortion-corrected image of the site you can measure on,
              usually exported as a GeoTIFF.
            </li>
            <li>
              <strong>Elevation models:</strong> a digital surface model (DSM, including roofs and trees) and a digital
              terrain model (DTM, bare ground), used for contours and volumes.
            </li>
            <li>
              <strong>Point cloud:</strong> millions of 3D points, often LAS or LAZ, used by surveyors and engineers.
            </li>
            <li>
              <strong>Textured 3D model:</strong> a mesh such as OBJ for buildings, roofs and sites.
            </li>
            <li>
              <strong>Reports and measurements:</strong> distances, areas, volumes and a quality report.
            </li>
          </ul>
          <p>
            WebODM Lightning&apos;s <Ext href={WEBODM_PRICING}>feature list</Ext> is a useful reference for those formats:
            orthomosaics and DEMs in GeoTIFF, point clouds in LAS, LAZ and PLY, and textured models in OBJ and GLB. Which
            outputs your client needs decides most of the choice below.
          </p>
        </>
      ),
    },
    {
      id: "compare",
      title: "How do DroneDeploy, Pix4D and the others compare?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="Drone mapping software compared (vendor pricing pages, checked December 16, 2026)"
            columns={["Software", "Processing", "Price (USD)", "Best for"]}
            rows={[
              ["DroneDeploy", "Cloud", "Flight & Analysis: $4,188/yr; larger plans by quote", "Construction, roofing and teams that share maps online"],
              ["PIX4Dmapper", "Desktop", "$3,990/yr billed yearly", "Classic photogrammetry with step-by-step control"],
              ["PIX4Dmatic", "Desktop", "From $171.75/mo billed yearly (Analyst)", "Large datasets, survey and CAD outputs"],
              ["Agisoft Metashape", "Desktop", "Standard $179; Professional $3,499 (one-time)", "Mapping without a subscription (Professional)"],
              ["DJI Terra", "Desktop", "See DJI's site", "DJI enterprise drones and DJI LiDAR"],
              ["OpenDroneMap / WebODM", "Self-hosted or cloud", "Free open source; Lightning cloud from $24/mo billed yearly", "Budget mapping and pilots comfortable with setup"],
              ["Maps Made Easy", "Cloud", "Pay-as-you-go from $0.016/image", "Occasional maps without a subscription"],
            ]}
            note={
              <>
                Sources: <Ext href={DD_PRICING}>DroneDeploy</Ext>, <Ext href={PIX4DMAPPER_PRICING}>PIX4Dmapper</Ext>,{" "}
                <Ext href={PIX4DMATIC_PRICING}>PIX4Dmatic</Ext>, <Ext href={AGISOFT_STORE}>Agisoft</Ext>,{" "}
                <Ext href={DJI_TERRA}>DJI Terra</Ext>, <Ext href={ODM}>OpenDroneMap</Ext>,{" "}
                <Ext href={WEBODM_PRICING}>WebODM Lightning</Ext>, <Ext href={MME_PRICING}>Maps Made Easy</Ext>.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "dronedeploy",
      title: "What do you get with DroneDeploy?",
      tocLabel: "DroneDeploy",
      body: () => (
        <>
          <p>
            DroneDeploy processes your photos in the cloud, so you don&apos;t need a powerful computer. Its pricing page
            lists a Flight &amp; Analysis plan for individual pilots at $4,188 billed annually, with a single admin user and
            up to 3,000 images per map, subject to its fair use policy. An Advanced Flight &amp; Analysis plan (10,000 images
            per map, cut and fill against a design surface, facade inspection and <BlogLink slug="thermal-drone-inspections">radiometric thermal</BlogLink>) and the larger
            Aerial and Unified plans are priced by quote (<Ext href={DD_PRICING}>DroneDeploy</Ext>).
          </p>
          <p>
            What it does better: automated flight capture, easy sharing with clients and job sites, and exports and syncs
            to Esri, Autodesk and Procore. The tradeoff is price and less control over each processing step than a desktop
            tool. It is built for construction, roofing, energy and <BlogLink slug="agricultural-drone-business">agriculture teams</BlogLink> more than for a pilot making the
            occasional lot map.
          </p>
        </>
      ),
    },
    {
      id: "pix4d",
      title: "PIX4Dmapper or PIX4Dmatic: which Pix4D do you need?",
      tocLabel: "Pix4D",
      body: () => (
        <>
          <p>
            Pix4D sells several products. For drone mapping, the two that matter are desktop apps:
          </p>
          <ul>
            <li>
              <strong>PIX4Dmapper</strong>, which Pix4D calls reliable photogrammetry for classic drone mapping, lists at
              $3,990 a year billed yearly, with a floating license for one device at a time, unlimited desktop processing,
              support and upgrades (<Ext href={PIX4DMAPPER_PRICING}>Pix4D</Ext>).
            </li>
            <li>
              <strong>PIX4Dmatic</strong> handles aerial and terrestrial captures and CAD-ready vectors. Its plans were
              listed at $171.75 (Analyst), $299.25 (Standard) and $374.25 (Pro) a month on yearly billing when we checked,
              with three-year terms discounted further (<Ext href={PIX4DMATIC_PRICING}>Pix4D</Ext>).
            </li>
          </ul>
          <p>
            Pix4D also offers PIX4Dcloud for online processing and sharing, and a free 15-day trial with no credit card
            required (<Ext href={PIX4D_PRICING}>Pix4D pricing</Ext>). Subscriptions renew monthly, yearly or every three
            years, and Pix4D says it doesn&apos;t give refunds, so use the trial on a real dataset first. What Pix4D does
            better than DroneDeploy is control: you see and adjust each step, which matters when a surveyor checks your
            work.
          </p>
        </>
      ),
    },
    {
      id: "others",
      title: "What are the cheaper alternatives to DroneDeploy and Pix4D?",
      tocLabel: "Cheaper alternatives",
      body: () => (
        <>
          <h3>Agisoft Metashape</h3>
          <p>
            Agisoft sells node-locked, one-time licenses: Metashape Standard at $179 and Metashape Professional at $3,499 (
            <Ext href={AGISOFT_STORE}>Agisoft</Ext>). According to Agisoft&apos;s{" "}
            <Ext href={AGISOFT_COMPARE}>edition comparison</Ext>, Standard covers core photogrammetry and textured 3D
            models, while georeferenced DSM and DTM, orthomosaics and ground control points are Professional features, so
            mapping work needs Professional. Agisoft offers a free 30-day trial. When we checked, Agisoft&apos;s online store
            accepted only wire transfer, ACH and SEPA, and pointed buyers to resellers for other payment methods.
          </p>
          <h3>DJI Terra</h3>
          <p>
            DJI describes Terra as 3D reconstruction software for 2D and 3D models from visible-light imagery, with Gaussian
            splatting and processing for DJI LiDAR data, and it offers a free trial (<Ext href={DJI_TERRA}>DJI</Ext>). It
            makes most sense if you already fly DJI enterprise drones. Before you build a business on DJI hardware or
            software, read our explainer on the <BlogLink slug="dji-drone-ban-explained">DJI drone ban</BlogLink>.
          </p>
          <h3>OpenDroneMap and WebODM Lightning</h3>
          <p>
            <Ext href={ODM}>OpenDroneMap</Ext> is an open-source toolkit for processing aerial images, around since 2014.
            It&apos;s free if you run it yourself, which takes some technical setup and a capable computer. If you&apos;d
            rather not, WebODM Lightning is a hosted service with pay-per-map pricing, a Starter plan at $24 a month billed
            yearly (12 maps per 30 days), Pro at $35 (unlimited maps, up to 1,500 images per map) and Business at $99 (up to
            3,000 images per map), and it gives new users 150 free credits (<Ext href={WEBODM_PRICING}>WebODM Lightning</Ext>
            ).
          </p>
          <h3>Maps Made Easy</h3>
          <p>
            Maps Made Easy charges per image on a point system, with rates listed from $0.016 per image (assuming 12-megapixel
            images) and up to 5,000 images per map, or subscriptions for steady use (<Ext href={MME_PRICING}>Maps Made
            Easy</Ext>). Pay-as-you-go suits a pilot who maps a few properties a year.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How do you choose drone mapping software?",
      tocLabel: "How to choose",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Start from the deliverable",
                body: (
                  <>
                    A marketing map of a lot or a roof model needs a clean orthomosaic or mesh. A stockpile volume, a
                    topographic survey or a construction progress map needs measured accuracy, ground control or RTK, and
                    often a licensed surveyor to sign off. Don&apos;t sell survey accuracy you can&apos;t prove.
                  </>
                ),
              },
              {
                title: "Pick cloud or desktop",
                body: (
                  <>
                    Cloud (DroneDeploy, PIX4Dcloud, WebODM Lightning, Maps Made Easy) needs only an upload. Desktop
                    (PIX4Dmapper, PIX4Dmatic, Metashape, Terra, self-hosted ODM) needs a strong computer but gives you more
                    control and no per-map limits.
                  </>
                ),
              },
              {
                title: "Match price to volume",
                body: (
                  <>
                    For a handful of maps a year, pay per map. Once mapping is a regular line of work, a subscription or a
                    perpetual license usually costs less per job.
                  </>
                ),
              },
              {
                title: "Run the same dataset through two trials",
                body: (
                  <>
                    Fly one real site, then process it in two candidates. Compare the output, processing time and how easily
                    you can share it with the client.
                  </>
                ),
              },
              {
                title: "Price the software into the job",
                body: (
                  <>
                    Processing time and software cost <BlogLink slug="drone-photography-pricing-guide">belong in your quote</BlogLink>. Our{" "}
                    <SiteLink href="/resources/drone-photography-quote-template">drone photography quote
                    template</SiteLink> has lines for flight, processing and deliverables.
                  </>
                ),
              },
            ]}
          />
          <p>
            Mapping for a business is non-recreational flying, so it falls under Part 107 (
            <Ext href={FAA_RECREATIONAL}>FAA</Ext>). If you&apos;re deciding which mapping niche to enter, our guides to{" "}
            <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink> and{" "}
            <BlogLink slug="construction-drone-photography">construction drone photography</BlogLink> cover who buys these
            maps, and <BlogLink slug="drone-roof-inspection-pricing">drone roof inspection pricing</BlogLink> shows how
            to charge for one common use.
          </p>
        </>
      ),
    },
    {
      id: "delivering-maps",
      title: "How do you deliver drone maps to clients?",
      tocLabel: "Delivering maps",
      body: () => (
        <>
          <p>
            Most clients don&apos;t want a 2 GB GeoTIFF in their inbox. Cloud tools give you a share link to an interactive
            map or model; desktop tools give you files and a PDF report. Either way, the client needs one place to find the
            map, the photos and the invoice.
          </p>
          <ProductCallout title="Deliver the map, the photos and the invoice in one client portal" href="/how-it-works">
            <p>
              ShootPortal doesn&apos;t process maps; do that in the tools above. It delivers them: paste a share link from
              PIX4Dcloud, DroneDeploy, Agisoft Cloud, Cesium ion, ArcGIS Scene Viewer, Sketchfab or Polycam to show the 3D
              model inside the client&apos;s project, and upload PDF reports or ZIPs up to 500 MB each beside the
              photos and video. Downloads can unlock when the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            For the rest of the job, from quote to payment, see{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>DroneDeploy: cloud processing and sharing, $4,188 a year for an individual pilot.</>,
              <>Pix4D: desktop control; PIX4Dmapper $3,990 a year, PIX4Dmatic from $171.75 a month billed yearly.</>,
              <>Agisoft Metashape: one-time $3,499 for Professional, which mapping needs; Standard is $179.</>,
              <>OpenDroneMap is free; WebODM Lightning and Maps Made Easy keep cloud costs low.</>,
              <>Choose by deliverable and accuracy first, then by volume and budget.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the best free drone mapping software?",
      answerText:
        "OpenDroneMap is free and open source, and it's the usual answer. You run it on your own computer, which takes some setup. WebODM Lightning, a hosted service built on it, gives new users 150 free credits.",
      answer: (
        <p>
          <Ext href={ODM}>OpenDroneMap</Ext> is free and open source, and it&apos;s the usual answer. You run it on your
          own computer, which takes some setup. WebODM Lightning, a hosted service built on it, gives new users 150 free
          credits (<Ext href={WEBODM_PRICING}>WebODM Lightning</Ext>).
        </p>
      ),
    },
    {
      question: "Is DroneDeploy or Pix4D better?",
      answerText:
        "DroneDeploy is better for cloud processing, automated capture and sharing with teams. Pix4D is better when you want desktop control over each processing step and survey or CAD outputs. Try both on the same dataset; Pix4D has a free 15-day trial.",
      answer: (
        <p>
          DroneDeploy is better for cloud processing, automated capture and sharing with teams. Pix4D is better when you want
          desktop control over each processing step and survey or CAD outputs. Try both on the same dataset; Pix4D has a
          free 15-day trial (<Ext href={PIX4D_PRICING}>Pix4D</Ext>).
        </p>
      ),
    },
    {
      question: "Can I make drone maps with a DJI Mini or Air?",
      answerText:
        "You can capture overlapping photos with most camera drones, but you need a flight planning app that supports your model to fly an automated grid. Check the mapping app's supported drones list before you buy.",
      answer: (
        <p>
          You can capture overlapping photos with most camera drones, but you need a flight planning app that supports your
          model to fly an automated grid. Check the mapping app&apos;s supported drones list before you buy.
        </p>
      ),
    },
    {
      question: "Are drone maps accurate enough for surveying?",
      answerText:
        "They can be, with ground control points or RTK and professional software, but accuracy has to be measured, not assumed. Legal surveys are regulated by each state, so check your state licensing board before selling survey work.",
      answer: (
        <p>
          They can be, with ground control points or RTK and professional software, but accuracy has to be measured, not
          assumed. Legal surveys are regulated by each state, so check your state licensing board before selling survey
          work.
        </p>
      ),
    },
    {
      question: "Do I need Part 107 to sell drone maps?",
      answerText:
        "Yes. Mapping for a client or a business isn't recreational flying, and the FAA says almost all non-recreational drone flying falls under Part 107.",
      answer: (
        <p>
          Yes. Mapping for a client or a business isn&apos;t recreational flying, and the FAA says almost all
          non-recreational drone flying falls under Part 107 (<Ext href={FAA_RECREATIONAL}>FAA</Ext>). Start with our
          guide on <BlogLink slug="how-to-get-part-107-license">how to get your Part 107 license</BlogLink>.
        </p>
      ),
    },
  ],
  related: ["drone-business-ideas", "construction-drone-photography", "drone-roof-inspection-pricing"],
  cta: {
    title: "Deliver your next map in a branded client portal",
    body: "Clients request the job with an instant estimate, you book it around real drive time, and the map link, report and photos go out in one portal that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
