import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ChecklistCard, DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official source (checked December 16, 2026).
const FTC_CAN_SPAM = "https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business";
const GMAIL_SENDERS = "https://support.google.com/a/answer/81126";

export const article: BlogArticle = {
  slug: "cold-email-templates-real-estate-agents",
  title: "Email Templates for Real Estate Agents: 6 Pitches Photographers Can Copy, With Subject Lines and Follow-Ups",
  seoTitle: "Email Templates for Real Estate Agents: 6 Pitches to Copy",
  description:
    "The FTC says CAN-SPAM covers business-to-business email too. Copy 6 photographer emails to agents, with subject lines, a follow-up schedule and a checklist.",
  excerpt:
    "Six copy-paste emails and DMs for real estate photographers pitching agents: a first touch with your portfolio, a new listing follow-up, a first-shoot offer, a note to a brokerage office manager, a thank-you with a review ask, and a re-engagement email. Plus subject lines, personalization, a follow-up schedule and the CAN-SPAM basics.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "email templates for real estate agents",
  secondaryKeywords: [
    "cold email templates for real estate photographers",
    "real estate photographer email to agents",
    "how to pitch real estate agents as a photographer",
    "real estate photography outreach email",
    "photographer introduction email to realtors",
    "real estate photographer follow up email",
    "real estate photography email subject lines",
  ],
  readingMinutes: 9,
  cover: {
    variant: "funnel",
    tint: "rose",
    label: "Agent Outreach",
    alt: "Illustration of an outreach funnel with envelopes on a rose background",
  },
  quickAnswer: {
    heading: "What should a photographer's email to an agent say?",
    points: [
      <>
        <strong>One agent, one listing, one ask.</strong> Mention a specific listing of theirs, say what you shoot and how
        fast you deliver, and ask for one small next step.
      </>,
      <>
        <strong>Link to proof, not a homepage:</strong> your portfolio page for their town, or a page where they can see
        a price for their next shoot.
      </>,
      <>
        <strong>Keep it under 120 words</strong> with a plain subject line that names the street, town or listing.
      </>,
      <>
        <strong>Follow up two or three times, then stop.</strong> Space touches about a week apart and make each one add
        something new.
      </>,
      <>
        <strong>Follow CAN-SPAM:</strong> honest subject lines, your postal address and an easy way to opt out. The FTC
        says it applies to business-to-business email too.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best email templates for real estate agents photographers send are short, specific to one agent and one
        listing, and end with a single easy ask. Six of them are below, ready to copy: a first touch, a new listing
        follow-up, a first-shoot offer, a note to a brokerage office manager, a thank-you with a review request, and a
        re-engagement email.
      </p>
      <p>
        Cold email is one channel, not the whole plan. My own first agent clients came through networking, meeting agents
        in person, and email worked best as the follow-up to a face or a name they already knew. For the wider picture
        (local search, office meetings, referrals), read{" "}
        <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>.
        This guide is the writing part: what to send, when, and how to stay on the right side of the law.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-works",
      title: "What makes a cold email to a real estate agent work?",
      tocLabel: "What works",
      body: () => (
        <>
          <p>Agents get pitched constantly. The emails that get read share four things:</p>
          <ul>
            <li>
              <strong>A reason you picked them.</strong> A current listing, a recent sale, the town they work. If the
              email could go to any agent, it reads like it went to every agent.
            </li>
            <li>
              <strong>One concrete offer.</strong> What you shoot, how fast you deliver, and what it looks like. Don&apos;t
              promise faster sales or more showings; you can&apos;t guarantee either, and agents know it.
            </li>
            <li>
              <strong>Proof one click away.</strong> A gallery from their town or a page where they can price a shoot.
              Attachments get flagged as spam and are a pain on a phone, so link instead.
            </li>
            <li>
              <strong>A small next step.</strong> &quot;Reply with the address of your next listing&quot; is easier to
              say yes to than &quot;let&apos;s hop on a call.&quot;
            </li>
          </ul>
          <p>
            Send each email one at a time from your own inbox on your business domain, in plain text. Gmail&apos;s{" "}
            <Ext href={GMAIL_SENDERS}>email sender guidelines</Ext> say every sender to Gmail accounts needs SPF or DKIM set
            up for their domain and should keep spam complaints low, so a blast to hundreds of agents puts all your email
            at risk.
          </p>
        </>
      ),
    },
    {
      id: "templates",
      title: "Six email templates for pitching real estate agents",
      tocLabel: "The 6 templates",
      body: () => (
        <>
          <p>
            Replace everything in [brackets]. Each template also works as a DM if you drop the subject line and
            signature.
          </p>

          <h3>1. First touch with a portfolio link</h3>
          <p>Use this when the agent doesn&apos;t know you yet. Lead with their listing, not your gear.</p>
          <Figure caption="Template 1: the first email. Link to the page for the agent's own town, not your homepage.">
            <DocumentCard eyebrow="Subject: Photos for your listings in [town]" title="Template 1: first touch">
              <p>Hi [first name],</p>
              <p>
                I saw your listing on [street]. [One honest, specific detail: the view, the kitchen, the lot.]
              </p>
              <p>
                I&apos;m a real estate photographer covering [towns]. I shoot interiors, exteriors and drone, and deliver
                MLS-ready files by [your real turnaround]. Recent work from [town] is here: [link to your town page].
              </p>
              <p>If you have a listing coming up, reply with the address and I&apos;ll send a price.</p>
              <p>
                [Your name], [Business name], [phone]
                <br />
                [Postal address] · Reply &quot;no thanks&quot; and I won&apos;t email again.
              </p>
            </DocumentCard>
          </Figure>

          <h3>2. New listing follow-up</h3>
          <p>
            Send this when the same agent posts a new listing. It gives you a natural reason to write again without
            repeating the first pitch.
          </p>
          <Figure caption="Template 2: tie your follow-up to something new the agent just did.">
            <DocumentCard eyebrow="Subject: Congrats on [street]" title="Template 2: new listing follow-up">
              <p>Hi [first name],</p>
              <p>
                Congrats on the new listing at [street]. I wrote a couple of weeks ago about photos for your listings in
                [town].
              </p>
              <p>
                For a home like this, a set of twilight exteriors or a few aerials showing [the water, the golf course,
                the lot size] usually gets the most attention online. Here&apos;s an example from a similar home:
                [link].
              </p>
              <p>Happy to shoot your next one. Just reply with the address and the date you need it live.</p>
              <p>[Your name], [Business name], [phone], [postal address]</p>
            </DocumentCard>
          </Figure>

          <h3>3. Offer for a first shoot</h3>
          <p>
            Some photographers offer a reduced first shoot to remove the risk of trying someone new. If you do, set clear
            limits: one listing, a <BlogLink slug="photography-packages">named package</BlogLink>, new clients only. A first shoot you can&apos;t afford to repeat
            isn&apos;t a strategy.
          </p>
          <Figure caption="Template 3: a first-shoot offer with clear limits.">
            <DocumentCard eyebrow="Subject: Your first shoot with [Business name]" title="Template 3: first-shoot offer">
              <p>Hi [first name],</p>
              <p>
                Trying a new photographer on a real listing is a risk, so here&apos;s an easy way to test me: [the
                offer, for example &quot;my standard photo package at [price] for your first listing&quot;]. It covers
                [what&apos;s included], delivered by [turnaround].
              </p>
              <p>
                The offer is good for one listing through [date]. You can see the package and book a time here: [link
                to your booking page].
              </p>
              <p>[Your name], [Business name], [phone], [postal address]</p>
            </DocumentCard>
          </Figure>

          <h3>4. Brokerage office manager</h3>
          <p>
            <BlogLink slug="how-to-pitch-real-estate-brokerages">Managing brokers and office managers</BlogLink> decide what happens at sales meetings, and many keep a list of vendors
            they recommend. Ask for a few minutes in front of the room, and offer something useful rather than a sales
            pitch.
          </p>
          <Figure caption="Template 4: offer the office something useful, not a sales pitch.">
            <DocumentCard eyebrow="Subject: 5-minute listing photo tips for your [office] team" title="Template 4: office manager">
              <p>Hi [first name],</p>
              <p>
                I&apos;m a local real estate photographer working with agents in [towns]. I&apos;d like to offer your
                team a five-minute talk at a sales meeting: how to prep a home for photos, and what makes a listing photo
                work on a phone.
              </p>
              <p>
                No hard sell. I&apos;ll bring a one-page prep checklist your agents can hand to sellers. Would a meeting
                in the next month work?
              </p>
              <p>[Your name], [Business name], [phone], [postal address]</p>
            </DocumentCard>
          </Figure>

          <h3>5. After-shoot thank-you and review ask</h3>
          <p>
            Send this the day you deliver, while the agent is looking at the photos. This one isn&apos;t cold: it&apos;s
            a message to a client, which is the best time to <BlogLink slug="how-to-get-reviews-from-real-estate-agents">ask for a review</BlogLink>.
          </p>
          <Figure caption="Template 5: send it the same day you deliver. Never offer anything in exchange for the review.">
            <DocumentCard eyebrow="Subject: Your photos for [street] are ready" title="Template 5: thank-you and review ask">
              <p>Hi [first name],</p>
              <p>
                Thanks for having me out to [street]. Everything is ready here: [delivery link]. [One specific note: the
                sunset worked out, the drone shots show the dock.]
              </p>
              <p>
                If you&apos;re happy with them, a short Google review helps other agents find a small business like mine:
                [your review link]. Thanks either way.
              </p>
              <p>[Your name], [Business name], [phone]</p>
            </DocumentCard>
          </Figure>

          <h3>6. Re-engagement</h3>
          <p>
            For agents who booked once and went quiet. Don&apos;t guilt them; give them a reason to come back, like a new
            service or open dates.
          </p>
          <Figure caption="Template 6: re-engage a past client with something new.">
            <DocumentCard eyebrow="Subject: New for your listings this season" title="Template 6: re-engagement">
              <p>Hi [first name],</p>
              <p>
                It&apos;s been a while since we shot [street] together. I&apos;ve added [new service: a property website
                for each listing, vertical reels, twilight] and I have openings [dates or days].
              </p>
              <p>
                If you have something coming up, reply with the address, or book a time here: [booking link]. And if
                you&apos;ve found someone you love working with, no hard feelings.
              </p>
              <p>[Your name], [Business name], [phone], [postal address]</p>
            </DocumentCard>
          </Figure>
          <p>
            A new add-on is the easiest re-engagement hook. If you offer single-property websites, our guide to{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">how to sell property websites to agents</BlogLink>{" "}
            covers the pitch, and the glossary explains what a{" "}
            <SiteLink href="/glossary#property-website">single property website</SiteLink> is if an agent asks.
          </p>
        </>
      ),
    },
    {
      id: "subject-lines",
      title: "Which subject lines get agents to open?",
      tocLabel: "Subject lines",
      body: () => (
        <>
          <p>
            Plain and specific beats clever. The street name, the town or the agent&apos;s listing tells them the email
            is about their business, not a mass blast. Avoid all caps, &quot;RE:&quot; on a first email, and anything
            that oversells; CAN-SPAM forbids subject lines that misrepresent the message.
          </p>
          <ComparisonTable
            caption="Subject lines by template"
            columns={["Template", "Subject line ideas", "Avoid"]}
            rows={[
              ["First touch", "Photos for your listings in [town] / Your listing on [street]", "\"Quick question\" (vague)"],
              ["New listing follow-up", "Congrats on [street] / Aerials for [street]?", "\"Following up\" with nothing new"],
              ["First-shoot offer", "Your first shoot with [Business name]", "\"FREE\" or \"Limited time!!!\""],
              ["Office manager", "5-minute listing photo tips for your [office] team", "\"Partnership opportunity\""],
              ["Thank-you and review", "Your photos for [street] are ready", "Burying the review ask in the subject"],
              ["Re-engagement", "New for your listings this season", "\"We miss you\""],
            ]}
          />
        </>
      ),
    },
    {
      id: "personalization",
      title: "How do you personalize an email to an agent in two minutes?",
      tocLabel: "Personalization",
      body: () => (
        <>
          <p>
            You don&apos;t need an hour of research. Two minutes on the agent&apos;s current listings and their social
            profile gives you everything:
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Look up",
                items: [
                  "One current or recent listing (street and one standout feature)",
                  "The towns or neighborhoods they list in most",
                  "Their brokerage and office",
                  "Whether their current photos lack aerials, twilights or video",
                ],
              },
              {
                title: "Write in",
                items: [
                  "Their first name and the street",
                  "One honest, specific compliment",
                  "The service that fits that listing",
                  "A link to your work from their town",
                ],
              },
            ]}
          />
          <p>Never criticize their current photos or photographer. Show what you&apos;d add instead.</p>
        </>
      ),
    },
    {
      id: "follow-up",
      title: "How often should you follow up with real estate agents?",
      tocLabel: "Follow-up schedule",
      body: () => (
        <>
          <p>
            Most first emails get no reply, and that usually means &quot;busy,&quot; not &quot;no.&quot; A light
            schedule over about a month is enough. Each touch should add something new, never just &quot;bumping this
            up.&quot;
          </p>
          <Steps
            items={[
              { title: "Day 1: first touch", body: "Template 1, with a link to work from their town." },
              {
                title: "About a week later: something to look at",
                body: "Template 2 if they've posted a new listing, or a short note with one before-and-after.",
              },
              {
                title: "About two weeks later: the offer or a different channel",
                body: "Template 3, a DM, or a printed postcard with your best image. Keep it to one channel per touch.",
              },
              {
                title: "Then stop",
                body: "Note the date and revisit in a few months with something genuinely new. Anyone who says no or asks you to stop comes off your list for good.",
              },
            ]}
          />
          <Callout tone="tip" title="Keep a simple log">
            <p>
              Track who you emailed, when, and what they said, in a spreadsheet or your <BlogLink slug="best-photography-crm-software">CRM</BlogLink>, so you never pitch the
              same agent twice in a week.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "can-spam",
      title: "Do CAN-SPAM rules apply to cold emails to agents?",
      tocLabel: "CAN-SPAM basics",
      body: () => (
        <>
          <p>
            Yes. The FTC&apos;s <Ext href={FTC_CAN_SPAM}>CAN-SPAM Act compliance guide</Ext> says the law covers all
            commercial email, not only bulk email, and makes no exception for business-to-business email. A pitch to an
            agent is a commercial message. The FTC lists penalties of up to $53,088 for each email that breaks the rules.
          </p>
          <p>The guide&apos;s main requirements, in plain terms:</p>
          <ul>
            <li>Don&apos;t use false or misleading header information (From, To, Reply-To).</li>
            <li>Don&apos;t use deceptive subject lines.</li>
            <li>Identify the message as an ad (the FTC allows some leeway in how).</li>
            <li>Include a valid physical postal address.</li>
            <li>Tell recipients how to opt out, and honor opt-outs within 10 business days.</li>
            <li>You stay responsible even if someone else sends email for you.</li>
          </ul>
          <p>
            Template 5 goes to an existing client about their own job, which the guide treats differently from a pure
            marketing message. The guide explains how to tell the difference when a message mixes both.
          </p>
          <Callout tone="note" title="Not legal advice">
            <p>
              This is a summary of the FTC&apos;s guide, not legal advice. State laws and rules outside the US can add
              requirements. If you plan to email at scale, read the full guide or ask a lawyer.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "where-to-send-them",
      title: "Where should your email links send agents?",
      tocLabel: "Where links go",
      body: (ctx) => (
        <>
          <p>
            Every template links somewhere, and that page does the selling. A homepage with a contact form makes the agent
            write to you and wait. A page that shows work from their town and lets them see a price and pick a time turns
            a reply into a booking.
          </p>
          <ProductCallout title="Link your pitch to a page that quotes the shoot on the spot">
            <p>
              ShootPortal builds your{" "}
              <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink> with a page
              for each town you serve and a Book a Shoot form. Agents enter the address, pick services from your catalog
              and see a preliminary estimate from your prices, including travel fees by driving distance. With Instant
              Booking on, they can choose an open time that already accounts for your other shoots and drive time.
              {ctx.studioMonthly ? <> One plan with every feature is {ctx.studioMonthly} a month.</> : null}
            </p>
          </ProductCallout>
          <p>
            A free instant quote on my own site set my business apart from other photographers locally, which is part of
            why I built ShootPortal. Whatever you use, make the link in your email go somewhere an agent can act on in a
            minute.
          </p>
        </>
      ),
    },
    {
      id: "summary",
      title: "Email templates for agents: the short version",
      tocLabel: "Summary",
      body: (ctx) => (
        <>
          <ul>
            <li>Write to one agent about one listing, with one small ask.</li>
            <li>Link to work from their town or a page where they can price a shoot.</li>
            <li>Use plain subject lines with the street or town.</li>
            <li>Follow up two or three times with something new, then stop.</li>
            <li>Include your postal address and an opt-out, and honor it.</li>
          </ul>
          <p>
            Email works best alongside a profile agents can check. See{" "}
            <BlogLink slug="instagram-for-real-estate-photographers">Instagram for real estate photographers</BlogLink>{" "}
            for DMs and tagging, and{" "}
            <BlogLink slug="google-business-profile-for-photographers">Google Business Profile for photographers</BlogLink>{" "}
            for the review link you&apos;ll use in template 5.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Send every pitch to a page that books the shoot"
            body={
              <>
                Publish a website with a page for each town you serve, an instant estimate on every request and open
                times agents can pick, so the link in your email turns into a booked shoot.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How long should a cold email to a real estate agent be?",
      answerText:
        "Short enough to read on a phone in under 30 seconds, roughly 60 to 120 words. Say why you picked them, what you offer, where to see your work and one small next step. Put detail on the page you link to.",
      answer: (
        <p>
          Short enough to read on a phone in under 30 seconds, roughly 60 to 120 words. Say why you picked them, what you
          offer, where to see your work and one small next step. Put detail on the page you link to.
        </p>
      ),
    },
    {
      question: "Should I attach photos to my email to agents?",
      answerText:
        "No. Attachments can trip spam filters and are awkward on a phone. Link to a gallery or a page for the agent's town instead, and keep the email itself in plain text.",
      answer: (
        <p>
          No. Attachments can trip spam filters and are awkward on a phone. Link to a gallery or a page for the
          agent&apos;s town instead, and keep the email itself in plain text.
        </p>
      ),
    },
    {
      question: "Is it legal to cold email real estate agents?",
      answerText:
        "In the US, commercial email is allowed under the CAN-SPAM Act if you follow its rules: honest headers and subject lines, identify it as an ad, include your postal address, offer an opt-out and honor it within 10 business days. The FTC says the law applies to business-to-business email. This is not legal advice.",
      answer: (
        <p>
          In the US, commercial email is allowed under the CAN-SPAM Act if you follow its rules: honest headers and
          subject lines, identify it as an ad, include your postal address, offer an opt-out and honor it within 10
          business days. The FTC says the law applies to business-to-business email. This is not legal advice.
        </p>
      ),
    },
    {
      question: "How many times should I follow up with an agent?",
      answerText:
        "Two or three follow-ups about a week apart is plenty, each adding something new like a fresh example or an offer. After that, stop and revisit in a few months. Remove anyone who asks you to stop.",
      answer: (
        <p>
          Two or three follow-ups about a week apart is plenty, each adding something new like a fresh example or an
          offer. After that, stop and revisit in a few months. Remove anyone who asks you to stop.
        </p>
      ),
    },
    {
      question: "Is email or a DM better for reaching agents?",
      answerText:
        "Use whichever channel the agent is active on. Some agents answer Instagram DMs faster than email, while email is easier to forward to a team or office manager. The templates above work for both if you drop the subject line and signature in a DM.",
      answer: (
        <p>
          Use whichever channel the agent is active on. Some agents answer Instagram DMs faster than email, while email is
          easier to forward to a team or office manager. The templates above work for both if you drop the subject line
          and signature in a DM.
        </p>
      ),
    },
  ],
  related: [
    "how-to-get-real-estate-photography-clients",
    "instagram-for-real-estate-photographers",
    "how-to-sell-property-websites-to-agents",
  ],
  cta: {
    title: "Turn every reply into a booked shoot",
    body: "A website with a page for each town, an instant estimate on every request, open times agents can pick, and delivery that can unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
