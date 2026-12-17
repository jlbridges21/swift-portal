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

const ECFR_107_31 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.31";
const ECFR_107_33 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.33";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const FAA_107_FACTS = "https://www.faa.gov/newsroom/small-unmanned-aircraft-systems-uas-regulations-part-107";
const FAA_INDOORS =
  "https://www.faa.gov/faq/do-faa-rules-and-regulations-apply-commercial-uas-or-drone-operations-conducted-indoors-only";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const DJI_AVATA2_SPECS = "https://www.dji.com/avata-2/specs";
const DJI_AVATA2_LAUNCH = "https://dji.com/newsroom/news/dji-launch-avata-2-en";

export const article: BlogArticle = {
  slug: "fpv-real-estate-video",
  title: "FPV real estate video: pricing, gear and FAA rules",
  seoTitle: "FPV real estate video: pricing, gear and FAA rules",
  description:
    "FPV real estate video flown outdoors under Part 107 needs a visual observer, because goggles block your own line of sight. See the gear, rules and pricing.",
  excerpt:
    "What an FPV real estate fly-through is, the cinewhoop and goggles it takes, the FAA rules that apply indoors and out (including the visual observer rule for goggles), how to plan the one-take route, how to price it as an add-on, and how to deliver a 4K file agents can actually play.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-30",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "fpv real estate video",
  secondaryKeywords: [
    "fpv drone real estate",
    "fpv real estate tour",
    "fpv fly through house",
    "cinewhoop real estate",
    "fpv drone visual observer",
    "fpv real estate video price",
    "indoor drone real estate video",
  ],
  readingMinutes: 9,
  cover: {
    variant: "media",
    tint: "amber",
    label: "FPV Guide",
    alt: "Illustration of video frames and a play button on an amber background",
  },
  quickAnswer: {
    heading: "FPV real estate video in brief",
    points: [
      <>
        <strong>What it is:</strong> one continuous fly-through of a property, flown with goggles on a small ducted drone
        (a cinewhoop) that can pass through doorways.
      </>,
      <>
        <strong>Rules outdoors:</strong> goggles mean you can&apos;t see the drone yourself, so Part 107 requires a visual
        observer who keeps it in unaided sight (14 CFR 107.31 and 107.33).
      </>,
      <>
        <strong>Rules indoors:</strong> the FAA says Part 107 doesn&apos;t apply to flights conducted indoors only. The
        moment you fly out a door, it does.
      </>,
      <>
        <strong>Pricing:</strong> charge it as a premium add-on built from rehearsal time, the observer, editing and crash
        risk, not as a regular drone clip.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>An FPV real estate video</strong> is a single unbroken fly-through of a home, flown by a pilot wearing
        goggles on a small, guarded drone that glides through the front door, room to room and out over the pool. Outdoors
        it&apos;s a normal Part 107 flight with one extra requirement: because the goggles block your own view of the drone,
        you need a visual observer who keeps it in sight.
      </p>
      <p>
        Done well, it&apos;s the most watchable listing video an agent can post, and it sells as a premium add-on. Done
        badly, it&apos;s a dizzying blur, a scuffed wall or an illegal flight. This guide covers the gear, the FAA rules
        inside and outside the house, how to plan the route, how to price it, and how to deliver a 4K file the agent can
        actually use.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          The rules here come from the eCFR and FAA.gov as of December 2026. Check the official pages linked in each section
          before you fly, and check your insurance policy covers FPV and indoor flights. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-fpv",
      title: "What is an FPV real estate video, and when does it fit?",
      tocLabel: "What it is",
      body: () => (
        <>
          <p>
            FPV stands for first-person view: the pilot sees a live feed from the drone&apos;s camera in goggles and flies
            it like they&apos;re sitting in it. For real estate, that means one continuous take that starts outside, enters
            the house and moves through the layout the way a buyer would walk it. It answers the question a photo set
            can&apos;t: how the rooms connect.
          </p>
          <p>It earns its price on some listings more than others:</p>
          <ul>
            <li>
              <strong>Good fits:</strong> open floor plans, homes with a view or a pool to fly out to, luxury listings,
              rentals and venues that sell an experience.
            </li>
            <li>
              <strong>Poor fits:</strong> small, cluttered or narrow homes where the drone can&apos;t move smoothly, and
              occupied homes where the owners can&apos;t clear out for the flight.
            </li>
          </ul>
          <p>
            It doesn&apos;t replace a standard listing video; it&apos;s usually offered alongside one. For the regular
            version, the <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink> covers the
            shots agents expect.
          </p>
        </>
      ),
    },
    {
      id: "gear",
      title: "What gear do you need for FPV real estate video?",
      tocLabel: "Gear",
      body: () => (
        <>
          <p>
            Indoor real estate work calls for a cinewhoop: a small drone with ducts or guards around the propellers so a
            light touch on a door frame doesn&apos;t become a crash. The DJI Avata 2 is a ready-to-fly example;
            DJI says its integrated propeller guard lets it fly in low-altitude, indoor and wooded areas. Its key specs, from{" "}
            <Ext href={DJI_AVATA2_SPECS}>DJI&apos;s spec page</Ext>:
          </p>
          <ComparisonTable
            caption="DJI Avata 2 specs that matter for real estate fly-throughs"
            columns={["Spec", "DJI Avata 2", "Why it matters"]}
            rows={[
              ["Takeoff weight", "About 377 g", "Over 0.55 lb, so it isn't Category 1 for flying over people"],
              ["Sensor", "1/1.3-inch, 12 MP", "Interiors are dark; a bigger sensor means less noise"],
              ["Video", "4K 16:9 up to 100 fps; 4K 4:3 up to 60 fps", "Extra resolution and frames leave room to stabilize and slow down"],
              ["Max bitrate", "130 Mbps", "About 975 MB per minute of footage"],
              ["Color", "Standard and D-Log M", "Log gives more room to match bright windows and dim rooms"],
              ["Lens", "155° field of view", "Wide enough to fill a room at close range"],
              ["Flight time", "About 23 minutes (DJI wind-tunnel test)", "Expect fewer usable minutes indoors with rehearsals"],
            ]}
            note={
              <>
                Source: <Ext href={DJI_AVATA2_SPECS}>DJI Avata 2 specs</Ext> and{" "}
                <Ext href={DJI_AVATA2_LAUNCH}>DJI&apos;s launch announcement</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>Around the drone, you&apos;ll want:</p>
          <ul>
            <li>
              <strong>Goggles and a controller.</strong> DJI pairs the Avata 2 with Goggles 3 and the RC Motion 3 or an FPV
              remote controller. Goggles 3 adds a picture-in-picture view of your surroundings, which helps but isn&apos;t a
              substitute for an observer (more on that below).
            </li>
            <li>
              <strong>Several batteries.</strong> A fly-through usually takes rehearsal passes and several full takes.
            </li>
            <li>
              <strong>ND filters</strong> for the exterior part of the flight, so motion blur looks natural; see the{" "}
              <BlogLink slug="best-nd-filters-drone">guide to drone ND filters</BlogLink>.
            </li>
            <li>
              <strong>A plan for the DJI situation.</strong> New DJI models can&apos;t get FCC authorization in the US, while
              models authorized earlier can still be sold. The{" "}
              <BlogLink slug="dji-drone-ban-explained">DJI drone ban explainer</BlogLink> tracks what that means for
              buying now.
            </li>
          </ul>
          <p>
            Custom-built cinewhoops carrying an action camera are the other route. They can fly more precisely in skilled
            hands, but they take more building and tuning, and specs vary by build.
          </p>
        </>
      ),
    },
    {
      id: "faa-rules",
      title: "What FAA rules apply to FPV real estate video?",
      tocLabel: "FAA rules",
      body: () => (
        <>
          <h3>Outdoors: you need a visual observer</h3>
          <p>
            Under <Ext href={ECFR_107_31}>14 CFR 107.31</Ext>, the remote pilot in command, the person on the controls and
            any visual observer must be able to see the drone with vision unaided by anything other than corrective lenses,
            throughout the flight. The rule is met when either the pilot (and the person flying) or a visual observer can
            see it. Wearing goggles, you can&apos;t. The FAA&apos;s{" "}
            <Ext href={FAA_107_FACTS}>Part 107 summary</Ext> says it directly: if you use first-person view or similar
            technology, a visual observer must always keep your drone within unaided sight.
          </p>
          <p>
            <Ext href={ECFR_107_33}>14 CFR 107.33</Ext> then sets the observer&apos;s job. You and the observer must keep
            effective communication at all times, you must make sure they can see the drone the way 107.31 requires, and
            together you scan for collision hazards and keep track of where the drone is by direct sight. In practice:
          </p>
          <ul>
            <li>Brief the observer on the route, the call-outs and when to call &quot;stop&quot;.</li>
            <li>Keep them where they can see the whole outdoor section; move them if the route goes around the house.</li>
            <li>
              Don&apos;t count on a camera feed, even a picture-in-picture one like Goggles 3&apos;s, as seeing the drone.
              The rule says unaided vision.
            </li>
          </ul>
          <h3>Indoors: Part 107 doesn&apos;t apply</h3>
          <p>
            The FAA&apos;s own <Ext href={FAA_INDOORS}>FAQ</Ext> answers this: Part 107 would not apply to operations
            conducted indoors, because FAA rules apply to operations outdoors in the National Airspace System. That covers
            the part of the flight inside the house. It doesn&apos;t cover the exterior opener or the exit over the pool, and
            it doesn&apos;t remove your duty to the homeowner or your insurer. Treat the whole flight to Part 107 standard,
            observer included, and you won&apos;t have to work out where the line is.
          </p>
          <h3>People in and around the house</h3>
          <p>
            Flying over people is limited by <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> outdoors. People directly
            participating in the flight (you and your observer) are fine; the agent, sellers and neighbors aren&apos;t. At
            about 377 g, the Avata 2 is over the 0.55-lb limit for{" "}
            <Ext href={FAA_OOP}>Category 1 operations over people</Ext>, so plan the outdoor route around people. The guide
            to <BlogLink slug="drone-operations-over-people">drone operations over people</BlogLink> explains the four
            categories. Indoors, clear the house of everyone who isn&apos;t part of the shoot anyway; a guarded drone can
            still hurt someone.
          </p>
          <p>
            Everything else in Part 107 still applies outdoors: airspace authorization near airports (see{" "}
            <BlogLink slug="laanc-explained">LAANC explained</BlogLink>), registration and Remote ID, and daylight or
            properly lit night operations. And, as the FAA&apos;s summary puts it, you can&apos;t be pilot or observer for more than one drone
            operation at a time.
          </p>
        </>
      ),
    },
    {
      id: "plan-shoot",
      title: "How do you plan and fly an FPV real estate fly-through?",
      tocLabel: "Plan and fly",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Walk the route with the agent",
                body: (
                  <>
                    Agree on the start, the rooms to include and the finish. A typical path: exterior approach, front door,
                    living areas, kitchen, primary suite, then out to the yard, pool or view.
                  </>
                ),
              },
              {
                title: "Prep the house",
                body: (
                  <>
                    Open and prop every door on the route, turn off ceiling fans, put pets away, and clear anything light that
                    prop wash can knock over. Have the sellers and agent wait outside the flight area.
                  </>
                ),
              },
              {
                title: "Brief your observer",
                body: (
                  <>
                    Walk them through the outdoor sections and the call-outs. Agree on one word that means land now.
                  </>
                ),
              },
              {
                title: "Rehearse slowly",
                body: (
                  <>
                    Fly the route at low speed first to find tight spots and lighting changes. Lock exposure for the interior
                    and plan where the brightness jumps at doors.
                  </>
                ),
              },
              {
                title: "Shoot several full takes",
                body: (
                  <>
                    Record in 4K so you can stabilize and crop. Keep the best take whole; a cut breaks the effect.
                  </>
                ),
              },
            ]}
          />
          <p>
            For general drone safety habits, including what return-to-home will and won&apos;t do near trees and rooflines,
            see the <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How much should you charge for FPV real estate video?",
      tocLabel: "Pricing",
      body: () => (
        <>
          <p>
            Published FPV rates are rare and vary widely by market, so build your price from what the job costs you rather
            than copying a number. An FPV fly-through costs more to produce than a standard drone clip in four ways:
          </p>
          <ComparisonTable
            caption="What to count when pricing an FPV real estate video"
            columns={["Cost", "What to count", "How to price it"]}
            rows={[
              ["Time on site", "House prep, rehearsal passes and several full takes", "Your hourly rate times the real hours, not the flight minutes"],
              ["Visual observer", "A second person for every outdoor section", "Their pay, or your partner's time, as its own line"],
              ["Editing", "Stabilizing, color matching interior and exterior, music", "Your editing hourly rate times the hours"],
              ["Risk and wear", "Props, guards, a damaged drone, insurance that covers FPV", "A per-job amount set aside for repairs and cover"],
            ]}
          />
          <p>
            Work out your hourly rate first with the{" "}
            <SiteLink href="/tools/photographer-hourly-rate-calculator">photographer hourly rate calculator</SiteLink>, then
            add the lines above. The guides to{" "}
            <BlogLink slug="drone-videography-pricing">drone videography pricing</BlogLink> and{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            show where standard video rates sit, which is the floor for an FPV add-on.
          </p>
          <p>
            Sell it as a separate service rather than burying it in a package, so agents see it as the premium option and you
            can decline homes that won&apos;t fly well.
          </p>
        </>
      ),
    },
    {
      id: "delivery",
      title: "How do you deliver an FPV real estate video to the agent?",
      tocLabel: "Delivery",
      body: (ctx) => (
        <>
          <p>
            At 130 Mbps, a two-minute 4K original is close to 2 GB before you edit. Your export will be smaller, but it&apos;s
            still too big for email, and agents need it in more than one place: the listing, social media and their own
            website. The <BlogLink slug="how-to-deliver-4k-video-to-clients">guide to delivering 4K video to clients</BlogLink>{" "}
            covers export settings; here&apos;s the handoff side.
          </p>
          <ProductCallout title="Deliver the fly-through in 4K, reviewed and paid on one link" href="/how-it-works">
            <p>
              In ShootPortal, upload the edit (MP4, MOV or M4V, up to 5 GB, with resumable uploads) to the agent&apos;s
              project. The agent watches a fast 1080p stream with a Watch in 4K switch to your original file, and can leave
              time-stamped comments if they want a change. Downloads can unlock when the invoice is paid, and you can turn on a
              public watch page or embed code for their website, or add the video to a property website for the listing.
              {ctx.trialDays > 0 ? <> Try it on your next listing with the {ctx.trialDays}-day free trial.</> : null}
            </p>
          </ProductCallout>
          <p>
            See the <SiteLink href="/video-review-approval-software">video review and approval</SiteLink> page for the review
            flow, and <BlogLink slug="property-website-for-every-listing">property websites for every listing</BlogLink> for
            the listing site the video can sit on.
          </p>
          <KeyTakeaways
            items={[
              <>Outdoors, FPV goggles mean a visual observer is required (107.31, 107.33).</>,
              <>Indoor-only flight isn&apos;t covered by Part 107, but the exterior parts are.</>,
              <>At about 377 g, the Avata 2 isn&apos;t Category 1; plan the outdoor route around people.</>,
              <>Price from rehearsal time, the observer, editing and risk, as a separate add-on.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is FPV legal for real estate video?",
      answerText:
        "Yes, under Part 107, if you hold a remote pilot certificate and use a visual observer who keeps the drone within unaided sight whenever it's outdoors (14 CFR 107.31 and 107.33). All other Part 107 rules also apply outdoors.",
      answer: (
        <p>
          Yes, under Part 107, if you hold a remote pilot certificate and use a visual observer who keeps the drone within
          unaided sight whenever it&apos;s outdoors (<Ext href={ECFR_107_31}>14 CFR 107.31</Ext> and{" "}
          <Ext href={ECFR_107_33}>107.33</Ext>). All other Part 107 rules also apply outdoors.
        </p>
      ),
    },
    {
      question: "Do I need a visual observer for an indoor-only FPV flight?",
      answerText:
        "Not under Part 107: the FAA says its rules apply to outdoor operations in the National Airspace System, not operations conducted indoors only. A spotter is still a good idea for safety, and your insurer may require one.",
      answer: (
        <p>
          Not under Part 107: the FAA says its rules apply to outdoor operations in the National Airspace System, not
          operations conducted <Ext href={FAA_INDOORS}>indoors only</Ext>. A spotter is still a good idea for safety, and
          your insurer may require one.
        </p>
      ),
    },
    {
      question: "Does DJI Goggles 3's Real View picture-in-picture count as line of sight?",
      answerText:
        "No. Part 107 requires the drone to be seen with unaided vision, other than corrective lenses. A camera view of your surroundings inside goggles doesn't meet that, so you still need a visual observer outdoors.",
      answer: (
        <p>
          No. Part 107 requires the drone to be seen with unaided vision, other than corrective lenses (
          <Ext href={ECFR_107_31}>107.31</Ext>). A camera view of your surroundings inside goggles doesn&apos;t meet that,
          so you still need a visual observer outdoors.
        </p>
      ),
    },
    {
      question: "Can the agent or homeowner stay in the house during the flight?",
      answerText:
        "It's safer to have them wait outside the flight area. Outdoors, Part 107 limits flying over people who aren't directly participating, and a drone over 0.55 lb such as the Avata 2 isn't eligible for Category 1. Indoors, a guarded drone can still injure someone.",
      answer: (
        <p>
          It&apos;s safer to have them wait outside the flight area. Outdoors, Part 107 limits flying over people who
          aren&apos;t directly participating, and a drone over 0.55 lb such as the Avata 2 isn&apos;t eligible for{" "}
          <Ext href={FAA_OOP}>Category 1</Ext>. Indoors, a guarded drone can still injure someone.
        </p>
      ),
    },
    {
      question: "What's the best drone for FPV real estate video?",
      answerText:
        "A cinewhoop with propeller guards. The DJI Avata 2 is a ready-to-fly option, with 4K video up to 100 fps, a 1/1.3-inch sensor and D-Log M per DJI's specs. Custom cinewhoops are the alternative for experienced builders.",
      answer: (
        <p>
          A cinewhoop with propeller guards. The DJI Avata 2 is a ready-to-fly option, with 4K video up to 100 fps,
          a 1/1.3-inch sensor and D-Log M per <Ext href={DJI_AVATA2_SPECS}>DJI&apos;s specs</Ext>. Custom cinewhoops are
          the alternative for experienced builders.
        </p>
      ),
    },
  ],
  related: ["drone-operations-over-people", "drone-videography-pricing", "how-to-deliver-4k-video-to-clients"],
  cta: {
    title: "Sell the fly-through as its own add-on.",
    body: "List FPV as a separate service with its own price, let agents request it with an instant estimate, and deliver the 4K edit in a portal where downloads unlock when they pay.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
