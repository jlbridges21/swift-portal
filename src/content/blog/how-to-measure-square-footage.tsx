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

const HI_FAQ = "https://www.homeinnovation.com/services/national_standards/square_footage_method_standard_faq";
const HI_REVIEW = "https://www.homeinnovation.com/services/national_standards/square_footage_method_for_calculating";
const NAR_ANSI = "https://www.nar.realtor/news/real-estate-news/commentary/ansi-square-footage-standards-what-agents-and-appraisers";
const NCREC_ANSI = "https://bulletins.ncrec.gov/ncrec-residential-square-footage-guidelines-vs-ansi-standard";
const ALAMODE_ROUNDING =
  "https://help.alamode.com/kb/guide/en/8014-ansi-compliance-measuring-rounding-and-reporting-in-sketches-LO0Q95T6cl/Steps/4257196";
const MATTERPORT_360 = "https://matterport.com/cameras/360-cameras";

export const article: BlogArticle = {
  slug: "how-to-measure-square-footage",
  title: "How to measure square footage of a house: ANSI Z765 basics for photographers",
  seoTitle: "How to measure square footage of a house (ANSI basics)",
  description:
    "Under ANSI Z765-2021 you measure a house from the outside walls to the nearest inch and report above-grade finished area alone. See the method and an example.",
  excerpt:
    "How square footage is measured under ANSI Z765-2021, the standard Fannie Mae requires for appraisals: exterior measurements, the 7-foot ceiling rule, sloped ceilings, stairs, openings, basements and garages, with a worked example and what it means for photographers who price by home size or sell floor plans.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-20",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to measure square footage of a house",
  secondaryKeywords: [
    "ansi square footage",
    "ansi z765",
    "how to calculate square footage of a house",
    "what counts as square footage",
    "does a basement count as square footage",
    "does a garage count in square footage",
    "gross living area",
    "above grade finished area",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Measuring Guide",
    alt: "Illustration of a checklist on a teal background",
  },
  quickAnswer: {
    heading: "How do you measure the square footage of a house?",
    points: [
      <>
        <strong>Measure the outside walls</strong> of each floor to the nearest inch or tenth of a foot, split the
        footprint into rectangles, and add them up.
      </>,
      <>
        <strong>Count only finished, above-grade space</strong> with a ceiling of at least 7 feet. Garages, unfinished
        rooms and open-to-below areas don&apos;t count.
      </>,
      <>
        <strong>Sloped ceilings:</strong> at least half the room must be 7 feet or higher, and nothing under 5 feet
        counts.
      </>,
      <>
        <strong>Report below-grade finished space separately</strong>, and round the final total to the nearest whole
        square foot.
      </>,
      <>
        <strong>This is ANSI Z765-2021</strong>, the method Fannie Mae requires appraisers to use for most single-family
        homes.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to measure square footage of a house:</strong> measure each floor from the outside walls, add up the
        finished, above-grade areas that have a ceiling of 7 feet or more, and report any finished basement as a separate
        number. That is the ANSI Z765-2021 method, and it is the standard Fannie Mae requires appraisers to use for gross
        living area on single-family homes.
      </p>
      <p>
        Photographers run into square footage all the time. Package prices are often tiered by home size, floor plan
        add-ons report an area, and agents sometimes ask you what the house &quot;really&quot; measures. This guide covers
        the rules in plain language, a step-by-step method, a worked example, and where a photographer&apos;s numbers fit
        (and don&apos;t). If you sell floor plans, the guide to{" "}
        <BlogLink slug="how-to-make-floor-plans-real-estate">making floor plans for real estate listings</BlogLink> picks
        up where this one stops.
      </p>
      <Callout tone="note" title="Rules and local practice differ">
        <p>
          This guide summarizes ANSI Z765-2021 from Home Innovation Research Labs, NAR and the North Carolina Real Estate
          Commission, checked December 16, 2026. The full standard is sold by Home Innovation, and some states set their
          own rules for agents. It isn&apos;t appraisal or legal advice: for a loan, the appraiser&apos;s number is the one
          that counts.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-ansi",
      title: "What is the ANSI standard for square footage?",
      tocLabel: "What ANSI Z765 is",
      body: () => (
        <>
          <p>
            ANSI Z765 is a voluntary national standard for calculating and reporting the square footage of single-family
            homes, published by Home Innovation Research Labs. According to Home Innovation&apos;s{" "}
            <Ext href={HI_FAQ}>Z765 FAQ</Ext>, it covers detached and attached single-family houses, it doesn&apos;t apply
            to apartments or other multifamily buildings, and it doesn&apos;t cover room dimensions. The 2021 edition is the
            current one, and Home Innovation says the next review will happen{" "}
            <Ext href={HI_REVIEW}>no later than 2028</Ext>.
          </p>
          <p>
            The standard matters because lenders use it. Fannie Mae began requiring ANSI Z765-2021 for appraisals that
            include an interior and exterior inspection on April 1, 2022, as{" "}
            <Ext href={NAR_ANSI}>NAR explained at the time</Ext>. So a listing that says 2,800 square feet and an appraisal
            that says 2,550 can both be honest: they may simply have been measured different ways.
          </p>
        </>
      ),
    },
    {
      id: "what-counts",
      title: "What counts as square footage, and what doesn't?",
      tocLabel: "What counts",
      body: () => (
        <>
          <p>
            Under ANSI, the headline number is finished, above-grade area. Here is how the common spaces are treated,
            based on the summaries from <Ext href={NAR_ANSI}>NAR</Ext> and the{" "}
            <Ext href={NCREC_ANSI}>North Carolina Real Estate Commission</Ext>, which compared its own guidelines with
            ANSI line by line.
          </p>
          <ComparisonTable
            caption="How ANSI Z765-2021 treats common spaces"
            columns={["Space", "Counts toward above-grade finished area?", "Notes"]}
            rows={[
              ["Finished rooms with a ceiling of 7 ft or more", "Yes", "Measured from the exterior walls"],
              ["Stairs", "Yes, on the floor they belong to", "Excess stair-opening width is deducted"],
              ["Two-story foyer or open-to-below space", "No, on the upper floor", "Count the floor area once, on the lower level"],
              ["Rooms with sloped ceilings", "Partly", "At least half at 7 ft or more; no area under 5 ft counts"],
              ["Finished basement (any part below grade)", "No", "Reported separately as below-grade finished area"],
              ["Garage", "No", "Excluded, even if heated or finished"],
              ["Unfinished space (attic, storage, mechanical)", "No", "Labeled as unfinished, above or below grade"],
              ["Finished space reached only from outside", "No", "Must connect by a finished hallway or stairway"],
            ]}
            note={
              <>
                Sources: <Ext href={NAR_ANSI}>NAR</Ext> and <Ext href={NCREC_ANSI}>NCREC</Ext>, checked December 16,
                2026. The full rule text is in the standard itself.
              </>
            }
          />
          <p>
            Two rules trip people up most. First, below grade means below grade: NAR notes that living space that sits even
            a foot or two below ground is treated as basement space, even in a nicely finished walkout. Second, the ceiling
            rule removes space that buyers think of as rooms. NAR&apos;s example is a Cape Cod with a 6&apos;9&quot; upstairs
            ceiling: the bedrooms are still reported as bedrooms, but that floor&apos;s area is not above-grade finished
            area.
          </p>
        </>
      ),
    },
    {
      id: "how-to-measure",
      title: "How do you measure a house step by step?",
      tocLabel: "Step by step",
      body: () => (
        <>
          <p>
            You need a long tape or a laser distance meter, a notepad or sketch app, and a calculator. Measuring the outside
            is the ANSI default; if you measure another way (from inside, from plans, from a scan), ANSI expects you to say
            so.
          </p>
          <Steps
            items={[
              {
                title: "Sketch the footprint",
                body: "Walk the outside and draw each floor as a simple outline. Mark the garage, porches, decks and any bump-outs so you know what to leave out.",
              },
              {
                title: "Measure every exterior wall",
                body: "Measure each straight run of wall to the nearest inch or tenth of a foot and write it on the sketch. Measure upper floors where they differ from the floor below, including overhangs.",
              },
              {
                title: "Split the shape into rectangles",
                body: "Break each floor into rectangles (and triangles for angled walls), multiply length by width for each, and add them. Convert inches to decimal feet first: 6 inches is 0.5 feet.",
              },
              {
                title: "Subtract what doesn't count",
                body: "Take out the garage, unfinished rooms and any open-to-below area on upper floors. For sloped ceilings, remove the strip under 5 feet and check that at least half of the room is 7 feet or higher.",
              },
              {
                title: "Separate above grade from below grade",
                body: "Any level that is partly below the ground goes in its own below-grade total, finished and unfinished listed separately.",
              },
              {
                title: "Round and show your math",
                body: "Report the final totals to the nearest whole square foot and keep the calculations with the sketch. ANSI requires appraisers to show them.",
              },
            ]}
          />
          <p>
            The measuring precision and rounding rules come from the standard as quoted by appraisal-software maker{" "}
            <Ext href={ALAMODE_ROUNDING}>a la mode</Ext>; the requirement to show calculations, and the
            &quot;GXX001&quot; code appraisers enter when they can&apos;t follow ANSI, come from the{" "}
            <Ext href={NCREC_ANSI}>NCREC comparison chart</Ext>.
          </p>
        </>
      ),
    },
    {
      id: "worked-example",
      title: "What does an ANSI calculation look like? A worked example",
      tocLabel: "Worked example",
      body: () => (
        <>
          <p>
            Here is a made-up two-story house with a bonus room, a finished basement and a two-car garage. The numbers are
            an illustration, not a real listing.
          </p>
          <ComparisonTable
            caption="Example ANSI calculation (illustrative)"
            columns={["Area", "Measurement", "Square feet", "Counts as"]}
            rows={[
              ["First floor", "40 ft 6 in x 30 ft (40.5 x 30)", "1,215", "Above-grade finished"],
              ["Second floor", "40.5 x 30, minus a 12 x 10 open foyer", "1,095", "Above-grade finished"],
              ["Bonus room over garage", "20 x 14, minus a 20 x 3 strip under 5 ft", "220", "Above-grade finished (more than half is 7 ft+)"],
              ["Basement", "32 x 25, finished", "800", "Below-grade finished (reported separately)"],
              ["Garage", "24 x 20", "480", "Not counted"],
            ]}
            note="Above-grade finished total: 1,215 + 1,095 + 220 = 2,530 sq ft. Below-grade finished: 800 sq ft."
          />
          <p>
            An agent who added every finished surface would advertise 3,330 square feet. The ANSI report says 2,530 above
            grade plus 800 below. Neither number is a lie, but only one matches what an appraiser using ANSI will write
            down, which is why the gap between listing and appraisal surprises so many sellers.
          </p>
        </>
      ),
    },
    {
      id: "condos-and-states",
      title: "How do you measure a condo, and do state rules differ?",
      tocLabel: "Condos and state rules",
      body: () => (
        <>
          <p>
            ANSI Z765 doesn&apos;t cover condos or <BlogLink slug="apartment-multifamily-photography">other multifamily units</BlogLink> (<Ext href={HI_FAQ}>Home Innovation</Ext>), so
            condo square footage follows local practice, the condo documents or the appraiser&apos;s method. North Carolina
            is a good example of a state with its own rules: the{" "}
            <Ext href={NCREC_ANSI}>NCREC guidelines</Ext> measure condos from the inside without adding wall thickness, and
            for houses they let brokers combine heated living area that ANSI would report separately.
          </p>
          <p>
            The same NCREC bulletin is blunt about who is responsible. Brokers can&apos;t simply rely on the seller, tax
            records, an old MLS listing or blueprints, and if they can&apos;t verify the heated living area, they should
            leave it out of advertising. Check your own state&apos;s real estate commission for its rules before you put a
            number in front of buyers. For condos especially, the safest source is the condo documents or an appraisal, not
            the photographer.
          </p>
        </>
      ),
    },
    {
      id: "photographers",
      title: "Why does square footage matter to real estate photographers?",
      tocLabel: "Why photographers care",
      body: () => (
        <>
          <p>
            Three places: pricing, floor plans and liability.
          </p>
          <p>
            <strong>Pricing.</strong> Bigger homes take longer to shoot and edit, so many photographers price <BlogLink slug="photography-packages">packages in
            size bands</BlogLink>. The free{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">
              real estate photography pricing calculator
            </SiteLink>{" "}
            builds a price list in bands up to 1,500, 2,500, 3,500 and 5,000 square feet from your own shoot and edit times.
            Decide which number your bands use (the agent&apos;s listed size is the practical choice) and say so on your
            price sheet, so a 2,530-versus-3,330 argument doesn&apos;t happen at the door. The{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> covers
            how to set the bands themselves.
          </p>
          <p>
            <strong>Floor plans.</strong> If you sell floor plans, the area printed on them is a claim. Scanner and 360
            camera plans are estimates: Matterport says measurements from <BlogLink slug="best-360-camera-real-estate">360 cameras</BlogLink> are{" "}
            <Ext href={MATTERPORT_360}>accurate to around 4 to 8%</Ext>, against roughly 20 mm at 10 m for its LiDAR Pro3.
            On a 2,500-square-foot house, 4 to 8% is 100 to 200 square feet. Label plan areas as approximate and for
            illustration, and never present them as an ANSI measurement unless you measured to the standard. The comparison
            of <BlogLink slug="matterport-vs-zillow-3d-home-vs-iguide">Matterport, Zillow 3D Home and iGuide</BlogLink>{" "}
            covers which scanners produce which kind of plan, and the glossary entry on{" "}
            <SiteLink href="/glossary#floor-plan">floor plans</SiteLink> covers the basics.
          </p>
          <p>
            <strong>Liability.</strong> The agent publishes the square footage, not you. If an agent asks you to measure
            the house, either measure it to ANSI and show your sketch and math, or decline and point them to an appraiser.
          </p>
          <ProductCallout title="Price each size band as its own service" href="/how-it-works">
            <p>
              In ShootPortal, set up one service per size band (for example &quot;Photos, up to 2,500 sq ft&quot;) with a
              fixed price, and agents pick the right one when they request a shoot and see the estimate. The request form
              doesn&apos;t ask for square footage, so confirm the size on the booking before the shoot.
            </p>
          </ProductCallout>
          <p>
            More on running listing jobs from request to delivery is on the{" "}
            <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink> page. And size
            drives time on site too: see{" "}
            <BlogLink slug="how-long-real-estate-photo-shoot">how long a real estate photo shoot takes</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>Measure the outside walls to the nearest inch or tenth of a foot, and round totals to the nearest square foot.</>,
              <>Count finished, above-grade space with ceilings of 7 ft or more; sloped rooms need half at 7 ft and drop anything under 5 ft.</>,
              <>Basements, garages, unfinished space and open-to-below areas stay out of the above-grade number.</>,
              <>Label scanner and 360 floor plan areas as approximate; the agent and appraiser own the official number.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does a finished basement count as square footage?",
      answerText:
        "Not under ANSI Z765-2021. Any level that is partly below grade is reported as below-grade area, separate from the above-grade finished total, even if it is fully finished. Listings may still mention it, but it is a separate number.",
      answer: (
        <p>
          Not under ANSI Z765-2021. Any level that is partly below grade is reported as below-grade area, separate from the
          above-grade finished total, even if it is fully finished (<Ext href={NAR_ANSI}>NAR</Ext>). Listings may still
          mention it, but it is a separate number.
        </p>
      ),
    },
    {
      question: "Does a garage count in a home's square footage?",
      answerText:
        "No. Garages are excluded from finished square footage under ANSI and under North Carolina's guidelines, even when they are heated or finished.",
      answer: (
        <p>
          No. Garages are excluded from finished square footage under ANSI and under North Carolina&apos;s guidelines,
          even when they are heated or finished (<Ext href={NCREC_ANSI}>NCREC</Ext>).
        </p>
      ),
    },
    {
      question: "Do stairs count in square footage?",
      answerText:
        "Yes. Under ANSI, stairs are included in the finished area of the floor they belong to, but open-to-below areas such as a two-story foyer are not counted again on the upper floor, and excess stair-opening width is deducted.",
      answer: (
        <p>
          Yes. Under ANSI, stairs are included in the finished area of the floor they belong to, but open-to-below areas
          such as a two-story foyer are not counted again on the upper floor, and excess stair-opening width is deducted (
          <Ext href={NCREC_ANSI}>NCREC</Ext>).
        </p>
      ),
    },
    {
      question: "Why is the square footage on tax records different from the listing?",
      answerText:
        "Public records may use ANSI, another standard or a local method, and NAR notes these differ on points such as ceiling height and stairwells. Tax records can also be out of date after additions or finished basements. North Carolina tells brokers not to rely on tax records alone.",
      answer: (
        <p>
          Public records may use ANSI, another standard or a local method, and <Ext href={NAR_ANSI}>NAR</Ext> notes these
          differ on points such as ceiling height and stairwells. Tax records can also be out of date after additions or
          finished basements. North Carolina tells brokers not to rely on tax records alone.
        </p>
      ),
    },
    {
      question: "Can a real estate photographer provide square footage for a listing?",
      answerText:
        "You can measure, but the agent is responsible for what's advertised. If you provide a number, measure to ANSI and hand over the sketch and calculations. Floor plan areas from scanners or 360 cameras are estimates; Matterport puts 360 camera measurement accuracy at around 4 to 8%.",
      answer: (
        <p>
          You can measure, but the agent is responsible for what&apos;s advertised. If you provide a number, measure to
          ANSI and hand over the sketch and calculations. Floor plan areas from scanners or 360 cameras are estimates;
          Matterport puts 360 camera measurement accuracy at <Ext href={MATTERPORT_360}>around 4 to 8%</Ext>.
        </p>
      ),
    },
  ],
  related: ["how-to-make-floor-plans-real-estate", "real-estate-photography-pricing-guide", "matterport-vs-zillow-3d-home-vs-iguide"],
  cta: {
    title: "Price every home size without a spreadsheet.",
    body: "Agents request the shoot, pick the size band and see an instant estimate with travel from real drive time. Then the photos and floor plan go out in a branded gallery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
