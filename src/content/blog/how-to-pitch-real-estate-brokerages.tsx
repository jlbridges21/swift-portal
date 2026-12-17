import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const NAR_BUYERS_2024 =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const FAA_PART_107 = "https://www.faa.gov/uas/commercial_operators";
const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";

export const article: BlogArticle = {
  slug: "how-to-pitch-real-estate-brokerages",
  title: "How to Pitch Real Estate Brokerages: Win Office-Wide Photography Clients",
  seoTitle: "How to Pitch Real Estate Brokerages for Photography Work",
  description:
    "NAR's 2024 buyer profile found photos were the website feature buyers rated most useful (41%). Pitch brokerages with this one-page outline, offers and terms.",
  excerpt:
    "How real estate photographers win brokerage-level work: who decides at an office, what to offer (preferred vendor status, volume pricing, headshot days, a talk at the sales meeting), a one-page pitch outline, whether to invoice the agent or the brokerage, and how to follow up and keep the account.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to pitch real estate brokerages",
  secondaryKeywords: [
    "pitch real estate brokerage photography",
    "preferred vendor real estate brokerage",
    "real estate photography brokerage deal",
    "how to get real estate offices as clients",
    "volume pricing real estate photography",
    "real estate office headshots",
    "present at real estate sales meeting",
    "invoice brokerage net 30",
  ],
  readingMinutes: 9,
  cover: {
    variant: "funnel",
    tint: "indigo",
    label: "Brokerages",
    alt: "Illustration of a sales funnel narrowing to a single client on an indigo background",
  },
  quickAnswer: {
    heading: "How do photographers win brokerage clients?",
    points: [
      <>
        <strong>Find the decision maker:</strong> usually the managing broker, or the marketing director at larger
        firms.
      </>,
      <>
        <strong>Offer the office something,</strong> such as preferred vendor status, volume pricing, a headshot day or
        a short talk at the sales meeting.
      </>,
      <>
        <strong>Bring a one-page pitch</strong> with services, turnaround, proof, insurance and how booking and billing
        work.
      </>,
      <>
        <strong>Agree who pays:</strong> most agents pay per listing; if the brokerage pays, put terms like net 30 in
        writing.
      </>,
      <>
        <strong>Follow up on a schedule</strong> and earn the agents one listing at a time.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Here is how to pitch real estate brokerages for photography work: find the person who chooses vendors for
        the office (usually the managing broker or marketing director), offer something that helps the whole office, leave
        a one-page pitch, and agree up front whether the agent or the brokerage pays. Then win the individual agents one
        listing at a time.
      </p>
      <p>
        A brokerage relationship rarely means a contract for every listing. In most offices, agents still choose and pay
        for their own marketing. What the brokerage can give you is access: a spot on the preferred vendor list, ten
        minutes at a sales meeting, and the broker&apos;s recommendation to new agents. That&apos;s worth more than a
        hundred cold emails. This guide covers who to talk to, what to offer, the pitch itself, billing and follow-up.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-brokerages",
      title: "Why pitch a brokerage instead of individual agents?",
      tocLabel: "Why brokerages",
      body: () => (
        <>
          <p>
            Brokerages care about how listings look because it reflects on their brand, and buyers look at photos first.
            In NAR&apos;s <Ext href={NAR_BUYERS_2024}>2024 Profile of Home Buyers and Sellers highlights</Ext>, photos
            topped the list of website features buyers found very useful (41 percent). A broker who sees dark, crooked
            phone photos on their listings has a reason to point agents toward someone better.
          </p>
          <ComparisonTable
            caption="Brokerage pitch vs agent-by-agent outreach"
            columns={["", "Pitching the brokerage", "Pitching agents one by one"]}
            rows={[
              ["Reach", "Many agents through one introduction", "One agent per conversation"],
              ["Speed to first job", "Slower: meetings, approvals", "Faster: one agent, one listing"],
              ["Credibility", "The broker's recommendation carries weight", "You build it yourself, listing by listing"],
              ["Who pays", "Usually still each agent, sometimes the office", "The agent"],
              ["Risk", "One relationship can sour many", "Spread across many clients"],
            ]}
          />
          <p>
            Do both. The brokerage opens the door, and your work with individual agents keeps it open. Our broader guide
            on <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            covers the agent side.
          </p>
        </>
      ),
    },
    {
      id: "who-decides",
      title: "Who decides on vendors at a real estate brokerage?",
      tocLabel: "Who decides",
      body: () => (
        <>
          <p>
            Titles vary by firm size, so ask an agent you already shoot for who handles vendors. These are the usual
            people, and what each one cares about.
          </p>
          <ComparisonTable
            caption="Who to talk to at a brokerage"
            columns={["Role", "What they decide", "What they care about"]}
            rows={[
              ["Managing or principal broker", "Vendor lists, sales meeting agendas, office-paid marketing", "Brand, agent retention, compliance"],
              ["Marketing director (larger firms)", "Brand standards, listing marketing packages", "Consistent quality, brand rules, reporting"],
              ["Office manager or administrator", "Scheduling, office events, paying office invoices", "Easy booking, clean invoices, W-9 on file"],
              ["Team leader", "What the team's agents and assistants order", "Volume, speed, one point of contact"],
              ["Listing or transaction coordinator", "Who actually books the shoot", "Simple booking, reliable turnaround"],
            ]}
          />
          <p>
            In a small office the broker may be all of these. At a franchise office, brand standards may come from the
            franchise and vendor decisions from the local owner. Start with the broker unless an agent tells you otherwise.
          </p>
        </>
      ),
    },
    {
      id: "what-to-offer",
      title: "What can a photographer offer a brokerage?",
      tocLabel: "What to offer",
      body: () => (
        <>
          <p>
            Offer the office something an individual agent can&apos;t get, without giving away your margin. Pick two or
            three of these:
          </p>
          <ul>
            <li>
              <strong>Preferred vendor status.</strong> A spot on the office&apos;s vendor list or intranet, in return for
              your standard quality, turnaround and a named contact.
            </li>
            <li>
              <strong><BlogLink slug="real-estate-photography-pricing-guide">Volume pricing</BlogLink>.</strong> A tier that applies when the office books a set number of shoots per month
              across all agents. Tie it to volume you can count, not a promise.
            </li>
            <li>
              <strong>Office headshot day.</strong> Set up in the conference room and shoot every agent in one visit. It
              puts you in front of each agent and is easy for the broker to say yes to.
            </li>
            <li>
              <strong>A training slot at the sales meeting.</strong> Ten to fifteen minutes on how to prepare a home for
              photos, with a handout. Teach, don&apos;t pitch. Our guide on{" "}
              <BlogLink slug="how-to-prepare-home-for-real-estate-photos">preparing a home for real estate photos</BlogLink>{" "}
              is a ready outline.
            </li>
            <li>
              <strong>A new-agent starter offer.</strong> New agents need a photographer and don&apos;t have one yet. Brokers
              like anything that helps new agents get their first listings out. Once agents book, our guide to{" "}
              <BlogLink slug="how-to-upsell-real-estate-agents">real estate photography upsells</BlogLink> covers raising
              the value of each order.
            </li>
          </ul>
          <Callout tone="note" title="Check the office's rules">
            <p>
              Some brokerages have rules about vendor relationships, gifts and co-marketing. Ask the broker what&apos;s
              allowed before you offer anything beyond pricing and training.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "one-page-pitch",
      title: "What goes in a one-page brokerage pitch?",
      tocLabel: "One-page pitch outline",
      body: () => (
        <>
          <p>
            Bring a single page, printed and as a PDF. Brokers skim, so the outline below fits on one side.
          </p>
          <Figure caption="One-page brokerage pitch outline. Replace the brackets with your details.">
            <DocumentCard eyebrow="One-page pitch" title="[Business name] for [Brokerage name]">
              <p>
                <strong>1. One line on who you are:</strong> real estate photography, drone and video for [towns].
              </p>
              <p>
                <strong>2. Services and turnaround:</strong> what you shoot and when agents get the files.
              </p>
              <p>
                <strong>3. Credentials:</strong> FAA Part 107 certificate for drone work, business insurance, years shooting.
              </p>
              <p>
                <strong>4. The office offer:</strong> preferred vendor terms, volume tier, headshot day or training slot.
              </p>
              <p>
                <strong>5. Proof:</strong> a portfolio link or QR code and two short quotes from agents.
              </p>
              <p>
                <strong>6. How it works:</strong> how agents book, how they receive files, how billing works.
              </p>
              <p>
                <strong>7. Next step:</strong> one specific ask, such as ten minutes at the next sales meeting.
              </p>
            </DocumentCard>
          </Figure>
          <p>
            Only list credentials you hold. Commercial drone flights require an FAA Remote Pilot Certificate under the
            FAA&apos;s <Ext href={FAA_PART_107}>Part 107 rules</Ext>. For the proof section, link a{" "}
            <BlogLink slug="real-estate-photography-portfolio">real estate photography portfolio</BlogLink> that shows
            the kind of listings the office sells. Our guide to{" "}
            <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink> covers the coverage
            brokerages tend to ask about.
          </p>
        </>
      ),
    },
    {
      id: "get-the-meeting",
      title: "How do you get a meeting with a managing broker?",
      tocLabel: "Getting the meeting",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Start with an agent who already likes your work",
                body: "Ask them to introduce you to their broker, or to mention you at the sales meeting. A warm introduction beats any cold email.",
              },
              {
                title: "Send a short, specific email",
                body: (
                  <>
                    Name an agent in the office you&apos;ve worked with, attach the one-pager, and ask for ten minutes. Our{" "}
                    <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>{" "}
                    adapt well to brokers.
                  </>
                ),
              },
              {
                title: "Offer the training slot first",
                body: "Brokers fill sales meeting agendas every week. A useful talk is easier to accept than a vendor pitch.",
              },
              {
                title: "Drop off something useful",
                body: "A printed prep checklist for sellers with your logo and booking link, left with the front desk, gets passed around.",
              },
            ]}
          />
          <p>
            Keep the first meeting about them: how their agents handle photography today, what goes wrong, and what the
            broker wishes were better. Then show how you fix that.
          </p>
        </>
      ),
    },
    {
      id: "who-pays",
      title: "Should you invoice the agent or the brokerage?",
      tocLabel: "Invoicing agent vs brokerage",
      body: () => (
        <>
          <p>
            Settle this before the first shoot. Most of the time the agent pays for their own listing media, even under a
            brokerage deal. When the office pays, it usually wants an invoice with terms and your tax details on file.
          </p>
          <ComparisonTable
            caption="Three ways to bill a brokerage relationship"
            columns={["Model", "How it works", "Watch for"]}
            rows={[
              ["Agent pays", "Each agent pays per listing at the office rate", "Simple; keep the rate list where agents can see it"],
              [
                "Brokerage pays",
                <>
                  Office is invoiced on terms such as <SiteLink href="/glossary#net-30">net 30</SiteLink>
                </>,
                "Slower cash; get terms, late fees and the billing contact in writing",
              ],
              ["Split", "Office pays for headshots or new-agent shoots; agents pay for listings", "Label each invoice clearly so nothing is billed twice"],
            ]}
          />
          <p>
            An office that pays you will usually ask for a Form W-9 so it has your taxpayer details for its own reporting;
            the IRS&apos;s <Ext href={IRS_W9}>Form W-9 page</Ext> has the current form and instructions. Ask your
            accountant how to handle brokerage payments in your books; this is not tax advice.
          </p>
        </>
      ),
    },
    {
      id: "follow-up",
      title: "How do you follow up and keep a brokerage account?",
      tocLabel: "Follow-up and keeping it",
      body: (ctx) => (
        <>
          <p>
            If the broker says &ldquo;let me think about it,&rdquo; <SiteLink href="/resources/photography-quote-follow-up-email">follow up once</SiteLink> a week later and once a month after that,
            each time with something new: a recent listing from their office you shot, a date for a headshot day, or an
            open sales meeting slot. Stop after three tries and check back next quarter.
          </p>
          <p>
            Once you&apos;re in, the account is kept by the agents, not the broker.{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">Deliver on time every time</BlogLink>, learn each
            agent&apos;s preferences, and check in with the broker every quarter with a short note on how many listings you
            shot for the office. Track every agent by brokerage so you can see which offices are growing and which have
            gone quiet.
          </p>
          <ProductCallout title="Keep every agent and office organized in one CRM">
            <p>
              ShootPortal&apos;s client records keep each agent&apos;s company, projects, balances and notes, and you can
              filter your client list by company to see an entire office at a glance. Payment links need no login, so an
              office manager can pay an invoice from the link you send. When an office <BlogLink slug="send-w9-to-brokerage">asks for your W-9</BlogLink>, you can generate
              your own and send it through an encrypted, single-download link that expires after 7 days. ShootPortal invoices per project; it doesn&apos;t combine
              several agents&apos; jobs into one monthly brokerage statement. See the{" "}
              <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink>.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Win the office, then book every agent in it"
            body={
              <>
                Send every agent to your booking page with an instant estimate, track them by brokerage, and send your W-9
                and login-free payment links when the office pays.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do brokerages pay for listing photos?",
      answerText:
        "Sometimes, but usually the individual agent pays for their own listing media. Some offices pay for headshots, new-agent listings or luxury listings. Agree who pays before the first shoot and put it in writing.",
      answer: (
        <p>
          Sometimes, but usually the individual agent pays for their own listing media. Some offices pay for headshots,
          new-agent listings or <BlogLink slug="luxury-real-estate-photography">luxury listings</BlogLink>. Agree who pays before the first shoot and put it in writing.
        </p>
      ),
    },
    {
      question: "How do I become a preferred vendor for a real estate brokerage?",
      answerText:
        "Ask the managing broker or office manager how vendors get on their list, show your portfolio and credentials, and offer the office something useful such as a training slot or volume pricing. Then deliver well for the agents who try you.",
      answer: (
        <p>
          Ask the managing broker or office manager how vendors get on their list, show your portfolio and credentials, and
          offer the office something useful such as a training slot or volume pricing. Then deliver well for the agents who
          try you.
        </p>
      ),
    },
    {
      question: "Should I offer volume discounts to a brokerage?",
      answerText:
        "Only tied to volume you can measure, such as a set number of shoots per month across the office. Don't cut your base rate on a promise. A small, clear tier is easier to manage than a deep discount.",
      answer: (
        <p>
          Only tied to volume you can measure, such as a set number of shoots per month across the office. Don&apos;t cut
          your base rate on a promise. A small, clear tier is easier to manage than a deep discount.
        </p>
      ),
    },
    {
      question: "What should I present at a real estate sales meeting?",
      answerText:
        "A ten to fifteen minute talk that teaches something useful, such as how to prepare a home for photos, with a one-page handout. Mention your services and booking link at the end, but make the talk worth their time on its own.",
      answer: (
        <p>
          A ten to fifteen minute talk that teaches something useful, such as how to prepare a home for photos, with a
          one-page handout. Mention your services and booking link at the end, but make the talk worth their time on its
          own.
        </p>
      ),
    },
    {
      question: "What payment terms should I give a brokerage?",
      answerText:
        "If the office pays, some brokerages ask for net terms such as net 30. Put the terms, the billing contact, and any late fee in writing, and keep agent-paid listings on payment at delivery.",
      answer: (
        <p>
          If the office pays, some brokerages ask for net terms such as net 30. Put the terms, the billing contact, and any
          late fee in writing, and keep agent-paid listings on payment at delivery.
        </p>
      ),
    },
  ],
  related: ["how-to-get-real-estate-photography-clients", "cold-email-templates-real-estate-agents", "how-to-upsell-real-estate-agents"],
  cta: {
    title: "Turn one brokerage into a dozen repeat agents",
    body: "One booking page with an instant estimate for every agent, a CRM that tracks them by office, login-free payment links and a W-9 you can send securely.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
