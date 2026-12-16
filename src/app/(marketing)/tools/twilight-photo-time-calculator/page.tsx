import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getArticle } from "@/lib/blog/registry";
import { jsonLdString } from "@/lib/blog/structured-data";
import { faqNode, graph, webAppNode, webPageNode } from "@/lib/marketing-jsonld";
import { getTool } from "@/lib/tools/registry";
import { TwilightCalculator } from "@/components/tools/twilight-calculator";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("twilight-time");

/** Sources, checked December 16, 2026. */
const NOAA_SOLCALC = "https://gml.noaa.gov/grad/solcalc/";
const NOAA_DETAILS = "https://gml.noaa.gov/grad/solcalc/calcdetails.html";
const USNO_ONE_DAY = "https://aa.usno.navy.mil/data/RS_OneDay";
const NWS_TWILIGHT = "https://www.weather.gov/fsd/twilight";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const FAQ = [
  {
    q: "What time should I start a twilight real estate shoot?",
    a: "Many real estate photographers arrive 45 to 60 minutes before sunset to walk the property, turn on every light and set up the first composition. That is common practice, not a rule. The main exterior frames are usually shot between sunset and the end of civil twilight.",
  },
  {
    q: "How long does civil twilight last?",
    a: "It depends on latitude and season. By this calculator, evening civil twilight in Miami or Mobile lasts about 23 to 28 minutes all year, in Seattle about 41 minutes at the June solstice, and in Anchorage about an hour in late December, while in late June it lasts all night there. Check your own place and date above.",
  },
  {
    q: "Is blue hour the same as civil twilight?",
    a: "No. Civil twilight has an official definition: it ends when the sun's center is 6 degrees below the horizon. Blue hour is a photography convention with no official definition. This tool uses the sun 4 to 8 degrees below the horizon, so blue hour overlaps the end of civil twilight and runs a few minutes past it.",
  },
  {
    q: "Can I fly my drone during twilight under Part 107?",
    a: "Yes, with conditions. Under 14 CFR 107.29, civil twilight outside Alaska is the 30 minutes after official sunset, and flying then requires anti-collision lighting visible for at least 3 statute miles. After that it is night, which also requires the remote pilot to have completed the updated knowledge test or training. Check the current rule before you fly.",
  },
  {
    q: "How accurate are these times?",
    a: "The calculator uses NOAA's published solar equations and matched the US Naval Observatory's sunset and civil twilight times to the minute in our checks. NOAA describes its method as accurate to about a minute for latitudes up to 72 degrees. Real sunset can look earlier behind hills, trees or buildings.",
  },
  {
    q: "Is my location sent anywhere?",
    a: "No. Everything is calculated in your browser. If you use the location button, your browser asks first and the coordinates stay on this page and this device.",
  },
];

export default async function TwilightTimeCalculatorPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles.map((s) => getArticle(s)).filter((a): a is NonNullable<typeof a> => !!a).map((a) => ({ slug: a.slug, title: a.title }));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "Twilight Photo Time Calculator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Twilight photo time calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Twilight Photo Time Calculator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Twilight photo time calculator" }]}
          title="Twilight photo time calculator"
          intro={
            <p>
              Get sunset, civil twilight, blue hour and golden hour for any US city or set of coordinates, plus a simple plan for when to arrive and when to
              shoot a twilight exterior. Calculated with{" "}
              <a href={NOAA_SOLCALC} className="font-medium text-[#4F46E5] underline underline-offset-2" target="_blank" rel="noopener noreferrer">
                NOAA&apos;s solar equations
              </a>
              , right in your browser.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <TwilightCalculator />
          </div>
        </section>

        <Guide title="What each time means">
          <p>
            Twilight is the time after sunset (or before sunrise) when the sun is below the horizon but still lights the sky. Astronomers split it into
            stages by how far the sun&apos;s center is below the horizon. The National Weather Service&apos;s <Ext href={NWS_TWILIGHT}>twilight definitions</Ext>{" "}
            and the <Ext href={USNO_ONE_DAY}>US Naval Observatory</Ext> use the same three: civil (down to 6 degrees), nautical (12) and astronomical (18).
          </p>
          <ul>
            <li>
              <strong>Sunset</strong> is when the top edge of the sun touches a flat horizon. NOAA and USNO allow for the sun&apos;s radius and the way the
              atmosphere bends light near the horizon, which together put official sunset at the sun&apos;s center 0.833 degrees below the horizon.
            </li>
            <li>
              <strong>Civil twilight ends</strong> when the sun is 6 degrees down. Until then the sky is bright enough to balance with interior lights. This
              is the window that matters most for a <Link href="/glossary#twilight-photography">twilight photo</Link>.
            </li>
            <li>
              <strong>Nautical twilight ends</strong> at 12 degrees. By then the sky is close to black in most photos, so it marks the practical end of the
              shoot.
            </li>
            <li>
              <strong>
                <Link href="/glossary#blue-hour">Blue hour</Link>
              </strong>{" "}
              is a photography convention, not an official term. We use the sun 4 to 8 degrees below the horizon, when the sky usually turns a deep, even
              blue. Other apps use slightly different angles, so expect a few minutes of difference.
            </li>
            <li>
              <strong>
                <Link href="/glossary#golden-hour">Golden hour</Link>
              </strong>{" "}
              is also a convention. Here it starts when the sun is about 6 degrees above the horizon and ends at sunset.
            </li>
          </ul>
          <p>
            How long each stage lasts depends on where and when you shoot. Close to the equator the sun drops steeply and twilight is short. Farther north,
            and especially near the summer solstice, the sun sets at a shallow angle and twilight stretches out. In much of Alaska in June the sun never
            gets 6 degrees below the horizon, so civil twilight runs all night. The calculator handles those cases and says so instead of showing a time.
          </p>
        </Guide>

        <Guide title="A simple plan for a twilight exterior" tone="cloud">
          <p>
            Most of a twilight shoot happens before the light gets good. The timing below is practical advice that many real estate photographers follow,
            not a standard. Adjust it to the house and your workflow.
          </p>
          <ol>
            <li>
              <strong>Arrive 45 to 60 minutes before sunset.</strong> Walk the exterior, pick two or three compositions, and check where the sun sets
              relative to the front of the house.
            </li>
            <li>
              <strong>Turn on every light</strong>, inside and out: lamps, pendants, landscape lights, pool and fireplace if there is one. Open blinds and
              replace dead bulbs before the sky dims, because you can&apos;t fix them later.
            </li>
            <li>
              <strong>Set up on the hero composition before sunset</strong> so you&apos;re shooting when the light starts to change, not still unpacking.
            </li>
            <li>
              <strong>Shoot from sunset to the end of civil twilight.</strong> Bracket every few minutes. The balance between sky and windows changes
              quickly, and the best frame is often near the end of civil twilight, inside the blue hour.
            </li>
            <li>
              <strong>Finish with details</strong> after civil twilight ends: lit entries, pool and landscape lighting, while the sky still has some color.
            </li>
          </ol>
          <p>
            Clouds, haze and terrain change the look more than a few minutes either way. A clear western sky gives the strongest color, while a heavy overcast
            can end the useful light early. For the full workflow, including prep with the agent and blending, read our guide to{" "}
            <Link href="/blog/twilight-real-estate-photography">twilight real estate photography</Link>.
          </p>
        </Guide>

        <Guide title="Twilight drone shots and Part 107">
          <p>
            The FAA uses its own definition of civil twilight for drone pilots, and it isn&apos;t the same as the astronomical one above. Under{" "}
            <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>, outside Alaska civil twilight is the 30 minutes after official sunset (and the 30 minutes before
            sunrise). In Alaska it is the period defined in the Air Almanac.
          </p>
          <ul>
            <li>During civil twilight the drone must have lighted anti-collision lighting visible for at least 3 statute miles, with a flash rate sufficient to avoid a collision.</li>
            <li>
              After civil twilight it is night. Flying then needs the same lighting, and the remote pilot must have completed the initial knowledge test or
              training required after April 6, 2021.
            </li>
            <li>The calculator shows the Part 107 window (sunset plus 30 minutes) separately from the astronomical civil twilight time.</li>
          </ul>
          <p>
            Many pilots fly the aerial twilight frames first, inside that 30-minute window, then switch to ground shots. Airspace, weather and the other Part
            107 rules still apply. Our <Link href="/blog/real-estate-drone-photography-tips">real estate drone photography tips</Link> cover planning the
            flight itself. This page is a planning aid, not legal advice.
          </p>
        </Guide>

        <Guide title="How the calculator works" tone="cloud">
          <p>
            It follows the method documented on NOAA&apos;s <Ext href={NOAA_DETAILS}>Solar Calculator calculation details</Ext> page, which is based on
            Jean Meeus&apos;s <em>Astronomical Algorithms</em>. For the date and coordinates you enter it works out the sun&apos;s position, then solves for
            the moment the sun crosses each angle (6 degrees up for golden hour, 0.833 down for sunset, 4, 6, 8 and 12 degrees down for the rest), refining
            each answer at the time of the event. Times are shown in the time zone you pick, with daylight saving applied for that date.
          </p>
          <p>
            We checked the results against the <Ext href={USNO_ONE_DAY}>USNO&apos;s one-day sun data</Ext> for New York, Mobile, Phoenix and Anchorage on
            different dates, and sunset and civil twilight matched to the minute. Like NOAA and USNO, the tool assumes a level horizon at sea level: a ridge,
            tall trees or a tall building to the west will hide the sun sooner.
          </p>
          <p>
            The city list covers the 300 largest US places by number of homes plus every state capital, using coordinates from the US Census Bureau&apos;s
            public Gazetteer files. For a rural address, switch to coordinates or use your device&apos;s location.
          </p>
        </Guide>

        <Guide title="Fitting twilight into a full day of shoots">
          <p>
            A twilight exterior is the one shoot on the calendar you can&apos;t move: the sun sets the start time. That makes it the anchor for the rest of
            the day. Book daytime interiors so you finish with enough drive time to arrive 45 to 60 minutes early, and keep the evening clear after civil
            twilight ends.
          </p>
          <p>
            If you take bookings online, a calendar that accounts for drive time between shoots helps protect that window. ShootPortal&apos;s{" "}
            <Link href="/photography-booking-software">photography booking software</Link> offers clients open times that account for your working hours,
            buffers, existing shoots, calendar busy times and driving-route travel times. For more on stacking jobs, see{" "}
            <Link href="/blog/schedule-back-to-back-real-estate-shoots">how to schedule back-to-back real estate shoots</Link>.
          </p>
        </Guide>

        <Section eyebrow="FAQ" title="Twilight timing questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["drone-pricing", "real-estate-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:twilight-time:final"
            ctx={ctx}
            title="Know when the light is right. Now book the shoot."
            body="ShootPortal handles the rest of the job: online booking that accounts for drive time, shoots added to your Google or Outlook calendar, deposits and card payments, and delivery in your branded portal."
            secondary={{ href: "/photography-booking-software", label: "Booking software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}
