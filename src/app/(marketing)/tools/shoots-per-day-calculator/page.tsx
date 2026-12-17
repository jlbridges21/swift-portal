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
import { SHOOT_DAY_DEFAULTS, fmtClock, planShootDay } from "@/lib/tools/shoot-day";
import { ShootsPerDayCalculator } from "@/components/tools/shoots-per-day-calculator";
import { Guide, RelatedNext, ToolHero, WorkedExample } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";

const TOOL = getTool("shoots-per-day");

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

// Worked examples computed with the same planner the tool uses, so the page can't drift.
const BASE = planShootDay(SHOOT_DAY_DEFAULTS);
const SHORT_DRIVES = planShootDay({ ...SHOOT_DAY_DEFAULTS, driveMin: 10 });
const WITH_TWILIGHT = planShootDay({ ...SHOOT_DAY_DEFAULTS, twilight: true });
const lastShootEnd = (p: typeof BASE) => Math.max(...p.blocks.filter((b) => b.kind === "shoot").map((b) => b.end));

const FAQ = [
  {
    q: "How many real estate shoots can one photographer do in a day?",
    a: "It depends far more on drive time than on shoot length. With 75-minute photo shoots, 25-minute drives, a 15-minute buffer and a 30-minute lunch, an 8 to 5 day fits four shoots. Cut the drives to 10 minutes and it fits five. Put your own numbers in the calculator above.",
  },
  {
    q: "How much buffer should I leave between shoots?",
    a: "There's no standard. Many photographers leave 15 to 30 minutes to pack up, answer the agent's questions and absorb traffic. If your drive times come from a maps app without live traffic, a bigger buffer is the only thing protecting you from a slow afternoon.",
  },
  {
    q: "Should the drive to my first shoot count as working time?",
    a: "That's a policy choice. Some photographers leave home early so the first shoot starts right at opening; others count the drive inside their hours. The calculator lets you pick either, and the difference is often one shoot on a long-drive day.",
  },
  {
    q: "How do I fit a twilight shoot into a full day?",
    a: "Treat it as a fixed appointment at the end of the day. Work out when you need to arrive (often 45 to 60 minutes before sunset), then make sure your last daytime shoot ends early enough to buffer and drive there. Turn on the twilight option above and the calculator does that for you.",
  },
  {
    q: "Does this calculator know real drive times?",
    a: "No. You type an average drive between shoots. For a real schedule, look up each leg in a maps app, or use booking software that calculates routes between the actual addresses.",
  },
  {
    q: "Is my schedule sent anywhere?",
    a: "No. It's calculated in your browser and saved on this device. The copy link button puts your settings in the link so you can share the plan, but nothing is stored on our servers.",
  },
];

