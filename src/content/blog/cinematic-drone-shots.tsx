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

const MINI4PRO_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/20231221/DJI_Mini_4_Pro_User_Manual-EN.pdf";
const ECFR_107_31 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.31";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";

export const article: BlogArticle = {
  slug: "cinematic-drone-shots",
  title: "Cinematic drone shots: 15 moves every pilot should master",
  seoTitle: "Cinematic drone shots: 15 moves every pilot should master",
  description:
    "Cinematic drone shots come from slow, single-purpose moves: reveals, orbits, top-downs and tracking. Learn 15 moves with stick inputs and a practice plan.",
  excerpt:
    "Fifteen drone moves that make footage look cinematic, from the tilt-up reveal and parallax orbit to the top-down rise and hyperlapse, with the stick inputs, speed and best use for each, the camera settings that support them, a practice plan, and the safety limits that still apply when you chase a shot.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-26",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "cinematic drone shots",
  secondaryKeywords: [
    "cinematic drone moves",
    "drone shot types",
    "drone reveal shot",
    "drone orbit shot",
    "parallax drone shot",
    "top down drone shot",
    "how to fly a drone smoothly",
    "drone cinematography tips",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "amber",
    label: "Flying Skills",
    alt: "Illustration of stacked photo and video frames on an amber background",
  },
  quickAnswer: {
    heading: "What makes a drone shot look cinematic?",
    points: [
      <>
        <strong>One clear move per clip:</strong> a reveal, an orbit or a push-in, flown slowly and held steady from start to
        finish.
      </>,
      <>
        <strong>Parallax:</strong> something in the foreground moving against the background is what sells depth.
      </>,
      <>
        <strong>Smooth inputs:</strong> a slow flight mode, gentle stick pressure and two or three seconds of hold at the start
        and end of every clip.
      </>,
      <>
        <strong>Settings that support the move:</strong> a consistent frame rate, a shutter around double it (ND filters
        help), and a log or flat profile if you grade.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Cinematic drone shots</strong> are slow, deliberate camera moves with a clear purpose: reveal something, circle
        it, follow it or rise above it. What makes them cinematic isn&apos;t the drone or the location, it&apos;s smooth, single
        moves flown with control, plus foreground parallax that gives the frame depth.
      </p>
      <p>
        Below are 15 moves worth mastering, from the simple push-in to the parallax orbit and the hyperlapse, with the stick
        inputs for each. The examples use DJI&apos;s Mode 2 stick layout (left stick for climb and turn, right stick for
        forward, back and sideways). For a listing-specific version of these moves in order, see the{" "}
        <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "fifteen-moves",
      title: "What are the 15 cinematic drone moves?",
      tocLabel: "The 15 moves",
      body: () => (
        <>
          <p>
            &quot;Sticks&quot; describes the inputs in Mode 2. Most of these moves combine at most two inputs at once; that&apos;s
            what keeps them smooth.
          </p>
          <ComparisonTable
            caption="15 cinematic drone moves and how to fly them"
            columns={["Move", "Sticks (Mode 2) and gimbal", "Best for"]}
            rows={[
              ["1. Push-in", "Right stick forward, slowly; gimbal level or slightly down", "Building toward a subject, opening a story"],
              ["2. Pull-back", "Right stick back, often with a slow climb on the left stick", "Endings, showing context around a subject"],
              ["3. Tilt-up reveal", "Start gimbal pointed down, fly forward and tilt up to the horizon", "Revealing a view, a skyline or a coastline"],
              ["4. Rising reveal", "Start low behind a wall, hedge or roofline; climb straight up", "Revealing what's behind an obstacle"],
              ["5. Orbit", "Right stick sideways plus left stick turning the other way; or Point of Interest mode", "Showing a subject from every side"],
              ["6. Parallax orbit", "A tight orbit with a foreground object (tree, post, rock) between drone and subject", "Depth and drama on a static subject"],
              ["7. Top-down rise", "Gimbal straight down (-90°), climb slowly", "Patterns, lots, rooftops, pools"],
              ["8. Top-down spin", "Gimbal straight down, slow yaw on the left stick, with or without a climb", "Roundabouts, courts, gardens, abstract shots"],
              ["9. Crane down tilt", "Climb while tilting the gimbal down to keep the subject framed", "Opening shots that end on the subject"],
              ["10. Tracking (truck)", "Right stick sideways, parallel to a moving or long subject", "Cars, walkers, coastlines, building facades"],
              ["11. Chase", "Follow behind a moving subject at a steady distance", "Vehicles, boats, cyclists"],
              ["12. Flyover", "Fly forward over the subject while tilting the gimbal down to keep it in frame", "Transitions, roofs, landmarks"],
              ["13. Low skim", "Low, steady forward flight over open water or fields, then a gentle climb", "Energy and speed, beach and lake scenes"],
              ["14. Helix", "An orbit that climbs at the same time (or DJI's Helix QuickShot)", "Big finales, isolated subjects"],
              ["15. Hyperlapse", "Slow automated move while the drone shoots frames for a time-lapse", "Clouds, traffic, sunsets, crowds of boats"],
            ]}
            note={
              <>
                Mode 2 layout and automated modes per DJI&apos;s <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro user manual</Ext>.
                Other brands use the same moves under different names.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "how-to-fly-key-moves",
      title: "How do you fly the hardest moves smoothly?",
      tocLabel: "Flying the hard ones",
      body: () => (
        <>
          <h3>The orbit and parallax orbit</h3>
          <p>
            A manual orbit is two inputs at once: push the right stick sideways (say, right) and turn with the left stick the
            opposite way (left), adjusting until the subject stays centered. Wider circles are easier; tighter circles show more
            parallax but need more correction. If your drone has an automated circle, use it to learn the rhythm. DJI&apos;s{" "}
            <Ext href={MINI4PRO_MANUAL}>manual</Ext> describes SmartShots with Point of Interest, which circles a subject with an
            adjustable radius and speed, and QuickShots with Circle and Helix.
          </p>
          <p>
            For a parallax orbit, line up a foreground object close to the drone, like a palm trunk or a light post, with the
            subject behind it. As you orbit, the foreground sweeps across the frame and the subject stays put. That contrast is
            the whole effect.
          </p>
          <h3>The tilt-up reveal</h3>
          <p>
            Start with the camera pointed down at something plain: a lawn, the sand, a rooftop. Fly forward slowly and roll the
            gimbal wheel up so the horizon and the subject appear at the end. The trick is timing: practice so the tilt finishes
            exactly as you reach the framing you want, then hold for two seconds.
          </p>
          <h3>The flyover</h3>
          <p>
            Fly forward over the subject and tilt the gimbal down as you pass, so the subject stays in frame until you&apos;re
            directly above it. Keep the forward speed constant. Never fly a flyover over people who aren&apos;t part of the
            shoot; that is exactly what the{" "}
            <BlogLink slug="drone-operations-over-people">rules on flying over people</BlogLink> restrict.
          </p>
          <h3>Automated moves</h3>
          <p>
            Built-in modes are a good way to get a repeatable shot when you need one. DJI&apos;s manual lists QuickShots
            (Dronie, Rocket, Circle, Helix, Boomerang and Asteroid), MasterShots, which keeps the subject centered while running
            several maneuvers in sequence, and Hyperlapse modes (Free, Circle, Course Lock and Waypoints). Give them space: DJI
            asks for at least 30 m around the aircraft and 10 m above it for Boomerang, and at least 40 m behind and 50 m above
            for Asteroid. The deep dive on the last move in the list is in{" "}
            <BlogLink slug="drone-hyperlapse">how to shoot a drone hyperlapse</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "settings",
      title: "What settings make drone footage look cinematic?",
      tocLabel: "Settings",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Use the slow flight mode.</strong> On the Mini 4 Pro, Cine mode limits ascent to 3 m/s versus 5 m/s in
              Normal, per the manual&apos;s specs, and the app lets you tune max speed, yaw smoothness, brake sensitivity, expo
              and gimbal tilt speed. Lower yaw and tilt speeds remove the jerky start and stop.
            </li>
            <li>
              <strong>Pick a frame rate and stick to it.</strong> Shoot your normal footage at the timeline&apos;s rate (24, 25
              or 30 fps). For slow motion, shoot at a higher rate; the Mini 4 Pro records 4K at up to 100 fps.
            </li>
            <li>
              <strong>Mind the shutter.</strong> A common filmmaking convention is a shutter speed around double the frame rate,
              such as 1/50 s at 24 or 25 fps, which gives natural motion blur. In daylight that usually needs ND filters; see
              the guide to the <BlogLink slug="best-nd-filters-drone">best ND filters for drones</BlogLink>.
            </li>
            <li>
              <strong>Shoot flat if you grade.</strong> The Mini 4 Pro manual lists 10-bit D-Log M and HLG color modes in H.265.
              Log footage looks gray straight out of the drone and needs grading; the walkthrough on{" "}
              <BlogLink slug="color-grade-dji-d-log">color grading DJI D-Log</BlogLink> covers it.
            </li>
            <li>
              <strong>Lock exposure and white balance.</strong> Auto settings shift mid-move as the drone turns toward or away
              from the sun. Locking them keeps the clip consistent.
            </li>
          </ul>
          <p>
            The full settings rundown, model by model, is in <BlogLink slug="dji-video-settings">DJI video settings</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "practice-plan",
      title: "How should you practice cinematic drone moves?",
      tocLabel: "Practice plan",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "One move per battery",
                body: (
                  <>
                    Pick a single move and fly it ten times over a simple subject. Repetition is what makes your thumbs smooth.
                  </>
                ),
              },
              {
                title: "Hold at both ends",
                body: (
                  <>
                    Start recording, hold still for two or three seconds, fly the move, then hold again. Editors need those
                    handles for cuts and transitions.
                  </>
                ),
              },
              {
                title: "Fly every real shot three times",
                body: <>On a job, fly each move at least three times. One of them will be noticeably smoother.</>,
              },
              {
                title: "Review on a big screen",
                body: (
                  <>
                    Phones hide jitter. Watch the clips on a laptop or TV and note where the speed changed or the gimbal
                    stuttered.
                  </>
                ),
              },
              {
                title: "Combine moves only when single moves are clean",
                body: (
                  <>
                    A climbing orbit or a reveal that turns into a tracking shot looks great, but only after each part is easy
                    on its own.
                  </>
                ),
              },
            ]}
          />
          <Callout tone="warning" title="The rules still apply when you chase a shot">
            <p>
              Under <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink>, you or a visual observer must be able to see the drone throughout the flight (
              <Ext href={ECFR_107_31}>14 CFR 107.31</Ext>), and the drone must stay at or below 400 feet above ground unless
              it is within 400 feet of a structure (<Ext href={ECFR_107_51}>14 CFR 107.51</Ext>). Orbits and flyovers above
              crowds fall under the FAA&apos;s <Ext href={FAA_OOP}>operations over people</Ext> rules. Low skims over water
              leave little room for error, and DJI recommends staying at least 3 m above water. Check the official pages, since
              rules change.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "deliver-the-cut",
      title: "How do you get client feedback on a cinematic edit?",
      tocLabel: "Client review",
      body: () => (
        <>
          <p>
            Great moves still end up in an edit someone has to approve. The slowest part of most video jobs isn&apos;t flying,
            it&apos;s the feedback loop: comments in texts, emails that say &quot;the part near the end&quot; and a second
            version nobody can find. Before you upload, use the{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink> to see how long a
            <BlogLink slug="how-to-send-large-video-files-to-clients">large 4K export</BlogLink> will take on your connection.
          </p>
          <ProductCallout title="Get notes pinned to the exact second of the cut" href="/how-it-works">
            <p>
              In ShootPortal, clients watch the edit in their portal and leave timestamped comments, with an optional point on
              the frame, and threaded replies. They tap &quot;Done with feedback&quot; when finished, and you get notified. It
              streams in 1080p with a Watch in 4K option for the original, and the approved files are delivered from the same
              project.
            </p>
          </ProductCallout>
          <p>
            More on that workflow is on the{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page, and the{" "}
            <SiteLink href="/glossary#listing-video">listing video</SiteLink> glossary entry covers what agents usually expect
            in a property cut.
          </p>
          <KeyTakeaways
            items={[
              <>Master single moves first: push-in, pull-back, reveal, orbit, top-down, tracking.</>,
              <>Parallax from a foreground object is the fastest way to add depth.</>,
              <>Slow flight mode, low yaw and tilt speeds, and holds at both ends of every clip.</>,
              <>Keep the drone in sight, <BlogLink slug="drone-altitude-limit-400-feet">under 400 feet</BlogLink> and away from people who aren&apos;t part of the shoot.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the easiest cinematic drone shot for beginners?",
      answerText:
        "The slow push-in or pull-back. It uses one stick in one direction, so you can focus on keeping the speed constant. Add a gentle climb once it's smooth, then move on to reveals and orbits.",
      answer: (
        <p>
          The slow push-in or pull-back. It uses one stick in one direction, so you can focus on keeping the speed constant.
          Add a gentle climb once it&apos;s smooth, then move on to reveals and orbits.
        </p>
      ),
    },
    {
      question: "What frame rate is best for cinematic drone footage?",
      answerText:
        "Match your timeline, usually 24, 25 or 30 fps, for normal-speed footage, and shoot higher frame rates only for clips you plan to slow down. The DJI Mini 4 Pro, for example, records 4K at up to 100 fps for slow motion.",
      answer: (
        <p>
          Match your timeline, usually 24, 25 or 30 fps, for normal-speed footage, and shoot higher frame rates only for clips
          you plan to slow down. The DJI Mini 4 Pro, for example, records 4K at up to 100 fps for slow motion (
          <Ext href={MINI4PRO_MANUAL}>DJI manual</Ext>).
        </p>
      ),
    },
    {
      question: "Do I need ND filters for cinematic drone video?",
      answerText:
        "Not strictly, but in daylight they let you keep a slower shutter speed, around double the frame rate, without overexposing. That gives smoother, more natural motion blur, which matters most on fast moves.",
      answer: (
        <p>
          Not strictly, but in daylight they let you keep a slower shutter speed, around double the frame rate, without
          overexposing. That gives smoother, more natural motion blur, which matters most on fast moves.
        </p>
      ),
    },
    {
      question: "Should I use automated modes like QuickShots and MasterShots?",
      answerText:
        "Yes, when you need a repeatable shot quickly, and as a way to learn how a move should feel. They need clear space around the drone and a subject the drone can track, and manual flying gives you more control over timing and framing.",
      answer: (
        <p>
          Yes, when you need a repeatable shot quickly, and as a way to learn how a move should feel. They need clear space
          around the drone and a subject the drone can track, and manual flying gives you more control over timing and
          framing.
        </p>
      ),
    },
    {
      question: "How long should each drone clip be?",
      answerText:
        "Record at least 10 to 15 seconds per move, including a two- or three-second hold at the start and end. Most edits use only a few seconds of each clip, but the extra gives you room to pick the smoothest section.",
      answer: (
        <p>
          Record at least 10 to 15 seconds per move, including a two- or three-second hold at the start and end. Most edits
          use only a few seconds of each clip, but the extra gives you room to pick the smoothest section.
        </p>
      ),
    },
  ],
  related: ["real-estate-video-shot-list", "drone-hyperlapse", "dji-video-settings"],
  cta: {
    title: "Fly the shots. Let clients review the cut in one place.",
    body: "Upload the edit, collect timestamped comments in the client portal, and deliver the approved files from the same project, with a 1080p stream and a Watch in 4K option.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
