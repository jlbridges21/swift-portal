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

const MINI4_MANUAL =
  "https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/mini-4-pro/UM/DJI_Mini_4_Pro_User_Manual_en.pdf";
const AIR3S_MANUAL = "https://dl.djicdn.com/downloads/DJI_Air_3S/UM/20260423/DJI_Air_3S_um_en1.pdf";
const MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const ECFR_107_29 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.29";
const ECFR_107_31 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.31";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";

export const article: BlogArticle = {
  slug: "drone-hyperlapse",
  title: "Drone hyperlapse: settings, flight math and real estate uses",
  seoTitle: "Drone Hyperlapse: Settings, Flight Math and Real Estate Uses",
  description:
    "A DJI drone hyperlapse needs 25 photos per second of video, so a 10-second clip at a 2-second interval takes over 8 minutes. Get the settings and shot ideas.",
  excerpt:
    "How to shoot a drone hyperlapse that's worth putting in a listing video: what each DJI Hyperlapse mode does, the interval and shutter settings DJI recommends, a table that turns clip length into flight time and battery use, real estate uses from sunsets to construction progress, the Part 107 rules that apply, and how to turn the result into a vertical reel.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-02",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone hyperlapse",
  secondaryKeywords: [
    "dji hyperlapse settings",
    "how to do a drone hyperlapse",
    "hyperlapse drone real estate",
    "drone timelapse",
    "dji hyperlapse modes",
    "hyperlapse interval settings",
    "mini 4 pro hyperlapse",
  ],
  readingMinutes: 8,
  cover: {
    variant: "timeline",
    tint: "amber",
    label: "How-To",
    alt: "Illustration of a timeline with evenly spaced markers on an amber background",
  },
  quickAnswer: {
    heading: "How do you shoot a drone hyperlapse?",
    points: [
      <>
        <strong>Pick a mode:</strong> on DJI drones, Free, Circle, Course Lock or Waypoints.
      </>,
      <>
        <strong>Interval 2 to 5 seconds,</strong> at least 2 seconds longer than the shutter speed, per DJI.
      </>,
      <>
        <strong>Plan the math:</strong> 25 photos make one second of video, so a 10-second clip is 250 photos.
      </>,
      <>
        <strong>Fly high and slow:</strong> DJI recommends above 50 m (about 164 ft) with a static subject over 15 m away.
      </>,
      <>
        <strong>Use it for motion that sells:</strong> sunsets, clouds, traffic and progress, as a short hook or transition.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>drone hyperlapse</strong> is a time-lapse shot while the drone moves: it takes a photo every few seconds
        along a path and stitches them into a short, fast video. On DJI drones you pick a Hyperlapse mode, set an interval of
        a few seconds and a clip length, and the drone flies, shoots and builds the video for you.
      </p>
      <p>
        For real estate, a hyperlapse is a 3 to 6 second moment, not a whole video: the sun dropping behind a waterfront
        home, clouds rolling over acreage, or traffic on the road that makes a commercial lot valuable. This guide covers
        the DJI modes, the settings DJI recommends, the flight-time math that decides whether a clip fits on one battery, and
        where a hyperlapse earns its place in a listing video or reel. If you&apos;re setting up your camera for the rest of
        the shoot, read the <BlogLink slug="dji-video-settings">DJI camera settings for video</BlogLink> first.
      </p>
    </>
  ),
  sections: [
    {
      id: "modes",
      title: "What hyperlapse modes do DJI drones have?",
      tocLabel: "DJI hyperlapse modes",
      body: () => (
        <>
          <p>
            The <Ext href={MINI4_MANUAL}>DJI Mini 4 Pro user manual</Ext> lists four Hyperlapse modes: Free, Circle, Course
            Lock and Waypoints. The <Ext href={AIR3S_MANUAL}>Air 3S manual</Ext> describes the same feature, and other
            current DJI camera drones work much the same way.
          </p>
          <ComparisonTable
            caption="DJI Hyperlapse modes (DJI Mini 4 Pro and Air 3S user manuals)"
            columns={["Mode", "What the drone does", "Real estate use"]}
            rows={[
              ["Free", "Shoots at your interval while you fly the drone and tilt the gimbal by hand; also works on the ground", "Slow push toward a home as the light changes"],
              ["Circle", "Orbits a subject you select while shooting", "Orbit of a property or landmark at sunset"],
              ["Course Lock", "Locks a flight direction; you can pick a subject for the camera to face", "Straight fly-by along a beach, road or fairway"],
              ["Waypoints", "Flies a path of saved points and shoots automatically; sticks don't steer it", "Repeatable route for construction progress"],
            ]}
            note={
              <>
                Sources: <Ext href={MINI4_MANUAL}>Mini 4 Pro manual</Ext>, <Ext href={AIR3S_MANUAL}>Air 3S manual</Ext>.
              </>
            }
          />
          <p>
            The Air 3S manual adds that Waypoints routes can be saved to a task library and flown again. To repeat a shot
            accurately, it says to take off from the original launch point and check the route is clear of obstacles.
          </p>
        </>
      ),
    },
    {
      id: "settings",
      title: "What are the best drone hyperlapse settings?",
      tocLabel: "Best settings",
      body: () => (
        <>
          <p>
            DJI&apos;s manuals give three recommendations for the best results: fly above 50 m (about 164 feet), leave at
            least two seconds between the interval time and the shutter speed, and pick a static subject such as a building
            or terrain at least 15 m away. Built on that, these settings work as a starting point:
          </p>
          <ul>
            <li>
              <strong>Interval: 2 to 5 seconds.</strong> Two seconds suits fast-moving clouds and traffic. Longer intervals
              compress a slow sunset into a shorter clip.
            </li>
            <li>
              <strong>Shutter: at least 2 seconds shorter than the interval.</strong> In daylight that&apos;s automatic. For
              smooth motion blur in clouds or headlights, use <BlogLink slug="best-nd-filters-drone">an ND filter</BlogLink> and a slower shutter, still inside that gap.
            </li>
            <li>
              <strong>Exposure: manual, or locked.</strong> Auto exposure flickers from frame to frame. For a sunset, expose
              for the brightest frame and let the scene get darker naturally.
            </li>
            <li>
              <strong>White balance: locked.</strong> Auto white balance jumps as the light shifts and is hard to fix across
              hundreds of frames.
            </li>
            <li>
              <strong>Speed: slow.</strong> A hyperlapse speeds everything up, so a gentle drone speed already looks fast on
              playback.
            </li>
            <li>
              <strong>Save originals.</strong> DJI Fly lets you choose the photo type of the original frames or turn them off.
              Keeping them lets you rebuild the clip in an editor with stabilization and color correction. DJI recommends the
              microSD card for this.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "flight-math",
      title: "How long does a drone hyperlapse take to shoot?",
      tocLabel: "Flight-time math",
      body: () => (
        <>
          <p>
            The Mini 4 Pro manual says the drone needs at least 25 photos to make one second of video. So shooting time is
            clip length times 25 times the interval. That&apos;s the number to check against your battery.
          </p>
          <ComparisonTable
            caption="Hyperlapse shooting time by clip length and interval (25 photos per second of video)"
            columns={["Clip length", "Photos", "At 2 s interval", "At 3 s interval", "At 5 s interval"]}
            rows={[
              ["5 seconds", "125", "4 min 10 s", "6 min 15 s", "10 min 25 s"],
              ["8 seconds", "200", "6 min 40 s", "10 min", "16 min 40 s"],
              ["10 seconds", "250", "8 min 20 s", "12 min 30 s", "20 min 50 s"],
              ["15 seconds", "375", "12 min 30 s", "18 min 45 s", "31 min 15 s"],
            ]}
          />
          <p>
            Add climb, setup and return time on top. DJI rates the Mini 4 Pro at 34 minutes of flight on the <BlogLink slug="drone-battery-care">standard
            battery</BlogLink> (<Ext href={MINI4_SPECS}>specs</Ext>), and real flight time in wind is shorter. A 10-second clip at a
            3-second interval is a full battery for many pilots, so start each hyperlapse on a fresh pack. If Low Battery RTH
            ends the shot early, the manual says the drone still builds the video from the frames it has, as long as it took at
            least 25.
          </p>
          <p>
            For real estate, 5 to 8 seconds of finished hyperlapse is usually plenty. You&apos;ll often use only 3 seconds of
            it in the edit.
          </p>
        </>
      ),
    },
    {
      id: "real-estate-uses",
      title: "How do you use a drone hyperlapse in real estate?",
      tocLabel: "Real estate uses",
      body: () => (
        <>
          <p>
            A hyperlapse shows something a still or a normal clip can&apos;t: change over time. Use it where change is the
            selling point.
          </p>
          <ComparisonTable
            caption="Real estate hyperlapse ideas"
            columns={["Shot", "Mode", "Why it sells"]}
            rows={[
              ["Sunset behind a waterfront or beach property", "Circle or Free", "Shows the view at its best moment, compressed to a few seconds"],
              ["Clouds over land, a ranch or acreage", "Course Lock", "Gives a big, quiet property some motion and scale"],
              ["Traffic on the road beside a commercial lot", "Free (hover) or Course Lock", "Shows visibility and access, which commercial buyers pay for"],
              ["Day to night on a lit home or community", "Free", "A living transition from a daytime exterior to twilight"],
              ["Construction progress", "Waypoints (saved route)", "The same path flown each visit makes a before-and-after series for builders"],
              ["Neighborhood reveal", "Course Lock", "Moves from the home toward the beach, downtown or golf course nearby"],
            ]}
          />
          <p>
            Keep it short in the edit: open the video with it, use it as a transition from exteriors to interiors, or end on
            it. For the rest of the shot list, see the{" "}
            <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>, and for builder work,{" "}
            <BlogLink slug="construction-drone-photography">construction drone photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "rules",
      title: "What Part 107 rules apply to drone hyperlapses?",
      tocLabel: "Part 107 rules",
      body: () => (
        <>
          <p>
            A hyperlapse is ordinary Part 107 flying that happens to last a long time, and that&apos;s where the risk is.
            The rules most likely to matter:
          </p>
          <ul>
            <li>
              <strong>Visual line of sight.</strong> You or a visual observer must be able to see the drone throughout the
              flight (<Ext href={ECFR_107_31}>14 CFR 107.31</Ext>). Long Course Lock runs can drift farther than you think.
            </li>
            <li>
              <strong>400 feet.</strong> Stay <BlogLink slug="drone-altitude-limit-400-feet">at or below 400 feet above ground level</BlogLink> unless you&apos;re within 400 feet of
              a structure (<Ext href={ECFR_107_51}>14 CFR 107.51</Ext>). DJI&apos;s 50 m recommendation is well under this.
            </li>
            <li>
              <strong>Twilight and night.</strong> Sunset hyperlapses often run into <BlogLink slug="part-107-night-flying-rules">civil twilight</BlogLink>, which requires
              anti-collision lighting visible for 3 statute miles (<Ext href={ECFR_107_29}>14 CFR 107.29</Ext>).
            </li>
            <li>
              <strong>Airspace.</strong> In controlled airspace you need an authorization for the whole time window,
              including the slow shot at the end. See <BlogLink slug="laanc-explained">LAANC explained</BlogLink>.
            </li>
          </ul>
          <Callout tone="warning" title="Obstacle avoidance can switch off mid-shot">
            <p>
              DJI&apos;s manuals warn that if the light becomes too low for the vision sensors during a hyperlapse, the drone
              keeps shooting without obstacle avoidance. At dusk, plan a path with clear space around it. Rules change, so
              check the eCFR for current text. Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "reels-and-selling",
      title: "How do you turn a hyperlapse into a reel and sell it?",
      tocLabel: "Reels and pricing",
      body: () => (
        <>
          <p>
            A 3-second hyperlapse is a strong first shot for a vertical reel: movement in the first second keeps people from
            scrolling. Frame with the vertical crop in mind, keep the subject near the center, and leave space above it for
            text. The <BlogLink slug="real-estate-reels-vertical-video">real estate reels guide</BlogLink> covers specs,
            hooks and captions.
          </p>
          <Steps
            items={[
              {
                title: "Shoot it as its own setup",
                body: <>Plan one battery for the hyperlapse, separate from your stills and video flights.</>,
              },
              {
                title: "Rebuild from the originals if needed",
                body: <>Stabilize and color correct the saved frames in your editor if the in-drone video looks jittery.</>,
              },
              {
                title: "Cut a 16:9 and a 9:16 version",
                body: <>One for the listing video, one as the reel&apos;s opening shot.</>,
              },
              {
                title: "Price it as an add-on",
                body: (
                  <>
                    Sunset hyperlapses mean waiting for the light and an extra battery. Charge for it rather than
                    including it; <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink>{" "}
                    shows how to offer it.
                  </>
                ),
              },
            ]}
          />
          <ProductCallout title="List the hyperlapse as its own service and deliver the reel" href="/how-it-works">
            <p>
              Add a hyperlapse or social reel service to your ShootPortal catalog, and agents can pick it on your request form
              and see it priced on the instant estimate. ShootPortal Studio cuts a 9:16 version with music in the browser, and
              the finished files go out in a branded gallery.
            </p>
          </ProductCallout>
          <p>
            More on running aerial jobs end to end is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page, and the{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink> helps
            you price the add-on.
          </p>
          <KeyTakeaways
            items={[
              <>DJI Hyperlapse modes: Free, Circle, Course Lock and Waypoints.</>,
              <>Interval at least 2 seconds longer than the shutter; 25 photos per second of video.</>,
              <>A 10-second clip at a 3-second interval takes 12.5 minutes of shooting.</>,
              <>Use 3 to 6 seconds of it as a hook or transition, and charge for it as an add-on.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What's the difference between a hyperlapse and a time-lapse?",
      answerText:
        "A time-lapse is usually shot from a fixed position. A hyperlapse moves the camera between frames, so the drone flies a path or orbits while it shoots, which adds movement through space to the sped-up time.",
      answer: (
        <p>
          A time-lapse is usually shot from a fixed position. A hyperlapse moves the camera between frames, so the drone
          flies a path or orbits while it shoots, which adds movement through space to the sped-up time.
        </p>
      ),
    },
    {
      question: "What interval should I use for a drone hyperlapse?",
      answerText:
        "Start at 2 to 3 seconds for clouds and traffic and up to 5 seconds for a slow sunset. DJI recommends at least two seconds between the interval and the shutter speed.",
      answer: (
        <p>
          Start at 2 to 3 seconds for clouds and traffic and up to 5 seconds for a slow sunset. DJI recommends at least two
          seconds between the interval and the shutter speed (<Ext href={MINI4_MANUAL}>Mini 4 Pro manual</Ext>).
        </p>
      ),
    },
    {
      question: "How many photos does a DJI hyperlapse take?",
      answerText:
        "25 photos per second of finished video, according to DJI's Mini 4 Pro manual. A 10-second clip is 250 photos, and the drone needs at least 25 to build any video.",
      answer: (
        <p>
          25 photos per second of finished video, according to DJI&apos;s <Ext href={MINI4_MANUAL}>Mini 4 Pro manual</Ext>.
          A 10-second clip is 250 photos, and the drone needs at least 25 to build any video.
        </p>
      ),
    },
    {
      question: "Why is my drone hyperlapse shaky or flickering?",
      answerText:
        "Shake usually comes from wind or flying too fast or too close to the foreground. Flicker comes from auto exposure or auto white balance changing between frames. Lock exposure and white balance, fly slower and higher, and rebuild from the saved originals with stabilization if needed.",
      answer: (
        <p>
          Shake usually comes from <BlogLink slug="drone-wind-limits">wind</BlogLink> or flying too fast or too close to the foreground. Flicker comes from auto exposure or
          auto white balance changing between frames. Lock exposure and white balance, fly slower and higher, and rebuild from
          the saved originals with stabilization if needed.
        </p>
      ),
    },
    {
      question: "Can I fly a hyperlapse at sunset under Part 107?",
      answerText:
        "Yes, with the right lighting. Flights during civil twilight need anti-collision lighting visible for at least 3 statute miles under 14 CFR 107.29, and all other Part 107 rules, including visual line of sight, still apply.",
      answer: (
        <p>
          Yes, with the right lighting. Flights during civil twilight need anti-collision lighting visible for at least 3
          statute miles under <Ext href={ECFR_107_29}>14 CFR 107.29</Ext>, and all other Part 107 rules, including visual
          line of sight, still apply.
        </p>
      ),
    },
  ],
  related: ["real-estate-reels-vertical-video", "cinematic-drone-shots", "dji-video-settings"],
  cta: {
    title: "Sell the sunset shot, then deliver the reel.",
    body: "Agents pick the hyperlapse add-on on your request form and see it on the instant estimate, and the finished clips go out in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