export default async function ShootsPerDayCalculatorPage() {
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
                webPageNode(TOOL.path, "Shoots per Day Calculator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Shoots per day calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Shoots per Day Calculator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Shoots per day calculator" }]}
          title="Shoots per day calculator"
          intro={
            <p>
              Enter your hours, how long each kind of shoot takes, your drive time and your breaks. See how many real estate shoots fit, your day hour by
              hour, and exactly how short you are of fitting one more.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <ShootsPerDayCalculator />
          </div>
        </section>

        <Guide title="How the calculator builds your day">
          <p>
            The calculator places shoots one after another from your start time. After each shoot it adds your buffer, then lunch if it&apos;s due, then
            the drive to the next property. A shoot only goes on the schedule if it ends by your end time. When it can&apos;t place another shoot, it
            shows where that shoot would have started and how far past your cutoff it would run.
          </p>
          <ul>
            <li>
              <strong>Shoot length</strong> is time on site, from arriving to leaving. Include the walkthrough, staging touches and packing up. The
              defaults (75 minutes for photos, 105 with drone, 150 for video) are examples only. Time a few of your own jobs and use those.
            </li>
            <li>
              <strong>Drive between shoots</strong> is the average one-way drive from one property to the next. If your jobs are spread across a metro
              area, use a realistic average, not your best case.
            </li>
            <li>
              <strong>Buffer</strong> covers everything that isn&apos;t shooting or driving: a late agent, a locked lockbox, a coffee, traffic the maps app
              didn&apos;t predict.
            </li>
            <li>
              <strong>Lunch</strong> goes into the first gap after the time you choose, so it moves with your schedule instead of splitting a shoot.
            </li>
            <li>
              <strong>A mix</strong> rotates photos, photos plus drone, then video, which is closer to a real week for many real estate media businesses.
            </li>
          </ul>
        </Guide>

        <Guide title="Worked examples" tone="cloud">
          <p>Same day, three ways. All use an 8 AM to 5 PM window, a 20-minute first drive before hours, a 15-minute buffer and a 30-minute lunch.</p>
          <WorkedExample
            caption="75-minute photo shoots, 8 AM to 5 PM"
            rows={[
              { label: "25-minute drives between shoots", value: `${BASE.totalShoots} shoots`, note: `Last shoot ends at ${fmtClock(lastShootEnd(BASE))}` },
              { label: "10-minute drives between shoots", value: `${SHORT_DRIVES.totalShoots} shoots`, note: `Last shoot ends at ${fmtClock(lastShootEnd(SHORT_DRIVES))}` },
              {
                label: "25-minute drives, plus a twilight shoot at 4:30 PM",
                value: `${WITH_TWILIGHT.totalShoots} shoots`,
                note: `${WITH_TWILIGHT.dayShoots} daytime shoots, then the twilight exterior`,
              },
            ]}
            total={{ label: "Difference made by shorter drives", value: `+${SHORT_DRIVES.totalShoots - BASE.totalShoots} shoot` }}
          />
          <p>
            Shaving 15 minutes off each drive is worth a whole extra shoot here. That&apos;s why where your jobs are matters as much as how fast you
            shoot: grouping a day&apos;s bookings in one part of town does more for capacity than rushing on site.
          </p>
        </Guide>

        <Guide title="What limits shoots per day">
          <p>
            Most photographers hit a ceiling for reasons that have little to do with the camera. Before you book more, look at where the hours go.
          </p>
          <h3>Drive time grows with every shoot</h3>
          <p>
            Each shoot after the first adds a drive and a buffer. With four shoots that&apos;s three drives; with six it&apos;s five. A route that
            zigzags across town can cost more time than a whole shoot. If you take bookings by phone or text, try offering times near jobs you already
            have booked that day.
          </p>
          <h3>Editing time comes after</h3>
          <p>
            This calculator plans time in the field. Every shoot also needs culling, editing and delivery, whether you do it at night or send it to an
            editor. If you promise next-day delivery, a six-shoot day can mean a very long evening. Our guide to{" "}
            <Link href="/blog/how-many-shoots-per-day-real-estate-photographer">how many shoots per day a real estate photographer can handle</Link>{" "}
            looks at the whole workload.
          </p>
          <h3>Twilight sets its own time</h3>
          <p>
            A twilight exterior has to happen around sunset, which moves by more than two hours across the year in much of the US. In winter it lands
            inside a normal working day and takes your last daytime slot. Check the time for your date with the{" "}
            <Link href="/tools/twilight-photo-time-calculator">twilight photo time calculator</Link>, then turn on the twilight option above.
          </p>
          <h3>Bigger homes and add-ons</h3>
          <p>
            A large home, a video walkthrough or a drone flight that needs airspace checks can double the time on site. If most of your work is mixed,
            set the day to a mix, or run the calculator once for your busiest kind of job.
          </p>
        </Guide>

        <Guide title="From a plan on paper to a booked calendar" tone="cloud">
          <p>
            A plan like this assumes every drive is average. Real bookings don&apos;t work that way: one client is five minutes from your last job, the
            next is forty. When clients pick their own times, the calendar has to account for the actual route between each pair of jobs.
          </p>
          <p>
            In ShootPortal&apos;s <Link href="/photography-booking-software">photography booking software</Link>, clients pick an open time after they
            send a request. The open times already account for your working hours, service lengths, buffers, existing shoots, calendar busy times and the
            driving time between shoots. Drive times come from Google&apos;s route data for the real addresses. They don&apos;t include live traffic,
            so ShootPortal adds a safety margin you set (0 to 30 minutes) on top, and you can cap how many shoots a day can be booked.
          </p>
          <p>
            Two things it doesn&apos;t do: it won&apos;t predict rush-hour traffic, and it doesn&apos;t schedule your editing time. For tips on
            building a dense, realistic day, read{" "}
            <Link href="/blog/schedule-back-to-back-real-estate-shoots">how to schedule back-to-back real estate shoots</Link> and{" "}
            <Link href="/blog/scheduling-app-drive-time-real-estate-photographers">scheduling apps that account for drive time</Link>.
          </p>
        </Guide>

        <Section eyebrow="FAQ" title="Shoot scheduling questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["twilight-time", "travel-fee"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:shoots-per-day:final"
            ctx={ctx}
            title="Plan the day here. Let clients book it for real."
            body={`ShootPortal offers clients open times that already account for your hours, buffers, existing shoots and driving between jobs, then handles payment and delivery in your branded portal.${ctx.studioMonthly ? ` One plan, ${ctx.studioMonthly} a month.` : ""}`}
            secondary={{ href: "/photography-booking-software", label: "Booking software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}
