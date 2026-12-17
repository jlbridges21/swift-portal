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

// Official license and help pages (checked December 16, 2026).
const COPYRIGHT_GOV = "https://www.copyright.gov/what-is-copyright/";
const EPIDEMIC_PRO = "https://www.epidemicsound.com/our-plans/pro-plan/";
const EPIDEMIC_CREATOR = "https://www.epidemicsound.com/our-plans/personal-subscription/";
const EPIDEMIC_PRICING = "https://www.epidemicsound.com/pricing/";
const MUSICBED_PRICING = "https://www.musicbed.com/pricing";
const ARTLIST_LICENSE = "https://artlist.io/help-center/privacy-terms/artlist-license";
const PIXABAY_LICENSE = "https://pixabay.com/service/license-summary/";
const YT_AUDIO_LIBRARY = "https://support.google.com/youtube/answer/3376882";
const YT_CONTENT_ID = "https://support.google.com/youtube/answer/2797370";
const CAPCUT_MATERIALS = "https://www.capcut.com/clause/material-license-agreement?lang=en";

export const article: BlogArticle = {
  slug: "royalty-free-music-real-estate-video",
  title: "Royalty free music for real estate videos: where to license it legally",
  seoTitle: "Royalty Free Music for Real Estate Videos: Where to License",
  description:
    "Epidemic Sound's Creator plan excludes client work; its Pro plan covers it. See which music libraries license real estate videos for agents, and what to keep.",
  excerpt:
    "Royalty free does not mean free to use for anything. Which music libraries actually cover videos you make for real estate agents, which ones don't (including editor-app music and YouTube's library), how Content ID claims work, and a simple licensing record to keep for every listing video.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-26",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "royalty free music for real estate videos",
  secondaryKeywords: [
    "royalty-free music for real estate videos",
    "music for real estate videos",
    "real estate video music license",
    "copyright free music for real estate videos",
    "best music library for real estate videos",
    "can i use popular songs in real estate videos",
    "music license for client videos",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "teal",
    label: "Video Guide",
    alt: "Illustration of media tiles and a play button on a teal background",
  },
  quickAnswer: {
    heading: "Where do you get royalty free music for real estate videos?",
    points: [
      <>
        <strong>Use a library whose license covers client work.</strong> A listing video is commercial work you make for
        an agent, so personal or creator plans usually don&apos;t cover it.
      </>,
      <>
        <strong>Subscription libraries with client plans:</strong> Epidemic Sound Pro, Musicbed Business and
        Artlist&apos;s Pro tier; check each license before you buy.
      </>,
      <>
        <strong>Free options exist but read the terms:</strong> Pixabay music needs no attribution; YouTube&apos;s Audio
        Library is built for YouTube.
      </>,
      <>
        <strong>Avoid editor-app music for client videos.</strong> CapCut&apos;s ordinary Sounds are licensed for personal,
        non-commercial use only.
      </>,
      <>
        <strong>Never use popular songs</strong> without a sync license from the publisher and the label.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The safest royalty free music for real estate videos comes from a subscription library whose license explicitly
        covers client work, such as Epidemic Sound&apos;s Pro plan or Musicbed&apos;s Business plan, or from a free library
        whose license allows commercial use. &quot;Royalty free&quot; only means you don&apos;t pay per play; it does not
        mean every plan covers a video you sell to an agent who then posts it on YouTube, Instagram and the listing page.
      </p>
      <p>
        This guide explains what the license has to cover for listing work, compares the main libraries on what their own
        license pages say, and gives you a record to keep for every video. It pairs with the{" "}
        <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>, where music is one line on the
        checklist.
      </p>
      <Callout tone="note" title="Not legal advice">
        <p>
          License terms change and plans get renamed. Everything below is from each provider&apos;s own pages as of December
          16, 2026; read the current license before you rely on it, and ask an attorney about anything unusual.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "why-licensing-matters",
      title: "Why can't you just use any song in a listing video?",
      tocLabel: "Why licensing matters",
      body: () => (
        <>
          <p>
            Recorded music carries copyright in two layers: the composition (the song as written) and the sound recording
            (that particular performance). The{" "}
            <Ext href={COPYRIGHT_GOV}>U.S. Copyright Office</Ext> describes how copyright gives owners exclusive rights,
            and lists musical works and sound recordings separately. Putting a commercial song under a listing video
            usually needs permission for both, from the publisher and the label, which is why popular tracks are out of
            reach for normal listing budgets.
          </p>
          <p>
            Problems also show up fast. On YouTube, <Ext href={YT_CONTENT_ID}>Content ID</Ext> scans every upload against
            files supplied by copyright owners. A match can block the video, run ads on it for the owner, or track it,
            depending on the owner&apos;s settings. Other platforms run their own rights checks and can mute or remove videos too. If
            the agent&apos;s listing video gets blocked the week the house goes live, that is your problem to fix.
          </p>
        </>
      ),
    },
    {
      id: "what-license-must-cover",
      title: "What does a music license need to cover for real estate videos?",
      tocLabel: "What the license must cover",
      body: () => (
        <>
          <p>Before you pick a library, check that the license covers all of this:</p>
          <ul>
            <li>
              <strong>Client work.</strong> You are making the video for someone else. Many creator plans cover only your
              own channels.
            </li>
            <li>
              <strong>Where the agent publishes.</strong> YouTube, Instagram, Facebook, TikTok, the agent&apos;s website,
              the <SiteLink href="/glossary#property-website">single property website</SiteLink> and listing portals.
            </li>
            <li>
              <strong>Paid ads.</strong> Agents often boost listing videos. Some plans exclude ads or limit them to online
              campaigns.
            </li>
            <li>
              <strong>What happens after you cancel.</strong> Videos published while you subscribed should stay licensed.
            </li>
            <li>
              <strong>Content ID handling.</strong> The library should let you clear claims on licensed tracks, usually by
              allowlisting your channel or the client&apos;s.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "where-to-license",
      title: "Where can you license music for real estate videos?",
      tocLabel: "Libraries compared",
      body: () => (
        <>
          <p>
            Prices vary by region and change often, so the table links each provider&apos;s page instead of quoting a
            price. What it shows is coverage, which is what decides whether you are safe.
          </p>
          <ComparisonTable
            caption="Music sources for real estate videos compared on their own license pages"
            columns={["Source", "Client work", "Ads", "After you cancel", "Cost"]}
            rows={[
              [
                <Ext key="ep" href={EPIDEMIC_PRO}>
                  Epidemic Sound Pro
                </Ext>,
                "Yes: freelancer client-work licensing (sublicensing to clients)",
                "Online digital ads; excludes major corporations, publishers and government",
                "Videos published during the subscription stay cleared",
                <Ext key="epp" href={EPIDEMIC_PRICING}>
                  Subscription; see pricing
                </Ext>,
              ],
              [
                <Ext key="ec" href={EPIDEMIC_CREATOR}>
                  Epidemic Sound Creator
                </Ext>,
                "No: own channels only",
                "No digital ads",
                "Same rule as Pro",
                "Subscription; cheaper than Pro",
              ],
              [
                <Ext key="mb" href={MUSICBED_PRICING}>
                  Musicbed Business
                </Ext>,
                "Yes: client and brand work, clients up to 250 employees",
                "Check the license",
                "Check the license",
                "Subscription or per project; see pricing",
              ],
              [
                <Ext key="al" href={ARTLIST_LICENSE}>
                  Artlist
                </Ext>,
                "On its Pro tier; its Social tier is for your own channels",
                "Check the license",
                "Check the license",
                "Subscription; see pricing",
              ],
              [
                <Ext key="px" href={PIXABAY_LICENSE}>
                  Pixabay music
                </Ext>,
                "Free use allowed, no attribution; no specific client-work clause",
                "Not addressed separately; see its restrictions",
                "Not a subscription",
                "Free",
              ],
              [
                <Ext key="yt" href={YT_AUDIO_LIBRARY}>
                  YouTube Audio Library
                </Ext>,
                "YouTube's help doesn't address use off YouTube",
                "Not addressed",
                "Not a subscription",
                "Free; some tracks need credit in the description",
              ],
              [
                <Ext key="cc" href={CAPCUT_MATERIALS}>
                  CapCut built-in Sounds
                </Ext>,
                "No: personal, non-commercial use only",
                "Commercial Sounds are limited to CapCut, TikTok and TikTok for Business",
                "Not applicable",
                "Included in the app",
              ],
            ]}
            note="From each provider's license, plan or help page, checked December 16, 2026. Artlist's own pages blocked automated checks that day, so confirm its current plan names and coverage on its license page."
          />
          <h3>Paid libraries: the safe default for client work</h3>
          <p>
            Epidemic Sound is explicit. Its Creator plan page says client work needs the Pro plan, and the Pro page lists
            freelancer client-work licensing, online ads, and that &quot;all videos published during an active subscription
            will be cleared forever.&quot; Pro isn&apos;t available to companies above its revenue limits, which is not an
            issue for a solo photographer but matters for larger brokerages hiring you directly.
          </p>
          <p>
            Musicbed&apos;s pricing page puts client and brand work on its Business plan, for clients up to 250 employees,
            which fits almost every brokerage office. Its Individual plan is aimed at freelance filmmakers but does not list
            client work, so read the license before relying on it for agent videos.
          </p>
          <h3>Free sources: fine with care</h3>
          <p>
            Pixabay&apos;s license summary lets you use content for free without attribution, and forbids selling or
            distributing it on its own, unchanged. It also says it is your responsibility to check whether you need a third
            party&apos;s consent. That makes it usable for listing videos, but you have less protection if a track is ever
            disputed.
          </p>
          <p>
            YouTube&apos;s Audio Library is designed for YouTube uploads, and YouTube&apos;s help page says it can&apos;t
            give guidance on music issues off the platform. Creative Commons tracks there also require a credit in the video
            description. For a video the agent will post on Instagram, Facebook and a property website, a paid library is
            cleaner.
          </p>
          <h3>Editor-app music: the common trap</h3>
          <p>
            CapCut&apos;s Materials License Agreement says ordinary Sounds are for personal, non-commercial use. Its
            Commercial Sounds can be shared only on CapCut, TikTok and TikTok for Business, and a project that mixes
            commercial and non-commercial materials can only be used non-commercially. A listing video for an agent is
            commercial, so editor-app music is the wrong choice unless the editor&apos;s license clearly says otherwise.
            The guide to{" "}
            <BlogLink slug="real-estate-video-editing-software">video editing software for real estate</BlogLink> compares
            the editors themselves.
          </p>
        </>
      ),
    },
    {
      id: "choosing-tracks",
      title: "How do you choose the right music for a listing video?",
      tocLabel: "Choosing tracks",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Match the property, not your taste",
                body: (
                  <>
                    Piano and strings for <BlogLink slug="luxury-real-estate-photography">luxury homes</BlogLink>, light acoustic or pop for family homes and condos, steady
                    instrumental beds for commercial property.
                  </>
                ),
              },
              {
                title: "Pick a track before you cut",
                body: (
                  <>
                    Editing to the beat makes transitions feel deliberate. Choose the song first, then cut clips to it.
                  </>
                ),
              },
              {
                title: "Leave room for voice",
                body: (
                  <>
                    If the agent speaks on camera, choose an instrumental and duck it under their voice. Our{" "}
                    <BlogLink slug="agent-intro-video-scripts">real estate agent intro video script</BlogLink> templates are
                    written to sit over a music bed.
                  </>
                ),
              },
              {
                title: "Make a vertical edit with the same track",
                body: (
                  <>
                    Most licenses cover cutdowns of the same project. The{" "}
                    <BlogLink slug="real-estate-reels-vertical-video">real estate Reels and vertical video</BlogLink> guide
                    covers the 9:16 version.
                  </>
                ),
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "keep-records",
      title: "What records should you keep for each video's music?",
      tocLabel: "Licensing records",
      body: () => (
        <>
          <p>
            If a claim lands months later, you need to prove the license quickly. Keep this for every delivered video:
          </p>
          <ComparisonTable
            caption="Music licensing record to keep per listing video"
            columns={["Field", "Example"]}
            rows={[
              ["Track title and artist", "As listed in the library"],
              ["Library and plan", "For example, Epidemic Sound Pro"],
              ["License ID or certificate", "Downloaded PDF or license code"],
              ["Date downloaded and date published", "Shows the track was licensed while you subscribed"],
              ["Client and listing address", "Who the video was made for"],
              ["Channels to allowlist", "The agent's YouTube channel, if the library supports it"],
            ]}
          />
          <p>
            Store the license file with the project, next to the video itself, so anyone on your team can find it. Agents
            may also ask whether they can reuse the video; tell them it covers that listing&apos;s marketing, and point to
            your terms. If you are still setting rates, the guide on{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            shows how to build the subscription into your price.
          </p>
          <ProductCallout title="Get music and edit notes at the exact second, then deliver">
            <p>
              ShootPortal&apos;s <SiteLink href="/video-review-approval-software">video review and approval</SiteLink>{" "}
              lets agents leave comments pinned to a timestamp, such as &quot;music too loud here&quot;, on numbered
              versions of the video. You upload files up to 5 GB, keep the license PDF in the same project, and{" "}
              <BlogLink slug="how-to-share-videos-with-clients">deliver the final cut</BlogLink> in a branded portal.
            </p>
          </ProductCallout>
          <p>
            <BlogLink slug="how-to-send-large-video-files-to-clients">Sending a big master file</BlogLink>? The{" "}
            <SiteLink href="/tools/video-upload-time-calculator">video upload time calculator</SiteLink> shows how long it
            will take on your connection.
          </p>
          <KeyTakeaways
            items={[
              <>Royalty free means no per-play fees, not unlimited use.</>,
              <>Listing videos are client work; buy a plan that says so.</>,
              <>Check coverage for ads and for every platform the agent uses.</>,
              <>Avoid editor-app and YouTube Audio Library music for client videos.</>,
              <>Keep the license record with each project.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I use a popular song in a real estate video if I credit the artist?",
      answerText:
        "No. Credit is not permission. A popular song needs a sync license for the composition and a master license for the recording, from the publisher and the label. Without both, the video can be blocked or muted and you risk a copyright claim.",
      answer: (
        <p>
          No. Credit is not permission. A popular song needs a sync license for the composition and a master license for
          the recording, from the publisher and the label. Without both, the video can be blocked or muted and you risk a
          copyright claim.
        </p>
      ),
    },
    {
      question: "Does Epidemic Sound's Creator plan cover videos for real estate agents?",
      answerText:
        "No. Epidemic Sound's Creator plan page says it is for your own channels and that work for clients to publish on their channels needs the Pro plan. Pro adds freelancer client-work licensing.",
      answer: (
        <p>
          No. Epidemic Sound&apos;s Creator plan page says it is for your own channels and that work for clients to
          publish on their channels needs the Pro plan. Pro adds freelancer client-work licensing.
        </p>
      ),
    },
    {
      question: "Is CapCut music safe for real estate videos?",
      answerText:
        "Not for client work. CapCut's Materials License Agreement limits ordinary Sounds to personal, non-commercial use, and Commercial Sounds can only be shared on CapCut, TikTok and TikTok for Business. Use a library licensed for client work and import the track instead.",
      answer: (
        <p>
          Not for client work. CapCut&apos;s Materials License Agreement limits ordinary Sounds to personal, non-commercial
          use, and Commercial Sounds can only be shared on CapCut, TikTok and TikTok for Business. Use a library licensed for
          client work and import the track instead.
        </p>
      ),
    },
    {
      question: "What should I do if a listing video gets a Content ID claim?",
      answerText:
        "Check the claim in YouTube Studio, then use your library's claim-clearing tool or send the license details through YouTube's dispute process. Libraries with client plans usually let you clear or allowlist the channel. Your license record makes this quick.",
      answer: (
        <p>
          Check the claim in YouTube Studio, then use your library&apos;s claim-clearing tool or send the license details
          through YouTube&apos;s dispute process. Libraries with client plans usually let you clear or allowlist the
          channel. Your license record makes this quick.
        </p>
      ),
    },
    {
      question: "Does the agent need their own music license?",
      answerText:
        "Usually not, if your plan includes client work. Plans like Epidemic Sound Pro sublicense the track to your client for the video you made. The agent should not reuse the track in a different video.",
      answer: (
        <p>
          Usually not, if your plan includes client work. Plans like Epidemic Sound Pro sublicense the track to your client
          for the video you made. The agent should not reuse the track in a different video.
        </p>
      ),
    },
  ],
  related: ["real-estate-video-shot-list", "real-estate-video-editing-software", "how-to-share-videos-with-clients"],
  cta: {
    title: "Send the cut, collect timestamped notes, deliver the final.",
    body: "Upload listing videos up to 5 GB, get agent feedback pinned to the second on numbered versions, and deliver the approved cut in a branded portal that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
