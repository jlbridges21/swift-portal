import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const GOOGLE_CONTENT_POLICY = "https://support.google.com/contributionpolicy/answer/7400114";
const GBP_REVIEW_TIPS = "https://support.google.com/business/answer/3474122";
const GBP_REVIEW_LINK = "https://support.google.com/business/answer/16816815";
const GBP_REPLY = "https://support.google.com/business/answer/3474050";
const GBP_LOCAL_RANKING = "https://support.google.com/business/answer/7091";
const FTC_REVIEW_RULE =
  "https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials";

export const article: BlogArticle = {
  slug: "how-to-get-reviews-from-real-estate-agents",
  title: "How to Get Reviews From Real Estate Agents: When to Ask, Scripts and Google's Rules",
  seoTitle: "How to Get Reviews From Real Estate Agents: 5 Scripts",
  description:
    "Google bans offering discounts or free work for reviews, so ask agents the day you deliver, with a direct link or QR code. Copy 5 review request scripts here.",
  excerpt:
    "When to ask real estate agents for a review, where to send them (Google first), five copy-paste request messages, how to use a review QR code at delivery, how to reply, and what Google's and the FTC's rules on incentives and review gating mean for a photography business.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to get reviews from real estate agents",
  secondaryKeywords: [
    "how to ask realtors for reviews",
    "real estate photographer google reviews",
    "review request message for clients",
    "google review qr code photographer",
    "how to ask for a google review",
    "photography business reviews",
    "responding to google reviews",
    "can you incentivize google reviews",
  ],
  readingMinutes: 8,
  cover: {
    variant: "review",
    tint: "amber",
    label: "Agent Reviews",
    alt: "Illustration of a review card with star ratings on an amber background",
  },
  quickAnswer: {
    heading: "How do you get reviews from real estate agents?",
    points: [
      <>
        <strong>Ask within a day of delivery,</strong> when the agent has just seen the photos and replied with thanks.
      </>,
      <>
        <strong>Send Google first:</strong> a direct review link or QR code turns the ask into a one-minute job.
      </>,
      <>
        <strong>Use a short, personal message</strong> that names the property, and follow up once at most.
      </>,
      <>
        <strong>Never trade anything for a review</strong> and never ask only the happy clients: Google bans both.
      </>,
      <>
        <strong>Reply to every review</strong> by name, briefly and specifically, including the critical ones.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Here is how to get reviews from real estate agents: ask each agent personally within a day of delivering the
        photos, send a direct link to your Google <SiteLink href="/tools/google-review-qr-code-generator">review form or a QR code</SiteLink>, and keep the request to two or three
        sentences. Never offer a discount or free photos in return, because Google removes incentivized reviews and its
        policy forbids offering anything for one.
      </p>
      <p>
        Agents are busy, but they also know exactly how much a review is worth, because they ask their own clients for
        them. Most agents will happily leave one for a photographer who made their listing look good, as long as you ask
        at the right moment and make it easy. This guide covers the timing, the platforms, five messages you can copy,
        the QR code trick at delivery, how to reply, and the rules that keep your reviews from being removed.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-reviews",
      title: "Why do reviews from agents matter for a photography business?",
      tocLabel: "Why reviews matter",
      body: () => (
        <>
          <p>
            Reviews do two jobs. First, they help you show up. Google&apos;s page on{" "}
            <Ext href={GBP_LOCAL_RANKING}>how local ranking works</Ext> says prominence is based partly on how many
            reviews you have, and that more reviews and positive ratings can help your local ranking. When an agent new
            to town searches for a real estate photographer, the businesses with recent reviews are the ones that look
            alive.
          </p>
          <p>
            Second, they sell for you. An agent choosing a photographer is trusting you with a seller&apos;s home and
            their own reputation. A review from another agent that mentions on-time arrival, <BlogLink slug="fastest-way-to-deliver-real-estate-photos">next-day delivery</BlogLink> or a
            listing that sold fast answers the questions that agent is too polite to ask. Reviews from agents carry more
            weight with other agents than any claim on your website.
          </p>
          <p>
            Reviews are also the start of your local SEO. Our page on{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> covers how your Google
            profile, website and town pages work together.
          </p>
        </>
      ),
    },
    {
      id: "when-to-ask",
      title: "When should you ask a real estate agent for a review?",
      tocLabel: "When to ask",
      body: () => (
        <>
          <p>
            The best moment is the first one where the agent is pleased and looking at your work. For most listing jobs
            that is <BlogLink slug="how-to-deliver-real-estate-photos">the day you deliver</BlogLink>. Waiting a few weeks feels polite, but by then the agent has moved on to the next
            listing and your email gets buried.
          </p>
          <ComparisonTable
            caption="Good and poor moments to ask an agent for a review"
            columns={["Moment", "Ask?", "Why"]}
            rows={[
              ["The agent replies to your delivery with thanks", "Yes, best", "They have just said something nice; a review is the same sentence in public"],
              ["Same day as delivery, no reply yet", "Yes", "The photos are fresh and the listing is about to go live"],
              ["The listing goes under contract or sells", "Yes, if you did not ask before", "A natural congratulations message with a reason to look back"],
              ["After the third job for a repeat agent", "Yes", "They clearly like your work and have more to say"],
              ["While an invoice is overdue or a reshoot is open", "No", "Fix the problem first, then ask once it is resolved"],
              ["In bulk to your whole client list at once", "Avoid", "Generic blasts get ignored and look like a campaign"],
            ]}
          />
          <p>
            Ask every client, not only the ones you expect to be glowing. That sounds risky, but it is also the rule:
            Google&apos;s policy forbids selectively asking happy customers, as covered below.
          </p>
        </>
      ),
    },
    {
      id: "where",
      title: "Where should agents leave reviews: Google, Facebook or your website?",
      tocLabel: "Where to send them",
      body: () => (
        <>
          <p>
            Send agents to one place per request. Giving someone three links means they pick none. For a photography
            business that relies on local search, that place is almost always Google.
          </p>
          <ComparisonTable
            caption="Where photography reviews do the most good"
            columns={["Platform", "What it helps with", "Notes"]}
            rows={[
              [
                "Google Business Profile",
                "Map results, local search, first impression",
                "Reviewers need a Google Account. Ask here first.",
              ],
              [
                "Facebook Page recommendations",
                "Agents who find vendors through local groups",
                "Only shows if recommendations are turned on for your Page. A second ask, months later.",
              ],
              [
                "Your website testimonials",
                "Converting visitors who already found you",
                "Ask permission to quote a review, with the agent's name and brokerage.",
              ],
            ]}
          />
          <p>
            Copy your best Google reviews onto your website, with the reviewer&apos;s permission. Agents who land on your
            site from <BlogLink slug="photographer-referral-program-ideas">a referral</BlogLink> rarely go back to Google to check, so the testimonials need to be on the page where they
            decide to book. Our guide to{" "}
            <BlogLink slug="real-estate-photography-portfolio">building a real estate photography portfolio</BlogLink>{" "}
            covers where testimonials fit next to your best work.
          </p>
        </>
      ),
    },
    {
      id: "scripts",
      title: "What should a review request message say?",
      tocLabel: "Request scripts",
      body: () => (
        <>
          <p>
            Keep it short, name the property, include the link, and make it clear there is no pressure. Here are five
            messages you can adapt. Replace the brackets and send from your own phone or email, not a no-reply address.
          </p>
          <Figure caption="1. Text message, the day you deliver.">
            <DocumentCard eyebrow="Text after delivery" title="Photos are up">
              <p>
                Hi [first name], the [street] photos are in your gallery. If you&apos;re happy with them, a quick Google
                review would mean a lot to a small business like mine: [review link]. Thanks for having me out!
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="2. Reply when the agent thanks you.">
            <DocumentCard eyebrow="Reply to a thank-you" title="Glad you like them">
              <p>
                Thanks, [first name], that&apos;s great to hear. Would you mind putting that in a Google review? It takes
                about a minute and helps other agents find me: [review link].
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="3. One follow-up, about a week later, only if they have not left one.">
            <DocumentCard eyebrow="Single follow-up" title="No worries if not">
              <p>
                Hi [first name], hope [street] is getting good traffic. If you get a minute this week, here&apos;s that
                review link again: [review link]. No worries at all if not, and thanks again for the work.
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="4. When the listing goes under contract or sells.">
            <DocumentCard eyebrow="Sold message" title="Congrats on [street]">
              <p>
                Congrats on getting [street] under contract! If the photos helped, I&apos;d be grateful for a short Google
                review: [review link]. Looking forward to the next one.
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="5. A repeat agent, after several jobs.">
            <DocumentCard eyebrow="Repeat client" title="A favor after [number] listings">
              <p>
                Hi [first name], we&apos;ve done [number] listings together now and I really appreciate the steady work.
                If you&apos;re up for it, a Google review about what it&apos;s like to work with me would help a lot:
                [review link].
              </p>
            </DocumentCard>
          </Figure>
          <p>
            Notice what the scripts leave out: no &ldquo;five-star&rdquo; request, no offer and no suggested wording.
            Asking for a specific rating or text is the kind of influence Google&apos;s policy prohibits. If you want a
            fuller follow-up sequence around your outreach, see our{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "qr-code",
      title: "How do you use a QR code to get reviews at delivery?",
      tocLabel: "QR code at delivery",
      body: () => (
        <>
          <p>
            Google&apos;s <Ext href={GBP_REVIEW_LINK}>review link and QR code page</Ext> shows how to get both from your
            profile: open the profile, choose Read reviews, then Get more reviews, and copy the link or download the QR
            code. Google notes the QR code can only be generated from a computer browser, so do it once at your desk and
            save the file.
          </p>
          <Steps
            items={[
              {
                title: "Put the link in your delivery message",
                body: "The gallery email or text is the moment the agent is already engaged. One line and the link, below the gallery link.",
              },
              {
                title: "Print the QR code on a leave-behind card",
                body: "Hand it to the agent at the shoot or leave it with the listing paperwork. Scanning takes less effort than typing a URL.",
              },
              {
                title: "Add it to the back of your business card",
                body: "Agents who met you at an office meeting or open house can review you after their first job without hunting for your profile.",
              },
              {
                title: "Keep it on your phone",
                body: "When an agent says thanks in person at a shoot, show the code on your screen and let them scan it then.",
              },
            ]}
          />
          <p>
            Your Google profile settings matter here too: the review link only works once the profile is verified. Our{" "}
            <BlogLink slug="google-business-profile-for-photographers">Google Business Profile for photographers</BlogLink>{" "}
            guide covers setup, verification and service areas.
          </p>
        </>
      ),
    },
    {
      id: "rules",
      title: "What are Google's rules on asking for reviews?",
      tocLabel: "Google's review rules",
      body: () => (
        <>
          <p>
            Google&apos;s <Ext href={GOOGLE_CONTENT_POLICY}>prohibited and restricted content policy</Ext> for Maps
            reviews treats these as fake engagement, and removes the reviews:
          </p>
          <ul>
            <li>
              <strong>Incentives.</strong> Reviews paid for, directly or in kind, and offering anything in exchange for a
              review or for changing or removing a negative one. Google&apos;s{" "}
              <Ext href={GBP_REVIEW_TIPS}>review tips for businesses</Ext> call free or discounted goods or services for
              reviews strictly prohibited.
            </li>
            <li>
              <strong>Review gating.</strong> Discouraging negative reviews or selectively asking only satisfied customers.
              Don&apos;t send a &ldquo;how did we do?&rdquo; survey and forward only the happy agents to Google.
            </li>
            <li>
              <strong>Conflicts of interest.</strong> Reviews based on employment, a contractual relationship or family
              ties. Your second shooter, your editor and your relatives should not review you.
            </li>
            <li>
              <strong>Steering the content.</strong> Asking for a specific rating or specific wording influences the
              review, which the policy does not allow.
            </li>
          </ul>
          <Callout tone="warning" title="Review swaps with agents">
            <p>
              Trading reviews (&ldquo;I&apos;ll review you if you review me&rdquo;) is risky. Google removes content paid
              for in kind, and a review given in return for another can look exactly like that. Ask on the merits of the
              shoot instead.
            </p>
          </Callout>
          <p>
            Federal rules point the same way. The FTC&apos;s{" "}
            <Ext href={FTC_REVIEW_RULE}>final rule on fake reviews and testimonials</Ext> (announced August 14, 2024)
            bans incentives conditioned on a review expressing a particular sentiment, requires insiders&apos; reviews to
            disclose their connection to the business, and bans suppressing negative reviews through threats or
            intimidation. This is a summary, not legal advice; read the rule and Google&apos;s current policy before you
            design a review program.
          </p>
        </>
      ),
    },
    {
      id: "responding",
      title: "How should you respond to reviews from agents?",
      tocLabel: "Responding to reviews",
      body: () => (
        <>
          <p>
            Reply to every review, good or bad. Google&apos;s review tips recommend short, conversational replies that
            show the feedback matters, and caution against promotional replies or offers. Google&apos;s page on how to{" "}
            <Ext href={GBP_REPLY}>reply to reviews</Ext> notes the profile must be verified and that the reviewer is
            notified when you reply.
          </p>
          <ul>
            <li>
              <strong>Positive review:</strong> thank them by first name, mention the property or detail they raised, and
              stop. &ldquo;Thanks, Dana. The pool shots at dusk were a fun one. Good luck with the sale.&rdquo;
            </li>
            <li>
              <strong>Mixed review:</strong> thank them, acknowledge the issue in one sentence, and say what you changed.
            </li>
            <li>
              <strong>Negative review:</strong> stay calm, don&apos;t argue details in public, protect the homeowner&apos;s
              privacy (no addresses), and offer to sort it out by phone or email.
            </li>
          </ul>
          <p>
            Don&apos;t paste the same reply everywhere or stuff town names and keywords into replies. Agents reading
            your profile can tell, and it does nothing for you.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How can you make review requests part of every delivery?",
      tocLabel: "Make it routine",
      body: (ctx) => (
        <>
          <p>
            The hard part is not the message, it&apos;s remembering to send it after every job. Put the review link
            somewhere you see it at delivery: a saved text replacement on your phone, a line in your delivery email
            template, or a QR code card in your camera bag. Add it as a delivery step in your{" "}
            <SiteLink href="/resources/photography-workflow-checklist">photography workflow checklist</SiteLink> so it
            happens on every job.
          </p>
          <ProductCallout title="Keep your review link, QR code and request message in one place">
            <p>
              In ShootPortal&apos;s SEO &amp; Visibility dashboard you save your Google review link once, and ShootPortal
              draws a QR code for it that you can download as a PNG or SVG for cards and <BlogLink slug="photographer-marketing-flyer-templates">flyers</BlogLink>, plus a review request
              message you can copy into a text or email. Your ShootPortal website can show up to 24 testimonials that you
              type in, so the reviews agents leave (quoted with their permission) can sit next to your portfolio. Once
              you connect your Google account and verified profile, you can also reply to Google reviews from the same
              dashboard.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Print your review QR code and put testimonials on your site"
            body={
              <>
                Save your Google review link, download the QR code for your leave-behind cards, and publish a website with
                testimonials, a portfolio and a Book a Shoot page.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is it okay to ask real estate agents for Google reviews?",
      answerText:
        "Yes. Google encourages businesses to ask customers for reviews with a link or QR code. What it prohibits is offering incentives, asking only satisfied customers, and influencing the rating or wording.",
      answer: (
        <p>
          Yes. Google encourages businesses to ask customers for reviews with a link or QR code. What it prohibits is
          offering incentives, asking only satisfied customers, and influencing the rating or wording.
        </p>
      ),
    },
    {
      question: "Can I give a discount for a review?",
      answerText:
        "No. Google's policy treats reviews paid for directly or in kind as fake engagement and calls free or discounted services in exchange for reviews strictly prohibited. Those reviews can be removed.",
      answer: (
        <p>
          No. Google&apos;s policy treats reviews paid for directly or in kind as fake engagement and calls free or
          discounted services in exchange for reviews strictly prohibited. Those reviews can be removed.
        </p>
      ),
    },
    {
      question: "How many times should I ask an agent for a review?",
      answerText:
        "Ask once at delivery and follow up once about a week later if they haven't left one. If the listing sells or they become a repeat client, one more friendly ask is reasonable. More than that starts to feel like pressure.",
      answer: (
        <p>
          Ask once at delivery and follow up once about a week later if they haven&apos;t left one. If the listing sells or
          they become a repeat client, one more friendly ask is reasonable. More than that starts to feel like pressure.
        </p>
      ),
    },
    {
      question: "Should I review the agent back?",
      answerText:
        "Only if you would anyway, and never as a condition. A review given in return for a review can look like an in-kind exchange, which Google's policy prohibits. Ask on the merits of the shoot.",
      answer: (
        <p>
          Only if you would anyway, and never as a condition. A review given in return for a review can look like an
          in-kind exchange, which Google&apos;s policy prohibits. Ask on the merits of the shoot.
        </p>
      ),
    },
    {
      question: "How do I get my Google review link and QR code?",
      answerText:
        "Open your Business Profile, choose Read reviews, then Get more reviews, and copy the link. Google says the QR code can only be generated from a computer browser, so download it there once and reuse the file.",
      answer: (
        <p>
          Open your Business Profile, choose Read reviews, then Get more reviews, and copy the link. Google says the QR
          code can only be generated from a computer browser, so download it there once and reuse the file.
        </p>
      ),
    },
  ],
  related: [
    "google-business-profile-for-photographers",
    "cold-email-templates-real-estate-agents",
    "real-estate-photography-portfolio",
  ],
  cta: {
    title: "Turn every delivery into a review request",
    body: "Save your Google review link, download a QR code for your cards, copy a ready request message, and show testimonials on a website that books shoots.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
