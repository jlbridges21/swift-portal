import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, KeyTakeaways, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { ScreenTrio } from "@/components/blog/app-screen";

const NAR_FAQ = "https://www.nar.realtor/sites/default/files/documents/nar-settlement-faq-2024-08-08.pdf";
const NAR_FACTS = "https://www.nar.realtor/the-facts";
const NAR_APPEAL = "https://www.nar.realtor/news/real-estate-news/appeals-court-rules-with-nar-sitzer-burnett-settlement-remains-intact";
const DOJ_2025 = "https://www.justice.gov/opa/pr/department-justice-files-statement-interest-supporting-competition-among-real-estate";

export const article: BlogArticle = {
  slug: "nar-settlement-real-estate-photographers",
  title: "The NAR commission settlement: what it means for real estate photographers",
  seoTitle: "NAR Settlement and Real Estate Photographers: What Changed",
  description:
    "Since August 17, 2024, MLS listings can't carry buyer-agent pay offers and buyers sign agreements before tours. Here is what it means for photographers.",
  excerpt:
    "The NAR settlement moved buyer-agent compensation off the MLS and required written buyer agreements from August 17, 2024. It says nothing about listing photos, but it puts agents under pressure to show sellers what their fee buys. Here is what changed, from primary sources, and how photographers can respond.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-24",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "nar settlement real estate photographers",
  secondaryKeywords: [
    "nar settlement photographers",
    "nar commission settlement impact on real estate marketing",
    "nar settlement listing photos",
    "real estate agent marketing budget after nar settlement",
    "buyer agent commission changes 2024",
    "nar settlement august 17 2024",
    "what the nar settlement means for listing agents",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "rose",
    label: "Explainer",
    alt: "Illustration of stacked layers representing industry rules on a rose background",
  },
  quickAnswer: {
    heading: "What does the NAR settlement mean for photographers?",
    points: [
      <>
        <strong>What changed (from August 17, 2024):</strong> no offers of buyer-agent compensation on the MLS, and
        written buyer agreements before touring a home.
      </>,
      <>
        <strong>What didn&apos;t:</strong> the settlement doesn&apos;t regulate listing photos or who pays for them.
        Listing agents still hire you.
      </>,
      <>
        <strong>The pressure:</strong> commissions are openly negotiated, so listing agents need to show sellers what
        their fee buys.
      </>,
      <>
        <strong>Your move:</strong> clear packages, fast delivery and marketing the agent can show the seller, such as a
        property website.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The NAR settlement real estate photographers keep hearing about did not change any rule about listing photos.
        From August 17, 2024, it banned offers of buyer-agent compensation on the MLS and required buyers to sign written
        agreements with their agent before touring a home.
      </p>
      <p>
        What it changed for photographers is indirect: commissions are now discussed more openly, and listing agents have
        more reason to prove to sellers what they get for their fee. This guide sticks to primary sources (NAR&apos;s own
        settlement documents, the court record as NAR reports it, and the U.S. Department of Justice), then looks at what
        that means for the agents who book you. It is not legal advice.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-changed",
      title: "What did the NAR settlement change?",
      tocLabel: "What changed",
      body: () => (
        <>
          <p>
            In March 2024, the National Association of REALTORS&reg; agreed to settle the nationwide home-seller lawsuits
            over broker commissions, including the Sitzer-Burnett case. According to{" "}
            <Ext href={NAR_FAQ}>NAR&apos;s settlement FAQ</Ext>:
          </p>
          <ComparisonTable
            caption="The NAR settlement in brief, from primary sources"
            columns={["Item", "What it says", "Source"]}
            rows={[
              ["Payment", "NAR pays $418 million over about four years", "NAR settlement FAQ"],
              ["MLS compensation offers", "Prohibited: no offers of compensation to buyer brokers on an MLS, and compensation fields removed", "NAR settlement FAQ"],
              ["Buyer agreements", "MLS participants working with buyers must have a written agreement before touring a home", "NAR settlement FAQ"],
              ["Effective date", "August 17, 2024", "NAR settlement FAQ"],
              ["Negotiability", "Compensation stays negotiable, paid by the buyer, as a seller concession or from the listing broker", "NAR settlement FAQ"],
              ["Court approval", "Final approval in November 2024, U.S. District Court for the Western District of Missouri", "NAR, the facts page"],
              ["Appeal", "Upheld by an Eighth Circuit panel in August 2026", "NAR news"],
            ]}
          />
          <p>
            Sellers can still offer concessions on the MLS, such as help with a buyer&apos;s closing costs, and offers of
            compensation can still be negotiated off the MLS. The settlement also requires compensation disclosures to
            sellers and prospective buyers. NAR&apos;s <Ext href={NAR_FACTS}>settlement facts page</Ext> lists the court
            approval, and NAR reported that an Eighth Circuit panel{" "}
            <Ext href={NAR_APPEAL}>left the settlement intact</Ext> in August 2026.
          </p>
          <p>
            The legal fight over commissions isn&apos;t over. In December 2025, the Justice Department filed a statement
            of interest in a homebuyer case against NAR and brokerages, saying that{" "}
            <Ext href={DOJ_2025}>competition among real-estate brokerages</Ext> is critical for protecting homebuyers.
            Expect more change, and check the primary sources rather than social media summaries.
          </p>
        </>
      ),
    },
    {
      id: "what-didnt-change",
      title: "Does the NAR settlement say anything about listing photos?",
      tocLabel: "Listing photos",
      body: () => (
        <>
          <p>
            No. NAR&apos;s settlement documents deal with how buyer brokers are offered and paid and with buyer
            agreements. They don&apos;t regulate how a listing is marketed, what photos it needs or who pays the
            photographer. In most markets the listing agent (or sometimes the seller) still hires and pays you, exactly as
            before.
          </p>
          <p>
            MLS photo rules are a separate matter set by each MLS. Our guide to{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> covers the common ones, such as branding limits
            and photo counts. Nothing in the settlement changed those.
          </p>
        </>
      ),
    },
    {
      id: "what-it-means-for-agents",
      title: "How could the settlement affect the agents who hire you?",
      tocLabel: "Effect on agents",
      body: () => (
        <>
          <p>
            This part is analysis, not data. We haven&apos;t found a primary source that measures listing agents&apos;
            marketing budgets since the change, so treat it as a set of pressures to watch in your own market rather than
            a forecast.
          </p>
          <ul>
            <li>
              <strong>Fees are discussed out loud.</strong> NAR&apos;s FAQ repeats that compensation is negotiable and
              should be negotiated. A listing agent negotiating a fee with a seller has to explain what the seller gets.
            </li>
            <li>
              <strong>Marketing is the visible part of the service.</strong> Photos, video, drone shots and a property
              website are things a seller can see and share. Pricing strategy and negotiation are not.
            </li>
            <li>
              <strong>Some agents will cut costs.</strong> An agent who lowers their fee to win a listing may look for
              cheaper media. Others will spend more on marketing to justify a full fee. Both kinds of agent call
              photographers.
            </li>
            <li>
              <strong>Buyer agents may market differently.</strong> With written agreements before tours, buyer agents
              are selling their own service harder. That is a smaller market for listing media, but some will buy video
              or social content for their own brand.
            </li>
          </ul>
          <Callout tone="note" title="Not legal advice">
            <p>
              We summarize public documents from NAR and the Department of Justice as of December 16, 2026. Rules and
              litigation can change, and local MLS and state rules apply. Ask a real estate attorney or your
              agents&apos; broker about specifics.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "what-photographers-can-do",
      title: "What should real estate photographers do now?",
      tocLabel: "What to do",
      body: () => (
        <>
          <p>
            The useful response is to make your work easier for an agent to justify to a seller. Five moves that fit
            either kind of agent:
          </p>
          <ComparisonTable
            caption="Responses to the settlement, matched to what the agent needs"
            columns={["Move", "Why it helps the agent", "How to do it"]}
            rows={[
              [
                "Clear packages",
                "Easy to quote to a seller in one line",
                <>
                  Three tiers with named contents; see{" "}
                  <BlogLink slug="photography-packages">building photography packages</BlogLink>
                </>,
              ],
              ["A property website per listing", "Something the agent can send the seller the day photos arrive", "Built from the delivered photos, branded for the agent"],
              ["Fast turnaround", "The listing goes live on the date the agent promised", "Next-day delivery as the default"],
              ["Instant, honest quotes", "No surprises in a fee conversation", "Published prices and travel fees calculated up front"],
              ["A cost-conscious option", "Keeps agents who cut their fee", "A photos-only tier, without discounting your main package"],
            ]}
          />
          <p>
            For pricing each tier, our{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            and the <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink>{" "}
            are a good start. If agents push back on price, read how to{" "}
            <BlogLink slug="compete-with-cheap-real-estate-photographers">compete with cheap real estate photographers</BlogLink>{" "}
            without matching their rates.
          </p>
          <KeyTakeaways
            title="Checklist for your next agent conversation"
            items={[
              <>Know the August 17, 2024 changes well enough to explain them in two sentences.</>,
              <>Show what the seller sees: the gallery, the video and the property website, on your phone.</>,
              <>Quote packages, not line items, and include travel so the number doesn&apos;t move.</>,
              <>Have an unbranded version of the property website ready for MLSs that restrict branding.</>,
              <>Ask how they now present marketing to sellers, and build your package around it.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "what-to-say",
      title: "What should you say when an agent brings up the settlement?",
      tocLabel: "Talking to agents",
      body: () => (
        <>
          <p>
            Agents will mention it, usually when talking about price. You don&apos;t need opinions on commission law;
            you need a short, accurate answer and a question back. Something like:
          </p>
          <blockquote>
            <p>
              &quot;As I understand it, since August 2024 buyer-agent pay isn&apos;t advertised on the MLS and buyers sign
              an agreement before tours, so you&apos;re explaining your fee to sellers more than before. How are you
              showing sellers what your marketing includes? I can send the gallery, the video and a property website the
              day after the shoot, all ready to forward.&quot;
            </p>
          </blockquote>
          <p>
            Then listen. Some agents will want a cheaper photos-only option; give them one without cutting your main
            package. Others will want more to show the seller at the listing appointment; a sample property website on
            your phone does that better than a price sheet. Our guide to{" "}
            <BlogLink slug="what-agents-look-for-in-a-photographer">what agents look for in a photographer</BlogLink>{" "}
            covers the rest of that conversation.
          </p>
          <p>
            Avoid two things: giving advice about how agents should structure their own fees, and repeating claims about
            the settlement that you can&apos;t point to in NAR&apos;s or the court&apos;s documents. Both can cost you a
            client&apos;s trust faster than a high price.
          </p>
        </>
      ),
    },
    {
      id: "in-shootportal",
      title: "How does ShootPortal help you sell marketing agents can show sellers?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal runs a real estate media business from booking to delivery, and two parts of it fit this moment
            directly.
          </p>
          <p>
            <strong>Property websites from the delivered listing.</strong> Each project can become a single-property
            website in one of six designs, built from its photos, video and tours, with the agent&apos;s branding saved
            for next time and one switch for an unbranded MLS version. You choose whether it is included in a package or
            sold as a paid add-on, and the agent can publish it. A Social Media Kit and a print-ready flyer come from the
            same listing. The site has no lead-capture form: visitors contact the agent by phone and email links.
          </p>
          <p>
            <strong>Quotes the agent can repeat to a seller.</strong> Agents request a shoot from your website and see an
            instant estimate built from your service prices, with travel priced from the real driving distance, so the
            number doesn&apos;t change after the fact.
          </p>
          <Figure caption="Real ShootPortal screens from the Coastal Light Media demo account: a Just Listed post from the Social Media Kit, the print-ready flyer, and the property website editor.">
            <ScreenTrio views={["social-kit", "listing-flyer", "property-website-editor"]} />
          </Figure>
          <ProductCallout
            title="Give every listing a property website the agent can send the seller"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Build a property website, social posts and a flyer from the photos you delivered, include them in your top
              package or sell them as an add-on, and keep 100% of what you charge. Stripe&apos;s standard processing fees
              apply.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/property-websites">property websites</SiteLink> for the designs, and our guide on{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">selling property websites to agents</BlogLink> for
            pricing and pitch ideas.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "When did the NAR settlement changes take effect?",
      answerText:
        "August 17, 2024. From that date, offers of compensation to buyer brokers were removed from MLSs and agents working with buyers needed a written agreement before touring a home, according to NAR's settlement FAQ.",
      answer: (
        <p>
          August 17, 2024. From that date, offers of compensation to buyer brokers were removed from MLSs and agents
          working with buyers needed a written agreement before touring a home, according to NAR&apos;s settlement FAQ.
        </p>
      ),
    },
    {
      question: "Did the NAR settlement change who pays for listing photos?",
      answerText:
        "No. The settlement covers buyer-broker compensation and buyer agreements. It doesn't address listing marketing, so whoever paid for photos before, usually the listing agent, still does unless they agree otherwise with the seller.",
      answer: (
        <p>
          No. The settlement covers buyer-broker compensation and buyer agreements. It doesn&apos;t address listing
          marketing, so whoever paid for photos before, usually the listing agent, still does unless they agree otherwise
          with the seller.
        </p>
      ),
    },
    {
      question: "Are real estate commissions now fixed or capped?",
      answerText:
        "No. NAR's FAQ says compensation is not set by law and remains fully negotiable between agents and the consumers they represent. The settlement changed where compensation can be offered, not how much it must be.",
      answer: (
        <p>
          No. NAR&apos;s FAQ says compensation is not set by law and remains fully negotiable between agents and the
          consumers they represent. The settlement changed where compensation can be offered, not how much it must be.
        </p>
      ),
    },
    {
      question: "Should I lower my prices because of the settlement?",
      answerText:
        "Not by default. There is no primary data showing listing photo budgets fell. Keep your main packages, add a lower photos-only tier for cost-conscious agents, and make the value easy for agents to show sellers.",
      answer: (
        <p>
          Not by default. There is no primary data showing listing photo budgets fell. Keep your main packages, add a
          lower photos-only tier for cost-conscious agents, and make the value easy for agents to show sellers. Our guide
          to <BlogLink slug="how-to-upsell-real-estate-agents">upselling real estate agents</BlogLink> has ideas for the
          higher tiers.
        </p>
      ),
    },
    {
      question: "Is the NAR settlement final?",
      answerText:
        "The court granted final approval in November 2024, and NAR reported in August 2026 that an Eighth Circuit panel upheld it. Related lawsuits, including a homebuyer case where the Justice Department filed a statement of interest in December 2025, continue.",
      answer: (
        <p>
          The court granted final approval in November 2024, and NAR reported in August 2026 that an Eighth Circuit panel
          upheld it. Related lawsuits, including a homebuyer case where the Justice Department filed a statement of
          interest in December 2025, continue.
        </p>
      ),
    },
  ],
  related: ["how-to-sell-property-websites-to-agents", "photography-packages", "what-agents-look-for-in-a-photographer"],
  cta: {
    title: "Give agents marketing they can show the seller",
    body: "Packages with clear prices, instant quotes with travel included, and a property website built from every delivered listing.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
