import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const NAR_2024 =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const NAR_2026 =
  "https://www.nar.realtor/newsroom/first-time-home-buyer-share-inches-up-to-22-median-age-remains-at-record-high-of-40";
const NAR_STAGING = "https://www.nar.realtor/sites/default/files/2025-05/2025-profile-of-home-staging-05-06-2025.pdf";

export const article: BlogArticle = {
  slug: "what-agents-look-for-in-a-photographer",
  title: "What real estate agents look for in a photographer (and how to show it)",
  seoTitle: "What Real Estate Agents Look for in a Photographer",
  description:
    "NAR found 88% of sellers' agents say listing photos matter more to their clients. Here are 8 things agents check before booking and how to prove each one.",
  excerpt:
    "Agents hire for consistent, MLS-ready photos, but they rebook for everything around the photos: easy booking, clear prices, on-time arrival, fast and tidy delivery, and add-ons that help them win the next listing. Here is what agents look for, backed by NAR data, and how to show it before they ever call you.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-27",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "what real estate agents look for in a photographer",
  secondaryKeywords: [
    "how realtors choose a photographer",
    "what agents want from real estate photographers",
    "hiring a real estate photographer",
    "real estate photographer qualities",
    "how to impress real estate agents photographer",
    "why agents rebook a photographer",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of a hiring checklist on a teal background",
  },
  quickAnswer: {
    heading: "What do agents look for in a photographer?",
    points: [
      <>
        <strong>Consistent, MLS-ready photos,</strong> shown in a portfolio of real listings in their market.
      </>,
      <>
        <strong>Easy booking and clear prices:</strong> an open time and a total, without a phone call.
      </>,
      <>
        <strong>Reliability:</strong> on time, on brief, and a turnaround you state and keep.
      </>,
      <>
        <strong>Clean delivery:</strong> one branded link with MLS-size and full-size files, not a shared drive folder.
      </>,
      <>
        <strong>Extras that win listings:</strong> drone, video, property websites and social posts.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>What real estate agents look for in a photographer</strong> is consistent, MLS-ready photos first, then
        everything around them: easy booking, clear prices, reliability, fast and tidy delivery, and extras that help them win
        the next listing. Agents rarely judge on photos alone, because many portfolios look alike; they rebook the photographer
        who makes their week easier.
      </p>
      <p>
        That matters because listing photos carry real weight with the agent&apos;s own clients. In NAR&apos;s{" "}
        <Ext href={NAR_STAGING}>2025 Profile of Home Staging</Ext>, 88% of sellers&apos; agents said having photos of their
        listings was more or much more important to their clients. Below is what agents check, the data behind it, and how to
        prove each point before an agent ever calls you.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-photos",
      title: "Why do agents care so much about listing photos?",
      tocLabel: "Why photos matter",
      body: () => (
        <>
          <p>
            Because the buyer&apos;s first look at a home is almost always a photo. NAR&apos;s research puts numbers on it:
          </p>
          <ComparisonTable
            caption="NAR data on listing photos and how homes are found"
            columns={["Finding", "Figure", "Source"]}
            rows={[
              ["Buyers whose first step was looking at properties online", "43%", <Ext key="a" href={NAR_2024}>NAR 2024 Profile</Ext>],
              ["Buyers who found the home they bought online", "51%", <Ext key="b" href={NAR_2024}>NAR 2024 Profile</Ext>],
              ["Buyers who found photos very useful on websites", "41%", <Ext key="c" href={NAR_2024}>NAR 2024 Profile</Ext>],
              ["Sellers' agents: photos more or much more important to clients", "88%", <Ext key="d" href={NAR_STAGING}>NAR 2025 Staging Profile</Ext>],
              ["Buyers' agents: photos more or much more important to clients", "73%", <Ext key="e" href={NAR_STAGING}>NAR 2025 Staging Profile</Ext>],
              ["Sellers' agents who recommended professional photos to sellers", "76%", <Ext key="f" href={NAR_STAGING}>NAR 2025 Staging Profile</Ext>],
            ]}
          />
          <p>
            Sellers also pick agents on marketing. In the same 2024 profile, helping market the home was the task sellers most
            wanted from their agent (22%), and 92% of sellers used an agent in NAR&apos;s{" "}
            <Ext href={NAR_2026}>2026 Profile</Ext>. Your photos are part of how an agent wins the listing appointment, not just
            how they fill the MLS. More figures are in our <BlogLink slug="real-estate-photography-statistics">real estate
            photography statistics</BlogLink> roundup.
          </p>
        </>
      ),
    },
    {
      id: "what-they-check",
      title: "What do agents check before they book a photographer?",
      tocLabel: "The 8 things agents check",
      body: () => (
        <>
          <h3>1. Consistent, MLS-ready quality</h3>
          <p>
            Straight verticals, clean windows, true color, every room covered. Agents need the 40th listing to look like the
            first, so they look for a portfolio of real homes in their price range, not three hero shots. Know your
            board&apos;s photo rules too; see <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>.
          </p>
          <h3>2. Booking without a phone call</h3>
          <p>
            Agents book between showings. If they can see an open time and book it on their phone, you win the job over the
            photographer who replies tomorrow. Online booking is also how you show you can handle volume.
          </p>
          <h3>3. Clear prices up front</h3>
          <p>
            &quot;Contact for pricing&quot; makes a busy agent leave. A total they can see before booking, travel included,
            removes the back-and-forth. A free instant quote on my website set my own business apart on the Gulf Coast of
            Alabama.
          </p>
          <h3>4. Reliability</h3>
          <p>
            On time, prepared, and done when you said. Agents have sellers waiting and a go-live date. State a{" "}
            <BlogLink slug="real-estate-photography-turnaround-time">turnaround time</BlogLink> you can always keep, and send
            reminders so nobody forgets the shoot.
          </p>
          <h3>5. Delivery that looks professional</h3>
          <p>
            One link, branded, with MLS-size files for the listing and full-size files for print. When I sent agents a Google
            Drive folder, it looked unprofessional next to the photos inside it. Our guide to the{" "}
            <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fastest way to deliver real estate photos</BlogLink>{" "}
            covers the options.
          </p>
          <h3>6. Easy payment</h3>
          <p>
            A clear invoice with a pay button, card or bank, and a receipt their office can file. Brokerages may also ask for a
            W-9; see <BlogLink slug="send-w9-to-brokerage">how to send a W-9 to a brokerage securely</BlogLink>.
          </p>
          <h3>7. Extras that help them win listings</h3>
          <p>
            Drone photos and video, twilight shots, a property website and ready-made social posts. Each one is something the
            agent can show a seller at the next listing appointment. Drone work for pay needs an FAA Part 107 certificate.
          </p>
          <h3>8. Proof from other agents</h3>
          <p>
            Reviews from agents they know, on Google and your website. A review link with a QR code makes asking easy; see{" "}
            <BlogLink slug="how-to-get-reviews-from-real-estate-agents">how to get reviews from real estate agents</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "how-to-show",
      title: "How do I show agents I meet each standard?",
      tocLabel: "How to prove it",
      body: () => (
        <>
          <p>Agents check you online before they reply to your email, so put the proof where they look:</p>
          <ComparisonTable
            caption="What agents look for and the proof to show"
            columns={["They look for", "Show it with"]}
            rows={[
              ["Consistent quality", "A portfolio of full listings in your towns, updated monthly"],
              ["Easy booking", "A Book a Shoot button on every page, with open times"],
              ["Clear prices", "Published packages or an instant estimate, travel included"],
              ["Reliability", "Your stated turnaround and an automatic reminder before each shoot"],
              ["Professional delivery", "A sample delivery link you can send in your first email"],
              ["Easy payment", "Online pay links, card or bank, with receipts"],
              ["Extras", "A sample property website and social post from a real listing"],
              ["Proof", "Agent reviews on your Google Business Profile and website"],
            ]}
          />
          <KeyTakeaways
            title="Before you email a new agent"
            items={[
              "Check that your website loads fast on a phone and has a booking button above the fold.",
              "Have a sample delivery link and a sample property website ready to paste.",
              <>
                Make it easy for them to order. A clear <SiteLink href="/resources/real-estate-photography-order-form">real
                estate photography order form</SiteLink> beats a long email thread.
              </>,
              <>
                Print a review card with the free <SiteLink href="/tools/google-review-qr-code-generator">Google review QR code
                generator</SiteLink>.
              </>,
            ]}
          />
          <p>
            Then reach out. Our <BlogLink slug="cold-email-templates-real-estate-agents">cold email templates for real estate
            agents</BlogLink> and the guide on <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate
            photography clients</BlogLink> cover the outreach.
          </p>
        </>
      ),
    },
    {
      id: "questions",
      title: "What questions will an agent ask a new photographer?",
      tocLabel: "Questions agents ask",
      body: () => (
        <>
          <p>
            The first call with a new agent is short and practical. Have a one-line answer ready for each of these, and put the
            same answers on your website so the call never has to happen:
          </p>
          <ul>
            <li>
              <strong>&quot;When can you shoot, and when do I get the photos?&quot;</strong> Give your usual lead time and your
              delivery promise, and say what happens if weather moves a shoot. See{" "}
              <BlogLink slug="real-estate-photography-bad-weather">real estate photography in bad weather</BlogLink>.
            </li>
            <li>
              <strong>&quot;What does a typical listing cost?&quot;</strong> Quote your most common package and how travel is
              priced, then point to the estimate on your site.
            </li>
            <li>
              <strong>&quot;Do you need me or the seller there?&quot;</strong> Say whether you need access only, and send a prep
              list the seller can follow. Our{" "}
              <BlogLink slug="how-to-prepare-home-for-real-estate-photos">home prep checklist</BlogLink> is written for that.
            </li>
            <li>
              <strong>&quot;Can you do drone, video or twilight?&quot;</strong> Answer yes or no, with a sample of each you
              offer.
            </li>
            <li>
              <strong>&quot;Who owns the photos?&quot;</strong> Explain your license in plain words: the agent can market the
              listing, and you keep the copyright. See{" "}
              <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink>.
            </li>
            <li>
              <strong>&quot;How do I pay, and does my brokerage need anything?&quot;</strong> Name the payment methods and have
              your W-9 ready to send.
            </li>
          </ul>
          <p>
            Agents talk to each other. The photographer whose answers are short, written down and the same every time is the one
            they recommend to the next agent in the office.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal help you meet what agents expect?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal covers the parts around the photos, so the agent&apos;s experience matches your work:
          </p>
          <ul>
            <li>
              <strong>A business website</strong> in one of six designs, with a portfolio you publish from delivered projects
              and a page for each town you serve.
            </li>
            <li>
              <strong>A Book a Shoot form</strong> with address lookup and an instant estimate from your prices, including a travel
              fee from the real driving distance.
            </li>
            <li>
              <strong>Instant Booking:</strong> agents pick an open time that already allows for your other shoots and the drive
              between them. Shoot reminders go out by email.
            </li>
            <li>
              <strong>Branded delivery</strong> with MLS-size (2048px), full-size and ZIP downloads, optionally locked until the
              invoice is paid. Agents never create an account.
            </li>
            <li>
              <strong>Property websites and a Social Media Kit</strong> built from each listing, which you can include or sell.
            </li>
            <li>
              <strong>A Google review link with a QR code</strong> in the SEO and Visibility dashboard.
            </li>
          </ul>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the instant estimate an agent sees right after requesting a shoot.">
            <AppScreen view="portal-estimate" />
          </Figure>
          <ProductCallout
            title="Give agents an instant quote, an open time and a branded delivery link"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Your website quotes each address with travel priced from the drive, agents book a time that fits your route, and
              photos arrive in your branded portal with MLS-size downloads.
            </p>
          </ProductCallout>
          <Callout tone="note" title="What it won't do for you">
            <p>
              ShootPortal doesn&apos;t create floor plans or 3D tours (it embeds Matterport, Kuula and CloudPano tours), doesn&apos;t
              deliver to Zillow Showcase, and sends email rather than text reminders.
            </p>
          </Callout>
          <p>
            See the <SiteLink href="/real-estate-photography-website">real estate photography website builder</SiteLink> for the
            full website and booking features.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the finished listing gallery the agent opens from one link.">
            <AppScreen view="portal-gallery" />
          </Figure>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do agents care more about price or quality?",
      answerText:
        "Both, but quality is the entry ticket and reliability keeps the account. An agent who books every week will often pay a little more for a photographer who never misses a deadline and makes booking and delivery easy.",
      answer: (
        <p>
          Both, but quality is the entry ticket and reliability keeps the account. An agent who books every week will often pay
          a little more for a photographer who never misses a deadline and makes booking and delivery easy. See{" "}
          <BlogLink slug="compete-with-cheap-real-estate-photographers">competing with cheap real estate photographers</BlogLink>.
        </p>
      ),
    },
    {
      question: "Do I need a website to get real estate agent clients?",
      answerText:
        "In practice, yes. Agents look you up before they reply, and a website with a portfolio, prices and a booking button answers their questions without a call.",
      answer: (
        <p>
          In practice, yes. Agents look you up before they reply, and a website with a portfolio, prices and a booking button
          answers their questions without a call.
        </p>
      ),
    },
    {
      question: "How many photos do agents expect per listing?",
      answerText:
        "It depends on the home and the MLS. Ask the agent and check your board's limit, then cover every room and the best exterior angles. Our guide on how many photos for a real estate listing breaks it down by home size.",
      answer: (
        <p>
          It depends on the home and the MLS. Ask the agent and check your board&apos;s limit, then cover every room and the
          best exterior angles. Our guide on{" "}
          <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos for a real estate listing</BlogLink> breaks
          it down by home size.
        </p>
      ),
    },
    {
      question: "Should I offer drone photos to every agent?",
      answerText:
        "Offer them where they help the listing: acreage, waterfront, views and neighborhoods with amenities. Flying for pay requires an FAA Part 107 certificate, so get licensed before you sell it.",
      answer: (
        <p>
          Offer them where they help the listing: acreage, waterfront, views and neighborhoods with amenities. Flying for pay
          requires an FAA Part 107 certificate, so <BlogLink slug="how-to-get-part-107-license">get licensed</BlogLink> before
          you sell it.
        </p>
      ),
    },
    {
      question: "What makes agents stop using a photographer?",
      answerText:
        "Missed or late deliveries, inconsistent editing, slow replies and messy handoffs. Most of those are process problems, not camera problems, which is why booking, reminders and delivery deserve as much attention as your editing.",
      answer: (
        <p>
          Missed or late deliveries, inconsistent editing, slow replies and messy handoffs. Most of those are process problems,
          not camera problems, which is why booking, reminders and delivery deserve as much attention as your editing.
        </p>
      ),
    },
  ],
  related: ["how-to-get-real-estate-photography-clients", "cold-email-templates-real-estate-agents", "real-estate-photography-statistics"],
  cta: {
    title: "Make booking and delivery the reason agents rebook",
    body: "A website that quotes and books each address, reminders before every shoot, and branded MLS-ready delivery that unlocks when they pay.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
