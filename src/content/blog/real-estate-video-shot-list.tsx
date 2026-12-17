import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const YT_ENCODING = "https://support.google.com/youtube/answer/1722171";
const YT_SHORTS = "https://support.google.com/youtube/answer/15424877";
const YT_AUDIO_LIBRARY = "https://support.google.com/youtube/answer/3376882";
const EPIDEMIC_PRICING = "https://www.epidemicsound.com/pricing/";

export const article: BlogArticle = {
  slug: "real-estate-video-shot-list",
  title: "Real Estate Video Shot List: Every Shot From the Drone Reveal to the Agent Intro",
  seoTitle: "Real Estate Video Shot List: Shots, Moves and Lengths",
  description:
    "A real estate video shot list covers exterior, drone reveal, walkthrough, detail B-roll, lifestyle and agent intro shots. Get the shot table and cut lengths.",
  excerpt:
    "A shot-by-shot list for listing videos: exterior establishing shots, the drone reveal, a room-by-room walkthrough, detail B-roll, lifestyle clips and the agent intro. Plus the gimbal moves that make each one work, how long to cut the MLS, YouTube and social versions, music licensing, and branded versus unbranded edits.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "real estate video shot list",
  secondaryKeywords: [
    "real estate videography shot list",
    "listing video shot list",
    "real estate video shots",
    "real estate walkthrough video tips",
    "gimbal moves for real estate video",
    "how long should a real estate video be",
    "real estate video checklist",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Video Guide",
    alt: "Illustration of a checklist next to a video frame on an indigo background",
  },
  quickAnswer: {
    heading: "What belongs on a real estate video shot list?",
    points: [
      <>
        <strong>Six groups of shots:</strong> exterior establishing, drone reveal, interior walkthrough, detail B-roll,
        lifestyle and neighborhood, and an optional agent intro.
      </>,
      <>
        <strong>Shoot each clip 8 to 12 seconds long</strong> with one slow, deliberate gimbal move, so the editor has
        clean in and out points.
      </>,
      <>
        <strong>Shoot in the order the buyer would walk:</strong> street, front door, main living spaces, kitchen,
        primary suite, outdoor space.
      </>,
      <>
        <strong>Cut three versions:</strong> an unbranded MLS film, a branded YouTube or website film in 16:9, and a
        short vertical cut for social.
      </>,
      <>
        <strong>License the music for the use:</strong> a track that is fine on YouTube isn&apos;t automatically
        cleared for an agent&apos;s ads.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>real estate video shot list</strong> is a planned set of clips in six groups: exterior establishing
        shots, a drone reveal, <BlogLink slug="fpv-real-estate-video">an interior walkthrough</BlogLink>, detail B-roll, lifestyle clips and an optional agent intro.
        Shoot each one as a short, steady clip with a single camera move, in the order a buyer would walk the home, and
        the edit almost builds itself.
      </p>
      <p>
        This guide gives you the full list in a table you can take on site, the gimbal moves for each shot, how long to
        cut each version, and what to know about music and branding. If you&apos;re new to the format, the{" "}
        <SiteLink href="/glossary#listing-video">listing video</SiteLink> glossary entry has the short definition.
      </p>
    </>
  ),
  sections: [
    {
      id: "full-shot-list",
      title: "What shots do you need for a real estate video?",
      tocLabel: "The full shot list",
      body: () => (
        <>
          <p>
            Plan the shots before you arrive. A typical single-family listing needs 25 to 40 usable clips for a 1 to 2
            minute film, and having a list stops you from forgetting the laundry room while you chase the view. Use the
            table below as your template and cross out what the home doesn&apos;t have.
          </p>
          <ComparisonTable
            caption="Real estate video shot list by group"
            columns={["Group", "Shots", "Best move"]}
            rows={[
              [
                "Exterior establishing",
                "Front elevation wide, front at a 45-degree angle, street view toward the house, front door and entry, backyard wide, any water or view frontage",
                "Slow push-in or slide",
              ],
              [
                "Drone reveal",
                "Rise from behind a tree or roofline to the house, pull-back from the front door to the neighborhood, top-down of the lot, orbit at roof height, nearby amenity (beach, park, golf course)",
                "Rise, pull-back, slow orbit",
              ],
              [
                "Interior walkthrough",
                "Entry looking in, living room wide, kitchen wide, dining, primary bedroom, primary bath, each secondary bedroom, bonus or flex rooms, laundry, garage",
                "Push-in through doorways, slide along the room",
              ],
              [
                "Detail B-roll",
                "Countertop and backsplash, range and hood, faucet, fireplace, built-ins, light fixtures, flooring transition, hardware, view through a window",
                "Short slide or tilt, close and shallow",
              ],
              [
                "Lifestyle",
                "Lights coming on, coffee on the counter, door opening to the patio, pool or fire pit, a walk to the dock or the beach access",
                "Static or slow pan",
              ],
              [
                "Agent intro and outro",
                "Agent at the front door (intro line), agent walking in, agent on the patio (closing line and call to action)",
                "Static on sticks, or slow walk-and-talk",
              ],
            ]}
          />
          <p>
            Two rules make the list work in the edit. First, roll at least 2 seconds before and after each move, so
            every clip has a clean start and finish. Second, shoot a few extra exterior and <BlogLink slug="cinematic-drone-shots">drone clips</BlogLink>: they open and
            close the film, and you&apos;ll want options.
          </p>
          <Callout tone="tip" title="Shoot the stills shot list first">
            <p>
              If you shoot photos and video on the same visit, do the photo set first while the home is staged and the
              light is right, then video. The guide on{" "}
              <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink> covers the stills
              order.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "camera-moves",
      title: "Which gimbal moves work best for real estate video?",
      tocLabel: "Gimbal moves",
      body: () => (
        <>
          <p>
            A handful of moves cover almost every shot. Each one should be slow and finish cleanly. Pick one move per
            clip and don&apos;t combine a pan with a push-in unless you have practiced it.
          </p>
          <ComparisonTable
            caption="Common gimbal moves and where to use them"
            columns={["Move", "What it is", "Use it for"]}
            rows={[
              ["Push-in", "Walk slowly toward the subject", "Doorways, entry, the hero view through a window"],
              ["Pull-out", "Walk slowly backward from the subject", "Revealing the size of a living room or kitchen"],
              ["Slide (truck)", "Move sideways, parallel to the subject", "Countertops, built-ins, the front elevation"],
              ["Parallax orbit", "Arc around a foreground object", "Kitchen island, dining table, fireplace"],
              ["Tilt", "Point up or down from a fixed spot", "Tall ceilings, staircases, chandeliers"],
              ["Pedestal (rise or drop)", "Raise or lower the camera without tilting", "Reveal over a counter or sofa back"],
            ]}
          />
          <p>
            Keep the camera level and the verticals straight, as you would in stills. A wide lens close to a wall
            exaggerates speed, so walk slower than feels natural. For drone clips, the{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> guide
            covers altitudes, angles and the ND filters that keep motion smooth.
          </p>
        </>
      ),
    },
    {
      id: "shooting-order",
      title: "How do you shoot a listing video efficiently?",
      tocLabel: "Shooting order",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Walk the home with the agent or the list first",
                body: "Mark the selling points: the view, the kitchen, the primary suite, the outdoor space. Those get extra clips and the lifestyle shots.",
              },
              {
                title: "Lock your settings",
                body: "Manual exposure, fixed white balance, one frame rate for the whole shoot. Many shooters use 24 or 30 fps for normal speed and 60 fps for clips they plan to slow down.",
              },
              {
                title: "Shoot the interior in walking order",
                body: "Start at the entry and follow the route a buyer would take. Turn on every light and open blinds to the same level in every room.",
              },
              {
                title: "Shoot detail B-roll room by room",
                body: "Grab the details while you're in each room instead of looping back. Close, slow, short.",
              },
              {
                title: "Exterior and drone last, in the best light",
                body: "Time the front elevation and the drone reveal for when the sun lights the front of the house, or for dusk if a twilight clip is in the package.",
              },
              {
                title: "Record the agent intro when the agent is ready",
                body: "Use a lavalier mic, a static frame, and two or three takes of each line. Keep each line short.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "video-length",
      title: "How long should a real estate video be for MLS, YouTube and social?",
      tocLabel: "Lengths by platform",
      body: () => (
        <>
          <p>
            Cut to the platform. There is no single right length, but the rough targets below fit how each version is
            watched. Check your MLS&apos;s rules for video and virtual tour links before you deliver, because they vary
            by market.
          </p>
          <ComparisonTable
            caption="Suggested cuts for one listing"
            columns={["Version", "Shape", "Suggested length", "Notes"]}
            rows={[
              [
                "MLS film",
                "16:9 horizontal",
                "1 to 2 minutes",
                "Unbranded: no agent name, logo, phone number or brokerage. Many MLSs require this for tour and video links.",
              ],
              [
                "YouTube and property website",
                "16:9 horizontal",
                "1.5 to 3 minutes",
                "Branded, with the agent intro and contact details. YouTube's standard aspect ratio on a computer is 16:9.",
              ],
              [
                "Social cut",
                "9:16 vertical",
                "15 to 60 seconds",
                "Strong hook in the first seconds, on-screen text, works with the sound off.",
              ],
            ]}
          />
          <p>
            For uploads, YouTube&apos;s{" "}
            <Ext href={YT_ENCODING}>recommended upload encoding settings</Ext> call for an MP4 file with H.264 video,
            uploaded at the frame rate it was recorded. Vertical cuts count as Shorts: YouTube says{" "}
            <Ext href={YT_SHORTS}>Shorts can run up to three minutes</Ext> when the video is square or vertical. The
            vertical version is its own edit, not a crop of the horizontal one, so plan for it on the shoot; the guide
            to <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink> covers the vertical shot
            list.
          </p>
        </>
      ),
    },
    {
      id: "music-licensing",
      title: "Can you use any music in a real estate video?",
      tocLabel: "Music licensing",
      body: () => (
        <>
          <p>
            No. Popular songs need a license from the rights holders, and a listing video is marketing for a business,
            so assume you need a license that covers commercial use. The safe routes are <BlogLink slug="royalty-free-music-real-estate-video">a royalty-free library</BlogLink> or a
            subscription music service whose license covers the way the video will be used.
          </p>
          <ul>
            <li>
              <strong>YouTube Audio Library:</strong> YouTube describes it as royalty-free production music for your
              videos. Tracks under the standard Audio Library license need no attribution, while Creative Commons tracks
              require you to credit the artist in the description, per{" "}
              <Ext href={YT_AUDIO_LIBRARY}>YouTube&apos;s Audio Library help page</Ext>. The page doesn&apos;t
              address use outside YouTube, so don&apos;t assume a track is cleared for the MLS or an agent&apos;s ads.
            </li>
            <li>
              <strong>Subscription music libraries:</strong> read what each plan covers. Epidemic Sound&apos;s{" "}
              <Ext href={EPIDEMIC_PRICING}>pricing page</Ext>, for example, says ad campaigns need its Pro or Enterprise
              plan. Check whether a plan covers client work before you put a track in a video an agent will boost as an
              ad.
            </li>
          </ul>
          <Callout tone="note" title="Not legal advice">
            <p>
              Licensing terms change and differ by plan. Read the license for each track you use, keep a record of it
              with the project, and ask the service if your use (client work, paid ads, broadcast) isn&apos;t clearly
              covered.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "branded-unbranded",
      title: "Should you deliver a branded or unbranded listing video?",
      tocLabel: "Branded vs unbranded",
      body: (ctx) => (
        <>
          <p>
            Deliver both. The{" "}
            <SiteLink href="/glossary#branded-unbranded">branded and unbranded media</SiteLink> difference is simple:
            the branded film has the <BlogLink slug="agent-intro-video-scripts">agent&apos;s intro</BlogLink>, name, logo and contact details for YouTube, the property website
            and social; the unbranded film drops all of that for the MLS. Edit once, then export the unbranded version
            with the intro, lower thirds and end card removed.
          </p>
          <p>
            Revisions are where video eats time. Agents ask to hold a shot longer, swap a clip or change the music, and
            those notes arrive by text and email with no timestamp. Collect feedback in one place, against the exact
            moment in the video, and approve each version before you export the final files. The guide on{" "}
            <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink> compares the
            options.
          </p>
          <ProductCallout title="Get revision notes at the exact moment, then the agent's sign-off">
            <p>
              In ShootPortal&apos;s{" "}
              <SiteLink href="/video-review-approval-software">video review and approval</SiteLink>, the agent opens
              the film from their project link with no account and leaves time-stamped comments, optionally pinned to a
              spot on the frame. You reply, resolve each note and upload version 2 to the same review, and the agent
              approves the delivered video or requests changes from their project.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen (demo data): a listing film on version 2 with time-stamped client comments, replies and Resolve buttons.">
            <AppScreen view="video-review" />
          </Figure>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send your next listing film for time-stamped review"
            body={
              <>
                Upload the cut to the listing&apos;s project, collect time-stamped notes from the agent, upload each new
                version, get their approval, and deliver the final files from the same place.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many clips do you need for a real estate video?",
      answerText:
        "For a 1 to 2 minute film of a typical single-family home, plan on 25 to 40 usable clips across the exterior, drone, interior, details, lifestyle and agent intro. Shoot a few extras for the opening and closing shots.",
      answer: (
        <p>
          For a 1 to 2 minute film of a typical single-family home, plan on 25 to 40 usable clips across the exterior,
          drone, interior, details, lifestyle and agent intro. Shoot a few extras for the opening and closing shots.
        </p>
      ),
    },
    {
      question: "How long should each clip be?",
      answerText:
        "Record 8 to 12 seconds per clip with one slow move, and roll at least 2 seconds before and after the move. Most clips end up 2 to 4 seconds long in the edit, but the extra gives you clean in and out points.",
      answer: (
        <p>
          Record 8 to 12 seconds per clip with one slow move, and roll at least 2 seconds before and after the move.
          Most clips end up 2 to 4 seconds long in the edit, but the extra gives you clean in and out points.
        </p>
      ),
    },
    {
      question: "What frame rate should I shoot real estate video in?",
      answerText:
        "Pick one base frame rate, commonly 24 or 30 fps, and shoot 60 fps for clips you want to slow down. Keep it consistent across the shoot and upload at the frame rate you recorded, as YouTube's encoding guidance recommends.",
      answer: (
        <p>
          Pick one base frame rate, commonly 24 or 30 fps, and shoot 60 fps for clips you want to slow down. Keep it
          consistent across the shoot and upload at the frame rate you recorded, as YouTube&apos;s encoding guidance
          recommends.
        </p>
      ),
    },
    {
      question: "Do I need a gimbal for real estate video?",
      answerText:
        "A gimbal is the standard tool for smooth walkthrough moves like push-ins, slides and orbits. A slider or a tripod with a fluid head can cover static and slow shots, but a full walkthrough without a gimbal usually looks shaky.",
      answer: (
        <p>
          A gimbal is the standard tool for smooth walkthrough moves like push-ins, slides and orbits. A slider or a
          tripod with a fluid head can cover static and slow shots, but a full walkthrough without a gimbal usually looks
          shaky.
        </p>
      ),
    },
    {
      question: "Can I put the agent's branding on the MLS video?",
      answerText:
        "Usually not. Many MLSs require unbranded tour and video links with no agent name, logo or contact details. Deliver an unbranded MLS cut and a branded version for YouTube, the property website and social, and check your MLS's rules.",
      answer: (
        <p>
          Usually not. Many MLSs require unbranded tour and video links with no agent name, logo or contact details.
          Deliver an unbranded MLS cut and a branded version for YouTube, the property website and social, and check
          your MLS&apos;s rules.
        </p>
      ),
    },
  ],
  related: ["real-estate-reels-vertical-video", "how-to-share-videos-with-clients", "real-estate-drone-photography-tips"],
  cta: {
    title: "Shoot the list, then get the film approved without the text-message chaos.",
    body: "Upload each cut to the listing's project, collect time-stamped notes, upload each new version, get the agent's approval, and deliver branded and unbranded files from one place.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
