import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ChecklistCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const SBA_NAME = "https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name";
const USPTO_SEARCH = "https://www.uspto.gov/trademarks/search";
const USPTO_TMSEARCH = "https://tmsearch.uspto.gov/";
const GBP_GUIDELINES = "https://support.google.com/business/answer/3038177";
const NAR_MARKS = "https://www.nar.realtor/membership-marks-manual";

type NameGroup = { title: string; names: string[] };

const NAME_GROUPS: NameGroup[] = [
  {
    title: "Descriptive names (say what you do)",
    names: [
      "Clear Frame Media",
      "True Angle Photography",
      "Bright Room Imaging",
      "Open House Media",
      "Listing Light Studio",
      "Wide Angle Media Co.",
      "Straight Lines Photography",
      "Daylight Interiors",
      "Sharp Listing Media",
      "Square Foot Photography",
      "Curb Appeal Media",
      "Front Door Imaging",
    ],
  },
  {
    title: "Location-based names (city, county or region)",
    names: [
      "[City] Real Estate Media",
      "[County] Aerial Photography",
      "[Region] Listing Media",
      "Bayside Property Photography",
      "Lakeshore Home Media",
      "Hill Country Aerials",
      "Desert Light Property Media",
      "Riverbend Imaging",
      "Peninsula Listing Photography",
      "Coastal Plains Media",
      "Blue Ridge Property Media",
      "Prairie Sky Aerials",
    ],
  },
  {
    title: "Founder-name names (your name is the brand)",
    names: [
      "[Last name] Photography",
      "[First name] [Last name] Media",
      "[Initials] Media",
      "[Last name] & Co. Visuals",
      "Shot by [First name]",
      "[Last name] Imaging",
      "[Last name] Property Media",
      "[First name] Visuals",
      "[Last name] Aerial",
      "Studio [Last name]",
    ],
  },
  {
    title: "Aerial and drone names",
    names: [
      "High Line Aerials",
      "Skyward Property Media",
      "Overhead Media",
      "Birdseye Listing Media",
      "Tall Sky Aerial",
      "Upwind Media",
      "Altitude Property Photography",
      "Rooftop View Media",
      "Above the Lot Aerials",
      "Clear Sky Imaging",
      "Horizon Line Aerial",
      "[Town] Aerial Media",
    ],
  },
  {
    title: "Real estate niche names",
    names: [
      "Listing Ready Media",
      "Just Listed Media",
      "Showing Ready Photo",
      "Move-In Media",
      "Key Ready Media",
      "Open Door Visuals",
      "Market Ready Media",
      "Walkthrough Media",
      "Floor to Sky Media",
      "Listing Lab",
      "Home Story Media",
      "First Showing Photo",
    ],
  },
  {
    title: "Brandable names (room to grow into anything)",
    names: [
      "North & Pine Media",
      "Copper Lens Co.",
      "Fieldnote Media",
      "Tidewater Visuals",
      "Ironwood Media",
      "Lantern Media Co.",
      "Slate & Sun Media",
      "Wren Media",
      "Keystone Visuals",
      "Juniper Creative",
    ],
  },
];

