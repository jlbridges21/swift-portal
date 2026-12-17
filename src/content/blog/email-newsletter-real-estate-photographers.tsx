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

const FTC_CANSPAM = "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business";
const MAILCHIMP = "https://mailchimp.com/pricing/marketing/";
const MAILERLITE = "https://www.mailerlite.com/pricing";
const KIT = "https://kit.com/pricing";

export const article: BlogArticle = {
  slug: "email-newsletter-real-estate-photographers",
  title: "Email marketing for photographers: newsletter ideas that keep real estate agents booking",
  seoTitle: "Email marketing for photographers: 12 newsletter ideas",
  description:
    "CAN-SPAM covers business email too: include your postal address and honor opt-outs within 10 business days. Get 12 newsletter ideas for agents and a template.",
  excerpt:
    "A short monthly email keeps you in front of every agent who has booked you, so they call you first when the next listing comes. Here are 12 newsletter ideas that agents actually read, the CAN-SPAM basics, free email tools compared, and a copyable template.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-04",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "email marketing for photographers",
  secondaryKeywords: [
    "email newsletter ideas for photographers",
    "real estate photography newsletter",
    "photography newsletter ideas",
    "email marketing for real estate photographers",
    "newsletter for real estate agents from photographer",
    "best email marketing for photographers",
    "CAN-SPAM for photographers",
  ],
  readingMinutes: 8,
  cover: {
    variant: "automation",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of an email flowing through automated steps to a booked calendar on a teal background",
  },
  quickAnswer: {
    heading: "What works for email marketing for real estate photographers?",
    points: [
      <>
        <strong>Send one short email a month</strong> to agents who have booked or asked about a shoot. Keep it to one
        idea and one call to action.
      </>,
      <>
        <strong>Lead with useful content:</strong> listing prep tips, seasonal shoot reminders, a featured listing,
        new services.
      </>,
      <>
        <strong>Follow CAN-SPAM:</strong> include your postal address, a working unsubscribe, honest subject lines, and
        honor opt-outs within 10 business days.
      </>,
      <>
        <strong>Free tools are enough to start:</strong> Mailchimp, MailerLite and Kit all have free plans as of
        December 2026.
      </>,
      <>
        <strong>Measure replies and bookings,</strong> not just opens.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Email marketing for photographers</strong> who shoot real estate comes down to one job: staying in
        front of agents between listings so they book you, not whoever they saw last. A short monthly newsletter with a
        useful tip, a seasonal reminder and one booking link does that better than sporadic promotions.
      </p>
      <p>
        Agents list homes in bursts. Between listings they forget vendors, switch to a teammate&apos;s photographer or
        try someone cheaper. Below are 12 newsletter ideas that agents actually read, the CAN-SPAM rules that apply to
        business email, three free tools compared, and a template you can copy for your first send.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-email-agents",
      title: "Why should real estate photographers email agents at all?",
      tocLabel: "Why email agents",
      body: () => (
        <>
          <p>
            Most of your revenue comes from repeat agents. Email is the one channel you control: no algorithm decides
            whether agents see it, and your list stays yours if a social platform changes. It also costs little. A
            monthly email to a list of past and current clients takes about an hour to write once you have a template.
          </p>
          <p>
            Keep newsletters separate from cold outreach. A newsletter goes to agents who have booked you or asked
            about a shoot; cold emails to new agents are a different job, covered in our{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>.
            Mixing the two (adding strangers to your newsletter) hurts deliverability and annoys people.
          </p>
        </>
      ),
    },
    {
      id: "can-spam-rules",
      title: "What does CAN-SPAM require for emails to agents?",
      tocLabel: "CAN-SPAM basics",
      body: () => (
        <>
          <p>
            The FTC&apos;s <Ext href={FTC_CANSPAM}>CAN-SPAM compliance guide</Ext> says the law covers commercial email
            and makes no exception for business-to-business email, so newsletters to agents count. The main rules:
          </p>
          <ul>
            <li>Don&apos;t use false or misleading header information or deceptive subject lines.</li>
            <li>Identify the message as an ad when it is one.</li>
            <li>Include your valid physical postal address (a P.O. box or registered private mailbox works).</li>
            <li>Tell recipients how to opt out, and keep that opt-out working for at least 30 days after you send.</li>
            <li>Honor opt-out requests within 10 business days.</li>
          </ul>
          <p>
            The FTC lists penalties of up to $53,088 for each separate email in violation. Every mainstream email tool
            adds an unsubscribe link and your address to the footer, which covers most of this automatically. Rules and
            penalty amounts change; check the FTC page for the current version. This is not legal advice.
          </p>
        </>
      ),
    },
    {
      id: "newsletter-ideas",
      title: "12 email newsletter ideas for real estate photographers",
      tocLabel: "12 newsletter ideas",
      body: () => (
        <>
          <p>
            Each idea below is one email. Pick a theme a month and you have a year of newsletters. The subject lines
            are examples; adjust them to your market.
          </p>
          <ComparisonTable
            caption="Newsletter ideas for real estate photographers, with example subject lines"
            columns={["Idea", "What goes in it", "Example subject line"]}
            rows={[
              ["1. Listing prep checklist", "A short list agents can forward to sellers", "The 10-minute prep list your sellers will actually use"],
              ["2. Featured listing", "One recent shoot, 3 photos, what made it work", "How we shot a 2-bedroom condo to look twice its size"],
              ["3. Seasonal reminder", "Spring lawns, fall color, holiday decor guidance", "Spring listings: when to book exterior photos"],
              ["4. Twilight season", "When twilight shoots happen this month and what they add", "Twilight shoots are back on the calendar"],
              ["5. New service", "One add-on, a sample and a price", <>Now offering <BlogLink key="n5" slug="real-estate-reels-vertical-video">vertical listing Reels</BlogLink></>],
              ["6. Booking tips", "Lead time, busy days, how to book", "How to get your preferred shoot time in spring"],
              ["7. Before and after", "A phone photo next to the finished shot", "Same room, two photos"],
              ["8. Agent spotlight", "A client agent and their listing, with permission", "Meet one of our agents"],
              ["9. Market-ready drone tips", <>What <BlogLink key="n9" slug="real-estate-drone-photography-tips">aerials show</BlogLink> for different property types</>, "When a listing needs aerial photos"],
              ["10. Referral reminder", "Your referral offer in two sentences", "Know an agent who needs photos?"],
              ["11. Year in review", "Number of homes shot, favorite images, thank you", "Thank you for this year"],
              ["12. Schedule and price update", "Holiday hours, new packages, any price change with notice", "Our holiday schedule and 2027 packages"],
            ]}
          />
          <h3>Ideas that tend to get replies</h3>
          <p>
            Practical content beats promotion. A prep list agents can forward to sellers is useful every time they list;
            our guide to <BlogLink slug="how-to-prepare-home-for-real-estate-photos">preparing a home for real estate photos</BlogLink>{" "}
            is a good starting point to adapt. Seasonal emails work because they answer a question agents already have,
            such as <BlogLink slug="twilight-real-estate-photography">when twilight shoots are possible</BlogLink>; the{" "}
            <SiteLink href="/tools/twilight-photo-time-calculator">twilight photo time calculator</SiteLink> gives you
            exact times to quote in that month&apos;s email.
          </p>
          <h3>Ideas that sell without feeling salesy</h3>
          <p>
            A new add-on with a real sample (a virtual twilight, a vertical Reel, a property website) introduces a
            service agents may not know you offer. Our guide to{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">real estate photography upsells</BlogLink> lists what to
            feature. A short referral reminder once or twice a year fits naturally too; see{" "}
            <BlogLink slug="photographer-referral-program-ideas">photography referral program ideas</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "email-tools",
      title: "Which email marketing tool should a photographer use?",
      tocLabel: "Email tools compared",
      body: () => (
        <>
          <p>
            For a list of a few dozen to a few hundred agents, a free plan is enough. Prices below come from each
            vendor&apos;s official pricing page, checked December 16, 2026.
          </p>
          <ComparisonTable
            caption="Free email marketing plans for photographers, compared"
            columns={["Tool", "Free plan", "Lowest paid plan listed", "Good fit when"]}
            rows={[
              [<Ext key="mc" href={MAILCHIMP}>Mailchimp</Ext>, "Up to 250 contacts; 500 sends a month (250 a day)", "Essentials from $13/month (shown for the first 12 months)", "You want the most templates and integrations"],
              [<Ext key="ml" href={MAILERLITE}>MailerLite</Ext>, "Up to 250 subscribers; 2,500 emails a month", "Comfort from $12/month", "You want a simple editor and more free sends"],
              [<Ext key="kit" href={KIT}>Kit</Ext>, "Up to 10,000 subscribers", "Creator $33/month at 1,000 subscribers ($390 billed annually)", "Your list is growing past a few hundred"],
            ]}
            note="Prices and limits change often; check each pricing page before you sign up. Paid tiers scale with list size."
          />
          <p>
            Whatever you pick, set up your sending domain (most tools walk you through it) so emails come from your
            business address rather than a free Gmail account, and keep the design plain. Agents read on phones; one
            column, one image and one button is plenty.
          </p>
        </>
      ),
    },
    {
      id: "set-up-first-newsletter",
      title: "How to set up your first newsletter in an afternoon",
      tocLabel: "Set up in an afternoon",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Export your agent list",
                body: <>Pull name, email and company for every agent who has booked or requested a shoot. Leave out anyone who only appears in a cold-outreach list.</>,
              },
              {
                title: "Tag active and lapsed agents",
                body: <>Active agents booked recently; lapsed agents haven&apos;t booked in a few months. Lapsed agents get a short &quot;we&apos;d love to shoot your next listing&quot; line.</>,
              },
              {
                title: "Import into your email tool",
                body: <>Upload the CSV, map the columns, and confirm the footer shows your postal address and an unsubscribe link.</>,
              },
              {
                title: "Write from the template below",
                body: <>One idea, one or two photos, one booking link. Aim for under 200 words.</>,
              },
              {
                title: "Send on a weekday morning, monthly",
                body: <>Pick a day and stick to it. Consistency matters more than the exact time.</>,
              },
              {
                title: "Track replies and bookings",
                body: <>Open rates are unreliable on many phones. Count replies, booking requests in the next week, and unsubscribes.</>,
              },
            ]}
          />
          <Callout tone="tip" title="Copyable newsletter template">
            <p>
              <strong>Subject:</strong> Spring listings: when to book exterior photos
            </p>
            <p>
              Hi [First name], spring is when lawns green up and listing volume picks up. Three quick tips for your
              next exterior shoot: book for a clear morning, ask sellers to move cars and trash bins the night before,
              and plan aerials while trees are leafing out. [One photo from a recent shoot.] Our calendar fills fastest
              Thursday to Saturday, so request a time early: [booking link]. Thanks for trusting us with your listings.
              [Your name, business, phone]
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "keep-the-list-clean",
      title: "Where should your agent list live?",
      tocLabel: "Keeping the list current",
      body: () => (
        <>
          <p>
            Your newsletter is only as good as your list. If agents live in your phone, your inbox and a spreadsheet,
            the newsletter list goes stale fast. Keep one client record per agent, with their company and how they found
            you, and export from there each month before you send. Our guide to{" "}
            <BlogLink slug="real-estate-photography-client-management">real estate photography client management</BlogLink>{" "}
            covers what to track.
          </p>
          <ProductCallout title="Export a clean agent list for your newsletter each month">
            <p>
              ShootPortal&apos;s <SiteLink href="/real-estate-photography-crm">client CRM</SiteLink> fills itself in when
              agents request shoots from your website. Select clients and export them to CSV with name, email, phone,
              company, referral source, project counts and last activity (plus lifetime revenue for users allowed to
              see money), then import that file into Mailchimp, MailerLite or Kit. ShootPortal sends project emails such
              as estimates, invoices and delivery notices; it doesn&apos;t send newsletters, so keep a separate email
              tool for those.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              "Email only agents who have booked or asked about a shoot.",
              "One idea, one photo, one booking link, once a month.",
              "Include your postal address and a working unsubscribe link.",
              "A free plan from Mailchimp, MailerLite or Kit is enough to start.",
              "Judge the newsletter on replies and bookings.",
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How often should a real estate photographer send a newsletter?",
      answerText:
        "Once a month is a good default. It keeps you in front of agents between listings without crowding their inbox. Add an extra email only for something time-sensitive, such as holiday hours or a new service launch.",
      answer: (
        <p>
          Once a month is a good default. It keeps you in front of agents between listings without crowding their
          inbox. Add an extra email only for something time-sensitive, such as holiday hours or a new service launch.
        </p>
      ),
    },
    {
      question: "Does CAN-SPAM apply to emails sent to real estate agents?",
      answerText:
        "Yes. The FTC's compliance guide says CAN-SPAM makes no exception for business-to-business email. Include your postal address, a working opt-out, honest subject lines, and honor opt-outs within 10 business days. This is not legal advice; check the FTC page for current rules.",
      answer: (
        <p>
          Yes. The FTC&apos;s compliance guide says CAN-SPAM makes no exception for business-to-business email. Include
          your postal address, a working opt-out, honest subject lines, and honor opt-outs within 10 business days. This
          is not legal advice; check the FTC page for current rules.
        </p>
      ),
    },
    {
      question: "What is the best free email marketing tool for photographers?",
      answerText:
        "For a small agent list, MailerLite's free plan allows 250 subscribers and 2,500 emails a month, Mailchimp's allows 250 contacts and 500 sends a month, and Kit's free plan allows up to 10,000 subscribers, as listed on December 16, 2026. Pick the editor you find easiest.",
      answer: (
        <p>
          For a small agent list, MailerLite&apos;s free plan allows 250 subscribers and 2,500 emails a month,
          Mailchimp&apos;s allows 250 contacts and 500 sends a month, and Kit&apos;s free plan allows up to 10,000
          subscribers, as listed on December 16, 2026. Pick the editor you find easiest.
        </p>
      ),
    },
    {
      question: "Can I add agents I've never worked with to my newsletter?",
      answerText:
        "It's better not to. A newsletter works for agents who know you. Reach new agents with short, personal cold emails that follow CAN-SPAM, and add them to the newsletter only after they book or ask to hear from you.",
      answer: (
        <p>
          It&apos;s better not to. A newsletter works for agents who know you. Reach new agents with short, personal
          cold emails that follow CAN-SPAM, and add them to the newsletter only after they book or ask to hear from you.
        </p>
      ),
    },
    {
      question: "What should I measure to know if my newsletter works?",
      answerText:
        "Count replies, booking requests in the week after each send, and unsubscribes. Open rates are unreliable because many email apps load images automatically. If bookings from lapsed agents rise in the months you send, the newsletter is doing its job.",
      answer: (
        <p>
          Count replies, booking requests in the week after each send, and unsubscribes. Open rates are unreliable
          because many email apps load images automatically. If bookings from lapsed agents rise in the months you send,
          the newsletter is doing its job.
        </p>
      ),
    },
  ],
  related: [
    "cold-email-templates-real-estate-agents",
    "photographer-referral-program-ideas",
    "real-estate-photography-client-management",
  ],
  cta: {
    title: "Keep every agent on one record, ready for your next newsletter.",
    body: "Agents who request shoots from your website land in your CRM automatically, with their projects, activity and referral source, and you can export the list to CSV for your email tool.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
