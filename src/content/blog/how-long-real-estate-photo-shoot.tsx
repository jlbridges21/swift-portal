import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const PFRE = "https://photographyforrealestate.net/how-long-shoot-average-house/";
const VIRTUANCE =
  "https://support.virtuance.com/support/solutions/articles/26000018258-how-long-will-my-photoshoot-take-";
const MATTERPORT = "https://support.matterport.com/hc/en-us/articles/229136307-How-long-does-it-take-to-scan-a-property-";
const DJI_MINI4 = "https://www.dji.com/mini-4-pro/specs";

export const article: BlogArticle = {
  slug: "how-long-real-estate-photo-shoot",
  title: "How long does a real estate photo shoot take? Times by home size",
  seoTitle: "How long does a real estate photo shoot take? By home size",
  description:
    "A real estate photo shoot takes about 1.5 hours for an average 2,000 sq ft home, per PFRE. See times by home size, add-ons like drone and 3D, and buffers.",
  excerpt:
    "Plan on about 90 minutes of photos for an average 2,000 square foot home, less for a condo and two hours or more for a large one. Drone, twilight, 3D tours and floor plans each add time. Here are the numbers, where they come from, and how to set booking buffers.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-23",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how long does a real estate photo shoot take",
  secondaryKeywords: [
    "how long does real estate photography take",
    "real estate photo shoot length",
    "how long do real estate photographers take",
    "real estate photography time per house",
    "how long does a matterport scan take",
    "real estate drone shoot time",
  ],
  readingMinutes: 4,
  cover: {
    variant: "calendar",
    tint: "amber",
    label: "Quick Answer",
    alt: "Illustration of a calendar on an amber background",
  },
  quickAnswer: {
    heading: "How long does a real estate photo shoot take?",
    points: [
      <>
        <strong>About 90 minutes</strong> of photos for an average 2,000 sq ft home.
      </>,
      <>
        <strong>Small condos</strong> can take under an hour; large or luxury homes two hours or more.
      </>,
      <>
        <strong>Add-ons add time:</strong> drone, twilight, 3D tours and floor plans each add anywhere from about 30
        minutes to two hours.
      </>,
      <>
        <strong>A ready home is faster.</strong> Clutter, open blinds to fix and late owners stretch every shoot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How long does a real estate photo shoot take?</strong> For an average 2,000 square foot home, plan on
        about 1.5 hours of photography, according to{" "}
        <Ext href={PFRE}>Photography for Real Estate (PFRE)</Ext>. Small condos can be done in under an hour, and large
        homes or packages with drone, twilight or a 3D tour can run two to three hours.
      </p>
      <p>
        Below are times by home size, what each add-on costs you in minutes, and how to build buffers into your schedule
        so one slow shoot doesn&apos;t wreck the day.
      </p>
    </>
  ),
  sections: [
    {
      id: "by-size",
      title: "How long does a shoot take by home size?",
      tocLabel: "Times by home size",
      body: () => (
        <>
          <p>
            PFRE puts an average 2,000 sq ft home at about 1.5 hours, with at least 15 minutes for a walkthrough, about
            3 minutes per shot once lighting is set, and 5 to 15 minutes per bathroom or smaller room. Scaling that
            out gives these planning estimates for interior and exterior stills:
          </p>
          <ComparisonTable
            caption="Planning estimates for photos only, scaled from PFRE's 2,000 sq ft figure"
            columns={["Home", "Time on site"]}
            rows={[
              ["Condo or small home (under 1,200 sq ft)", "45 to 60 minutes"],
              ["Average home (1,500 to 2,500 sq ft)", "60 to 90 minutes"],
              ["Large home (2,500 to 4,000 sq ft)", "90 to 120 minutes"],
              [<><BlogLink slug="luxury-real-estate-photography">Luxury or estate</BlogLink> (4,000+ sq ft)</>, "2 to 3+ hours"],
            ]}
          />
          <p>
            For comparison, the national provider Virtuance books its{" "}
            <Ext href={VIRTUANCE}>10-image package at 20 minutes and its 25-image package at 40 minutes</Ext> on site.
            Fast, but that is a fixed shot count, not a full walk of the home. Photo counts drive time more than square
            footage does; see <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos a listing
            needs</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "add-ons",
      title: "How much time do drone, twilight and 3D tours add?",
      tocLabel: "Add-on times",
      body: () => (
        <>
          <ComparisonTable
            caption="Extra time on site by add-on (sourced)"
            columns={["Add-on", "Extra time", "Source"]}
            rows={[
              [
                "Drone photos",
                "One battery, about 30 minutes of flying",
                <Ext key="d" href={DJI_MINI4}>DJI Mini 4 Pro: 34 min max flight time</Ext>,
              ],
              [<><BlogLink slug="twilight-real-estate-photography">Twilight</BlogLink> (25 images)</>, "About 60 minutes", <Ext key="v" href={VIRTUANCE}>Virtuance</Ext>],
              [
                <><BlogLink slug="how-to-make-virtual-tour">3D tour</BlogLink>, 2,000 sq ft</>,
                "25 to 38 minutes of scanning (50 to 75 scans)",
                <Ext key="m" href={MATTERPORT}>Matterport</Ext>,
              ],
              [<BlogLink key="fp" slug="how-to-make-floor-plans-real-estate">Floor plan</BlogLink>, "60 to 120+ minutes, by square footage", <Ext key="f" href={VIRTUANCE}>Virtuance</Ext>],
            ]}
          />
          <p>
            Matterport&apos;s scan estimate excludes staging and prep, so real visits run longer. Twilight is the one
            add-on tied to the clock: you shoot it in a short window after sunset, often as a separate trip. Our{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives the
            window for any address and date.
          </p>
        </>
      ),
    },
    {
      id: "faster",
      title: "What makes a shoot take longer?",
      tocLabel: "What slows a shoot",
      body: () => (
        <>
          <p>
            The home not being ready. Dishes, toiletries, cars in the driveway, lights that don&apos;t work and owners
            still getting ready all add minutes you can&apos;t bill for. Send agents a prep list before every shoot; our{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">home prep checklist for real estate
            photos</BlogLink> is ready to copy. Vacant homes are faster than occupied ones, and a clear{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            keeps you from wandering.
          </p>
          <ProductCallout
            title="Book shoots with the right length and buffers built in"
            href="/signup"
            linkLabel="Set up your booking rules"
          >
            <p>
              In ShootPortal, each service carries its own duration, and a multi-service order adds them up (or uses the
              longest) with optional setup minutes and padding. Buffers before and after each shoot default to 15
              minutes, and drive time from the previous address plus a safety margin is checked before a time is offered.
              See <SiteLink href="/photography-booking-software">booking software for photographers</SiteLink>.
            </p>
          </ProductCallout>
          <p>
            For a full day of listings, <BlogLink slug="schedule-back-to-back-real-estate-shoots">scheduling
            back-to-back real estate shoots</BlogLink> walks through buffers and routing.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does the agent or seller need to be there for the whole shoot?",
      answerText:
        "No. Someone needs to let the photographer in and answer questions at the start, but most photographers prefer working in an empty home. Agree on access and lockbox details when you book.",
      answer: (
        <p>
          No. Someone needs to let the photographer in and answer questions at the start, but most photographers prefer
          working in an empty home. Agree on access and lockbox details when you book.
        </p>
      ),
    },
    {
      question: "How long does a real estate video shoot take?",
      answerText:
        "It depends on the shot list more than the house. Gimbal walkthroughs, an agent on camera and drone clips each add setup and takes, so book video as its own block rather than squeezing it into the photo time.",
      answer: (
        <p>
          It depends on the shot list more than the house. Gimbal walkthroughs, an agent on camera and drone clips each
          add setup and takes, so book video as its own block rather than squeezing it into the photo time. See our{" "}
          <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>.
        </p>
      ),
    },
    {
      question: "How long until the photos are delivered?",
      answerText:
        "Editing is separate from the shoot and usually takes longer than the shoot itself. Turnaround depends on the editor, the package and the add-ons, so agree on a delivery time with the agent when you book.",
      answer: (
        <p>
          Editing is separate from the shoot and usually takes longer than the shoot itself. Turnaround depends on the
          editor, the package and the add-ons, so agree on a delivery time with the agent when you book.
        </p>
      ),
    },
    {
      question: "How many shoots can one photographer do in a day?",
      answerText:
        "Do the math for your area. A 90-minute shoot plus 15-minute buffers on each side and 30 minutes of driving is two and a half hours per listing, or about three photo-only listings in an eight-hour day. Add drone, twilight or 3D and the number drops.",
      answer: (
        <p>
          Do the math for your area. A 90-minute shoot plus 15-minute buffers on each side and 30 minutes of driving is
          two and a half hours per listing, or about three photo-only listings in an eight-hour day. Add drone, twilight
          or 3D and the number drops.
        </p>
      ),
    },
  ],
  related: ["how-many-photos-for-real-estate-listing", "schedule-back-to-back-real-estate-shoots", "how-to-prepare-home-for-real-estate-photos"],
  cta: {
    title: "Schedule every shoot with the right length",
    body: "Service durations, buffers and real drive time checked before a time is offered, so your day holds together.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