function NameLists() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {NAME_GROUPS.map((g) => (
        <div key={g.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <p className="text-sm font-semibold text-[#0F172A]">{g.title}</p>
          <ul className="mt-3 space-y-1 text-sm text-[#334155]">
            {g.names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export const article: BlogArticle = {
  slug: "photography-business-name-ideas",
  title: "Photography Business Name Ideas: 68 Examples and How to Check a Name",
  seoTitle: "Photography Business Name Ideas: 68 Examples by Type",
  description:
    "The SBA notes most states won't register a name another business already holds, so check before you print cards. Get 68 photography name ideas by type.",
  excerpt:
    "How to choose a name for a real estate, drone or media photography business: what makes a name work, city vs niche vs your own name, 68 examples grouped by type, and the checks to run before you commit (domain, social handles, USPTO trademark search and your state's business name search).",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "photography business name ideas",
  secondaryKeywords: [
    "real estate photography business names",
    "drone business name ideas",
    "photography company names",
    "aerial photography business names",
    "how to name a photography business",
    "media company name ideas",
    "check if a business name is taken",
    "photography business names with your name",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Business Names",
    alt: "Illustration of a checklist card on an indigo background",
  },
  quickAnswer: {
    heading: "How do you choose a photography business name?",
    points: [
      <>
        <strong>Make it clear and easy to spell:</strong> an agent should be able to hear it once and <BlogLink slug="local-seo-for-real-estate-photographers">find you on Google</BlogLink>.
      </>,
      <>
        <strong>Pick a pattern:</strong> descriptive, location, your own name, aerial or real estate niche, or a
        brandable word plus &ldquo;Media&rdquo;.
      </>,
      <>
        <strong>Leave room to grow</strong> into drone, video and new towns: &ldquo;Media&rdquo; ages better than
        &ldquo;Condo Photos&rdquo;.
      </>,
      <>
        <strong>Check before you commit:</strong> Google, the domain, social handles, the USPTO trademark search and your
        state&apos;s business name search.
      </>,
      <>
        <strong>Avoid other companies&apos; marks,</strong> including REALTOR&reg;, which only NAR members may use.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best photography business name ideas are short, easy to spell and clear about what you shoot, and they leave
        <BlogLink slug="drone-business-name-ideas">room for drone and video work</BlogLink> and new towns later. Pick one of a few proven patterns (descriptive, location-based,
        your own name, aerial or real estate niche), then check the domain, social handles, the USPTO trademark database
        and your state&apos;s business name records before you print anything.
      </p>
      <p>
        A name won&apos;t win you clients on its own, but a confusing one <BlogLink slug="photographer-referral-program-ideas">costs you referrals</BlogLink>: agents pass your name along
        by voice, in group chats and on brokerage email threads, and the person on the other end has to find you. This
        guide covers what makes a name work for listing and aerial photography, 68 examples <SiteLink href="/tools/photography-business-name-generator">grouped by type</SiteLink>, and the
        checks that keep you from rebranding a year in.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-makes-good-name",
      title: "What makes a good photography business name?",
      tocLabel: "What makes a good name",
      body: () => (
        <>
          <p>
            Your clients are agents, brokers and property managers, not brides scrolling for an aesthetic. They want a
            vendor who looks reliable and is easy to find again. Judge every candidate against these tests:
          </p>
          <ComparisonTable
            caption="Tests for a photography business name"
            columns={["Test", "Passes", "Fails"]}
            rows={[
              ["Clear: says what you do, or pairs with a tagline that does", "Harbor Line Media", "Zenith Collective"],
              ["Easy to say and spell after hearing it once", "Bright Room Imaging", "Phocus Phactory"],
              ["Searchable: not a common phrase with millions of results", "Tidewater Visuals", "Real Estate Photos"],
              ["Room to grow into drone, video and new towns", "[Town] Aerial Media", "[Town] Condo Photos"],
              ["Short enough for a domain and a social handle", "Overhead Media", "Premier Professional Property Photography Services"],
              ["Not someone else's mark", "Listing Ready Media", "Anything with Zillow, Matterport or REALTOR"],
            ]}
          />
          <p>
            &ldquo;Media&rdquo; is a popular last word for a reason. It covers photos, drone, video, tours and social
            content without a rebrand when you add a service. As an example, the founder of ShootPortal runs his own
            listing and aerial business on the Gulf Coast of Alabama as Swift Aerial Media: &ldquo;Aerial&rdquo; says
            drone, and &ldquo;Media&rdquo; leaves room for interiors and video.
          </p>
        </>
      ),
    },
    {
      id: "city-niche-or-name",
      title: "Should your name include your city, your niche or your own name?",
      tocLabel: "City, niche or your name?",
      body: () => (
        <>
          <p>
            Each pattern trades something. Decide based on where you want to be in five years, not just next month.
          </p>
          <ComparisonTable
            caption="Business name patterns compared"
            columns={["Pattern", "Strength", "Weakness", "Best for"]}
            rows={[
              [
                "Location (Bayside Property Photography)",
                "Instantly local; agents know you serve them",
                "Limits you if you expand to the next metro",
                "A market you plan to stay in",
              ],
              [
                "Niche (Listing Ready Media)",
                "Agents know at a glance you shoot listings",
                "Awkward if you add weddings or commercial work",
                "Real estate-only businesses",
              ],
              [
                "Your own name ([Last name] Photography)",
                "Personal and trusted; easy to register",
                "Harder to hire shooters under or sell later",
                "Solo photographers who will stay solo",
              ],
              [
                "Brandable (Tidewater Visuals)",
                "Unique, easy to trademark, grows with you",
                "Says nothing until people know you",
                "Owners planning a team",
              ],
            ]}
          />
          <p>
            One Google rule matters here. Google&apos;s{" "}
            <Ext href={GBP_GUIDELINES}>guidelines for representing your business</Ext> say your Business Profile name
            must be your real-world business name, without added keywords or locations. If you want &ldquo;Real
            Estate&rdquo; or your town to show in Maps, it has to be part of the name you actually use on your signage,
            website and invoices, so decide now. See our{" "}
            <BlogLink slug="google-business-profile-for-photographers">Google Business Profile for photographers</BlogLink>{" "}
            guide for the rest of the setup.
          </p>
        </>
      ),
    },
    {
      id: "name-ideas",
      title: "What are some good photography business name ideas?",
      tocLabel: "68 name ideas",
      body: () => (
        <>
          <p>
            These 68 examples are patterns to adapt, not names to copy. Some will already be in use somewhere, so run
            every one through the checks in the next section. Swap in your own town, county, street names, local
            landmarks or a word from your area&apos;s geography.
          </p>
          <NameLists />
          <Callout tone="tip" title="Say it out loud">
            <p>
              Call a friend, say the name once, and ask them to text it back to you. If they misspell it, agents will too.
              Then search it as they typed it and see what comes up.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "check-availability",
      title: "How do you check if a business name is available?",
      tocLabel: "Check availability",
      body: () => (
        <>
          <p>
            The U.S. Small Business Administration&apos;s guide to{" "}
            <Ext href={SBA_NAME}>choosing your business name</Ext> notes that most states won&apos;t let you register a
            name another business has already registered, and recommends searching federal trademarks before you commit.
            Run these checks in order and stop at the first failure.
          </p>
          <Steps
            items={[
              {
                title: "Search Google and Google Maps",
                body: "Search the name alone and with your town. If another photographer or media company nearby uses it or something close, move on.",
              },
              {
                title: "Check the domain",
                body: "Look for the .com first. A short, exact domain is worth more than a clever name you have to spell out. Avoid hyphens and numbers.",
              },
              {
                title: "Check social handles",
                body: "Search Instagram, Facebook and YouTube. A matching handle on Instagram matters most for listing photographers.",
              },
              {
                title: "Search the USPTO trademark database",
                body: (
                  <>
                    Use the USPTO&apos;s <Ext href={USPTO_TMSEARCH}>Trademark Search system</Ext> (linked from its{" "}
                    <Ext href={USPTO_SEARCH}>search page</Ext>). Look for identical and similar-sounding names for
                    photography, video or media services. A similar mark in a related field can be a problem even if the
                    spelling differs.
                  </>
                ),
              },
              {
                title: "Search your state's business name records",
                body: "Your Secretary of State (or equivalent) has a business entity search. Also check whether your county or state requires you to register a DBA (also called a trade name or assumed name) if you operate under a name other than your legal one.",
              },
              {
                title: "Register it",
                body: "Form your LLC or file your DBA, buy the domain, and claim the social handles on the same day.",
              },
            ]}
          />
          <p>
            A state registration or DBA does not give you trademark rights, and a free search is not a legal clearance.
            The SBA points out that a DBA alone doesn&apos;t provide legal protection. If you plan to build a larger brand,
            a trademark attorney can run a full clearance search. This guide is general information, not legal advice.
          </p>
        </>
      ),
    },
    {
      id: "avoid",
      title: "What names should a photography business avoid?",
      tocLabel: "Names to avoid",
      body: () => (
        <>
          <ChecklistCard
            groups={[
              {
                title: "Legal and brand problems",
                items: [
                  "Other companies' trademarks: Zillow, Matterport, DJI, Canon and similar",
                  <>
                    REALTOR&reg;: NAR&apos;s <Ext href={NAR_MARKS}>membership marks manual</Ext> says only NAR members can
                    call themselves a REALTOR&reg;
                  </>,
                  "Names that sound like a nearby photographer's",
                  "“Licensed” or “certified” claims you can’t back up",
                ],
              },
              {
                title: "Practical problems",
                items: [
                  "Too narrow: one property type, one town, one service",
                  "Hard to spell, puns that need explaining, deliberate misspellings",
                  "Numbers, hyphens and long strings of words",
                  "Trendy words that will date fast",
                ],
              },
            ]}
          />
          <p>
            &ldquo;Certified&rdquo; deserves a note: holding an FAA Part 107 certificate is worth saying on your website,
            but putting &ldquo;FAA&rdquo; or &ldquo;Certified&rdquo; into the business name itself can read as an official
            endorsement you don&apos;t have.
          </p>
        </>
      ),
    },
    {
      id: "after-naming",
      title: "What should you do once you've picked a name?",
      tocLabel: "After you pick",
      body: (ctx) => (
        <>
          <p>
            Make it official and make it findable, in this order: register the entity or DBA, buy the domain, claim the
            handles, set up your Google Business Profile under the exact same name, and <BlogLink slug="best-website-builder-for-real-estate-photographers">put the name on a website</BlogLink> that
            lets agents book. Our guide on{" "}
            <BlogLink slug="llc-for-photographers">whether to form an LLC for photography</BlogLink> covers the entity
            decision, and{" "}
            <BlogLink slug="how-to-start-real-estate-photography-business">
              how to start a real estate photography business
            </BlogLink>{" "}
            covers everything that comes after the name. If you&apos;re adding drone work, our{" "}
            <SiteLink href="/resources/drone-photography-business-plan-template">
              drone photography business plan template
            </SiteLink>{" "}
            is a good place to write the name down next to your services and prices.
          </p>
          <p>
            Use the name identically everywhere: website, invoices, email signature, Google profile and social bios. Small
            differences (&ldquo;Media&rdquo; on one, &ldquo;Media Co.&rdquo; on another) make you harder to find and look
            less established. Then start collecting reviews under the new name; our guide on{" "}
            <BlogLink slug="how-to-get-reviews-from-real-estate-agents">how to get reviews from real estate agents</BlogLink>{" "}
            has request scripts you can send after your first jobs.
          </p>
          <ProductCallout title="Put your new name on a website that books shoots">
            <p>
              ShootPortal&apos;s setup builds a business website from your name, services and branding in one of six
              designs, live at your ShootPortal address right away. Connect your own domain when it&apos;s ready, and your
              logo and colors carry through to your client portal, invoices and emails. See the{" "}
              <SiteLink href="/real-estate-photography-website">real estate photography website builder</SiteLink>.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Launch your new business name with a website and booking page"
            body={
              <>
                Add your name, logo and services, pick a design, and share a site with a portfolio and a Book a Shoot page
                the same day you register the name.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I use my own name for my photography business?",
      answerText:
        "Use your own name if you plan to stay solo and want a personal brand. If you plan to hire other shooters or might sell the business, a brandable or descriptive name is easier to grow, because clients book the business rather than you.",
      answer: (
        <p>
          Use your own name if you plan to stay solo and want a personal brand. If you plan to hire other shooters or might
          sell the business, a brandable or descriptive name is easier to grow, because clients book the business rather
          than you.
        </p>
      ),
    },
    {
      question: "Should I put my city in my business name?",
      answerText:
        "It helps agents see you're local, and Google only shows a town in your Business Profile name if it's part of your real business name. The trade-off is that it can feel limiting if you expand to another metro. A region name is a middle ground.",
      answer: (
        <p>
          It helps agents see you&apos;re local, and Google only shows a town in your Business Profile name if it&apos;s
          part of your real business name. The trade-off is that it can feel limiting if you expand to another metro. A
          region name is a middle ground.
        </p>
      ),
    },
    {
      question: "How do I check if a photography business name is trademarked?",
      answerText:
        "Search the USPTO's Trademark Search system for the name and similar-sounding names in photography, video and media services. Also search your state's business name records and Google. For a big investment, ask a trademark attorney for a clearance search.",
      answer: (
        <p>
          Search the USPTO&apos;s Trademark Search system for the name and similar-sounding names in photography, video
          and media services. Also search your state&apos;s business name records and Google. For a big investment, ask a
          trademark attorney for a clearance search.
        </p>
      ),
    },
    {
      question: "Do I need a DBA for my photography business?",
      answerText:
        "Often, if you operate under a name other than your legal name or your LLC's registered name. Rules vary by state and county, so check with your Secretary of State or county clerk. The SBA notes a DBA alone doesn't give legal protection for the name.",
      answer: (
        <p>
          Often, if you operate under a name other than your legal name or your LLC&apos;s registered name. Rules vary by
          state and county, so check with your Secretary of State or county clerk. The SBA notes a DBA alone doesn&apos;t
          give legal protection for the name.
        </p>
      ),
    },
    {
      question: "Can I use the word Realtor in my photography business name?",
      answerText:
        "No. REALTOR is a mark of the National Association of Realtors, and NAR says only its members can call themselves a REALTOR. Use terms like real estate, listing or property instead.",
      answer: (
        <p>
          No. REALTOR&reg; is a mark of the National Association of Realtors, and NAR says only its members can call
          themselves a REALTOR&reg;. Use terms like real estate, listing or property instead.
        </p>
      ),
    },
  ],
  related: ["how-to-start-real-estate-photography-business", "llc-for-photographers", "google-business-profile-for-photographers"],
  cta: {
    title: "Give your new business name a home that books shoots",
    body: "A business website in one of six designs, your own domain, a portfolio, town pages and a Book a Shoot page with an instant estimate.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
