import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official platform help pages (checked December 16, 2026).
const IG_REELS_SPECS = "https://help.instagram.com/1038071743007909";
const YT_SHORTS = "https://support.google.com/youtube/answer/15424877";
const YT_AUDIO_LIBRARY = "https://support.google.com/youtube/answer/3376882";

export const article: BlogArticle = {
  slug: "real-estate-reels-vertical-video",
  title: "Real Estate Reels: How to Shoot, Edit and Sell Vertical Listing Videos",
  seoTitle: "Real Estate Reels: Shoot, Edit and Sell Vertical Video",
  description:
    "Real estate reels are 9:16 vertical listing videos; YouTube Shorts can run up to three minutes. Get the specs, hook ideas, a reel shot list and add-on tips.",
  excerpt:
    "How to make vertical listing videos for Instagram Reels, TikTok and YouTube Shorts: the specs from each platform's help pages, hooks that stop the scroll, a vertical shot list, captions, how to sell reels to agents as an add-on, and how to deliver them.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "real estate reels",
  secondaryKeywords: [
    "real estate reels ideas",
    "instagram reels for real estate",
    "vertical listing video",
    "real estate tiktok videos",
    "youtube shorts real estate",
    "listing reel shot list",
    "real estate reel hooks",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "rose",
    label: "Video Guide",
    alt: "Illustration of a vertical phone video frame on a rose background",
  },
  quickAnswer: {
    heading: "How do you make real estate reels?",
    points: [
      <>
        <strong>Shoot vertical (9:16) on purpose,</strong> at 1080 x 1920 or higher, instead of cropping a horizontal
        film.
      </>,
      <>
        <strong>Open with the best shot or a question</strong> in the first seconds: the view, the kitchen, the price
        point or the neighborhood.
      </>,
      <>
        <strong>Keep it short:</strong> 15 to 45 seconds of quick clips, with on-screen text so it works with the sound
        off.
      </>,
      <>
        <strong>Check each platform&apos;s limits:</strong> YouTube says Shorts can run up to three minutes; Instagram
        lists its accepted aspect ratios and minimum resolution.
      </>,
      <>
        <strong>Sell it as an add-on</strong> to the listing video, and deliver a clean MP4 plus a version with the
        agent&apos;s branding.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Real estate reels</strong> are short vertical videos of a listing, shot in a 9:16 frame for Instagram
        Reels, TikTok and YouTube Shorts. The best ones open on the home&apos;s strongest feature, move through quick
        clips with text on screen, and end with a clear next step, all in under a minute.
      </p>
      <p>
        Agents want them because that&apos;s where buyers scroll. For a photographer or videographer, a reel is a
        natural add-on to a listing shoot you&apos;re already on. This guide covers the specs, hooks, a vertical shot
        list, captions, pricing and delivery. If you also shoot the full horizontal film, start with the{" "}
        <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "specs",
      title: "What are the specs for Instagram Reels, TikTok and YouTube Shorts?",
      tocLabel: "Platform specs",
      body: () => (
        <>
          <p>
            Build every reel as a 9:16 vertical video at 1080 x 1920 pixels, exported as an MP4. That one master works
            on all three platforms. Limits change often, so check the official pages before you set a client&apos;s
            expectations.
          </p>
          <ComparisonTable
            caption="Vertical video basics by platform (from each platform's help pages, December 2026)"
            columns={["Platform", "Shape", "Length", "Source"]}
            rows={[
              [
                "Instagram Reels",
                "Aspect ratios from 1.91:1 to 9:16; minimum 720 pixels and 30 fps",
                "Check the current limit in the app",
                <Ext key="ig" href={IG_REELS_SPECS}>
                  Instagram Help: Reels resolution and size
                </Ext>,
              ],
              [
                "YouTube Shorts",
                "Square or vertical",
                "Up to three minutes",
                <Ext key="yt" href={YT_SHORTS}>
                  YouTube Help: three-minute Shorts
                </Ext>,
              ],
              [
                "TikTok",
                "Vertical 9:16 recommended",
                "Varies by recording or upload; check the app",
                "TikTok's in-app upload screen",
              ],
            ]}
          />
          <p>
            Keep important text and the agent&apos;s face away from the top and bottom of the frame, where each app
            places its own buttons and captions. A centered safe area of roughly the middle two-thirds is a sensible
            rule.
          </p>
        </>
      ),
    },
    {
      id: "hooks",
      title: "What hooks work for real estate reels?",
      tocLabel: "Hooks",
      body: () => (
        <>
          <p>
            The first seconds decide whether someone keeps watching, so open with the payoff, not the front door. Some
            hook patterns that suit listings:
          </p>
          <ul>
            <li>
              <strong>The hero shot first:</strong> the water view, the pool at dusk or the two-story great room, with
              the price or town as text.
            </li>
            <li>
              <strong>A question:</strong> &quot;What does this price get you in [town]?&quot; then the tour.
            </li>
            <li>
              <strong>A door reveal:</strong> a push-in through the front door or the sliders that opens on the view.
            </li>
            <li>
              <strong>A countdown:</strong> &quot;3 things buyers will love about this house&quot; with one clip group
              per item.
            </li>
            <li>
              <strong>The agent on camera:</strong> one sentence to the lens, then cut to the home. Only if the agent is
              comfortable on camera.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "shot-list",
      title: "What should you shoot for a vertical listing reel?",
      tocLabel: "Reel shot list",
      body: () => (
        <>
          <p>
            Reels use fewer, faster clips than a listing film. Hold the camera or gimbal in portrait mode, or shoot
            in a high resolution and frame each shot for a vertical crop with room above and below the subject.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Exterior and aerial",
                items: [
                  "Hook clip: the single best feature",
                  "Front door push-in",
                  <><BlogLink slug="cinematic-drone-shots">Drone rise or pull-back</BlogLink> (vertical or cropped)</>,
                  "Backyard, pool or water frontage",
                ],
              },
              {
                title: "Interior and details",
                items: [
                  "Kitchen slide along the island",
                  "Living room reveal",
                  "Primary suite and bath",
                  "Two or three detail clips (fixtures, view, fireplace)",
                  "Closing shot: dusk exterior or the view, with the call to action",
                ],
              },
            ]}
          />
          <p>
            Clips of 1 to 3 seconds each keep the pace up. Tall subjects like staircases, doorways, palm trees and
            chandeliers suit the vertical frame; wide rooms are harder, so use slow slides to show their width.
          </p>
        </>
      ),
    },
    {
      id: "editing-captions",
      title: "How do you edit and caption a real estate reel?",
      tocLabel: "Editing and captions",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Set up a 1080 x 1920 timeline",
                body: "Edit the reel as its own project, not by cropping the horizontal film's timeline. Reframe each clip for the vertical shape.",
              },
              {
                title: "Lay the hook, then cut to the beat",
                body: "Put the strongest clip first. Cut on the beat of the music so the edit feels intentional.",
              },
              {
                title: "Add text on screen",
                body: "Price or town, beds and baths, and two or three selling points. Large type, high contrast, inside the safe area.",
              },
              {
                title: "Add captions for any speech",
                body: "Burn in captions for the agent's lines so the reel makes sense with the sound off.",
              },
              {
                title: "End with one next step",
                body: "Link in bio, the property website, or 'Call [agent]'. One call to action, not three.",
              },
              {
                title: "Export two versions",
                body: "A branded reel with the agent's name and brokerage, and a clean one without text the agent can add their own captions to in the app.",
              },
            ]}
          />
          <Callout tone="warning" title="Music on reels">
            <p>
              A sound you add inside Instagram or TikTok stays in that app; it doesn&apos;t give you a license to put the
              track in the file you deliver. If you put music in the exported file, use <BlogLink slug="royalty-free-music-real-estate-video">a track whose license covers commercial client work</BlogLink>. Even
              YouTube&apos;s <Ext href={YT_AUDIO_LIBRARY}>Audio Library help page</Ext> only describes use in YouTube
              videos. The safest delivery is a version with no music, so the agent can add a sound in the app.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "selling-reels",
      title: "How do you sell reels to real estate agents?",
      tocLabel: "Selling reels",
      body: () => (
        <>
          <p>
            Sell the reel as an add-on to a package that already includes video, or as a cheaper social-only video for
            listings that don&apos;t need a full film. You&apos;re already on site with a gimbal, so the extra cost is
            mostly 15 to 30 minutes of vertical shots and <BlogLink slug="real-estate-video-editing-software">an edit</BlogLink>.
          </p>
          <ul>
            <li>
              <strong>Price it from your time:</strong> extra shooting time, editing time and any music license. The{" "}
              <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
              shows how to build add-on prices from your own costs.
            </li>
            <li>
              <strong>Bundle it with other social assets:</strong> a reel, still posts and a property website make a
              listing-launch package. The playbook on{" "}
              <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
              covers pitching and bundles. For vacant listings,{" "}
              <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging for photographers</BlogLink>{" "}
              is another add-on worth offering alongside the reel.
            </li>
            <li>
              <strong>Show a sample:</strong> <BlogLink slug="instagram-for-real-estate-photographers">post your own reels</BlogLink> of listings you shot (with the agent&apos;s
              permission) and send the link with your next quote.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "delivery",
      title: "How should you deliver real estate reels to agents?",
      tocLabel: "Delivery",
      body: (ctx) => (
        <>
          <p>
            Deliver an MP4 file the agent can save to their phone and post directly, alongside the photos and the
            horizontal film. Name files clearly (for example, 27-harbor-light-reel-branded.mp4) and deliver the branded
            and clean versions together. Agents post from their phones, so a download link that works on mobile
            matters more than a big ZIP.
          </p>
          <ProductCallout title="Hand agents a listing launch kit with every delivery">
            <p>
              ShootPortal builds a <SiteLink href="/property-websites">property website</SiteLink> and a Social Media
              Kit from each delivered listing: 5 posts, 3 Stories, a carousel of up to 10 slides and a print flyer with
              a QR code, downloaded as a ZIP. The kit is still images, not video, so you edit the reel yourself and
              deliver it in the same project, where it can also play on the property website.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen (demo data): a Just Listed post from the Social Media Kit, made from the listing photos.">
            <AppScreen view="social-kit" />
          </Figure>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver the reel, the photos and the social kit in one link"
            body={
              <>
                Upload the reel and the listing film to the project, and the agent gets photos, video, a property
                website and ready-to-post social graphics (included or sold as add-ons) from the same delivery.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What size should a real estate reel be?",
      answerText:
        "Export reels as 9:16 vertical MP4 files at 1080 x 1920 pixels. Instagram lists aspect ratios from 1.91:1 to 9:16 with a minimum of 720 pixels and 30 fps, and YouTube treats square or vertical videos up to three minutes as Shorts.",
      answer: (
        <p>
          Export reels as 9:16 vertical MP4 files at 1080 x 1920 pixels. Instagram lists aspect ratios from 1.91:1 to
          9:16 with a minimum of 720 pixels and 30 fps, and YouTube treats square or vertical videos up to three minutes
          as Shorts.
        </p>
      ),
    },
    {
      question: "How long should a real estate reel be?",
      answerText:
        "Aim for 15 to 45 seconds for a listing reel. That is long enough to show the hook, the main rooms and a call to action, and short enough to keep the pace up. Check each platform's current maximum before posting longer tours.",
      answer: (
        <p>
          Aim for 15 to 45 seconds for a listing reel. That is long enough to show the hook, the main rooms and a call
          to action, and short enough to keep the pace up. Check each platform&apos;s current maximum before posting
          longer tours.
        </p>
      ),
    },
    {
      question: "Can I crop my horizontal listing video into a reel?",
      answerText:
        "You can, but you lose most of the frame and the moves rarely suit the vertical shape. A better approach is to shoot a few vertical clips on the same visit, or shoot in high resolution and frame each clip with a vertical crop in mind.",
      answer: (
        <p>
          You can, but you lose most of the frame and the moves rarely suit the vertical shape. A better approach is to
          shoot a few vertical clips on the same visit, or shoot in high resolution and frame each clip with a vertical
          crop in mind.
        </p>
      ),
    },
    {
      question: "Should I add music to the reel I deliver?",
      answerText:
        "Only if the track's license covers commercial client work. A sound added inside Instagram or TikTok stays in that app and doesn't license the track for your file, so many photographers deliver a version without music and let the agent add a sound when posting.",
      answer: (
        <p>
          Only if the track&apos;s license covers commercial client work. A sound added inside Instagram or TikTok stays in that
          app and doesn&apos;t license the track for your file, so many photographers deliver a version without music
          and let the agent add a sound when posting.
        </p>
      ),
    },
    {
      question: "Who posts the reel, the photographer or the agent?",
      answerText:
        "Usually the agent, from their own account, since the listing is theirs. Ask permission before posting the reel on your own business account as a portfolio piece, and tag the agent if they agree.",
      answer: (
        <p>
          Usually the agent, from their own account, since the listing is theirs. Ask permission before posting the reel
          on your own business account as a portfolio piece, and tag the agent if they agree.
        </p>
      ),
    },
  ],
  related: ["real-estate-video-shot-list", "how-to-sell-property-websites-to-agents", "real-estate-photography-pricing-guide"],
  cta: {
    title: "Turn every listing into a launch kit agents can post today.",
    body: "Deliver photos, the listing film and the reel in one branded link, with a property website and ready-made social posts built from the same project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
