import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { AppScreen } from "@/components/blog/app-screen";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official Instagram Help Center pages (checked December 16, 2026).
const IG_PROFESSIONAL = "https://help.instagram.com/502981923235522";
const IG_LINKS = "https://help.instagram.com/362497417173378";
const IG_TAG_PEOPLE = "https://help.instagram.com/174635396025538";
const IG_COLLAB = "https://help.instagram.com/5861247717337470";
const IG_HASHTAGS = "https://help.instagram.com/351460621611097";
const IG_ACTION_BUTTONS = "https://help.instagram.com/122793804938499";

export const article: BlogArticle = {
  slug: "instagram-for-real-estate-photographers",
  title: "Instagram for Real Estate Photographers: Profile, Content and DMs That Book Shoots",
  seoTitle: "Instagram for Real Estate Photographers: A Booking Plan",
  description:
    "Instagram lets you add up to 5 links to your profile, so one can be your booking page. Get a profile checklist, content pillars, tagging rules and DM scripts.",
  excerpt:
    "How real estate photographers can use Instagram to win agent clients: setting up a professional profile, four content pillars, a posting rhythm you can keep, tagging agents and brokerages, hashtags and location tags, DMs that don't feel like spam, and sending followers to a page where they can book.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "instagram for real estate photographers",
  secondaryKeywords: [
    "real estate photography instagram",
    "instagram tips for real estate photographers",
    "real estate photographer instagram bio",
    "instagram content ideas for real estate photographers",
    "hashtags for real estate photography",
    "how to get clients on instagram photographer",
    "instagram collab posts with agents",
  ],
  readingMinutes: 8,
  cover: {
    variant: "media",
    tint: "amber",
    label: "Instagram",
    alt: "Illustration of a social media photo grid on an amber background",
  },
  quickAnswer: {
    heading: "How should real estate photographers use Instagram?",
    points: [
      <>
        <strong>Switch to a professional account</strong> and write a bio that says what you shoot and which towns you
        cover.
      </>,
      <>
        <strong>Post four kinds of content:</strong> before-and-afters, reels, behind the scenes and agent spotlights.
      </>,
      <>
        <strong>Tag the listing agent and brokerage</strong> when they&apos;re happy for you to, or invite them as a Collab
        so the post reaches their followers too.
      </>,
      <>
        <strong>Use location tags and a few specific hashtags,</strong> then start real conversations in DMs.
      </>,
      <>
        <strong>Send followers to a page where they can book,</strong> with a price, not just a contact form.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Instagram for real estate photographers works best as a portfolio agents can scroll on their phone and a way to
        start conversations with them, not as a place to chase likes. Set up a professional profile, post the work agents
        care about, tag the agents you shoot for, and send every interested follower to a page where they can book.
      </p>
      <p>
        Agents live on Instagram because their buyers and sellers do. That makes it a natural place for a listing
        photographer to be seen, especially when an agent shares your photos and tags you. This guide covers the profile,
        what to post, how often, tagging, hashtags, DMs and turning followers into booked shoots. Feature details link to
        Instagram&apos;s own Help Center, since menus change often.
      </p>
    </>
  ),
  sections: [
    {
      id: "profile",
      title: "How should you set up your Instagram profile?",
      tocLabel: "Profile setup",
      body: () => (
        <>
          <p>
            Start with a professional account. Instagram&apos;s Help Center explains how to{" "}
            <Ext href={IG_PROFESSIONAL}>set up a professional account</Ext>, which can be a Business or a Creator
            account. Either gives you insights on your posts and contact options on your profile; Business is the usual
            choice for a photography company.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Profile basics",
                items: [
                  "Business name as the name, so it matches your website and Google profile",
                  "A clean logo or a friendly headshot as the photo",
                  "Category set to photographer (or the closest option)",
                  "Contact email and phone you actually answer",
                ],
              },
              {
                title: "Bio and links",
                items: [
                  "Line 1: what you shoot (photos, drone, video, 3D tours)",
                  "Line 2: the towns or region you cover",
                  "Line 3: your turnaround or one clear promise you always keep",
                  "First link: your booking page, not your homepage",
                ],
              },
            ]}
          />
          <p>
            Instagram lets you <Ext href={IG_LINKS}>add up to 5 links to your profile</Ext>. Put the booking page first,
            then your <BlogLink slug="real-estate-photography-portfolio">real estate photography portfolio</BlogLink> and, if you have one, a page for your main town. Instagram also offers{" "}
            <Ext href={IG_ACTION_BUTTONS}>action buttons</Ext> on professional profiles; check whether your booking tool
            is supported before relying on one.
          </p>
          <p>
            Pin your three best posts to the top of the grid: one standout interior, one aerial or twilight, and one reel.
            An agent who taps through from a tag decides in seconds whether you look like the photographer they need.
          </p>
        </>
      ),
    },
    {
      id: "content-pillars",
      title: "What should real estate photographers post on Instagram?",
      tocLabel: "Content pillars",
      body: () => (
        <>
          <p>
            Agents follow photographers whose posts help them picture their own listings looking that good. Four content
            pillars cover almost everything worth posting:
          </p>
          <ComparisonTable
            caption="Four Instagram content pillars for real estate photographers"
            columns={["Pillar", "What to post", "Why agents care"]}
            rows={[
              [
                "Before and after",
                "A phone snapshot of a room next to your finished photo, or the raw frame next to the edit, as a two-slide carousel",
                "Shows the difference a professional makes in one swipe",
              ],
              [
                "Reels",
                <>Short vertical walkthroughs, drone reveals and <BlogLink slug="twilight-real-estate-photography">twilight transitions</BlogLink></>,
                "Shows you can deliver the video formats they need",
              ],
              [
                "Behind the scenes",
                "Setting up a twilight, flying the drone, staging a kitchen counter, the gear bag",
                "Builds trust that you're professional and careful in a seller's home",
              ],
              [
                "Agent spotlights",
                "A finished listing with the agent tagged, a short note on the home, or a quote they gave you with permission",
                "Makes the agent look good, and they often share it",
              ],
            ]}
          />
          <p>
            Reels are worth special effort, because agents increasingly ask for vertical versions of their{" "}
            <SiteLink href="/glossary#listing-video">listing video</SiteLink>. Our guide to{" "}
            <BlogLink slug="real-estate-reels-vertical-video">real estate reels</BlogLink> covers specs, hooks and a
            vertical shot list.
          </p>
          <Callout tone="warning" title="Get permission before posting a listing">
            <p>
              Check your agreement with the agent before you post a home, and leave out anything that identifies the
              owner or shows personal items up close. Some sellers don&apos;t want their home online beyond the listing,
              and some agents want to post first.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "posting-cadence",
      title: "How often should you post?",
      tocLabel: "Posting cadence",
      body: () => (
        <>
          <p>
            As often as you can keep up for months, not weeks. A steady rhythm matters more than a burst followed by
            silence, and an empty month on your grid looks like you&apos;ve stopped working. A rhythm many solo
            photographers can sustain:
          </p>
          <Steps
            items={[
              {
                title: "Each week: two or three feed posts or reels",
                body: "Rotate the pillars so the grid isn't all exteriors.",
              },
              {
                title: "On shoot days: a few Stories",
                body: "Arriving, setting up, a sneak peek of one frame. Stories don't need polish.",
              },
              {
                title: "Each month: one agent spotlight",
                body: "Pick a listing you're proud of and tag the agent and brokerage.",
              },
              {
                title: "Batch it",
                body: "Pick and caption a week of posts in one sitting, the day after your busiest shoot day.",
              },
            ]}
          />
          <p>
            Use your post insights to see what agents respond to. If aerials get saved and shared and interiors don&apos;t,
            lean into aerials.
          </p>
        </>
      ),
    },
    {
      id: "tagging",
      title: "How should you tag agents and brokerages?",
      tocLabel: "Tagging and Collabs",
      body: () => (
        <>
          <p>
            Tagging is how your work reaches the audience that hires photographers. There are two ways to do it:
          </p>
          <ul>
            <li>
              <strong>Tag people.</strong> Instagram lets you <Ext href={IG_TAG_PEOPLE}>tag people in photos and videos</Ext>{" "}
              you share. Tag the listing agent and their brokerage account, so the post shows on their tagged tab and they
              get notified.
            </li>
            <li>
              <strong>Collab posts.</strong> A <Ext href={IG_COLLAB}>collaborative post</Ext> is co-authored: you invite
              the agent, and once they accept, it appears on both profiles. This is the stronger option for an agent
              spotlight, because it puts your work in front of their followers directly.
            </li>
          </ul>
          <p>
            Ask before the first time: &quot;Mind if I tag you when I post a few of these?&quot; Most agents say yes,
            because it&apos;s free exposure for their listing. In the caption, credit the agent by name, mention the
            town, and say one thing about the home.
          </p>
        </>
      ),
    },
    {
      id: "hashtags-locations",
      title: "Do hashtags and location tags still help?",
      tocLabel: "Hashtags and locations",
      body: () => (
        <>
          <p>
            They help people find posts about a place or topic, as long as they&apos;re specific. Instagram&apos;s Help
            Center explains how to <Ext href={IG_HASHTAGS}>add hashtags</Ext> to your photos and videos. A handful of
            relevant ones beats a block of thirty generic tags.
          </p>
          <ul>
            <li>
              <strong>Location tags:</strong> tag the town or neighborhood, not the street address. Agents and buyers
              browse places they care about, the same idea behind <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>.
            </li>
            <li>
              <strong>Local hashtags:</strong> the town plus real estate, such as #[town]realestate or #[town]homes.
            </li>
            <li>
              <strong>Niche hashtags:</strong> the kind of shot, such as #twilightphotography or #dronephotography.
            </li>
            <li>
              <strong>Skip</strong> huge generic tags like #photography, where your post is gone in seconds.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "dms",
      title: "How do you DM agents on Instagram without being spammy?",
      tocLabel: "DMs",
      body: () => (
        <>
          <p>
            Engage before you pitch. Follow local agents, watch their Stories, and leave a genuine comment on a listing
            post or two. When you message, it&apos;s from someone they&apos;ve already seen.
          </p>
          <Figure caption="A first DM to an agent. Short, specific, one easy question.">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 text-[0.95rem] leading-relaxed text-[#334155]">
              <p>
                Hi [first name], loved the [street] listing, that [view, pool, kitchen] is great. I shoot real estate
                photos and drone in [town]. If you ever want aerials or twilights for a listing like that, I&apos;d be
                happy to send a price. Here&apos;s some recent work: [link].
              </p>
            </div>
          </Figure>
          <p>
            One message, then a single follow-up if they view it and don&apos;t reply. Never paste the same pitch to fifty
            agents. For longer outreach, follow-up timing and a note to a brokerage office manager, use our{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>;
            each one works as a DM too.
          </p>
        </>
      ),
    },
    {
      id: "convert-followers",
      title: "How do you turn Instagram followers into booked shoots?",
      tocLabel: "Turn followers into bookings",
      body: (ctx) => (
        <>
          <p>
            Followers turn into clients when the next step is easy (see how to <BlogLink slug="how-to-get-real-estate-photography-clients">get real estate photography clients</BlogLink> beyond Instagram). Put the booking page first in your links, mention it
            in captions (&quot;link in bio to book&quot;), and make sure that page shows a price and open times on a phone.
            A contact form that says &quot;I&apos;ll get back to you&quot; loses agents who are scrolling between
            showings.
          </p>
          <p>
            The other half is getting your photos into the agent&apos;s own feed. When you hand the agent ready-made
            graphics for each listing, they post your work to their audience for you.
          </p>
          <ProductCallout title="Hand agents ready-to-post graphics with every delivery">
            <p>
              ShootPortal makes a Social Media Kit from each delivered listing: 5 posts, 3 Stories, a carousel of up to 10
              slides and a print flyer with a QR code, downloaded as a ZIP. Include it free or sell it as an add-on, along
              with a property website for the listing. See the{" "}
              <SiteLink href="/property-websites">property websites and Social Media Kit</SiteLink> page.
            </p>
          </ProductCallout>
          <Figure caption="Real ShootPortal screen (demo data): a Just Listed post from the Social Media Kit, made from the listing photos.">
            <AppScreen view="social-kit" />
          </Figure>
          <p>
            For the link in your bio, a{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> with a Book a
            Shoot page lets an agent enter the address, choose services and see an estimate from your prices before they
            ever message you.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Put a booking page in your Instagram bio"
            body={
              <>
                Publish a website with a Book a Shoot page that shows an instant estimate, then deliver every listing
                with a Social Media Kit the agent can post the same day.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should a real estate photographer use a business or creator account on Instagram?",
      answerText:
        "Either is a professional account with insights and contact options. Business is the usual choice for a photography company. Instagram's Help Center explains the differences and how to switch.",
      answer: (
        <p>
          Either is a professional account with insights and contact options. Business is the usual choice for a
          photography company. Instagram&apos;s <Ext href={IG_PROFESSIONAL}>Help Center</Ext> explains the differences and
          how to switch.
        </p>
      ),
    },
    {
      question: "What should a real estate photographer put in their Instagram bio?",
      answerText:
        "What you shoot, the towns you cover, one promise you always keep (like your turnaround), and a first link that goes to your booking page. Instagram lets you add up to 5 links, so add your portfolio second.",
      answer: (
        <p>
          What you shoot, the towns you cover, one promise you always keep (like your turnaround), and a first link that
          goes to your booking page. Instagram lets you add up to 5 links, so add your portfolio second.
        </p>
      ),
    },
    {
      question: "Can I post photos of a listing I shot?",
      answerText:
        "Usually, if your agreement with the agent allows it, but ask first. Some sellers don't want their home online beyond the listing, and some agents want to post first. Leave out anything that identifies the owner.",
      answer: (
        <p>
          Usually, if your agreement with the agent allows it, but ask first. Some sellers don&apos;t want their home
          online beyond the listing, and some agents want to post first. Leave out anything that identifies the owner.
        </p>
      ),
    },
    {
      question: "How many hashtags should I use?",
      answerText:
        "A handful of specific ones: your town plus real estate, the type of shot, and maybe your region. Specific local hashtags and a location tag do more than a long list of generic tags.",
      answer: (
        <p>
          A handful of specific ones: your town plus real estate, the type of shot, and maybe your region. Specific local
          hashtags and a location tag do more than a long list of generic tags.
        </p>
      ),
    },
    {
      question: "Is Instagram enough to get real estate photography clients?",
      answerText:
        "Rarely on its own. It works best alongside a Google Business Profile, a website that books shoots, direct outreach and in-person networking with agents. Treat Instagram as your portfolio and a way to start conversations.",
      answer: (
        <p>
          Rarely on its own. It works best alongside a{" "}
          <BlogLink slug="google-business-profile-for-photographers">Google Business Profile</BlogLink>, a website that
          books shoots, direct outreach and in-person networking with agents. Treat Instagram as your portfolio and a way
          to start conversations.
        </p>
      ),
    },
  ],
  related: [
    "real-estate-reels-vertical-video",
    "cold-email-templates-real-estate-agents",
    "google-business-profile-for-photographers",
  ],
  cta: {
    title: "Make the link in your bio book shoots",
    body: "A website with a Book a Shoot page and instant estimate, delivery through a branded portal, and a Social Media Kit agents can post for every listing.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
