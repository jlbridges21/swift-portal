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

const ZV_ABOUT = "https://www.zeitview.com/about";
const ZV_CRE = "https://www.zeitview.com/commercial-real-estate";
const ZV_TERMS = "https://www.zeitview.com/termsandconditions";
const ZV_PILOTS = "https://pilots.zeitview.com/register";
const ZV_APP = "https://apps.apple.com/us/app/id1057404436";
const IRS_SE_TAX =
  "https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes";

export const article: BlogArticle = {
  slug: "zeitview-pilot-review",
  title: "Zeitview pilot review: is DroneBase network work worth it?",
  seoTitle: "Zeitview pilot review: is network drone work worth it?",
  description:
    "Zeitview pilots are paid per accepted mission, and its pilot terms make every image Zeitview's property. See the full terms, pay picture and go-direct math.",
  excerpt:
    "An honest Zeitview (formerly DroneBase) pilot review built from Zeitview's own pages and pilot terms: how missions and pay work, what you give up on ownership and clients, who network work suits, and how to build direct clients instead.",
  category: "drone-business",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-29",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "zeitview pilot review",
  secondaryKeywords: [
    "zeitview pilot",
    "dronebase pilot review",
    "is dronebase worth it",
    "zeitview drone pilot pay",
    "dronebase pilot pay",
    "zeitview pilot app",
    "drone pilot network jobs",
  ],
  readingMinutes: 9,
  cover: {
    variant: "drone",
    tint: "rose",
    label: "Pilot Review",
    alt: "Illustration of a drone flying over a map grid on a rose background",
  },
  quickAnswer: {
    heading: "Is flying for Zeitview worth it?",
    points: [
      <>
        <strong>As a side source of paid flights, it can be.</strong> You need a Part 107 certificate (or a 333 exemption)
        and liability insurance, and you accept missions in the Zeitview Pilot app.
      </>,
      <>
        <strong>Pay is per mission</strong>, shown in the app, and paid after Zeitview accepts your delivery. Zeitview
        doesn&apos;t publish pilot rates.
      </>,
      <>
        <strong>You give up the work itself.</strong> Its pilot terms make every photo and video Zeitview&apos;s exclusive
        property, and bar you from soliciting customers it introduces for 12 months after you leave.
      </>,
      <>
        <strong>As a real estate business, it&apos;s a weak base.</strong> You don&apos;t set the price, own the client or
        keep the portfolio. Direct clients give you all three.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>The short Zeitview pilot review:</strong> Zeitview (formerly DroneBase) pays FAA-certified drone pilots a
        set amount per mission through its Zeitview Pilot app, so it&apos;s a reasonable way to add paid flights in slow
        weeks. It&apos;s a poor foundation for a real estate drone business, because Zeitview sets the price, owns the
        client relationship, and under its pilot terms owns every image you submit.
      </p>
      <p>
        This review is built only from Zeitview&apos;s own material, read on December 16, 2026: its website, its
        commercial real estate price list, its App Store listing, and the pilot terms shown when you register at
        pilots.zeitview.com. We don&apos;t repeat forum claims about pay, because they can&apos;t be checked. ShootPortal
        makes software for pilots who sell direct, so weigh our conclusion with that in mind; the facts below are linked so
        you can check them yourself.
      </p>
      <Callout tone="note" title="Terms change">
        <p>
          Zeitview can update its pilot agreement at any time; the agreement itself says continued use means you accept the
          changes. Read the current version before you accept a mission. This is a plain-English summary, not legal or tax
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-zeitview",
      title: "What is Zeitview, and what happened to DroneBase?",
      tocLabel: "What Zeitview is",
      body: () => (
        <>
          <p>
            Zeitview is the company DroneBase became. Its <Ext href={ZV_ABOUT}>About page</Ext> describes the founder as
            having founded &quot;DroneBase (now Zeitview)&quot;, and the legal entity in the site footer is still DroneBase,
            Inc. doing business as Zeitview. The iOS app is published under DroneBase, Inc.
          </p>
          <p>
            The business has moved toward infrastructure. Zeitview sells inspection data and AI analysis for solar, wind,
            utilities, oil and gas, and commercial properties, collected by drone, fixed-wing aircraft or robotic crawler,
            and says it covers more than 80 countries. Real estate is still on the menu, but the public price list is for
            commercial real estate: shopping centers and strip, neighborhood and community centers. We found no residential
            listing offer on its site.
          </p>
          <p>
            That matters for real estate pilots. The missions you see depend on what Zeitview&apos;s customers buy in your
            area, and its customers are mostly large commercial and energy companies, not the listing agents who book
            residential aerials every week.
          </p>
        </>
      ),
    },
    {
      id: "how-it-works",
      title: "How does flying for Zeitview work?",
      tocLabel: "How it works",
      body: () => (
        <>
          <p>
            Here&apos;s the process as Zeitview&apos;s pilot terms and <Ext href={ZV_APP}>App Store listing</Ext> describe
            it:
          </p>
          <Steps
            items={[
              {
                title: "Register as a pilot",
                body: (
                  <>
                    Sign up at <Ext href={ZV_PILOTS}>pilots.zeitview.com</Ext>. The pilot site says all Zeitview pilots must
                    have a Part 107 license or a Section 333 exemption to fly and get paid for client missions. If you
                    don&apos;t have one yet, start with <BlogLink slug="how-to-get-part-107-license">how to get your Part 107 license</BlogLink>.
                  </>
                ),
              },
              {
                title: "Carry liability insurance",
                body: (
                  <>
                    The pilot agreement requires liability insurance covering bodily injury and property damage to third
                    parties, and proof of the policy and premium payment on request. Our guide to{" "}
                    <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> covers what that costs.
                  </>
                ),
              },
              {
                title: "Accept missions in the app",
                body: (
                  <>
                    The Zeitview Pilot app sends mission notifications, shows shot lists and schedules, and works with
                    supported DJI drones through DJI&apos;s SDK. Each mission is agreed in advance with a description of the
                    work and deliverables.
                  </>
                ),
              },
              {
                title: "Fly to the spec and upload",
                body: (
                  <>
                    You fly the mission, then upload the imagery. High-volume inspection missions are uploaded from a desktop
                    app instead of the phone.
                  </>
                ),
              },
              {
                title: "Get paid after acceptance",
                body: (
                  <>
                    Zeitview pays &quot;the job amount listed&quot; once you deliver and it accepts the work as meeting the
                    scope. No acceptance, no payment.
                  </>
                ),
              },
            ]}
          />
          <p>
            The terms name three kinds of paid work as examples: Client Missions, Pano Missions and Getty Missions. You
            supply your own drone, tools and travel, and pay your own expenses.
          </p>
        </>
      ),
    },
    {
      id: "pay",
      title: "How much do Zeitview pilots get paid?",
      tocLabel: "Pilot pay",
      body: () => (
        <>
          <p>
            Zeitview doesn&apos;t publish pilot rates. You see each mission&apos;s amount in the app before you accept it,
            and it varies by mission. What Zeitview does publish is what its customers pay, which gives you the top of the
            range your share comes out of:
          </p>
          <ComparisonTable
            caption="Zeitview commercial real estate drone packages (customer prices, per listing)"
            columns={["Package", "Shopping center", "Strip / community center", "What's included"]}
            rows={[
              ["Images", "$379", "$409", "15 high-resolution aerial images"],
              ["Starter", "$479", "$579", "15 images + 5 HD aerial video clips"],
              ["Pro", "$649", "$769", "15 images + 5 clips + 60-second edited video"],
            ]}
            note={
              <>
                Source: <Ext href={ZV_CRE}>Zeitview commercial real estate page</Ext>, checked December 16, 2026. Every
                package includes up to one hour of flight time on site. Strip and community centers are priced per center, up
                to 400,000 sq ft.
              </>
            }
          />
          <p>
            Zeitview also tells customers the flight happens &quot;within a few days&quot;, weather permitting, with photos
            two business days after the flight and edited video three to five business days after. The pilot agreement
            describes paid missions as aerial imagery and video collection plus online delivery, so on these jobs your role
            is capture, not editing or selling.
          </p>
          <p>
            Two more things to factor in. As an independent contractor you pay self-employment tax on what you earn, which
            the <Ext href={IRS_SE_TAX}>IRS</Ext> puts at 15.3% once net earnings reach $400. And your costs (drone wear,
            batteries, insurance, driving) come out of the mission amount. For a wider view of what aerial work pays, see{" "}
            <BlogLink slug="drone-pilot-salary">drone pilot salary</BlogLink>.
          </p>
          <p>
            Pilot ratings give a hint of how this lands: the Zeitview Pilot app had 2.2 out of 5 stars from 167 ratings on
            the <Ext href={ZV_APP}>App Store</Ext> on December 16, 2026. Reviews mention low pay and slow payments, but
            those are individual reports we couldn&apos;t verify.
          </p>
        </>
      ),
    },
    {
      id: "pilot-terms",
      title: "What do Zeitview's pilot terms say?",
      tocLabel: "The pilot terms",
      body: () => (
        <>
          <p>
            Most pilots tap &quot;accept&quot; without reading. These are the clauses that matter most if you also run, or
            plan to run, your own drone business:
          </p>
          <ComparisonTable
            caption="Key clauses in Zeitview's pilot agreement (Section B, Pilots as Contractors)"
            columns={["Clause", "What it says", "What it means for you"]}
            rows={[
              [
                "Ownership (4.1)",
                "Everything you submit becomes Zeitview's exclusive property as work for hire, or is assigned to it, including worldwide copyright",
                "You can't reuse mission photos or video in your portfolio or sell them without Zeitview's permission",
              ],
              [
                "Moral rights (4.2)",
                "You waive rights such as attribution",
                "Zeitview can use and edit the work without crediting you",
              ],
              [
                "Nonsolicitation (11)",
                "No soliciting Zeitview customers introduced to you, during the agreement and for 12 months after it ends",
                "The building owner or broker you met on a mission is off-limits as a direct client",
              ],
              [
                "Payment (2.2)",
                "Paid the listed job amount on delivery and acceptance",
                "Work that misses the spec may not be paid",
              ],
              [
                "Contractor status (9)",
                "Independent contractor; you supply tools, cover expenses and pay your own taxes; no benefits",
                "You carry the costs and the tax bill",
              ],
              [
                "Indemnification (10)",
                "You cover Zeitview's losses from your negligence or breach",
                "Your insurance needs to be real, not nominal",
              ],
              [
                "Termination (8.2)",
                "Either side can end it with 7 days' written notice; Zeitview can end it at once for breach",
                "There's no guaranteed volume",
              ],
            ]}
            note={
              <>
                Source: the pilot agreement shown at <Ext href={ZV_PILOTS}>pilots.zeitview.com</Ext>, read December 16, 2026.
                Customers sign separate <Ext href={ZV_TERMS}>general terms</Ext>, which in Section 9 also bar them from
                soliciting Zeitview&apos;s contractors for a year after their contract ends.
              </>
            }
          />
          <p>
            The ownership clause is the one most real estate pilots miss. On your own jobs you normally keep the copyright and
            license the images to the agent, which is how you build a portfolio; see{" "}
            <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink> for how that license usually
            works. On a Zeitview mission, the work isn&apos;t yours to show.
          </p>
          <p>
            The nonsolicitation clause applies to both sides. You can&apos;t pitch the customer, and Zeitview&apos;s customer
            terms say the customer can&apos;t hire you away either. Your own clients, found on your own, aren&apos;t covered
            by that clause, but the agreement also asks you to confirm you have no conflicting commitments, so read it with
            your own business in mind.
          </p>
        </>
      ),
    },
    {
      id: "network-vs-direct",
      title: "Zeitview missions vs. your own clients: how do they compare?",
      tocLabel: "Network vs. direct",
      body: () => (
        <>
          <ComparisonTable
            caption="Flying network missions vs. working for your own clients"
            columns={["", "Zeitview missions", "Your own clients"]}
            rows={[
              ["Who sets the price", "Zeitview", "You"],
              ["Who owns the client", "Zeitview, plus 12 months' nonsolicitation", "You"],
              ["Who owns the images", "Zeitview (work for hire)", "You, licensed to the client"],
              ["Portfolio use", "Not without permission", "Yes"],
              ["Finding work", "Missions appear in the app", "Your website, Google profile and outreach"],
              ["Repeat business", "Depends on Zeitview's customers", "Agents who book every listing"],
              ["Admin", "App handles the job", "Quotes, scheduling, invoices and delivery are on you"],
              ["Payment", "After acceptance", "Your terms, such as payment before download"],
            ]}
          />
          <p>
            The honest trade-off: Zeitview takes care of the selling and admin, and in exchange it keeps the margin, the
            client and the work. Going direct means doing those jobs yourself, which is why the admin row is the one software
            can help with.
          </p>
        </>
      ),
    },
    {
      id: "is-it-worth-it",
      title: "Is Zeitview worth it for a drone pilot?",
      tocLabel: "Is it worth it?",
      body: () => (
        <>
          <p>It depends on what you want the flights to do for you.</p>
          <ul>
            <li>
              <strong>Worth trying</strong> if you&apos;re newly certified and want paid flight hours following a spec, if
              you live near the solar, wind or commercial sites Zeitview inspects, or if you want filler work between your
              own jobs and don&apos;t need the images.
            </li>
            <li>
              <strong>Not a substitute</strong> for a real estate business. Listing agents book again and again, they refer
              each other, and you can show their homes in your portfolio. None of that builds on a network mission.
            </li>
          </ul>
          <p>
            If you&apos;re weighing several platforms, our look at{" "}
            <BlogLink slug="real-estate-photography-contractor-platforms">real estate photography contractor platforms</BlogLink>{" "}
            compares how HomeJab, Virtuance and others pay and what they ask of contractors.
          </p>
          <KeyTakeaways
            items={[
              <>Zeitview pays per accepted mission; it doesn&apos;t publish pilot rates.</>,
              <>Its pilot terms give Zeitview ownership of everything you submit.</>,
              <>You can&apos;t solicit customers it introduces for 12 months after you leave.</>,
              <>Use it for filler flights, not as your real estate business.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "go-direct",
      title: "How do you get your own drone clients instead?",
      tocLabel: "Going direct",
      body: (ctx) => (
        <>
          <p>
            Direct real estate clients aren&apos;t complicated to find; they&apos;re the listing agents in the towns you can
            reach. What wins them is being easy to hire. When I started Swift Aerial Media on the Gulf Coast of Alabama, the
            thing that set me apart wasn&apos;t the drone. It was a free instant quote on my website, so an agent could see a
            price without waiting for a reply. Here&apos;s the short version of going direct:
          </p>
          <Steps
            items={[
              {
                title: "Set your prices",
                body: (
                  <>
                    Work out a package price from your costs and your market with the{" "}
                    <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>,
                    then compare it with{" "}
                    <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
                  </>
                ),
              },
              {
                title: "Put up a website that quotes and books",
                body: (
                  <>
                    Agents should be able to request a shoot and see a price in one visit. Our guide to a{" "}
                    <BlogLink slug="drone-photography-website">drone photography website</BlogLink> covers the pages that
                    matter.
                  </>
                ),
              },
              {
                title: "Reach agents in your area",
                body: (
                  <>
                    A Google Business Profile, a portfolio of your own work and direct outreach do most of it. See{" "}
                    <BlogLink slug="how-to-get-drone-photography-clients">how to get drone photography clients</BlogLink>.
                  </>
                ),
              },
              {
                title: "Deliver like a business",
                body: (
                  <>
                    A branded gallery that unlocks downloads when the invoice is paid looks more professional than a shared
                    folder, and it gets you paid on time.
                  </>
                ),
              },
            ]}
          />
          <ProductCallout title="Quote, book and deliver your own drone jobs" href="/how-it-works">
            <p>
              ShootPortal gives you a business website with a Book a Shoot form. Agents pick services and see an instant
              estimate from your own prices, with a travel fee worked out from real driving miles. You schedule the flight,
              upload the photos and video, and the agent pays by card to your own Stripe account; ShootPortal takes no cut.
              Downloads can stay locked until the project is paid and delivered.
              {ctx.studioMonthly ? <> One plan, {ctx.studioMonthly} a month.</> : null}
            </p>
          </ProductCallout>
          <p>
            You still find the agents and fly the jobs; it doesn&apos;t log flights or file airspace requests. The{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page shows
            the full workflow.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Zeitview the same company as DroneBase?",
      answerText:
        "Yes. Zeitview's About page describes DroneBase as now Zeitview, and its site lists the legal entity as DroneBase, Inc. doing business as Zeitview. The pilot app is now called Zeitview Pilot.",
      answer: (
        <p>
          Yes. Zeitview&apos;s <Ext href={ZV_ABOUT}>About page</Ext> describes DroneBase as now Zeitview, and its site lists
          the legal entity as DroneBase, Inc. doing business as Zeitview. The pilot app is now called Zeitview Pilot.
        </p>
      ),
    },
    {
      question: "Do you need a Part 107 certificate to fly for Zeitview?",
      answerText:
        "Yes. Zeitview's pilot site says all pilots must have a Part 107 license or a Section 333 exemption to fly and get paid for client missions, and the pilot agreement also requires liability insurance.",
      answer: (
        <p>
          Yes. Zeitview&apos;s <Ext href={ZV_PILOTS}>pilot site</Ext> says all pilots must have a Part 107 license or a
          Section 333 exemption to fly and get paid for client missions, and the pilot agreement also requires liability
          insurance.
        </p>
      ),
    },
    {
      question: "How much do Zeitview pilots make per mission?",
      answerText:
        "Zeitview doesn't publish pilot rates. Each mission shows its amount in the app, and you're paid after Zeitview accepts the delivery. Its public commercial real estate packages cost customers $379 to $769, which is the total your share comes out of.",
      answer: (
        <p>
          Zeitview doesn&apos;t publish pilot rates. Each mission shows its amount in the app, and you&apos;re paid after
          Zeitview accepts the delivery. Its public <Ext href={ZV_CRE}>commercial real estate packages</Ext> cost customers
          $379 to $769, which is the total your share comes out of.
        </p>
      ),
    },
    {
      question: "Can I use Zeitview mission photos in my portfolio?",
      answerText:
        "Not without permission. Zeitview's pilot agreement makes everything you submit its exclusive property as work for hire, including copyright, so ask Zeitview in writing before showing any of it.",
      answer: (
        <p>
          Not without permission. Zeitview&apos;s pilot agreement makes everything you submit its exclusive property as work
          for hire, including copyright, so ask Zeitview in writing before showing any of it.
        </p>
      ),
    },
    {
      question: "Can I fly for Zeitview and have my own clients?",
      answerText:
        "The terms we read don't ban having your own clients. They bar soliciting Zeitview customers introduced to you, for 12 months after the agreement ends, and ask you to confirm you have no conflicting commitments. Keep the two businesses clearly separate.",
      answer: (
        <p>
          The terms we read don&apos;t ban having your own clients. They bar soliciting Zeitview customers introduced to you,
          for 12 months after the agreement ends, and ask you to confirm you have no conflicting commitments. Keep the two
          businesses clearly separate.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-contractor-platforms", "how-to-get-drone-photography-clients", "drone-pilot-salary"],
  cta: {
    title: "Sell your drone work direct, at your price.",
    body: "Agents request a shoot on your website and see an instant estimate with travel priced from real driving miles. You fly it, deliver in a branded portal, and downloads unlock when they pay.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
