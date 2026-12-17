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
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const ECFR_107_31 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.31";
const FAA_OVER_PEOPLE = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const THUMBTACK_AERIAL = "https://www.thumbtack.com/p/aerial-photography-prices";
const DRONE_U = "https://www.thedroneu.com/?p=42749";

export const article: BlogArticle = {
  slug: "golf-course-drone-flyovers",
  title: "Golf course drone flyovers: how to pitch, shoot and price them",
  seoTitle: "Golf Course Drone Flyovers: How to Pitch, Shoot and Price",
  description:
    "Thumbtack puts a typical aerial job at $180 to $377, but a golf course flyover is 9 or 18 clips. Get the shot plan, a pricing worksheet and the FAA rules.",
  excerpt:
    "Golf courses use hole-by-hole aerial flyovers on their websites, in apps and on screens in the pro shop. This guide, from a pilot who has flown 18-hole flyovers for a course, covers how to pitch a course, plan and shoot each hole, stay clear of golfers under Part 107, price per hole, and turn the first job into repeat work.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-29",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "golf course drone flyover",
  secondaryKeywords: [
    "golf course flyover video",
    "golf hole flyover",
    "drone golf course video",
    "golf course aerial photography",
    "golf course drone photography pricing",
    "how to film a golf course with a drone",
    "golf flyover cost",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "emerald",
    label: "Case-study Guide",
    alt: "Illustration of a drone flying over open ground on an emerald background",
  },
  quickAnswer: {
    heading: "How do golf course drone flyovers work?",
    points: [
      <>
        <strong>A flyover is one clip per hole,</strong> usually from behind the tee to the green, showing the shape of
        the hole, the hazards and the landing areas.
      </>,
      <>
        <strong>Courses use them</strong> on their website, in booking and course apps, on clubhouse screens and on
        social media.
      </>,
      <>
        <strong>Pitch the person who owns marketing,</strong> usually the general manager or head professional, with one
        finished sample hole.
      </>,
      <>
        <strong>Fly when the hole is clear:</strong> Part 107 limits flight over people who aren&apos;t part of your
        operation, so work early, on closed days or behind groups.
      </>,
      <>
        <strong>Price per hole or per course,</strong> built from flying, editing and travel time, with stills, a course
        overview and a 360 tour as add-ons.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>golf course drone flyover</strong> is a short aerial video for each hole, flown from behind the tee to
        the green, that shows golfers the shape of the hole before they play it. Courses buy a full set (9 or 18 clips)
        for their website, apps and clubhouse screens, and often come back for updates, stills and tours.
      </p>
      <p>
        I&apos;ve done this work. My first real estate agent clients came from networking with golfers while I worked at
        a golf course, and that course hired me to fly flyovers of all 18 holes. Later they hired me again for more
        flyovers plus a 360 tour. This guide covers how to pitch a course, how to plan and fly each hole, the FAA rules
        that matter with golfers around, and how to price the job. It&apos;s one of the creative niches in the wider list
        of <BlogLink slug="drone-business-ideas">drone business ideas</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-courses-use",
      title: "What do golf courses use drone flyovers for?",
      tocLabel: "What courses use them for",
      body: () => (
        <>
          <p>
            Before you pitch, know where the footage will live. That decides the format, length and how many versions you
            deliver.
          </p>
          <ComparisonTable
            caption="Where golf courses use flyover footage"
            columns={["Use", "What they need", "Format tip"]}
            rows={[
              ["Website hole-by-hole pages", "One clip per hole, plus hole number, par and yardage on screen", "Horizontal, one file per hole"],
              ["Course or tee-time apps", "Short clips a golfer can watch on the tee", "Small files that stream quickly"],
              ["Clubhouse and pro shop screens", "A loop of all holes or the signature holes", "One long cut with no audio needed"],
              ["Social media", "The best moments: sunrise, signature hole, water", "Vertical cut-downs of the best moments"],
              ["Membership, events and weddings", "A course overview and the clubhouse", "Stills and a short overview"],
            ]}
          />
          <p>
            Ask for the course&apos;s yardage book or scorecard. You&apos;ll need par and yardage for each hole for the
            graphics, and it tells you where the doglegs and hazards are before you walk the course.
          </p>
        </>
      ),
    },
    {
      id: "how-to-pitch",
      title: "How do you pitch a golf course on drone flyovers?",
      tocLabel: "How to pitch",
      body: () => (
        <>
          <p>
            Courses are small businesses with one or two decision makers. Getting in front of the right person matters
            more than a polished deck.
          </p>
          <Steps
            items={[
              {
                title: "Find out who owns marketing",
                body: "At a public or semi-private course it's usually the general manager or head professional. At a resort, the marketing manager. Ask the pro shop staff; they'll tell you.",
              },
              {
                title: "Check what they have now",
                body: "Look at their website. No flyovers, old footage, or a hole-by-hole page with only a diagram are all openings.",
              },
              {
                title: "Bring one finished sample",
                body: "Fly one hole you have permission to fly (or a hole at another course you've shot) and show it on your phone with the hole number and yardage on screen.",
              },
              {
                title: "Offer the full set with clear scope",
                body: "Number of holes, clip length, graphics, stills, delivery format, and when you'll fly so play isn't disrupted.",
              },
              {
                title: "Put it in writing",
                body: "Send a quote with a valid-until date and ask for written permission to fly the property, including any areas to avoid.",
              },
            ]}
          />
          <p>
            Courses are also a network. Golfers include agents, builders and business owners, and that&apos;s where my
            first real estate clients came from. More ways to find work are in{" "}
            <BlogLink slug="how-to-get-drone-photography-clients">how to get drone photography clients</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "how-to-shoot",
      title: "How do you shoot a golf course flyover, hole by hole?",
      tocLabel: "How to shoot each hole",
      body: () => (
        <>
          <p>
            Every hole follows the same basic move so the set feels like one product. Plan it on the scorecard first,
            then walk each hole if you can.
          </p>
          <ul>
            <li>
              <strong>Start behind the tee box,</strong> low enough to show the tee markers and the golfer&apos;s view down
              the fairway.
            </li>
            <li>
              <strong>Rise and push forward</strong> along the line of play, following the fairway through doglegs rather
              than flying a straight line over trees.
            </li>
            <li>
              <strong>Show the hazards:</strong> bunkers, water and out-of-bounds should be visible long enough to register.
            </li>
            <li>
              <strong>Finish over the green,</strong> often with a slow tilt down or a short orbit to show the green&apos;s
              shape and pin position.
            </li>
            <li>
              <strong>Keep speed, height and direction consistent</strong> across all holes, and shoot in the same light.
              Early morning gives long shadows that show the contours of the ground.
            </li>
          </ul>
          <p>
            Fly two or three takes per hole and pick the smoothest. Shoot stills of each green and signature view while
            you&apos;re up; they cost you little extra time and sell well. For ideas on the camera moves, see{" "}
            <BlogLink slug="cinematic-drone-shots">cinematic drone shots</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "faa-rules",
      title: "What FAA rules apply when you fly over a golf course?",
      tocLabel: "FAA rules",
      body: () => (
        <>
          <p>
            Flyovers for a course are commercial work, so you need a <BlogLink slug="how-to-get-part-107-license">Remote Pilot Certificate</BlogLink> under{" "}
            <SiteLink href="/glossary#part-107">Part 107</SiteLink>; the FAA&apos;s{" "}
            <Ext href={FAA_PILOT}>become a drone pilot page</Ext> lists the steps. On a golf course, three rules matter
            most:
          </p>
          <ul>
            <li>
              <strong>Golfers are not participants.</strong> Under <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>, you may fly
              over a person only if they&apos;re directly participating in the operation, under a covered structure or in a
              stationary vehicle, or if the flight meets one of the FAA&apos;s{" "}
              <Ext href={FAA_OVER_PEOPLE}>operations over people</Ext> categories. A group playing the next hole
              isn&apos;t part of your crew. Fly holes with no one on them, before the first tee time, on a closed day, or
              several holes behind the last group. See{" "}
              <BlogLink slug="drone-operations-over-people">drone operations over people</BlogLink> for the categories.
            </li>
            <li>
              <strong>Keep the drone in sight.</strong> <Ext href={ECFR_107_31}>14 CFR 107.31</Ext> requires visual line of
              sight for the whole flight. Long par 5s and holes behind tree lines mean moving your launch point or using a
              visual observer.
            </li>
            <li>
              <strong>Check the airspace.</strong> Many courses sit near airports. If the course is in <BlogLink slug="drone-airspace-classes">controlled airspace</BlogLink>,
              you need authorization, usually through <BlogLink slug="laanc-explained">LAANC</BlogLink>.
            </li>
          </ul>
          <Callout tone="warning" title="Trees, water and return to home">
            <p>
              Golf courses mix tall trees and open water, which is a bad combination when something goes wrong. I once <BlogLink slug="drone-crash-flyaway-what-to-do">lost
              a drone</BlogLink> when return to home climbed into a tree canopy after an antenna fault. Set the return-to-home
              altitude above the tallest trees on each hole, and don&apos;t fly long legs over water with a low battery.
              Rules change, so check the FAA pages linked here before you fly. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for golf course drone flyovers?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            No published survey covers golf flyover rates. The closest public numbers are <BlogLink slug="how-much-does-drone-photography-cost">general aerial rates</BlogLink>.
            Thumbtack&apos;s <Ext href={THUMBTACK_AERIAL}>aerial photography cost guide</Ext> (updated October 28, 2026)
            puts a typical job at about $180 to $377 nationally, based on what its customers report paying, and that
            reflects short, simple jobs. Drone U&apos;s <Ext href={DRONE_U}>pricing guide</Ext> (May 30, 2026) lists
            aerial photography at $150 to $400 an hour as illustrative operator rates. A full course is many times the
            work of a single job, so build the price from your own time.
          </p>
          <ComparisonTable
            caption="Per-course pricing worksheet (fill in your own numbers)"
            columns={["Line", "What it covers", "How to price it"]}
            rows={[
              ["Planning and site walk", "Scorecard review, walking holes, permission, airspace", "Your hours times your hourly rate"],
              ["Flying", "Two or three takes per hole, battery swaps, moving between holes", "Hours on site times your rate"],
              ["Editing per hole", "Picking takes, color, stabilizing, hole graphics", "Minutes per hole times holes"],
              ["Course overview edit", "One combined video for the website or screens", "Flat line item"],
              ["Stills", "Greens, signature views, clubhouse", "Per image or a set price"],
              ["Travel", "Drive time to the course, return trips if weather cancels", "Per mile or by distance tier"],
              ["Add-ons", "Vertical social cuts, 360 tour, seasonal updates", "Separate line items"],
            ]}
          />
          <p>
            Quote the full course as a package price and show a per-hole price for partial sets or later updates. Price
            a <BlogLink slug="how-to-make-virtual-tour">360 tour</BlogLink> separately, since it&apos;s a different capture and a different deliverable. To turn your hours into
            a number, use the{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>,
            and see <BlogLink slug="drone-videography-pricing">drone videography pricing</BlogLink> for how other aerial
            video is priced.
          </p>
        </>
      ),
    },
    {
      id: "deliver-and-repeat",
      title: "How do you deliver flyovers and win repeat work?",
      tocLabel: "Delivery and repeat work",
      body: () => (
        <>
          <p>
            Deliver each hole as its own file, named by hole number, plus the overview and stills. Ask how the course&apos;s
            website or app provider wants video: some want files, others want a link they can embed.
          </p>
          <p>
            Repeat work comes from what changes on a course: renovated holes, new bunkers, a new clubhouse, seasons, and
            events. Courses that like the first set have a reason to call again. Mine did, for more flyovers and a 360 tour.
            Offer a seasonal refresh in your first quote so the course already knows the price.
          </p>
          <ProductCallout title="Quote the full course, then deliver 18 holes the course can embed" href="/how-it-works">
            <p>
              In ShootPortal, send an estimate with a line per deliverable and a valid-until date; the course approves it
              online, and you can take a deposit on approval. Deliver every clip and still to a branded client portal, turn
              on a public video page or the embeddable player so the course can put each hole on its own website, and add
              a Kuula, Matterport or CloudPano tour link next to the video. ShootPortal doesn&apos;t create the 360 tour
              itself; it hosts the link. More on handoff is on the{" "}
              <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> page.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>One clip per hole, tee to green, with consistent speed, height and light.</>,
              <>Pitch the GM or head professional with one finished sample hole.</>,
              <>Golfers aren&apos;t participants: fly empty holes, early or on closed days.</>,
              <>Price the course from your time, with stills, overview and 360 tour as separate lines.</>,
              <>Offer seasonal updates in the first quote so repeat work is easy to say yes to.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How long should a golf hole flyover be?",
      answerText:
        "Long enough to show the tee, the landing area, the hazards and the green without rushing, and no longer. There is no standard length, so ask how the clips will be used: app and screen clips often need to be shorter than website clips.",
      answer: (
        <p>
          Long enough to show the tee, the landing area, the hazards and the green without rushing, and no longer. There
          is no standard length, so ask how the clips will be used: app and screen clips often need to be shorter than
          website clips.
        </p>
      ),
    },
    {
      question: "Can I fly a drone over golfers?",
      answerText:
        "Not unless they are directly participating in your operation, under a covered structure or in a stationary vehicle, or your flight meets one of the FAA's operations over people categories (14 CFR 107.39). Fly holes with no one on them.",
      answer: (
        <p>
          Not unless they are directly participating in your operation, under a covered structure or in a stationary
          vehicle, or your flight meets one of the FAA&apos;s operations over people categories (
          <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>). Fly holes with no one on them.
        </p>
      ),
    },
    {
      question: "Do I need the golf course's permission to fly?",
      answerText:
        "Get written permission from the course to take off, land and fly over its property, including any areas to avoid. The FAA regulates the airspace, but landowner permission and the course's own rules are separate.",
      answer: (
        <p>
          Get written permission from the course to take off, land and fly over its property, including any areas to
          avoid. The FAA regulates the airspace, but landowner permission and the course&apos;s own rules are separate.
        </p>
      ),
    },
    {
      question: "What time of day is best for golf course flyovers?",
      answerText:
        "Early morning usually works best: the course is empty before the first tee time, and low sun shows the contours of fairways and greens. Late afternoon light works too, if the last groups are well clear.",
      answer: (
        <p>
          Early morning usually works best: the course is empty before the first tee time, and low sun shows the contours
          of fairways and greens. Late afternoon light works too, if the last groups are well clear.
        </p>
      ),
    },
    {
      question: "Should I charge per hole or per course?",
      answerText:
        "Quote the full course as a package, and show a per-hole price for partial sets, renovated holes and later updates. Keep stills, the overview video and any 360 tour as separate lines.",
      answer: (
        <p>
          Quote the full course as a package, and show a per-hole price for partial sets, renovated holes and later updates.
          Keep stills, the overview video and any 360 tour as separate lines.
        </p>
      ),
    },
  ],
  related: ["drone-business-ideas", "how-to-get-drone-photography-clients", "drone-videography-pricing"],
  cta: {
    title: "Quote the course, deliver all 18 holes, get paid in one place.",
    body: "Send an estimate the course approves online, deliver clips to a branded portal with embeddable video pages, and keep the next season's update one click away.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
