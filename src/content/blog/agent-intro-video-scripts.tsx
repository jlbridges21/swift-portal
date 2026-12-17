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
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";
const FAIR_HOUSING_3604 = "https://www.law.cornell.edu/uscode/text/42/3604";

/** A copyable script card. Bracketed text is meant to be replaced. */
function Script({ title, words, text }: { title: string; words: string; text: string }) {
  return (
    <figure className="not-prose !mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="text-sm font-semibold text-[#0F172A]">{title}</span>
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">{words}</span>
      </figcaption>
      <p className="mt-3 whitespace-pre-line text-[0.98rem] leading-relaxed text-[#1E293B]">{text}</p>
    </figure>
  );
}

export const article: BlogArticle = {
  slug: "agent-intro-video-scripts",
  title: "Real estate agent intro video script templates: 12 to copy and paste for listing videos",
  seoTitle: "Real Estate Agent Intro Video Script: 12 Free Templates",
  description:
    "NAR's Standard of Practice 12-5 says agent ads must show the firm's name. Copy 12 real estate agent intro video scripts that do, from 10 to 30 seconds long.",
  excerpt:
    "Twelve copy-and-paste scripts for the agent's on-camera intro and outro in a listing video: quick openers, luxury, condo and vacation, first-home, open house and coming soon, plus closing lines, a compliance checklist (brokerage name, fair housing wording, branded versus unbranded cuts) and filming tips that get a usable take fast.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-02",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate agent intro video script",
  secondaryKeywords: [
    "real estate video script",
    "listing video script",
    "realtor intro video script",
    "real estate agent introduction video",
    "property video script template",
    "real estate video outro script",
    "open house video script",
  ],
  readingMinutes: 9,
  cover: {
    variant: "review",
    tint: "emerald",
    label: "Templates",
    alt: "Illustration of a video frame with comment markers on an emerald background",
  },
  quickAnswer: {
    heading: "What should a real estate agent intro video script include?",
    points: [
      <>
        <strong>Who and where in one breath:</strong> the agent&apos;s name, brokerage and the property&apos;s street or
        neighborhood.
      </>,
      <>
        <strong>One hook about the home,</strong> not a list: the view, the kitchen, the lot, the walk to the beach.
      </>,
      <>
        <strong>A clear next step:</strong> call, message or book a showing, with the brokerage named.
      </>,
      <>
        <strong>Describe the property, never the buyer.</strong> Fair housing law bars ads that state a preference.
      </>,
      <>
        <strong>Keep it short:</strong> the scripts below run about 15 to 70 words, which reads in well under 30 seconds.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A good real estate agent intro video script is three to five short sentences: the agent&apos;s name and brokerage,
        the property and one reason to watch, and a next step at the end. Anything longer delays the house, which is what
        viewers came for.
      </p>
      <p>
        Below are 12 scripts you can paste into a teleprompter app or text to the agent before the shoot, sorted by length
        and listing type, plus outro lines, a compliance checklist and filming tips. They are written for the on-camera
        moments in a listing video; for the rest of the shoot, use the{" "}
        <BlogLink slug="real-estate-video-shot-list">real estate video shot list</BlogLink>. Replace anything in
        [brackets].
      </p>
    </>
  ),
  sections: [
    {
      id: "structure",
      title: "How should an agent intro for a listing video be structured?",
      tocLabel: "Intro structure",
      body: () => (
        <>
          <p>
            Every script below follows the same four beats. If an agent wants to improvise, give them this instead of a
            script.
          </p>
          <ComparisonTable
            caption="The four beats of an agent intro in a listing video"
            columns={["Beat", "What to say", "Example"]}
            rows={[
              ["1. Hello", "Name and brokerage", "\"Hi, I'm Dana Price with Harbor Realty.\""],
              ["2. Where", "Street, neighborhood or building", "\"Welcome to 14 Gulf Breeze Drive.\""],
              ["3. Hook", "One specific reason to keep watching", "\"Wait until you see the view from the deck.\""],
              ["4. Handoff", "Invite them in, then cut to the tour", "\"Come on in.\""],
            ]}
          />
          <p>
            Write it the way people talk: contractions, short sentences, no jargon. Agents can&apos;t read a long sentence
            naturally on camera.
          </p>
        </>
      ),
    },
    {
      id: "short-scripts",
      title: "What are some short agent intro scripts (10 to 15 seconds)?",
      tocLabel: "Short intro scripts",
      body: () => (
        <>
          <p>Use these for social cutdowns and for agents who are nervous on camera.</p>
          <Script
            title="1. The simple welcome"
            words="About 20 words"
            text={`Hi, I'm [Agent Name] with [Brokerage]. Welcome to [Street Address] in [Neighborhood]. Let me show you around.`}
          />
          <Script
            title="2. The one-feature hook"
            words="About 25 words"
            text={`I'm [Agent Name] with [Brokerage], and this is [Street Address]. There's a lot to love here, but wait until you see the [feature].`}
          />
          <Script
            title="3. The walk-and-talk opener"
            words="About 20 words"
            text={`(Walking toward the front door) Hey, it's [Agent Name] with [Brokerage]. [Number] bedrooms, [number] baths, [neighborhood]. Come on in.`}
          />
          <Script
            title="4. The just-listed reveal"
            words="About 15 words"
            text={`Just listed with [Brokerage]: [Street Address]. I'm [Agent Name]. Here's your first look.`}
          />
        </>
      ),
    },
    {
      id: "listing-type-scripts",
      title: "What should agents say for different types of listings?",
      tocLabel: "Scripts by listing type",
      body: () => (
        <>
          <p>
            These run 20 to 30 seconds and give the agent a little more to say about the property and the area.
          </p>
          <Script
            title="5. Luxury home"
            words="About 50 words"
            text={`Good evening, I'm [Agent Name] with [Brokerage]. Welcome to [Property Name or Street Address]. Homes like this one don't come up often in [Neighborhood]: [standout feature], [second feature], and [lot or view detail]. I'd like to walk you through it room by room. Let's start inside.`}
          />
          <Script
            title="6. Condo or vacation property"
            words="About 50 words"
            text={`Hi, I'm [Agent Name] with [Brokerage], and we're on the [floor number] floor of [Building Name]. This [number]-bedroom unit looks straight out over [water, golf course or skyline], and the building has [amenity] and [amenity]. Here's what it's like to step inside.`}
          />
          <Script
            title="7. Starter home"
            words="About 45 words"
            text={`Hi, I'm [Agent Name] with [Brokerage]. This is [Street Address], a [number]-bedroom home in [Neighborhood] with [updated feature] and [yard or garage detail]. It's move-in ready, and I think you'll like how the space works. Let's take a look.`}
          />
          <Script
            title="8. New construction"
            words="About 45 words"
            text={`I'm [Agent Name] with [Brokerage], and this is brand-new construction at [Street Address] by [Builder]. Everything you see is new: [finish], [finish] and [energy or smart-home feature]. Here's a walkthrough before it's gone.`}
          />
          <Script
            title="9. Land or acreage (over drone footage)"
            words="About 45 words"
            text={`(Voiceover) This is [acreage] acres on [Road Name] in [County]. I'm [Agent Name] with [Brokerage]. From up here you can see [road frontage, water, tree line or views]. Let's look at the property lines and the best spots to build.`}
          />
          <Callout tone="tip" title="Voiceover works when the agent won't go on camera">
            <p>
              Scripts 6 and 9 read well as voiceover <BlogLink slug="real-estate-drone-photography-tips">over aerials and exteriors</BlogLink>. Record the agent on a phone in a quiet
              room, then lay it under the footage.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "event-scripts",
      title: "What are good scripts for open house and coming soon videos?",
      tocLabel: "Open house and coming soon",
      body: () => (
        <>
          <Script
            title="10. Open house invite"
            words="About 45 words"
            text={`Hi, I'm [Agent Name] with [Brokerage]. I'm hosting an open house at [Street Address] this [Day] from [time] to [time]. Come see the [feature] in person, and bring your questions. Here's a preview of what you'll walk into.`}
          />
          <Script
            title="11. Coming soon teaser"
            words="About 35 words"
            text={`Coming soon in [Neighborhood]: [number] bedrooms, [feature], and [feature]. I'm [Agent Name] with [Brokerage]. Want to see it before it hits the market? Message me and I'll put you on the list.`}
          />
          <Script
            title="12. Price improvement"
            words="About 40 words"
            text={`Hi, it's [Agent Name] with [Brokerage]. There's a new price on [Street Address]: now [price]. If you looked at this one before, it's worth a second look. Here's the [feature] again.`}
          />
          <p>
            Always check the details on screen against the listing before you deliver, especially dates and price.
          </p>
        </>
      ),
    },
    {
      id: "outro-lines",
      title: "How should a listing video end?",
      tocLabel: "Outro lines",
      body: () => (
        <>
          <p>
            The outro is where the agent asks for the call. Keep it to one or two sentences, and show the agent&apos;s name,
            brokerage and contact details as an on-screen card at the same time.
          </p>
          <ul>
            <li>&quot;If you&apos;d like to see [Street Address] in person, call or message me. I&apos;m [Agent Name] with [Brokerage].&quot;</li>
            <li>&quot;Thanks for touring [Street Address] with me. Book a showing at the link below.&quot;</li>
            <li>&quot;Homes like this move fast in [Neighborhood]. Reach out today and let&apos;s get you inside.&quot;</li>
            <li>&quot;Questions about this one or anything else in [Town]? I&apos;m [Agent Name] with [Brokerage], and I&apos;m happy to help.&quot;</li>
          </ul>
          <p>
            Selling video add-ons like this to agents? The guide to{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink> covers packaging it,
            and{" "}
            <BlogLink slug="how-much-to-charge-for-real-estate-video">how much to charge for real estate video</BlogLink>{" "}
            covers what the extra on-camera time is worth.
          </p>
        </>
      ),
    },
    {
      id: "compliance",
      title: "What compliance rules apply to agent intro videos?",
      tocLabel: "Compliance checklist",
      body: () => (
        <>
          <p>
            A listing video is an ad for the property and for the agent, so advertising rules apply. Check these before
            delivery.
          </p>
          <ul>
            <li>
              <strong>Name the brokerage.</strong> NAR&apos;s{" "}
              <Ext href={NAR_CODE}>Code of Ethics, Standard of Practice 12-5</Ext>, says REALTORS® shall not advertise real
              estate services without disclosing the firm&apos;s name in a reasonable and readily apparent manner. Every
              script above names the brokerage, and the end card should too. Many states have their own brokerage-name rules
              for ads; the agent&apos;s broker knows them.
            </li>
            <li>
              <strong>Describe the property, not the buyer.</strong> The Fair Housing Act,{" "}
              <Ext href={FAIR_HOUSING_3604}>42 U.S.C. 3604(c)</Ext>, makes it unlawful to publish an ad for a dwelling that
              indicates a preference, limitation or discrimination based on protected characteristics such as race,
              religion, sex, disability, familial status or national origin. Say &quot;four bedrooms and a fenced
              yard&quot;, not &quot;perfect for a young family&quot;.
            </li>
            <li>
              <strong>Keep it accurate.</strong> Article 12 of the same Code says REALTORS® shall present a true picture
              in their communications. Bedroom counts, square footage and price should match the listing.
            </li>
            <li>
              <strong>Make an unbranded cut if the MLS needs one.</strong> Many MLSs limit agent branding in the tour link.
              Export a version without the intro and contact card; see{" "}
              <SiteLink href="/glossary#branded-unbranded">branded and unbranded media</SiteLink> and the{" "}
              <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> guide.
            </li>
          </ul>
          <Callout tone="note" title="Not legal advice">
            <p>
              Advertising and fair housing rules vary by state and MLS and change over time. These scripts are starting
              points; the agent and their broker are responsible for final approval of their ads.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "filming-tips",
      title: "How do you film an agent intro that looks professional?",
      tocLabel: "Filming tips",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Send the script the day before",
                body: <>Agents who have read it twice need far fewer takes. Let them change words to sound like themselves.</>,
              },
              {
                title: "Use a teleprompter app or cue cards",
                body: <>A phone teleprompter under the lens keeps their eyes near the camera.</>,
              },
              {
                title: "Mic the agent",
                body: <>A wireless lavalier beats the camera&apos;s microphone in every room, especially echoey empty ones.</>,
              },
              {
                title: "Shoot in sections",
                body: <>Record one sentence at a time if needed and cut on movement; nobody has to nail it in one take.</>,
              },
              {
                title: "Frame with the home behind them",
                body: <>Front door, kitchen island or the view. The house is the star, so keep it visible.</>,
              },
              {
                title: "Get approval on the cut, not the script",
                body: <><BlogLink slug="best-video-review-approval-software">Send the edit for review</BlogLink> so the agent signs off on what will actually be published.</>,
              },
            ]}
          />
          <ProductCallout title="Get the agent's sign-off on the intro, pinned to the second">
            <p>
              With ShootPortal&apos;s <SiteLink href="/video-review-approval-software">video review and approval</SiteLink>,
              the agent watches the cut in your branded portal and <BlogLink slug="how-to-get-client-feedback-on-video">leaves comments at the exact timestamp</BlogLink>, such as
              &quot;say Harbor Realty here&quot;. You upload the next numbered version, resolve each note, and deliver the
              approved video in the same project.
            </p>
          </ProductCallout>
          <p>
            For tips on getting the final file to the agent, read{" "}
            <BlogLink slug="how-to-share-videos-with-clients">how to share videos with clients</BlogLink>, and for the
            vertical version, see <BlogLink slug="real-estate-reels-vertical-video">real estate Reels</BlogLink>.
          </p>
          <KeyTakeaways
            items={[
              <>Hello, where, one hook, handoff: four beats, under 30 seconds.</>,
              <>Name the brokerage in the script and on the end card.</>,
              <>Describe the home, never the kind of buyer.</>,
              <>Send the script early and mic the agent.</>,
              <>Get approval on the edited video before it goes public.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How long should a real estate agent intro be?",
      answerText:
        "Short: two to four sentences, roughly 15 to 50 words, which reads in well under 30 seconds. Viewers came to see the house, so get to the tour quickly and save contact details for the end card.",
      answer: (
        <p>
          Short: two to four sentences, roughly 15 to 50 words, which reads in well under 30 seconds. Viewers came to see
          the house, so get to the tour quickly and save contact details for the end card.
        </p>
      ),
    },
    {
      question: "Should the agent appear at the start or the end of a listing video?",
      answerText:
        "Either works. A short on-camera hello at the start builds trust, and a contact card at the end drives calls. For social cutdowns, many agents open with the best shot of the house and appear only at the end.",
      answer: (
        <p>
          Either works. A short on-camera hello at the start builds trust, and a contact card at the end drives calls. For
          social cutdowns, many agents open with the best shot of the house and appear only at the end.
        </p>
      ),
    },
    {
      question: "Do agent intro videos need the brokerage name?",
      answerText:
        "For REALTORS, yes. NAR's Code of Ethics Standard of Practice 12-5 requires the firm's name in advertising in a reasonable and readily apparent manner, and many states have their own rules. Put it in the script and on the end card.",
      answer: (
        <p>
          For REALTORS®, yes. NAR&apos;s Code of Ethics Standard of Practice 12-5 requires the firm&apos;s name in
          advertising in a reasonable and readily apparent manner, and many states have their own rules. Put it in the
          script and on the end card.
        </p>
      ),
    },
    {
      question: "What words should agents avoid in listing videos?",
      answerText:
        "Anything that describes who should live there instead of what the home has, such as 'perfect for a young couple' or 'ideal for families'. The Fair Housing Act bars ads that indicate a preference based on protected characteristics. Describe rooms, features and location instead.",
      answer: (
        <p>
          Anything that describes who should live there instead of what the home has, such as &quot;perfect for a young
          couple&quot; or &quot;ideal for families&quot;. The Fair Housing Act bars ads that indicate a preference based
          on protected characteristics. Describe rooms, features and location instead.
        </p>
      ),
    },
    {
      question: "What if the agent doesn't want to be on camera?",
      answerText:
        "Record the script as a voiceover over exterior and aerial footage, or use on-screen text with the agent's photo and contact card at the end. Scripts 6 and 9 in this guide are written to work as voiceover.",
      answer: (
        <p>
          Record the script as a voiceover over exterior and aerial footage, or use on-screen text with the agent&apos;s
          photo and contact card at the end. Scripts 6 and 9 in this guide are written to work as voiceover.
        </p>
      ),
    },
  ],
  related: ["real-estate-video-shot-list", "how-much-to-charge-for-real-estate-video", "real-estate-reels-vertical-video"],
  cta: {
    title: "Film the intro, get the agent's notes, deliver the final cut.",
    body: "Share listing videos in a branded portal, collect comments pinned to the timestamp on numbered versions, and deliver the approved cut with downloads that can unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
