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

const SBA_STRUCTURE = "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure";
const IRS_CONTRACTOR =
  "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee";
const IRS_1099 =
  "https://www.irs.gov/faqs/small-business-self-employed-other-business/form-1099-nec-independent-contractors/form-1099-nec-independent-contractors";
const DOL_RULE = "https://www.dol.gov/agencies/whd/flsa/misclassification/2026rulemaking";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const MATTERPORT_PLANS = "https://matterport.com/plans";
const CUBICASA = "https://www.cubi.casa/";
const THUMBTACK_RE = "https://www.thumbtack.com/p/real-estate-photography-prices";

export const article: BlogArticle = {
  slug: "start-real-estate-media-company",
  title: "How to start a real estate media company (not just a photography business)",
  seoTitle: "How to start a real estate media company: a 90-day plan",
  description:
    "Thumbtack puts a typical listing shoot at $185 to $343, so a media company grows by selling more per listing. See the services, setup and 90-day plan.",
  excerpt:
    "A real estate media company sells the whole listing package, from photos and drone to video, floor plans, 3D tours and property websites, and runs more than one shooter. Here is how it differs from a solo photography business, what to offer, how to set it up legally, how to price packages and which systems keep it running.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-21",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate media company",
  secondaryKeywords: [
    "how to start a real estate media company",
    "real estate media business",
    "real estate marketing media company",
    "listing media company",
    "real estate photography company vs photographer",
    "real estate media services",
    "grow real estate photography business",
  ],
  readingMinutes: 9,
  cover: {
    variant: "roadmap",
    tint: "teal",
    label: "Guide",
    alt: "Illustration of a roadmap with milestones on a teal background",
  },
  quickAnswer: {
    heading: "How do you start a real estate media company?",
    points: [
      <>
        <strong>Sell the whole listing package,</strong> not just photos: drone, video, floor plans, 3D tours and
        property websites.
      </>,
      <>
        <strong>Set up like a company:</strong> an entity, an EIN, insurance, contracts, and a Part 107 certificate for
        every drone pilot.
      </>,
      <>
        <strong>Price in packages</strong> built from your real costs, including per-listing vendor fees.
      </>,
      <>
        <strong>Build systems before people:</strong> one place for booking, scheduling, delivery and payment, so a
        second shooter can plug in.
      </>,
      <>
        <strong>Add people only when the calendar proves it,</strong> starting with contractors or a second shooter.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>real estate media company</strong> sells agents everything a listing needs to market itself (photos,
        drone, video, floor plans, 3D tours and a property website) and is built to run with more than one shooter. To
        start one, you choose a service menu, set the business up properly, price packages from your costs, and put
        systems in place before you hire.
      </p>
      <p>
        That is a different business from a solo real estate photographer, even if both start with one camera. The
        photographer sells their own time. The media company sells a repeatable package that someone else can
        deliver to the same standard. This guide covers the differences, the services, the legal setup, pricing, the
        first hire and a 90-day plan. If you are still at the one-person stage, start with{" "}
        <BlogLink slug="how-to-start-real-estate-photography-business">how to start a real estate photography business</BlogLink>{" "}
        and come back when your calendar fills.
      </p>
    </>
  ),
  sections: [
    {
      id: "difference",
      title: "What is the difference between a real estate media company and a photography business?",
      tocLabel: "Media company vs photographer",
      body: () => (
        <>
          <p>
            The camera work overlaps. Almost everything around it changes: what you sell, who does the work, and what
            breaks first as you grow.
          </p>
          <ComparisonTable
            caption="Solo real estate photographer vs real estate media company"
            columns={["", "Solo photographer", "Real estate media company"]}
            rows={[
              ["What you sell", "Photos, maybe drone", "A listing package: photo, drone, video, floor plan, tour, website"],
              ["Who shoots", "You", "You plus contractors or employees"],
              ["Pricing", "Per shoot, often by photo count", "Tiered packages and add-ons per listing"],
              ["Revenue ceiling", "Your shooting hours", "Team capacity and average order value"],
              ["First bottleneck", "Editing time", "Scheduling, quality control and admin"],
              ["Systems needed", "Calendar, gallery, invoices", "Booking, team scheduling, delivery, payment, pay tracking"],
            ]}
          />
          <p>
            The practical reason to make the jump is average order value. Thumbtack&apos;s cost guide puts a typical
            real estate photography job at{" "}
            <Ext href={THUMBTACK_RE}>$185 to $343 nationally, with an average of $286</Ext> (updated October 28, 2026).
            A photographer at that price has to shoot a lot of houses. A media company earns more per listing by
            adding services the same agent already pays someone else for.
          </p>
        </>
      ),
    },
    {
      id: "services",
      title: "What services should a real estate media company offer?",
      tocLabel: "Services to offer",
      body: () => (
        <>
          <p>
            Start with what agents in your market already buy, then add one service at a time. Each one needs gear, a
            skill, or a vendor. Here is what each takes, with the vendor costs published on official pages.
          </p>
          <ComparisonTable
            caption="Real estate media services and what each one takes to deliver"
            columns={["Service", "What you need", "Build or buy"]}
            rows={[
              ["Listing photos", "Full-frame or APS-C camera, ultra-wide lens, tripod, flash", "Build: your core skill"],
              [
                "Drone photos and video",
                <span key="d">
                  A <Ext href={FAA_PILOT}>Part 107 remote pilot certificate</Ext> for every pilot, plus a registered
                  drone
                </span>,
                "Build",
              ],
              ["Listing video and reels", "Gimbal or stabilized camera, audio, editing time", "Build, or outsource the edit"],
              [
                "Floor plans",
                <span key="f">
                  A scanning app or 360 camera. <Ext href={CUBICASA}>CubiCasa</Ext> says a phone scan takes about 5 to
                  10 minutes
                </span>,
                "Buy: vendor draws the plan",
              ],
              [
                "3D tours",
                <span key="t">
                  A 360 camera or scanner and a hosting plan. Matterport lists{" "}
                  <Ext href={MATTERPORT_PLANS}>a Free plan with 1 Active Space</Ext>; paid plans scale by spaces
                </span>,
                "Buy the platform, shoot it yourself",
              ],
              [<span key="vs"><BlogLink slug="virtual-staging-for-real-estate-photographers">Virtual staging</BlogLink> and <BlogLink slug="twilight-real-estate-photography">twilight</BlogLink> edits</span>, "Editing skill or an editing service", "Usually buy"],
              ["Property websites", "A template tool that builds the site from your photos", "Buy the software"],
            ]}
            note="Vendor details checked on each vendor's site December 16, 2026. Check current pricing before you build a package around it."
          />
          <p>
            Floor plans and 3D tours are the two services most media companies add first, because agents ask for them
            and a vendor handles the hard part. Our guides on{" "}
            <BlogLink slug="how-to-make-floor-plans-real-estate">making floor plans for listings</BlogLink> and{" "}
            <BlogLink slug="how-to-make-virtual-tour">making a virtual tour of a house</BlogLink> walk through the
            apps, cameras and per-listing costs. For selling them, see{" "}
            <BlogLink slug="how-to-upsell-real-estate-agents">how to upsell real estate agents</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "setup",
      title: "How do you set up a real estate media company legally?",
      tocLabel: "Legal setup",
      body: () => (
        <>
          <p>
            A company with more than one shooter carries more risk than a sole photographer: someone else&apos;s
            driving, someone else&apos;s drone flight, someone else&apos;s mistake in a client&apos;s home. Set it up
            before you add people.
          </p>
          <Steps
            items={[
              {
                title: "Form an entity",
                body: (
                  <p>
                    The SBA explains that a sole proprietor and the business are legally the same, while an{" "}
                    <Ext href={SBA_STRUCTURE}>LLC is a separate entity that generally shields members&apos; personal assets</Ext>.
                    Most media companies form an LLC; see{" "}
                    <BlogLink slug="llc-for-photographers">LLC for photographers</BlogLink>.
                  </p>
                ),
              },
              {
                title: "Get insurance that covers people and drones",
                body: (
                  <p>
                    General liability for work inside homes, equipment cover, commercial auto if staff drive for you,
                    and drone liability. Read{" "}
                    <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink> before
                    the first hire, and check that the policy covers contractors.
                  </p>
                ),
              },
              {
                title: "Decide contractor or employee for each role",
                body: (
                  <p>
                    The IRS weighs{" "}
                    <Ext href={IRS_CONTRACTOR}>behavioral control, financial control and the relationship</Ext>. The
                    Labor Department finalized a new FLSA test on November 19, 2026,{" "}
                    <Ext href={DOL_RULE}>effective January 22, 2027</Ext>, centered on control over the work and the
                    worker&apos;s chance of profit or loss. For contractors, the IRS says to report payments on Form
                    1099-NEC once they total{" "}
                    <Ext href={IRS_1099}>$2,000 for payments made after December 31, 2025</Ext>.
                  </p>
                ),
              },
              {
                title: "Put every drone pilot on Part 107",
                body: (
                  <p>
                    Anyone flying for the business needs their own remote pilot certificate and must keep current with
                    the free <BlogLink slug="part-107-recurrent-training">recurrent training</BlogLink> every 24 calendar months, per the{" "}
                    <Ext href={FAA_PILOT}>FAA&apos;s remote pilot page</Ext>. Your certificate doesn&apos;t cover them.
                  </p>
                ),
              },
              {
                title: "Write your contracts",
                body: (
                  <p>
                    A client agreement covering usage, cancellations and payment terms, and a contractor agreement
                    covering pay, ownership of the images and conduct in homes. See the{" "}
                    <BlogLink slug="photographer-contractor-agreement">photographer contractor agreement</BlogLink>.
                  </p>
                ),
              },
            ]}
          />
          <Callout tone="note" title="Not legal or tax advice">
            <p>
              Rules on worker classification, reporting thresholds and drone certification change, and states add
              their own. Check the official pages linked here and confirm your setup with an accountant or attorney in
              your state.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pricing",
      title: "How should a real estate media company price its packages?",
      tocLabel: "Pricing packages",
      body: () => (
        <>
          <p>
            Price packages, not line items. Agents want to pick a tier in ten seconds, and packages let you bundle the
            higher-margin services with the photos they were going to buy anyway. A common structure:
          </p>
          <ComparisonTable
            caption="Example package structure for a real estate media company (illustrative, not market prices)"
            columns={["Tier", "Typically includes", "Who buys it"]}
            rows={[
              ["Essentials", "Interior and exterior photos", "Lower-priced listings, rentals"],
              ["Marketing", "Photos, drone, floor plan, property website", "Most mid-market listings"],
              ["Premium", "Everything above plus video, 3D tour and twilight", "Luxury listings and new builds"],
              ["Add-ons", "Reels, virtual staging, rush delivery, extra drone", "Anyone, at checkout"],
            ]}
          />
          <p>
            Build each price from cost: shooter pay, editing, vendor fees per listing (a floor plan or tour hosting
            fee), drive time, card fees and your margin. Vendor costs are the easy ones to forget; <BlogLink slug="matterport-pricing">Matterport</BlogLink>, for
            example, lists schematic floor plans as a{" "}
            <Ext href={MATTERPORT_PLANS}>$14.99 add-on</Ext> per space. The{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            works out a price from your own costs, and the{" "}
            <BlogLink slug="real-estate-photography-pricing-guide">real estate photography pricing guide</BlogLink> and{" "}
            <BlogLink slug="photography-packages">photography packages guide</BlogLink> show how to lay out tiers.
          </p>
        </>
      ),
    },
    {
      id: "first-hire",
      title: "When should you hire your first photographer?",
      tocLabel: "Your first hire",
      body: () => (
        <>
          <p>Hire when the calendar proves it, not when you hope it will. Signs it is time:</p>
          <KeyTakeaways
            title="Signals you are ready for a second shooter"
            items={[
              "You turn down or push back shoots most weeks because you are booked.",
              "Your turnaround slips because shooting leaves no time to edit.",
              "One area of your market is far enough away that drive time eats your day.",
              "You have a written shot list and editing style someone else could follow.",
              "Your pricing leaves margin after paying a shooter per job.",
            ]}
          />
          <p>
            Most media companies start with a contractor second shooter paid per shoot, then add an editor, then a
            coordinator who handles booking and client messages. The full process, from where to find candidates to a
            training plan and a paid test shoot, is in{" "}
            <BlogLink slug="hire-train-real-estate-photographers">how to hire and train real estate photographers</BlogLink>.
            For pay rates, see{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "systems",
      title: "What systems does a real estate media company need?",
      tocLabel: "Systems and software",
      body: (ctx) => (
        <>
          <p>
            A solo photographer can run on a calendar, a gallery app and an invoicing tool. Once two or three people
            shoot, the gaps between those tools become your job: copying addresses, checking who is free, chasing
            payments, sending links. List the jobs before you pick software:
          </p>
          <ul>
            <li>
              <strong>Booking:</strong> agents order a package and pick a time without a phone call.
            </li>
            <li>
              <strong>Team scheduling:</strong> the right shooter gets the job based on location, workload and skills
              (only Part 107 pilots get drone jobs).
            </li>
            <li>
              <strong>Delivery:</strong> branded galleries, MLS-size downloads, video and tour links in one place.
            </li>
            <li>
              <strong>Payment:</strong> invoices tied to each listing, ideally with downloads unlocked once paid.
            </li>
            <li>
              <strong>Team pay:</strong> what each shooter earned, from the jobs they did.
            </li>
            <li>
              <strong>Marketing:</strong> a website that books shoots and <BlogLink slug="how-to-sell-property-websites-to-agents">property websites to sell</BlogLink> per listing.
            </li>
          </ul>
          <p>
            I started ShootPortal because of two of these jobs. A free instant quote on my own website set my drone
            business apart in a beach and condo market, and <BlogLink slug="google-drive-alternative-for-photographers">delivering through Google Drive</BlogLink> looked unprofessional next
            to it. A media company feels both problems more, because every shooter multiplies them.
          </p>
          <ProductCallout
            title="Run booking, team scheduling, delivery and payment from one account"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal is one plan{ctx.studioMonthly ? <> ({ctx.studioMonthly} a month)</> : null} with unlimited
              staff accounts: a booking form with instant estimates, Instant Booking that assigns shoots by drive,
              workload and service fit, branded delivery with pay-to-unlock downloads, Stripe invoices, team pay
              statements and property websites. It doesn&apos;t make floor plans or 3D tours (you embed tour links from
              Matterport, Kuula or CloudPano), doesn&apos;t sync with QuickBooks and has no SMS.
            </p>
          </ProductCallout>
          <p>
            See the full list on{" "}
            <SiteLink href="/photography-business-management-software">photography business management software</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "90-days",
      title: "What does the first 90 days look like?",
      tocLabel: "90-day plan",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Days 1 to 30: set up and price",
                body: (
                  <p>
                    Form the entity, get insurance, write contracts, and publish three packages with add-ons. Pick your
                    floor plan and tour vendors and test them on a friend&apos;s house before selling them.
                  </p>
                ),
              },
              {
                title: "Days 31 to 60: sell the package to your current agents",
                body: (
                  <p>
                    Offer existing clients the middle tier on their next listing. Add your new services to your website
                    and booking form, and make a <BlogLink slug="real-estate-photography-portfolio">sample listing page</BlogLink> that shows everything together.
                  </p>
                ),
              },
              {
                title: "Days 61 to 90: document and hire",
                body: (
                  <p>
                    Write the shot list, editing style and on-site rules you would hand a new shooter. If bookings
                    justify it, run paid test shoots with one or two candidates. Use the{" "}
                    <SiteLink href="/resources/photography-workflow-checklist">photography workflow checklist</SiteLink>{" "}
                    as the starting point for your playbook.
                  </p>
                ),
              },
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need my own employees to call it a real estate media company?",
      answerText:
        "No. Many media companies start with the owner plus contractors for drone, video or editing. What makes it a media company is selling a full listing package and running it with systems someone else can follow, not the number of employees.",
      answer: (
        <p>
          No. Many media companies start with the owner plus contractors for drone, video or editing. What makes it a
          media company is selling a full listing package and running it with systems someone else can follow, not the
          number of employees.
        </p>
      ),
    },
    {
      question: "Which service should I add first?",
      answerText:
        "Add what your agents already buy from someone else. In many markets that is drone photos or floor plans, because they need little new gear: a Part 107 certificate and a drone for aerials, or a phone scanning app such as CubiCasa for floor plans.",
      answer: (
        <p>
          Add what your agents already buy from someone else. In many markets that is drone photos or floor plans,
          because they need little new gear: a <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink> and a drone for aerials, or a phone scanning app
          such as CubiCasa for floor plans.
        </p>
      ),
    },
    {
      question: "Does my Part 107 certificate cover drone pilots I hire?",
      answerText:
        "No. The FAA certificate belongs to the person, not the company. Each pilot who flies for your business needs their own remote pilot certificate and must complete the free recurrent training every 24 calendar months.",
      answer: (
        <p>
          No. The FAA certificate belongs to the person, not the company. Each pilot who flies for your business needs
          their own remote pilot certificate and must complete the free recurrent training every 24 calendar months.
        </p>
      ),
    },
    {
      question: "Should I buy a franchise instead of starting my own media company?",
      answerText:
        "A franchise gives you a brand, systems and sometimes leads in exchange for fees and rules about how you work. Starting your own costs less and keeps you in control, but you build the systems yourself. Compare the franchise disclosure document with your own startup budget before deciding.",
      answer: (
        <p>
          A franchise gives you a brand, systems and sometimes leads in exchange for fees and rules about how you work.
          Starting your own costs less and keeps you in control, but you build the systems yourself. Compare the
          franchise disclosure document with your own startup budget before deciding; our{" "}
          <BlogLink slug="real-estate-photography-franchise">real estate photography franchise guide</BlogLink> covers
          the trade-offs.
        </p>
      ),
    },
    {
      question: "Can one software tool run a real estate media company?",
      answerText:
        "One tool can cover booking, team scheduling, delivery, invoicing and property websites, which is most of the admin. You will still use separate tools for editing, floor plans, 3D tours and accounting. List the jobs first, then check which tool covers each.",
      answer: (
        <p>
          One tool can cover booking, team scheduling, delivery, invoicing and property websites, which is most of the
          admin. You will still use separate tools for editing, floor plans, 3D tours and accounting. List the jobs
          first, then check which tool covers each.
        </p>
      ),
    },
  ],
  related: [
    "hire-train-real-estate-photographers",
    "how-to-start-real-estate-photography-business",
    "how-to-upsell-real-estate-agents",
  ],
  cta: {
    title: "Book, deliver and get paid for every listing package",
    body: "Agents order a package and pick a time, the right shooter gets the job, and downloads unlock when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
