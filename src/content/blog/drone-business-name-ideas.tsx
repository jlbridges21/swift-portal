import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const SBA_NAME = "https://www.sba.gov/business-guide/launch-your-business/choose-your-business-name";
const USPTO_SEARCH = "https://www.uspto.gov/trademarks/search";
const ICANN_LOOKUP = "https://lookup.icann.org/en";
const GBP_GUIDELINES = "https://support.google.com/business/answer/3038177";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const NCEES_LICENSURE = "https://ncees.org/licensure/";

type NameGroup = { title: string; names: string[] };

const NAME_GROUPS: NameGroup[] = [
  {
    title: "Say what you do",
    names: [
      "Top View Aerial Media",
      "Aerial Angle Co.",
      "Overview Drone Services",
      "Sky View Imaging",
      "Air Shot Media",
      "Lift Off Aerial",
      "Wide Sky Drone Co.",
      "Bird's Eye Drone Works",
      "Above Ground Media",
      "Flight Line Imaging",
    ],
  },
  {
    title: "Real estate and property",
    names: [
      "Listing Aerials",
      "Lot Line Aerial",
      "Curbside Aerial Media",
      "Property From Above",
      "Roof to Lot Line Media",
      "Home From Above Media",
      "Parcel View Aerial",
      "Open Sky Listings",
      "Acreage Aerial",
      "Aerial Listing Co.",
    ],
  },
  {
    title: "Construction and inspection",
    names: [
      "Site Progress Aerial",
      "Jobsite Drone Co.",
      "Roofline Inspections",
      "Steel & Sky Aerial",
      "Groundbreak Aerial",
      "Crane Line Aerial",
      "Build View Aerial",
      "Field Check Drone Services",
      "Inspect From Above",
      "Heat Map Drone Co.",
    ],
  },
  {
    title: "Film, events and weddings",
    names: [
      "Skyline Story Films",
      "Lift & Lens Films",
      "Golden Altitude Films",
      "Drift Shot Studio",
      "Wide Open Films",
      "High Frame Media",
      "Long Shadow Aerial Films",
      "First Light Aerial",
      "Orbit Shot Studio",
      "Reveal Shot Media",
    ],
  },
  {
    title: "Location templates",
    names: [
      "[City] Drone Co.",
      "[County] Aerial Services",
      "[Region] Sky Media",
      "[Lake or river] Aerial",
      "[Bay or coast] Drone Media",
      "[State] Aerial Imaging",
      "[Mountain range] Drone Works",
      "[Town] From Above",
      "Greater [City] Drone Services",
      "[Valley] Air Media",
    ],
  },
  {
    title: "Your name as the brand",
    names: [
      "[Last name] Aerial Services",
      "[First name] Flies",
      "[Initials] Drone Co.",
      "Flown by [First name]",
      "[Last name] Aerial Imaging",
      "[Last name] UAS Services",
      "[Last name] & Co. Aerial",
      "[First name] [Last name] Drone Works",
      "[Last name] Air Media",
      "Studio [Last name] Aerial",
    ],
  },
  {
    title: "Aviation words",
    names: [
      "Pre-Flight Media",
      "Clear Prop Aerial",
      "Wheels Up Media",
      "Final Approach Aerial",
      "Tailwind Drone Co.",
      "Crosswind Media",
      "Prop Wash Media",
      "Heading 360 Media",
      "Holding Pattern Films",
      "Ceiling Unlimited Aerial",
    ],
  },
  {
    title: "Sky and weather words",
    names: [
      "Cirrus Drone Co.",
      "Stratus View Media",
      "Kestrel Aerial",
      "Heron Line Aerial",
      "Nimbus Air Media",
      "Skylark Imaging",
      "Jet Stream Media",
      "Updraft Aerial",
      "Zenith Drone Co.",
      "Meridian Aerial",
    ],
  },
  {
    title: "Short and brandable",
    names: [
      "Loft Aerial Co.",
      "Vantage Ten Media",
      "Perch Aerial",
      "Rise Drone Co.",
      "Overcast Media",
      "Northbound Aerial",
      "Highmark Aerial",
      "Elevate Air Media",
      "Sightline Drone Co.",
      "Crestview Aerial",
    ],
  },
  {
    title: "Niche specialists",
    names: [
      "Fairway From Above",
      "Tee Box Aerial",
      "Vineyard View Drone",
      "Ranch & Range Aerial",
      "Marina View Aerial",
      "Solar Scan Drone Services",
      "Farm Row Aerial",
      "Condo Coast Aerial",
      "Venue From Above",
      "Trailhead Aerial Media",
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
  slug: "drone-business-name-ideas",
  title: "Drone business names: 100 ideas and how to check one is available",
  seoTitle: "Drone Business Names: 100 Ideas and How to Check One",
  description:
    "The SBA notes a business name can be registered as an entity, a DBA, a trademark and a domain. Get 100 drone business names and a six-step availability check.",
  excerpt:
    "One hundred drone business names in ten styles, from plain descriptive names to location templates and niche specialists, plus what makes a name work, whether to use \"drone\" or \"aerial,\" names to avoid, and a step-by-step check for the domain, social handles, trademarks and state records.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-25",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone business names",
  secondaryKeywords: [
    "drone business name ideas",
    "drone company names",
    "aerial photography business names",
    "drone photography business names",
    "names for a drone business",
    "how to check if a business name is available",
    "drone service company names",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Name Ideas",
    alt: "Illustration of a checklist with ticked items on an indigo background",
  },
  quickAnswer: {
    heading: "How do you pick a drone business name?",
    points: [
      <>
        <strong>Make it short, easy to spell and easy to say on the phone,</strong> with a .com you can actually buy.
      </>,
      <>
        <strong>Decide how wide you&apos;ll go:</strong> &quot;Drone&quot; and &quot;aerial&quot; say what you do; a
        town or niche narrows it; a brandable word leaves room to grow.
      </>,
      <>
        <strong>Avoid</strong> manufacturer trademarks, words that suggest a government approval, and
        &quot;surveying&quot; unless you&apos;re licensed.
      </>,
      <>
        <strong>Check it in order:</strong> Google and Maps, the domain, social handles, the USPTO trademark search,
        and your state&apos;s business records.
      </>,
      <>
        <strong>Register the same day</strong> you decide: LLC or DBA, domain and handles.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Good <strong>drone business names</strong> are short, easy to spell, tell people you fly (or leave room to grow
        into more than flying), and are free to use as a domain, a social handle and a registered business in your state.
        Below are <SiteLink href="/tools/photography-business-name-generator">100 ideas in ten styles</SiteLink>, and a six-step check to make sure the one you like isn&apos;t already taken.
      </p>
      <p>
        Naming a drone business differs from naming a photo studio in a few ways. Your market may be wider than real
        estate, some words carry licensing baggage, and big drone brands guard their trademarks. If you also shoot
        ground-level work, the list of{" "}
        <BlogLink slug="photography-business-name-ideas">photography business name ideas</BlogLink> covers that side. If
        you&apos;re still setting up the business itself, start with{" "}
        <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-makes-a-good-name",
      title: "What makes a good drone business name?",
      tocLabel: "What makes a good name",
      body: () => (
        <>
          <p>Score every name on your shortlist against these tests before you fall for one.</p>
          <ComparisonTable
            caption="Tests for a drone business name"
            columns={["Test", "Why it matters", "Quick check"]}
            rows={[
              ["Easy to spell", "Clients type it into Google and email", "Say it to a friend; can they type it?"],
              ["Short", "Fits a logo, a van door and a social handle", "Three words or fewer"],
              ["Says what you do, or can", "New clients should guess the service", "Does it hint at aerial work or leave room?"],
              ["Not tied to one drone", "You'll replace aircraft every few years", "No model names or brand names"],
              ["Grows with you", "Real estate today, inspections later", "Would it fit your five-year plan?"],
              ["Available", "Domain, handles and state records", "Run the six-step check below"],
            ]}
          />
          <p>
            My own business is Swift Aerial Media: one short word, then what it does. It doesn&apos;t name a town or a
            single service, which helps when the work shifts from beach condos to <BlogLink slug="drone-business-ideas">other aerial jobs</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "drone-or-aerial",
      title: "Should you put \"drone\" or \"aerial\" in the name?",
      tocLabel: "Drone or aerial?",
      body: () => (
        <>
          <p>
            Both work, and they say slightly different things. &quot;Drone&quot; is the word most clients use when they
            look for the service. &quot;Aerial&quot; sounds a little more like a production company and still fits if you
            add ground photography or video later. &quot;Media&quot; or &quot;Films&quot; on the end widens it further.
          </p>
          <ul>
            <li>
              <strong>Use &quot;drone&quot;</strong> if you sell mostly to homeowners, small businesses or contractors who
              search in plain words.
            </li>
            <li>
              <strong>Use &quot;aerial&quot;</strong> if you plan to sell to agents, brands and venues, or to add other
              photo and video work.
            </li>
            <li>
              <strong>Use neither</strong> for a brandable name, and put the service in your tagline, website and <BlogLink slug="google-business-profile-for-photographers">Google
              Business Profile</BlogLink> category instead.
            </li>
          </ul>
          <p>
            Don&apos;t try to cram keywords into the name for search. Google&apos;s{" "}
            <Ext href={GBP_GUIDELINES}>Business Profile guidelines</Ext> say your profile name should reflect your
            real-world business name, and that adding unnecessary information to it isn&apos;t permitted. A registered
            name of &quot;Best Drone Photography Real Estate Inspections LLC&quot; won&apos;t help, and it reads badly on
            an invoice.
          </p>
        </>
      ),
    },
    {
      id: "name-ideas",
      title: "What are some good drone business name ideas?",
      tocLabel: "100 name ideas",
      body: () => (
        <>
          <p>
            Use these as starting points, not finished names. Swap words between groups, add your town, and run every
            favorite through the availability check, because some of these will already be in use somewhere.
          </p>
          <NameLists />
          <p>
            Bracketed names are templates: put in your own city, county, river or last name. Location names help locals
            trust you quickly but can feel narrow if you expand. Your-name names build personal trust and are easy to
            protect, but they&apos;re harder to sell if you ever sell the business.
          </p>
        </>
      ),
    },
    {
      id: "check-availability",
      title: "How do you check if a drone business name is available?",
      tocLabel: "Check availability",
      body: () => (
        <>
          <p>
            The U.S. Small Business Administration&apos;s guide to{" "}
            <Ext href={SBA_NAME}>choosing your business name</Ext> lists four separate registrations: your entity name
            (state level), a trademark (federal level), a DBA (which doesn&apos;t give legal protection but may be
            required) and a domain name. Each is legally independent. Run these checks in order and stop at the first
            failure.
          </p>
          <Steps
            items={[
              {
                title: "Search Google and Google Maps",
                body: "Search the name alone, with \"drone\" and with your town. If another drone, aerial or media company nearby uses it or something close, move on.",
              },
              {
                title: "Check the domain",
                body: (
                  <>
                    Look for the .com first at any registrar. If it&apos;s registered, ICANN&apos;s{" "}
                    <Ext href={ICANN_LOOKUP}>registration data lookup</Ext> shows basic details about who holds it and
                    when it expires. Avoid hyphens and numbers.
                  </>
                ),
              },
              {
                title: "Check social handles",
                body: "Search Instagram, YouTube, TikTok and Facebook. Drone work sells on video, so a matching YouTube and Instagram handle matters.",
              },
              {
                title: "Search the USPTO trademark database",
                body: (
                  <>
                    Use the USPTO&apos;s <Ext href={USPTO_SEARCH}>trademark search</Ext>. Look for identical and
                    similar-sounding names for aerial photography, video, inspection or drone services. A close match in a
                    related field can be a problem even if the spelling differs.
                  </>
                ),
              },
              {
                title: "Search your state's business records",
                body: "Your Secretary of State (or equivalent) has a business entity search. Also check whether your state, county or city requires a DBA if you'll trade under a name other than your legal one.",
              },
              {
                title: "Register it the same day",
                body: "Form your LLC or file your DBA, buy the domain and claim the handles together, so nobody grabs one while you wait.",
              },
            ]}
          />
          <p>
            A state filing or DBA is not a trademark, and a free search is not a legal clearance. If you plan to build a
            bigger brand, a trademark attorney can run a full search. This is general information, not legal advice. For
            the entity itself, see <BlogLink slug="llc-for-photographers">LLC for photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "names-to-avoid",
      title: "What names should a drone business avoid?",
      tocLabel: "Names to avoid",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Manufacturer and model names.</strong> Drone makers&apos; brand and product names are their
              trademarks, and you&apos;ll fly other aircraft one day anyway.
            </li>
            <li>
              <strong>Words that suggest a government approval.</strong> &quot;FAA,&quot; &quot;Federal&quot; or
              &quot;Certified&quot; in the name can read as an official endorsement you don&apos;t have. Your <BlogLink slug="how-to-get-part-107-license">Remote Pilot
              Certificate</BlogLink> belongs on your website, not in your name.
            </li>
            <li>
              <strong>&quot;Surveying&quot; or &quot;Surveyors&quot; without a license.</strong> States license land
              surveying, and <Ext href={NCEES_LICENSURE}>NCEES</Ext> tells candidates to check the rules in the state
              where they practice. Check with your state board before using the word; &quot;mapping&quot; or
              &quot;site imaging&quot; describe unlicensed visual work.
            </li>
            <li>
              <strong>Hard spellings and puns.</strong> &quot;Dronz&quot; or &quot;Aireal&quot; look clever on paper
              and get misspelled in every email.
            </li>
            <li>
              <strong>Names too narrow for your plans.</strong> &quot;Gulf Shores Roof Drones&quot; is stuck if you add
              video or move.
            </li>
            <li>
              <strong>A name close to a competitor&apos;s.</strong> Even if it&apos;s legal, clients will mix you up and
              reviews may land on the wrong profile.
            </li>
          </ul>
          <Callout tone="note" title="Your name and your FAA registration">
            <p>
              Commercial drones are registered with the FAA one aircraft at a time. The FAA&apos;s{" "}
              <Ext href={FAA_REGISTER}>registration page</Ext> lists Part 107 registration at $5 per drone, valid for
              three years. Registration details can change, so check the page, and see{" "}
              <BlogLink slug="how-to-register-drone-faa">how to register a drone with the FAA</BlogLink> for the steps.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "after-you-name-it",
      title: "What should you do after you pick a name?",
      tocLabel: "After you pick a name",
      body: () => (
        <>
          <p>
            Once the name is registered, put it everywhere clients will look in the same week: your website, Google
            Business Profile, social profiles, email signature, invoices and the aircraft case. Write a one-line tagline
            that says the service and the area, such as &quot;Drone photography and video for listings and builders in
            Baldwin County.&quot; That&apos;s where your keywords belong.
          </p>
          <p>
            A business plan helps you check the name against where you want to be in a few years; the{" "}
            <SiteLink href="/resources/drone-photography-business-plan-template">drone photography business plan template</SiteLink>{" "}
            walks through it. For showing up in local searches once you&apos;re named, see{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink>.
          </p>
          <ProductCallout title="Put your new name on a website that takes requests and quotes jobs" href="/how-it-works">
            <p>
              ShootPortal builds a business website from your name, logo, colors and services in one of six designs, and
              it&apos;s live at your ShootPortal address right away. Connect the domain you just bought (ShootPortal
              doesn&apos;t sell domains), and the Book a Shoot page shows clients an instant estimate from your own prices,
              with travel fees by driving distance. See the{" "}
              <SiteLink href="/real-estate-photography-website">website builder</SiteLink> for the details, or read{" "}
              <BlogLink slug="drone-photography-website">what a drone photography website needs</BlogLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should my drone business name include my city?",
      answerText:
        "It helps local clients trust you and fits a business that will stay local, but it can feel narrow if you expand. A neutral name with your city in the tagline and website gives you both.",
      answer: (
        <p>
          It helps local clients trust you and fits a business that will stay local, but it can feel narrow if you expand.
          A neutral name with your city in the tagline and website gives you both.
        </p>
      ),
    },
    {
      question: "Do I need an LLC to use a drone business name?",
      answerText:
        "No. You can operate under a DBA (also called a trade name or assumed name) where your state, county or city requires one. The SBA notes a DBA doesn't give legal protection by itself. An LLC registers the name as an entity in your state.",
      answer: (
        <p>
          No. You can operate under a DBA (also called a trade name or assumed name) where your state, county or city
          requires one. The <Ext href={SBA_NAME}>SBA</Ext> notes a DBA doesn&apos;t give legal protection by itself. An LLC
          registers the name as an entity in your state.
        </p>
      ),
    },
    {
      question: "Can I use \"DJI\" or a drone model in my business name?",
      answerText:
        "Avoid it. Manufacturer and model names are the maker's trademarks, and a name tied to one aircraft dates quickly. Describe the service instead.",
      answer: (
        <p>
          Avoid it. Manufacturer and model names are the maker&apos;s trademarks, and a name tied to one aircraft dates
          quickly. Describe the service instead.
        </p>
      ),
    },
    {
      question: "Should I trademark my drone business name?",
      answerText:
        "A federal trademark protects the name nationally for your services, which matters if you plan to grow beyond one area. Search the USPTO database first, and talk to a trademark attorney before filing. This isn't legal advice.",
      answer: (
        <p>
          A federal trademark protects the name nationally for your services, which matters if you plan to grow beyond one
          area. Search the <Ext href={USPTO_SEARCH}>USPTO database</Ext> first, and talk to a trademark attorney before
          filing. This isn&apos;t legal advice.
        </p>
      ),
    },
    {
      question: "What if the .com for my drone business name is taken?",
      answerText:
        "Try adding your service or town (for example, the name plus \"aerial\" or \"drone\"), or pick another name. Avoid hyphens and numbers, and be wary of a name whose .com belongs to a similar business.",
      answer: (
        <p>
          Try adding your service or town (for example, the name plus &quot;aerial&quot; or &quot;drone&quot;), or pick
          another name. Avoid hyphens and numbers, and be wary of a name whose .com belongs to a similar business.
        </p>
      ),
    },
  ],
  related: ["photography-business-name-ideas", "how-to-start-drone-photography-business", "drone-photography-website"],
  cta: {
    title: "Named it? Put it on a site that books drone jobs.",
    body: "Your business website, request form with an instant estimate, branded client portal and paid delivery, all under your new name.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
