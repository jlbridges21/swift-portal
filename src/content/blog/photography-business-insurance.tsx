import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official sources (checked December 16, 2026).
const SBA_INSURANCE = "https://www.sba.gov/business-guide/launch-your-business/get-business-insurance";
const NEXT_PHOTO = "https://www.nextinsurance.com/business/photographer-insurance/";
const HISCOX_PHOTO =
  "https://www.hiscox.com/small-business-insurance/professional-business-insurance/photographers-insurance";
const PPA_FAQ = "https://www.ppa.com/about/faqs";
const IRS_P334 = "https://www.irs.gov/publications/p334";

export const article: BlogArticle = {
  slug: "photography-business-insurance",
  title: "Photography Business Insurance: The 6 Coverages Photographers Actually Need",
  seoTitle: "Photography Business Insurance: 6 Coverages Explained",
  description:
    "The SBA lists general liability as coverage for any business; photographers add gear, E&O, auto and workers' comp. See what each covers and when clients ask.",
  excerpt:
    "Which photography business insurance do you need? General liability, equipment (inland marine) coverage, professional liability (E&O), commercial auto, workers' compensation once you hire, and drone coverage, plus certificates of insurance and how to compare quotes. Sourced from the SBA and insurers' official pages, with no invented prices.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photography business insurance",
  secondaryKeywords: [
    "photographer insurance",
    "insurance for photographers",
    "photography liability insurance",
    "camera equipment insurance",
    "professional liability insurance for photographers",
    "real estate photographer insurance",
    "certificate of insurance photographer",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Coverage Guide",
    alt: "Illustration of a checklist on a teal background",
  },
  quickAnswer: {
    heading: "What insurance does a photography business need?",
    points: [
      <>
        <strong>General liability</strong> for injury or property damage you cause on a shoot. Clients and venues ask
        for it most.
      </>,
      <>
        <strong>Equipment coverage</strong> (often called inland marine) for cameras, lenses and lights, on location
        and in transit.
      </>,
      <>
        <strong>Professional liability (E&amp;O)</strong> for claims that your work, a missed deadline or lost files
        cost a client money.
      </>,
      <>
        <strong>Commercial auto, workers&apos; comp and drone coverage</strong> depending on how you drive, whether you
        hire, and whether you fly.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Photography business insurance</strong> is a set of policies that pay for the things a shoot can go
        wrong with: injuring someone or damaging a client&apos;s property, breaking or losing your gear, and claims
        that your work caused a client a loss. Most photographers start with general liability and equipment coverage,
        then add professional liability, commercial auto, workers&apos; comp and drone coverage as the business grows.
      </p>
      <p>
        Below is what each coverage does, who asks for it, how certificates of insurance work and how to compare
        quotes. We don&apos;t quote premiums: they depend on your state, revenue, limits and claims history, so get
        quotes for your own business.
      </p>
      <Callout tone="warning" title="Not insurance advice">
        <p>
          This is general information checked against the sources linked here on December 16, 2026. Policies differ in
          what they cover and exclude. Read the actual policy and talk to a licensed insurance agent before you buy.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "coverages",
      title: "Which types of insurance does a photographer need?",
      tocLabel: "The 6 coverages",
      body: () => (
        <>
          <p>
            The <Ext href={SBA_INSURANCE}>SBA&apos;s business insurance guide</Ext> lists general liability for
            &quot;any business&quot; and professional liability for businesses that provide services to customers, and
            says that as a rule you should insure against things you couldn&apos;t pay for on your own. For a
            photography business, that maps to six coverages:
          </p>
          <ComparisonTable
            caption="Photography business insurance at a glance"
            columns={["Coverage", "What it pays for", "Who usually needs it"]}
            rows={[
              ["General liability", "Injury to others and damage to their property, plus legal defense", "Every photographer who works on location or with clients"],
              ["Equipment (inland marine)", "Your cameras, lenses, lights and computers if stolen or damaged, often wherever they are", "Anyone whose gear would be hard to replace out of pocket"],
              ["Professional liability (E&O)", "Claims that your work, a mistake or missed deadline caused a financial loss", "Commercial, real estate and event work with deadlines and contracts"],
              ["Commercial auto", "Accidents in a vehicle used for the business", "Photographers who drive to shoots, especially in a business-owned vehicle"],
              ["Workers' compensation", "Medical costs and lost wages if an employee is hurt at work", "Businesses with employees, as state law requires"],
              ["Drone liability and hull", "Damage your drone causes, and damage to the drone itself", "Anyone flying for clients"],
            ]}
            note="General descriptions. The exact coverage depends on the policy wording, so read the declarations and exclusions."
          />
        </>
      ),
    },
    {
      id: "general-liability",
      title: "What does general liability insurance cover for photographers?",
      tocLabel: "General liability",
      body: () => (
        <>
          <p>
            General liability covers bodily injury and property damage you cause to other people, plus defending the
            lawsuit. The SBA&apos;s description also includes medical expenses, libel and slander. The examples on
            NEXT&apos;s <Ext href={NEXT_PHOTO}>photographer insurance page</Ext> are the realistic ones: a client trips
            over your light stand, or you damage client property on location.
          </p>
          <p>
            For real estate photographers, &quot;client property&quot; is a listed home: a scratched floor from a
            tripod, a knocked-over lamp, a cracked tile. <BlogLink slug="how-to-pitch-real-estate-brokerages">Property managers, builders and brokerages</BlogLink> often ask for proof
            of general liability before you can shoot their properties. NEXT also notes that many venues and commercial
            clients require it.
          </p>
          <p>
            Many insurers sell general liability bundled with property coverage as a business owner&apos;s policy
            (BOP). The SBA describes a BOP as a package of typical coverages that can simplify buying and save money, and
            suggests it for most small business owners, especially home-based ones.
          </p>
        </>
      ),
    },
    {
      id: "equipment",
      title: "How do you insure camera equipment?",
      tocLabel: "Equipment coverage",
      body: () => (
        <>
          <p>
            Your gear needs its own coverage because general liability only pays for damage to <em>other</em>{" "}
            people&apos;s property. Two common routes:
          </p>
          <ul>
            <li>
              <strong>Equipment or inland marine coverage:</strong> insures movable equipment, often including while
              it&apos;s on location or in your car. This is the one to ask about if most of your work happens away from
              a studio.
            </li>
            <li>
              <strong>Commercial property coverage:</strong> insures a studio or shop and the gear inside it. NEXT
              describes it as able to work as camera insurance for damage at your place of business from covered events
              like fire, theft or vandalism.
            </li>
          </ul>
          <p>
            Homeowners and renters policies often limit or exclude business property, so don&apos;t assume your
            cameras are covered at home. Check your policy and ask your agent.
          </p>
          <p>
            Before you buy, list every item with its replacement cost and serial number, and check whether the policy
            pays replacement cost or actual cash value, what the deductible is, and whether accidental damage (a dropped
            lens, a drone in the water) is covered or only theft and named events. I once lost a drone when its
            return-to-home climb took it into a tree canopy; that kind of loss is exactly what the fine print decides.
          </p>
        </>
      ),
    },
    {
      id: "professional-liability",
      title: "Do photographers need professional liability (E&O) insurance?",
      tocLabel: "Professional liability",
      body: () => (
        <>
          <p>
            Professional liability, also called errors and omissions (E&amp;O), covers claims that your professional
            work caused a client a financial loss. NEXT lists missed deadlines, lost photos and dissatisfaction with a
            shoot as examples. For real estate photographers, picture photos delivered late for a listing launch, a
            corrupted card from a one-time event, or a dispute over <BlogLink slug="real-estate-photo-copyright">how images may be used</BlogLink>.
          </p>
          <p>
            Your contract is the first defense: it sets deliverables, turnaround and what the client may do with the
            images. See our <BlogLink slug="photography-contract-template">photography contract template</BlogLink> and
            the glossary entry on a <SiteLink href="/glossary#usage-license">usage license</SiteLink>. E&amp;O is the
            backstop when a dispute gets past the contract.
          </p>
          <ProductCallout title="Get the contract signed before the shoot, not after a dispute">
            <p>
              Upload your own PDF contract to a project in ShootPortal and send a signing link that needs no client
              login. The signed copy and its signature certificate are saved to the project&apos;s Files, next to the
              photos you deliver. ShootPortal doesn&apos;t provide contract templates.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "auto-workers-comp-drone",
      title: "When do you need commercial auto, workers' comp or drone insurance?",
      tocLabel: "Auto, workers' comp, drones",
      body: () => (
        <>
          <h3>Commercial auto</h3>
          <p>
            If you drive to shoots, ask your auto insurer whether your personal policy covers business use. Some
            personal policies limit it, and a vehicle owned by the business generally needs a commercial policy. NEXT
            lists commercial auto as one of its coverages for photographers.
          </p>
          <h3>Workers&apos; compensation once you hire</h3>
          <p>
            The <Ext href={SBA_INSURANCE}>SBA</Ext> lists workers&apos; compensation, unemployment and disability
            insurance as coverage businesses with employees must have, and notes that requirements vary by state. NEXT
            describes workers&apos; comp as required in most states if you have employees. Contractors you pay on a
            1099 usually aren&apos;t covered by your policy, which is one reason clients and larger studios ask
            contractors for their own certificates. Check your state&apos;s workers&apos; compensation agency before you
            <BlogLink slug="photographer-contractor-agreement">hire your first assistant</BlogLink>.
          </p>
          <h3>Drone coverage</h3>
          <p>
            General liability policies often exclude aircraft, drones included, so drone work usually needs its own
            liability policy and, optionally, hull coverage for the drone. We cover it in detail, including on-demand vs
            annual policies, in our guide to{" "}
            <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "coi",
      title: "What is a certificate of insurance and how do clients use it?",
      tocLabel: "Certificates of insurance",
      body: () => (
        <>
          <p>
            A certificate of insurance (COI) is a one-page summary from your insurer listing your policies, dates and
            limits. Brokerages, builders, property managers and venues ask for one before you work on their property.
            Some also ask to be named as an <em>additional insured</em>, which extends your liability coverage to them
            for your work; that is a policy change, not just a certificate, so ask your insurer how it handles it.
          </p>
          <p>
            Ask the client for their minimum limits and exact certificate wording before you buy or renew. NEXT says its
            customers can get unlimited certificates at no extra cost; other insurers handle certificates through their
            portal or your agent. Keep a current COI ready to attach to proposals for commercial clients.
          </p>
        </>
      ),
    },
    {
      id: "buy",
      title: "How do you buy photography business insurance?",
      tocLabel: "How to buy",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "List your risks and gear",
                body: "Where you shoot, whether you fly, whether you hire, and a gear list with replacement values.",
              },
              {
                title: "Ask your biggest clients what they require",
                body: "Minimum liability limits, additional insured wording, and whether they need a certificate per job or per year.",
              },
              {
                title: "Get quotes for the same limits from two or three sources",
                body: (
                  <>
                    Online insurers such as <Ext href={NEXT_PHOTO}>NEXT</Ext> and{" "}
                    <Ext href={HISCOX_PHOTO}>Hiscox</Ext> sell policies for photographers, and some trade associations
                    include insurance-related benefits with membership (see{" "}
                    <Ext href={PPA_FAQ}>PPA&apos;s member FAQs</Ext> and confirm which membership level includes what). A
                    licensed independent agent can compare several insurers at once.
                  </>
                ),
              },
              {
                title: "Compare exclusions, not just price",
                body: "Drones, work outside the US, accidental damage to gear, and data loss are where policies differ most.",
              },
              {
                title: "Put the policy in the business's name",
                body: (
                  <>
                    If you&apos;ve formed an LLC, name the LLC on the policy. See{" "}
                    <BlogLink slug="llc-for-photographers">LLC for photographers</BlogLink> for why the LLC and insurance
                    do different jobs.
                  </>
                ),
              },
            ]}
          />
          <p>
            Premiums for a business are generally deductible as an ordinary business expense (
            <Ext href={IRS_P334}>IRS Publication 334</Ext>); see our list of{" "}
            <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink>. Then
            <BlogLink slug="real-estate-photography-pricing-guide">build the annual cost into your prices</BlogLink> so it&apos;s covered by the jobs it protects. The{" "}
            <SiteLink href="/photography-client-portal">photography client portal</SiteLink> page shows where the signed
            contract and the delivered files live for each client.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is insurance legally required for a photography business?",
      answerText:
        "Usually not for a solo photographer, but the SBA says businesses with employees must carry workers' compensation, unemployment and disability insurance, and states can add requirements. Clients, venues and property managers often require general liability in their contracts.",
      answer: (
        <p>
          Usually not for a solo photographer, but the <Ext href={SBA_INSURANCE}>SBA</Ext> says businesses with employees
          must carry workers&apos; compensation, unemployment and disability insurance, and states can add requirements.
          Clients, venues and property managers often require general liability in their contracts.
        </p>
      ),
    },
    {
      question: "Does general liability cover my camera gear?",
      answerText:
        "No. General liability pays for injury and damage to other people and their property. Your own cameras, lenses and lights need equipment (inland marine) or commercial property coverage.",
      answer: (
        <p>
          No. General liability pays for injury and damage to other people and their property. Your own cameras, lenses
          and lights need equipment (inland marine) or commercial property coverage.
        </p>
      ),
    },
    {
      question: "How much liability coverage should a photographer carry?",
      answerText:
        "Start with what your clients require, since each sets its own minimum per-occurrence limit. As a reference, NEXT's photographer page shows general liability limits of $500,000 and $1 million per occurrence in its sample packages.",
      answer: (
        <p>
          Start with what your clients require, since each sets its own minimum per-occurrence limit. As a reference,
          NEXT&apos;s <Ext href={NEXT_PHOTO}>photographer page</Ext> shows general liability limits of $500,000 and $1
          million per occurrence in its sample packages.
        </p>
      ),
    },
    {
      question: "Does my homeowners policy cover my photography business?",
      answerText:
        "Often only partly or not at all. Homeowners and renters policies commonly limit business property and exclude business liability. The SBA mentions home-based business riders and business owner's policies as options; ask your insurer what your policy covers.",
      answer: (
        <p>
          Often only partly or not at all. Homeowners and renters policies commonly limit business property and exclude
          business liability. The SBA mentions home-based business riders and business owner&apos;s policies as options;
          ask your insurer what your policy covers.
        </p>
      ),
    },
    {
      question: "Do I need separate insurance for drone photography?",
      answerText:
        "Usually yes. Many general liability policies exclude aircraft, including drones, so pilots buy drone liability coverage and optional hull coverage. Our drone business insurance guide covers the options.",
      answer: (
        <p>
          Usually yes. Many general liability policies exclude aircraft, including drones, so pilots buy drone liability
          coverage and optional hull coverage. Our{" "}
          <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> guide covers the options.
        </p>
      ),
    },
  ],
  related: ["drone-insurance-for-business", "llc-for-photographers", "photography-contract-template"],
  cta: {
    title: "Send the contract, shoot the job, deliver from one place.",
    body: "Send your own PDF contract for e-signature, take the deposit through your own Stripe account, and deliver photos and video from the same project. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
