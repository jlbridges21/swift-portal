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

const CENSUS_NRS = "https://www.census.gov/construction/nrs/current/index.html";
const OSHA_HEAD = "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.100";
const ECFR_107_12 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.12";

export const article: BlogArticle = {
  slug: "new-construction-photography",
  title: "New construction photography: model homes, spec houses and builder clients",
  seoTitle: "New construction photography for builders and model homes",
  description:
    "Census data put 470,000 new homes for sale at the end of October 2026. Here is how to shoot model homes and spec houses and win builders as repeat clients.",
  excerpt:
    "Builders keep finishing homes that need marketing, which makes them some of the steadiest clients a real estate photographer can have. This guide covers the job types, a model home shot list, site safety, drone rules, pricing for volume work and how to run a builder account without dropping a lot.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-30",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "new construction photography",
  secondaryKeywords: [
    "builder photography",
    "model home photography",
    "spec home photography",
    "home builder photographer",
    "new construction real estate photography",
    "quick move-in home photos",
    "new home community photography",
  ],
  readingMinutes: 8,
  cover: {
    variant: "roadmap",
    tint: "amber",
    label: "Guide",
    alt: "Illustration of a road map with milestones on an amber background, representing a builder's pipeline of homes",
  },
  quickAnswer: {
    heading: "What does new construction photography involve?",
    points: [
      <>
        <strong>Photographing builder homes for sale:</strong> model homes, finished spec and quick move-in homes,
        community amenities and, sometimes, construction progress.
      </>,
      <>
        <strong>Builders are repeat clients.</strong> Census data show 470,000 new houses for sale at the end of
        October 2026, each one a home a builder has to market.
      </>,
      <>
        <strong>Shoot to the builder&apos;s brief:</strong> elevations, every room, standard vs upgrade features, the
        streetscape and amenities, often with a twilight frame.
      </>,
      <>
        <strong>Follow site rules and FAA rules.</strong> Wear the PPE the builder requires, and fly commercially only
        with a Part 107 remote pilot certificate.
      </>,
      <>
        <strong>Price for volume:</strong> a standard package per home, a set shot list per floor plan, and clear
        rules for travel and reshoots.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>New construction photography</strong> is photographing newly built homes for the builder: model homes,
        finished spec houses, quick move-in inventory and community amenities. Done well, it turns one builder into a
        steady stream of jobs, because a builder has many homes to market every season.
      </p>
      <p>
        The supply is real. The U.S. Census Bureau estimated 470,000 new houses for sale at the end of October 2026,
        about 8.0 months of supply at the current sales rate, with new homes selling at a seasonally adjusted annual
        rate of 701,000 (<Ext href={CENSUS_NRS}>Census Bureau, New Residential Sales</Ext>, released Nov. 25, 2026).
        This guide covers the job types, a model home shot list, safety on active sites, drone rules, pricing for
        volume work, and how to run builder accounts so no lot gets missed.
      </p>
    </>
  ),
  sections: [
    {
      id: "job-types",
      title: "What kinds of jobs do home builders hire photographers for?",
      tocLabel: "Builder job types",
      body: () => (
        <>
          <p>
            Builder work splits into a few repeatable job types. Knowing which one you&apos;re booked for decides the
            shot list, the timing and the price.
          </p>
          <ComparisonTable
            caption="Common new construction photography jobs"
            columns={["Job", "What it is", "What the builder uses it for", "Shooting notes"]}
            rows={[
              [
                "Model home",
                "Fully furnished, professionally decorated sample of a floor plan",
                "Website, brochures, ads, social posts for the whole community",
                "Styled, detail-heavy, closest to design photography; often reused for years",
              ],
              [
                "Spec or quick move-in home",
                "A home built before a buyer signs, finished and ready to sell",
                "MLS listing, builder website, agent marketing",
                "Often empty; consider virtual staging; fast turnaround",
              ],
              [
                "Community and amenities",
                <>Entrance, streetscape, <BlogLink slug="photograph-pools-outdoor-amenities">pool</BlogLink>, clubhouse, trails, sales center</>,
                "Community page and ads",
                "Time with landscaping and light; drone views help show location",
              ],
              [
                "Construction progress",
                "Repeat visits from foundation to finish",
                "Updates for buyers, lenders and internal records",
                "Same positions each visit; usually drone work",
              ],
              [
                <BlogLink key="custom" slug="luxury-real-estate-photography">Completed custom home</BlogLink>,
                "A build finished for a specific owner",
                "Builder portfolio and award entries",
                <>Needs the owner&apos;s permission; <BlogLink slug="real-estate-photo-copyright">license terms</BlogLink> matter</>,
              ],
            ]}
          />
          <p>
            Progress work is mostly aerial; our guide to{" "}
            <BlogLink slug="construction-drone-photography">construction drone photography</BlogLink> covers it in
            detail. Model homes and custom builds overlap heavily with{" "}
            <BlogLink slug="interior-design-photography">interior design photography</BlogLink>, including how to
            license images to several parties.
          </p>
        </>
      ),
    },
    {
      id: "shot-list",
      title: "What should a model home shot list include?",
      tocLabel: "Model home shot list",
      body: () => (
        <>
          <p>
            Builders sell floor plans, so the photos have to show how the plan lives as well as how it looks. Start from
            your normal listing list (our{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            covers every room) and add these builder-specific frames.
          </p>
          <KeyTakeaways
            title="Builder additions to a standard shot list"
            items={[
              "Front elevation straight on and at a three-quarter angle, plus any alternate elevations of the same plan.",
              "Streetscape showing neighboring homes, sidewalks and the feel of the street.",
              "Great room views that show flow between kitchen, dining and living.",
              "Kitchen hero, island detail, cabinet and hardware details, appliance package.",
              "Primary suite, bath and closet, the features buyers compare between builders.",
              "Flex rooms shown as their intended use (office, playroom), as staged.",
              "Outdoor living: covered patio, yard depth, and any view lots.",
              "Energy or smart-home features the builder markets (panels, thermostats), if they ask.",
              "Community amenities and the sales center.",
              "One twilight exterior of the model if the budget allows.",
            ]}
          />
          <Callout tone="warning" title="Flag upgrades and options">
            <p>
              Model homes are usually loaded with options that don&apos;t come standard. Ask the builder which features
              are upgrades and whether they want those shots labeled in their marketing. You photograph what&apos;s
              there; the builder decides how to describe it. Keep a note of which frames show upgrades in your delivery
              message.
            </p>
          </Callout>
          <p>
            For dusk exteriors, see our guide to{" "}
            <BlogLink slug="twilight-real-estate-photography">twilight real estate photography</BlogLink>; for empty
            spec homes, compare shooting them bare with{" "}
            <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "site-safety",
      title: "What safety rules apply on an active construction site?",
      tocLabel: "Site safety",
      body: () => (
        <>
          <p>
            A finished spec home may sit next to lots that are still being framed. Treat the community as a
            construction site until the builder says otherwise.
          </p>
          <ul>
            <li>
              <strong>Wear what the builder requires.</strong> OSHA&apos;s construction standard says employees working
              where there is a possible danger of head injury from impact must be protected by protective helmets (
              <Ext href={OSHA_HEAD}>29 CFR 1926.100</Ext>). Builders commonly add vests and closed-toe boots for anyone
              on site. Keep a hard hat and vest in your car.
            </li>
            <li>
              <strong>Check in.</strong> Sign in at the sales office or with the superintendent, and confirm which
              homes and streets are open to you.
            </li>
            <li>
              <strong>Watch for equipment and open trenches</strong> when you back up for a wide exterior or walk a
              lot line.
            </li>
            <li>
              <strong>Keep people out of frame</strong> or get releases, and don&apos;t photograph neighboring homes
              that are already occupied in a way that identifies the owners.
            </li>
          </ul>
          <p>
            Safety rules depend on your situation and change; check OSHA and the builder&apos;s site policy. This is
            general information, not legal or safety advice.
          </p>
        </>
      ),
    },
    {
      id: "drone",
      title: "Do you need a Part 107 certificate to fly over a builder's community?",
      tocLabel: "Drone rules",
      body: () => (
        <>
          <p>
            Yes, for paid work. Under FAA Part 107, no one may fly a small drone as remote pilot in command unless they
            hold a remote pilot certificate with a small UAS rating, or fly under the direct supervision of someone who
            does (<Ext href={ECFR_107_12}>14 CFR 107.12</Ext>). Community aerials, lot maps and progress flights for a
            builder all count as commercial operations.
          </p>
          <p>
            New communities are often near highways and airports, so check the airspace before you quote. Our guides
            to <BlogLink slug="how-to-get-part-107-license">getting a Part 107 license</BlogLink> and{" "}
            <BlogLink slug="laanc-explained">LAANC authorization</BlogLink> cover the steps. Ask the builder about
            crews on site: people at work below you are a factor in where and how you fly.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How should you price new construction photography?",
      tocLabel: "Pricing builder work",
      body: () => (
        <>
          <p>
            Builders buy in volume and want a predictable number, so a published per-home package works better than a
            fresh quote each time. Structure it like this:
          </p>
          <ComparisonTable
            caption="A pricing structure for builder accounts (example structure, set your own numbers)"
            columns={["Item", "How to price it", "Why"]}
            rows={[
              ["Spec or quick move-in home", "Fixed package by square footage band", "Most common job; needs a fast, repeatable price"],
              ["Model home", "Higher package or half-day rate, with licensing terms", "More styling, more frames, longer use"],
              ["Community and amenities", "Day or half-day rate", "Several locations and timing for light"],
              [<BlogLink key="aer" slug="real-estate-drone-photography-pricing">Aerials</BlogLink>, "Add-on per home, or per visit for progress work", "Separate gear, airspace work and skills"],
              ["Twilight", "Add-on", "Ends your day; costs a time slot"],
              ["Travel", "Distance tiers or per mile beyond a free zone", "Communities are often on the edge of town"],
              ["Reshoots", "Free if your error; charged if the home wasn't ready", "Builders sometimes book before landscaping is done"],
            ]}
          />
          <p>
            Some photographers offer a volume rate in exchange for a minimum number of homes a quarter. If you do, put
            the minimum and the rate in writing. For the base numbers, start from our{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>, and
            use the <SiteLink href="/tools/photography-travel-fee-calculator">travel fee calculator</SiteLink> for
            communities outside your free zone.
          </p>
        </>
      ),
    },
    {
      id: "running-accounts",
      title: "How do you run a builder account without missing homes?",
      tocLabel: "Running builder accounts",
      body: (ctx) => (
        <>
          <p>
            One builder can mean several communities, several sales agents ordering, and dozens of lots a year. The
            work stays profitable only if it stays organized.
          </p>
          <Steps
            items={[
              {
                title: "Agree who orders",
                body: "Name the people allowed to book shoots (sales managers, marketing coordinator) and where invoices go.",
              },
              {
                title: "Set a ready-to-shoot checklist",
                body: "Cleaned, lights working, blinds even, landscaping and sod down, dumpsters and signs moved. If the home isn't ready, the reshoot fee applies.",
              },
              {
                title: "Name files by community, lot and plan",
                body: "For example Community_Lot-14_Plan-Aspen_Kitchen-01. Builders reuse plans across communities and need to find frames later.",
              },
              {
                title: "Keep a standing shot list per floor plan",
                body: "The same plan gets the same angles every time, which keeps the builder's website consistent and speeds you up.",
              },
              {
                title: "Assign by area if you have a team",
                body: "Send the photographer whose base is closest to the community, and share one calendar so nobody double-books a lot.",
              },
            ]}
          />
          <ProductCallout title="Assign builder shoots to the closest photographer and see the whole team on one calendar">
            <p>
              With ShootPortal&apos;s Instant Booking, each photographer has their own hours, base address, service
              radius and services. When &quot;Any photographer&quot; is chosen, each start time goes to the best fit by
              drive distance, workload and service. Shoots appear on one shared calendar, colored by photographer, and
              team pay can be set per shoot, per service, hourly or as a percentage. Note that there are no recurring
              bookings: each home is booked as its own shoot.{" "}
              {ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days.` : null}
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink>, or read how to{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">manage multiple photographers in one account</BlogLink>{" "}
            and <BlogLink slug="schedule-back-to-back-real-estate-shoots">schedule back-to-back shoots</BlogLink> when a
            builder releases several homes at once.
          </p>
        </>
      ),
    },
    {
      id: "winning-builders",
      title: "How do you get home builders as clients?",
      tocLabel: "Winning builder clients",
      body: () => (
        <>
          <p>
            Start local and small. Regional and custom builders usually hire photographers directly, while large
            national builders often have marketing departments with set vendors. Practical first steps:
          </p>
          <ul>
            <li>Visit model homes and introduce yourself to the on-site sales team; they know who handles marketing.</li>
            <li>Ask the listing agents you already shoot for which builders they list for.</li>
            <li>Shoot one spec home as a sample and show the builder their own home, edited to your standard.</li>
            <li>Pitch reliability: turnaround, a consistent look across every home, and organized files.</li>
          </ul>
          <p>
            For outreach scripts, see{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the difference between a model home and a spec home?",
      answerText:
        "A model home is a furnished, decorated sample of a floor plan that the builder uses to sell that plan, often for years. A spec home is built before a buyer signs a contract and is sold as finished inventory, often called a quick move-in home.",
      answer: (
        <p>
          A model home is a furnished, decorated sample of a floor plan that the builder uses to sell that plan, often
          for years. A spec home is built before a buyer signs a contract and is sold as finished inventory, often called
          a quick move-in home.
        </p>
      ),
    },
    {
      question: "How many new homes are for sale in the US?",
      answerText:
        "The Census Bureau estimated 470,000 new houses for sale at the end of October 2026, about 8.0 months of supply at the current sales rate, in its New Residential Sales release of Nov. 25, 2026.",
      answer: (
        <p>
          The Census Bureau estimated 470,000 new houses for sale at the end of October 2026, about 8.0 months of supply
          at the current sales rate, in its New Residential Sales release of Nov. 25, 2026.
        </p>
      ),
    },
    {
      question: "Do I need a hard hat to photograph a new construction home?",
      answerText:
        "Follow the builder's site rules. OSHA's construction standard requires protective helmets for employees where there is a possible danger of head injury, and many builders require hard hats, vests and boots for anyone on an active site. Carry them in your car.",
      answer: (
        <p>
          Follow the builder&apos;s site rules. OSHA&apos;s construction standard requires protective helmets for
          employees where there is a possible danger of head injury, and many builders require hard hats, vests and boots
          for anyone on an active site. Carry them in your car.
        </p>
      ),
    },
    {
      question: "Should spec homes be photographed empty or staged?",
      answerText:
        "Ask the builder. Empty homes show finishes honestly but can look small and cold. Virtual staging is a common middle ground, as long as the listing discloses it and the furniture is to scale.",
      answer: (
        <p>
          Ask the builder. Empty homes show finishes honestly but can look small and cold. Virtual staging is a common
          middle ground, as long as the listing discloses it and the furniture is to scale.
        </p>
      ),
    },
    {
      question: "How should I charge builders for repeat work?",
      answerText:
        "Use a fixed package per home by size, with add-ons for aerials and twilight, travel beyond a free zone, and a reshoot fee when a home isn't ready. If you offer a volume rate, tie it to a written minimum number of homes.",
      answer: (
        <p>
          Use a fixed package per home by size, with add-ons for aerials and twilight, travel beyond a free zone, and a
          reshoot fee when a home isn&apos;t ready. If you offer a volume rate, tie it to a written minimum number of
          homes.
        </p>
      ),
    },
  ],
  related: ["construction-drone-photography", "interior-design-photography", "real-estate-photography-pricing-guide"],
  cta: {
    title: "Book every builder home to the closest photographer, and deliver it in one branded portal.",
    body: "Instant Booking assigns shoots by drive distance, workload and services, team pay tracks what each shooter earned, and agents and builders get their galleries and invoices in one place.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
