import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const HOMEJAB_JOBS = "https://homejab.com/real-estate-photographer-jobs/";
const HOMEJAB_PRICING = "https://homejab.com/pricing/";
const VIRTUANCE = "https://www.virtuance.com/real-estate-photographer/";
const SNAPPR_JOIN = "https://snappr.com/join-us";
const VHT_CLOSURE = "https://www.housingwire.com/articles/baird-warner-launches-image-services-division-amid-vht-studios-closure/";
const IRS_SE_TAX = "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";
const ECFR_107_12 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-A/section-107.12";
const THUMBTACK_PHOTO = "https://thumbtack.com/p/commercial-photography-prices";

export const article: BlogArticle = {
  slug: "real-estate-photography-contractor-platforms",
  title: "HomeJab photographer pay, how to join, and other real estate photography contractor platforms",
  seoTitle: "HomeJab photographer pay, how to join and alternatives",
  description:
    "HomeJab advertises $40 to $80+ an hour, travel included, for shoot-only jobs. Compare HomeJab, Virtuance and Snappr pay, gear rules and how to join each.",
  excerpt:
    "Contractor platforms like HomeJab, Virtuance and Snappr send you real estate shoots without any marketing on your part, in exchange for lower pay and less control. This guide compares what each publishes about pay, gear and joining, explains what happened to VHT Studios, and shows how to use platform work as a path to your own clients.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-01",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "homejab photographer",
  secondaryKeywords: [
    "homejab photographer pay",
    "homejab photographer requirements",
    "virtuance photographer",
    "snappr photographer",
    "vht studios photographer",
    "real estate photography contractor jobs",
    "freelance real estate photographer jobs",
    "real estate photography platforms",
  ],
  readingMinutes: 7,
  cover: {
    variant: "swap",
    tint: "emerald",
    label: "Comparison",
    alt: "Illustration of two arrows swapping places on an emerald background, representing moving from platform work to your own clients",
  },
  quickAnswer: {
    heading: "How much does a HomeJab photographer make, and how do you join?",
    points: [
      <>
        <strong>HomeJab advertises $40 to $80+ an hour, including travel time,</strong> paid by direct deposit within 3
        business days of each completed job.
      </>,
      <>
        <strong>Jobs are shoot-only.</strong> You upload unedited files and HomeJab edits and delivers.
      </>,
      <>
        <strong>Requirements:</strong> a full-frame or high-quality crop camera of at least 20 MP, a lens covering 14 to
        17 mm, and sample work with your application.
      </>,
      <>
        <strong>VHT Studios is no longer an option:</strong> it ceased business on Aug. 31, 2025. Virtuance and Snappr
        are other national platforms that recruit photographers.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>HomeJab photographer</strong> is an independent shooter who takes real estate jobs through
        HomeJab&apos;s app. HomeJab advertises pay of $40 to $80+ an hour, including travel time, for shoot-only jobs,
        with payment by direct deposit within 3 business days after each completed shoot (
        <Ext href={HOMEJAB_JOBS}>HomeJab photographer jobs page</Ext>).
      </p>
      <p>
        Platforms like HomeJab, Virtuance and Snappr solve the hardest problem for a new photographer: finding clients.
        In return you give up pricing, client relationships and, often, editing. This guide compares what each
        platform publishes about pay, gear and joining, explains what happened to VHT Studios, covers the tax side of
        contract work, and shows how to use platform jobs as a step toward your own client base.
      </p>
    </>
  ),
  sections: [
    {
      id: "homejab",
      title: "How does working as a HomeJab photographer work?",
      tocLabel: "HomeJab in detail",
      body: () => (
        <>
          <p>According to HomeJab&apos;s photographer jobs page (checked Dec. 16, 2026):</p>
          <Steps
            items={[
              {
                title: "Apply with sample work",
                body: "Submit your application and portfolio samples on HomeJab's site.",
              },
              {
                title: "Get accepted and activated",
                body: "Once approved, you get access to the photographer app.",
              },
              {
                title: "Accept or decline jobs",
                body: "Shoots are offered in the app based on your availability and service area, and you choose which to take. HomeJab confirms timing and access with the customer.",
              },
              {
                title: "Shoot and upload unedited files",
                body: "Jobs are shoot-only. HomeJab edits the images and delivers them to the customer.",
              },
              {
                title: "Get paid",
                body: "HomeJab says it pays by direct deposit within 3 business days after each completed shoot.",
              },
            ]}
          />
          <p>
            On the customer side, HomeJab&apos;s pricing page starts listing photos at $179 for 15 photos on homes up to
            4,000 sq ft, with drone photos from $249 and video from $269 (
            <Ext href={HOMEJAB_PRICING}>HomeJab pricing</Ext>). The difference between that price and your pay covers
            editing, booking, customer service and marketing, which is the platform&apos;s business.
          </p>
          <Callout tone="note" title="How the hourly rate plays out">
            <p>
              Because HomeJab says its rate includes travel time, a job with a 30-minute drive each way and an hour on
              site would be about two paid hours: roughly $80 to $160 at the advertised $40 to $80 range. That is an
              illustration from the advertised range, not a quote; confirm the current rate and how time is counted
              during onboarding.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "compare",
      title: "How do HomeJab, Virtuance and Snappr compare for photographers?",
      tocLabel: "Platform comparison",
      body: () => (
        <>
          <ComparisonTable
            caption="Real estate photography contractor platforms: what each publishes (checked Dec. 16, 2026)"
            columns={["", "HomeJab", "Virtuance", "Snappr"]}
            rows={[
              ["Pay", "$40 to $80+ an hour, travel time included", "Varies by the package the client orders; not published", "Not published"],
              ["Paid", "Direct deposit within 3 business days of each job", "Every two weeks", "After you submit your work (timing not stated)"],
              ["Editing", "None; shoot-only", "Done by Virtuance's own imaging system", "Lightroom experience expected"],
              ["Gear", "Full-frame or high-quality crop camera, 20 MP+, 14 to 17 mm lens", "DSLR that brackets 5+ shots, wide zoom, 360 pano head, tripod, ball head, cable release; Ricoh Theta Z1 (leasable)", "Professional camera, flash and a range of lenses"],
              ["Other requirements", "Sample work", "General liability insurance; aerial liability for drone work; available 2 days a week; vehicle and driver's license", "Multiple years of paid experience; a specialty such as real estate"],
              ["Where to apply", <Ext key="hj" href={HOMEJAB_JOBS}>HomeJab jobs page</Ext>, <Ext key="vt" href={VIRTUANCE}>Virtuance photographer page</Ext>, <Ext key="sn" href={SNAPPR_JOIN}>Snappr join page</Ext>],
            ]}
          />
          <p>
            Virtuance publishes the most specific insurance requirement: ground photographers need general liability of
            $2 million aggregate and $1 million per occurrence, which it says typically costs about $35 to $45 a month,
            and aerial photographers need $1 million in liability coverage, typically about $60 to $65 a month (
            <Ext href={VIRTUANCE}>Virtuance</Ext>). See our guide to{" "}
            <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink> for what those
            policies cover.
          </p>
          <p>
            If you <BlogLink slug="zeitview-pilot-review">fly drones on any platform</BlogLink>, you need an <BlogLink slug="how-to-get-part-107-license">FAA remote pilot certificate</BlogLink>: Part 107 bars anyone from
            acting as remote pilot in command without one (<Ext href={ECFR_107_12}>14 CFR 107.12</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "vht",
      title: "Can you still shoot for VHT Studios?",
      tocLabel: "What happened to VHT",
      body: () => (
        <>
          <p>
            No. VHT Studios, a national real estate photography company, posted a notice that
            it would cease all business activities as of Aug. 31, 2025, and stopped taking orders with shoot dates
            after Aug. 15. HousingWire reported the closure and noted VHT and its parent company had been acquired by CoStar
            Group earlier that year (<Ext href={VHT_CLOSURE}>HousingWire, Aug. 4, 2025</Ext>).
          </p>
          <p>
            The lesson for contractors: a platform can change its pay, its markets or its existence, and your client
            list goes with it. Photographers who had their own agent clients alongside VHT work were the ones least
            affected.
          </p>
        </>
      ),
    },
    {
      id: "taxes",
      title: "Are platform photographers employees or contractors, and what about taxes?",
      tocLabel: "Contractor taxes",
      body: () => (
        <>
          <p>
            Platform photographers are usually <BlogLink slug="photographer-contractor-agreement">independent contractors</BlogLink>, though not every platform states it on its
            public page. Check the agreement you sign. As a contractor, no taxes are withheld from your pay.
          </p>
          <ul>
            <li>
              <strong>Self-employment tax:</strong> the IRS rate is 15.3% (12.4% Social Security and 2.9% Medicare),
              owed when net self-employment earnings are $400 or more (
              <Ext href={IRS_SE_TAX}>IRS, Self-employment tax</Ext>). Income tax comes on top.
            </li>
            <li>
              <strong>Expenses reduce net earnings:</strong> track mileage, gear, insurance and software. Our guide to{" "}
              <BlogLink slug="photography-business-tax-deductions">photography business tax deductions</BlogLink> covers
              what usually counts.
            </li>
            <li>
              <strong>Set money aside</strong> from every deposit for taxes, and ask a tax professional about quarterly
              estimated payments.
            </li>
          </ul>
          <p>Tax rules change; this is general information, not tax advice.</p>
        </>
      ),
    },
    {
      id: "pros-cons",
      title: "Is contract platform work worth it for a new real estate photographer?",
      tocLabel: "Pros and cons",
      body: () => (
        <>
          <ComparisonTable
            caption="Platform work vs your own clients"
            columns={["", "Platform contractor", "Your own clients"]}
            rows={[
              ["Finding work", "Jobs come to you in the app", "You market to agents"],
              ["Pay per job", "Set by the platform", "Set by you; Thumbtack's consumer data list real estate photography at a $305 average"],
              ["Editing and delivery", "Often handled for you", "Your job, or outsourced"],
              ["Client relationship", "Belongs to the platform", "Belongs to you"],
              ["Schedule", "Accept or decline offers", "Fully yours"],
              ["Risk", "Platform can change pay or close", "You carry slow months yourself"],
            ]}
            note={
              <>
                Average from <Ext href={THUMBTACK_PHOTO}>Thumbtack photographer prices</Ext>, updated Oct. 28, 2026.
              </>
            }
          />
          <p>
            Platform work is a good way to get paid reps: you learn speed, consistency and how to work a house on a
            clock. It is a weaker long-term business, because you never own the client. For the bigger picture, see{" "}
            <BlogLink slug="how-much-do-real-estate-photographers-make">how much real estate photographers make</BlogLink>{" "}
            and our comparison of a{" "}
            <BlogLink slug="real-estate-photography-franchise">real estate photography franchise vs going independent</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "own-clients",
      title: "How do you move from platform jobs to your own clients?",
      tocLabel: "Building your own client base",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Read your contractor agreement",
                body: "Look for non-solicitation terms. Don't pitch the platform's customers if your agreement forbids it; build a separate list.",
              },
              {
                title: "Build a portfolio from your own shoots",
                body: "Platform images may not be yours to show. Shoot a few homes for local agents at a fair rate to build a portfolio you control.",
              },
              {
                title: "Set your prices",
                body: "Use a pricing calculator rather than copying the platform's customer prices.",
              },
              {
                title: "Get found locally",
                body: "A website that quotes and books, a Google Business Profile, and reviews from your first agents.",
              },
              {
                title: "Reach out to agents directly",
                body: "Short, specific emails with your portfolio and a clear price.",
              },
              {
                title: "Taper platform work as your calendar fills",
                body: "Keep it for slow weeks until your own clients cover your schedule.",
              },
            ]}
          />
          <p>
            Our free{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            builds a rate from your costs, and{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            and our <BlogLink slug="cold-email-templates-real-estate-agents">cold email templates for agents</BlogLink>{" "}
            cover outreach.
          </p>
          <ProductCallout title="Take your first direct agent bookings with instant quotes and a branded portal">
            <p>
              When you start working directly with agents, you take on what the platform did for you: quoting,
              scheduling, delivery and getting paid. ShootPortal handles those in one account: a booking website that
              shows a preliminary estimate, scheduling with real drive times, a client list with every agent&apos;s
              jobs, branded galleries and card payments, with 0% taken from your payments. Editing is still on you
              or <BlogLink slug="outsourcing-real-estate-photo-editing">your editor</BlogLink>. {ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days.` : null}
            </p>
          </ProductCallout>
          <p>
            See how the <SiteLink href="/real-estate-photography-crm">CRM for real estate photographers</SiteLink>{" "}
            keeps every agent and job in one place.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much does HomeJab pay photographers?",
      answerText:
        "HomeJab's photographer jobs page advertises $40 to $80+ an hour, including travel time, paid by direct deposit within 3 business days after each completed shoot (checked Dec. 16, 2026). Confirm the current rate during onboarding.",
      answer: (
        <p>
          HomeJab&apos;s photographer jobs page advertises $40 to $80+ an hour, including travel time, paid by direct
          deposit within 3 business days after each completed shoot (checked Dec. 16, 2026). Confirm the current rate
          during onboarding.
        </p>
      ),
    },
    {
      question: "What camera do you need to be a HomeJab photographer?",
      answerText:
        "HomeJab asks for a full-frame or high-quality crop-sensor camera of at least 20 megapixels and a lens that covers 14 to 17 mm, plus sample work with your application.",
      answer: (
        <p>
          HomeJab asks for a full-frame or high-quality crop-sensor camera of at least 20 megapixels and a lens that
          covers 14 to 17 mm, plus sample work with your application.
        </p>
      ),
    },
    {
      question: "Do HomeJab photographers edit their photos?",
      answerText:
        "No. HomeJab describes its jobs as shoot-only: you upload unedited files and HomeJab edits and delivers them to the customer.",
      answer: (
        <p>
          No. HomeJab describes its jobs as shoot-only: you upload unedited files and HomeJab edits and delivers them to
          the customer.
        </p>
      ),
    },
    {
      question: "Is VHT Studios still hiring photographers?",
      answerText:
        "No. VHT Studios said it would cease all business activities as of Aug. 31, 2025, as reported by HousingWire. Photographers who worked with VHT have moved to other platforms or their own clients.",
      answer: (
        <p>
          No. VHT Studios said it would cease all business activities as of Aug. 31, 2025, as reported by HousingWire.
          Photographers who worked with VHT have moved to other platforms or their own clients.
        </p>
      ),
    },
    {
      question: "Do platform photographers pay self-employment tax?",
      answerText:
        "Usually yes, if they work as independent contractors. The IRS self-employment tax rate is 15.3%, owed when net self-employment earnings reach $400 or more, plus income tax. Track expenses and set money aside from every payout.",
      answer: (
        <p>
          Usually yes, if they work as independent contractors. The IRS self-employment tax rate is 15.3%, owed when net
          self-employment earnings reach $400 or more, plus income tax. Track expenses and set money aside from every
          payout.
        </p>
      ),
    },
  ],
  related: ["how-to-get-real-estate-photography-clients", "real-estate-photography-franchise", "how-much-do-real-estate-photographers-make"],
  cta: {
    title: "Book agents directly with instant estimates, and deliver in your own branded portal.",
    body: "A booking website, drive-time scheduling, a client list, galleries and card payments in one account, so the client relationship is yours. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
