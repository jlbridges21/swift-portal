import { RelatedNext } from "@/components/tools/tool-page-parts";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarClock,
  CalendarX2,
  Check,
  ClipboardList,
  CreditCard,
  FolderSearch,
  Globe,
  Images,
  MailQuestion,
  MapPinned,
  MessagesSquare,
  Palette,
  Receipt,
  Users,
} from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { AlsoIncluded } from "@/components/marketing/growth/growth-parts";
import { Testimonials } from "@/components/marketing/testimonials";
import { CLIENT_ACCESS_ANSWER } from "@/lib/product-facts";
import { PropertyDesignSwitcher } from "@/components/marketing/growth/property-design-switcher";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  AudienceSplit,
  DemoShowcase,
  FeatureCards,
  FeatureSpotlight,
  FinalCta,
  FounderNote,
  GradientText,
  PricingStrip,
  REAL_CAPTURE_NOTE,
  ProblemGrid,
  RelatedReading,
  Section,
  SolutionFaq,
  SolutionHero,
  ToolsVsPlatform,
  TrialButton,
} from "@/components/solutions/solution-sections";
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { WorkflowCoverageMap } from "@/components/blog/conversion-parts";
import { BookingFlowDiagram, CrmRecordDiagram, PortalAnatomyDiagram } from "@/components/blog/diagrams";
import { PaymentFlowDiagram } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";

const PAGE = getSolutionPage("real-estate-software");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function RealEstatePhotographySoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Real estate photography software"
          title={
            <>
              The all-in-one software built for <GradientText>real estate photographers</GradientText>
            </>
          }
          subtitle={
            <>
              From the agent&apos;s request to the final MLS download, ShootPortal keeps your estimates, shoot times, client
              messages, payments, and photo and video delivery on one project, in a portal branded to your business. It runs the
              business, and you can edit the photos right inside it or keep your favorite editor.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          visual={
            <div className="relative pb-10 pt-6">
              <ShowcaseImage image={MEDIA.realEstate.heroDashboard} frame="none" priority sizes="(min-width: 1024px) 50vw, 100vw" className="-mx-2 sm:mx-0" />
              <FloatingChip icon={Check} title="Estimate approved" detail="Listing package + aerials" tone="emerald" className="-left-1 top-0 hidden sm:-left-4 sm:flex" />
              <FloatingChip icon={CalendarClock} title="Shoot confirmed" detail="Agent accepted Sat 10:00 AM" tone="indigo" className="-right-1 top-1/3 sm:-right-6" delayMs={600} />
              <FloatingChip icon={CreditCard} title="Paid · downloads unlocked" detail="Straight to your Stripe" tone="amber" className="bottom-0 left-6" delayMs={1200} />
            </div>
          }
        />

        <Section
          eyebrow="Sound familiar?"
          title="Great listing photos. Messy business around them."
          intro="Most real estate photography businesses run on texts, a calendar app, a folder link, and a separate payment tool. It works at five listings a week. At twenty, these are the cracks."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: MailQuestion, title: "Booking details scattered", body: "Lockbox codes, occupied-home notes, and add-on requests live in text threads you have to dig through on shoot day." },
              { icon: CalendarX2, title: "Rescheduling by text", body: "Every weather delay or seller conflict turns into a back-and-forth with the agent, and the calendar drifts." },
              { icon: Receipt, title: "Chasing payment after delivery", body: "The files go out, the invoice sits, and you send another polite reminder a week later." },
              { icon: FolderSearch, title: "Lost download links", body: "Agents can't find last month's folder when the listing relaunches or their assistant asks for MLS sizes." },
              { icon: ClipboardList, title: "No view of every job", body: "Which listings are shot but not delivered? Delivered but unpaid? Answering takes four apps." },
              { icon: Palette, title: "An improvised client experience", body: "A shared folder plus a payment link doesn't look like the premium service you're charging for." },
            ]}
          />
        </Section>

        <DemoShowcase
          title="Watch a listing go from request to MLS download"
          intro="A narrated one-minute walkthrough of the real app: the agent's request and instant estimate, the proposal, the shoot on your calendar, editing the listing photos, payment, and the final download. Tap any step to jump to it."
          video={MEDIA.realEstate.demo}
          points={[
            "The agent books your listing package on your branded portal",
            "Edit the listing photos right inside ShootPortal",
            "The agent pays by card, then downloads full-size or MLS-ready files",
          ]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Try it on your next listing"
        />

        <Section
          eyebrow="One system instead of five"
          title="What changes when every listing lives on one project"
          intro="Each job gets one record that you and the agent both work from. Here is how the everyday tasks compare."
        >
          <ShowcaseImage image={MEDIA.realEstate.beforeAfter} className="mk-reveal mx-auto mb-10 max-w-4xl" sizes="(min-width: 1024px) 896px, 100vw" />
          <ToolsVsPlatform
            rows={[
              { task: "New request", before: "Text or email; you retype the address and services", after: "Agent submits your branded request form: service, address, preferred date, notes" },
              { task: "Pricing", before: "Quote from memory, forget the travel fee", after: "Preliminary estimate from your service catalog, with a driving-distance travel fee" },
              { task: "Scheduling", before: "Texting times back and forth", after: "The agent books a real open time, or picks from times you offer; it lands on your Google or Outlook calendar" },
              { task: "Updates", before: "\"Any update on Oak Street?\"", after: "The agent sees the project stage in the portal" },
              { task: "Payment", before: "Separate invoice app, manual reminders", after: "Card payment through your own Stripe account, deposit on approval if you want one" },
              { task: "Delivery", before: "Folder links that expire or get lost", after: "One link per property: photos, video, tours, full-size (original), MLS-size (2048px) and ZIP downloads" },
            ]}
          />
        </Section>

        <Section
          id="workflow"
          eyebrow="The complete workflow"
          title="Request → Estimate → Schedule → Shoot → Edit → Review → Pay → Deliver"
          intro="These are the stages every listing moves through in ShootPortal, and the real features at each step."
          tone="cloud"
        >
          <LoopVideo video={MEDIA.realEstate.workflowLoop} frame="dark" className="mk-reveal mx-auto mb-10 max-w-4xl" />
          <figure>
            <WorkflowCoverageMap />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">ShootPortal&apos;s verified features at each stage of a job.</figcaption>
          </figure>
        </Section>

        <Section eyebrow="Built for listing work" title="Every part of the job, connected" intro="Concrete features, not a wish list. Each one is something you can try on your next listing.">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Requests & service packages"
              title="Agents request from your menu, not your text messages"
              body={
                <p>
                  Publish your packages and add-ons in a service catalog with descriptions, &quot;starting at&quot; prices, and
                  what&apos;s included. Agents submit a request from your branded form with the property address, the service, a
                  preferred date, and access notes. The request lands as a new project with the client record attached.
                </p>
              }
              bullets={[
                "Service catalog with includes lists, line items, and a recommended package",
                "Option to hide prices for custom or commercial work",
                <>A &quot;we received your request&quot; email goes out automatically</>,
              ]}
              visual={<ProductPreview view="projects" />}
              caption="Real ShootPortal screen: listing shoots moving through the project pipeline (sample client data)."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Estimates"
              title="Accurate quotes, including the drive"
              body={
                <p>
                  ShootPortal can build a preliminary estimate the moment a request arrives, adding a travel fee calculated from the
                  driving distance from your base, using your tiers or a per-mile rate with a cap. Adjust the line items, send the
                  official estimate, and the agent approves or asks for changes in the portal. Versions and expiry dates are
                  tracked, with a PDF if the brokerage needs one.
                </p>
              }
              visual={<ShowcaseImage image={MEDIA.realEstate.twoSided} />}
              caption="Your estimate (left) and the agent's approval view (right). Real ShootPortal screens."
            />
            <FeatureSpotlight
              eyebrow="Booking & scheduling"
              title="Confirm shoot times without the text-message ping-pong"
              body={
                <p>
                  With Instant Booking, the agent picks an open time that already fits your hours, existing shoots, and the drive
                  from your last job. Or offer up to three checked times from the project, and the agent picks one in the portal.
                  Confirmed shoots are written to your Google or Outlook calendar, and busy times there block booking.
                </p>
              }
              bullets={[
                "Weather reschedules happen on the same project, so nothing gets lost",
                "Collect a deposit when the estimate is approved, if you want one",
                <>
                  More on booking:{" "}
                  <Link href="/photography-booking-software" className="font-medium text-[#4F46E5] underline underline-offset-2">
                    Instant Booking and offered times
                  </Link>
                </>,
              ]}
              visual={<BookingFlowDiagram />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Projects & clients"
              title="Every agent, property, and listing in one place"
              body={
                <p>
                  Each agent has a client record with contact details, notes, a timeline of messages and activity, and property
                  history: every address you&apos;ve shot for them, with revenue and outstanding balance. Projects move through
                  clear stages from new request to delivered, so you can see at a glance what&apos;s scheduled, in review, or
                  awaiting payment.
                </p>
              }
              bullets={[
                <>
                  Want the relationship side in depth? See our{" "}
                  <Link href="/real-estate-photography-crm" className="font-medium text-[#4F46E5] underline underline-offset-2">
                    real estate photography CRM
                  </Link>{" "}
                  page.
                </>,
                "Staff accounts with granular permissions, assigned to specific projects",
              ]}
              visual={<CrmRecordDiagram />}
            />
            <FeatureSpotlight
              eyebrow="Photo editing"
              title="Edit listing photos without leaving ShootPortal"
              body={
                <p>
                  Open any photo from the project in the built-in editor, including RAW files, and merge bracketed exposures into
                  HDR. Start with one-click Auto, then fine-tune exposure, highlights, shadows, whites, and white balance. Flip to before and
                  after to check your work, and save the edit back to the project as a new version the agent sees in the portal.
                </p>
              }
              bullets={[
                "Edit one photo or a batch, right from the project",
                "Light, color, curves, crop, and presets in a pro-style editor",
                "Edits save to the project; earlier versions stay in the history",
              ]}
              visual={<LoopVideo video={MEDIA.shared.editing} frame="dark" />}
              caption="Real ShootPortal screen recording: a listing photo edited in the built-in editor (sample data)."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Payments"
              title="Get paid before the files leave your hands"
              body={
                <p>
                  Request payment from the project and the agent pays by card through Stripe Checkout, straight to your own Stripe
                  account. Take a deposit on approval and the balance later, or the full amount. Turn on &quot;unlock downloads
                  after payment&quot; and agents can preview everything immediately while downloads open once the final payment
                  clears.
                </p>
              }
              bullets={["Email receipts", "Mark offline payments as paid", "Payment status visible on every project"]}
              visual={<PaymentFlowDiagram />}
            />
            <FeatureSpotlight
              eyebrow="Photo & video delivery"
              title="One link per property, ready for the MLS"
              body={
                <p>
                  Upload photos, video, Kuula 360 tours, and 3D embeds such as Matterport to the project. Agents approve each item or
                  request changes with written feedback, comment on videos at exact timestamps, then download full-size (original) or
                  MLS-size (2048px) files, one at a time or as a ZIP. Share links let an assistant or co-listing agent view files
                  without an account.
                </p>
              }
              bullets={[
                <>
                  More on delivery:{" "}
                  <Link href="/photo-video-delivery-software" className="font-medium text-[#4F46E5] underline underline-offset-2">
                    photo and video delivery software
                  </Link>
                </>,
              ]}
              visual={<ShowcaseImage image={MEDIA.realEstate.mediaDelivery} />}
              caption={REAL_CAPTURE_NOTE}
            />
          </div>
        </Section>

        <Section
          eyebrow="Get found and booked"
          title="Your website and city pages bring agents to you"
          intro="The same plan builds the website agents find you on, and lets them book without a phone call."
          tone="cloud"
        >
          <FeatureCards
            items={[
              {
                icon: Globe,
                title: "A business website",
                body: (
                  <>
                    Setup builds it from your services and branding in one of six designs, with your portfolio and a Book a Shoot button.{" "}
                    <Link href="/real-estate-photography-website" className="font-medium text-[#4F46E5] underline underline-offset-2">
                      See the website builder
                    </Link>
                  </>
                ),
              },
              {
                icon: MapPinned,
                title: "A page for every city you serve",
                body: (
                  <>
                    Pick towns by ZIP code and radius, and each one gets its own page with your services, local work and a map.{" "}
                    <Link href="/local-seo-for-photographers" className="font-medium text-[#4F46E5] underline underline-offset-2">
                      See local SEO
                    </Link>
                  </>
                ),
              },
              {
                icon: CalendarClock,
                title: "Instant Booking",
                body: (
                  <>
                    The agent picks an open time that fits your hours, your calendar and the drive from your last shoot, with an instant estimate.{" "}
                    <Link href="/photography-booking-software" className="font-medium text-[#4F46E5] underline underline-offset-2">
                      See booking
                    </Link>
                  </>
                ),
              },
            ]}
          />
        </Section>

        <Section
          id="property-websites"
          eyebrow="Earn more on every listing"
          title="A property website for every listing you deliver"
          intro="ShootPortal builds a property website from the delivered photos, video and tours, in one of six designs. A Social Media Kit adds posts, Stories, a carousel and a print flyer with a QR code. Include them free or sell them to the agent as add-ons."
        >
          <PropertyDesignSwitcher className="mk-reveal mx-auto max-w-5xl" />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-3 text-sm text-[#1E293B] sm:grid-cols-3">
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>The agent sees the offer on the delivered listing and pays by card or adds it to the invoice</span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>Each agent&apos;s branding is saved, and there is an unbranded, MLS-safe version</span>
            </li>
            <li className="flex gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>The money goes to your Stripe account. ShootPortal takes 0%</span>
            </li>
          </ul>
          <p className="mt-8 text-center text-sm text-[#64748B]">
            <Link href="/property-websites" className="font-medium text-[#4F46E5] underline underline-offset-2">
              See property websites and the Social Media Kit
            </Link>
          </p>
        </Section>

        <Section
          eyebrow="Your brand, not ours"
          title="A client experience that matches your photos"
          intro="Agents get one professional portal at your subdomain or your own domain, with your logo and brand colors."
          tone="cloud"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <figure>
              <PortalAnatomyDiagram />
              <figcaption className="mt-3 text-center text-xs text-[#64748B]">What an agent can do inside the portal.</figcaption>
            </figure>
            <FeatureCards
              columns={2}
              items={[
                { icon: Palette, title: "Logo, colors, light or dark theme", body: "Set once in the guided setup; every project inherits it." },
                { icon: Users, title: "Your domain", body: "Use yourname.shootportal.app or connect portal.yourstudio.com with DNS verification." },
                { icon: MessagesSquare, title: "Messages on the job", body: "Conversations stay attached to the listing, not buried in your phone." },
                { icon: Images, title: "Everything for the listing", body: "Estimate, shoot time, media, payment, and downloads behind one link." },
              ]}
            />
          </div>
          <p className="mt-8 text-center text-sm text-[#64748B]">
            ShootPortal is white-label on every plan, at no extra cost. Learn more on the{" "}
            <Link href="/photography-client-portal" className="font-medium text-[#4F46E5] underline underline-offset-2">
              photography client portal
            </Link>{" "}
            page.
          </p>
        </Section>

        <Section eyebrow="Who it's for" title="From your first agent to a busy listing team">
          <AudienceSplit
            items={[
              {
                label: "Solo photographers",
                title: "Look established from day one",
                body: <p>One flat plan covers every feature, so you can give agents a polished experience without paying per listing.</p>,
                points: [
                  "Quote, schedule, deliver, and get paid without five subscriptions",
                  "Payment-linked delivery protects your time on small jobs",
                  "Aerials, video, and commercial work run through the same system",
                ],
              },
              {
                label: "Growing media teams",
                title: "See every listing and every photographer",
                body: <p>Add staff with the permissions they need and assign them to the jobs they&apos;re shooting or editing.</p>,
                points: [
                  "Pipeline view of every listing by stage",
                  "Client history by agent and property for repeat orders",
                  "Your brand on every portal, no matter who shot the job",
                ],
              },
            ]}
          />
          <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 text-sm leading-relaxed text-[#475569]">
            <p className="font-semibold text-[#0F172A]">Where another tool fits better</p>
            <p className="mt-1.5">
              ShootPortal doesn&apos;t deliver to Zillow Showcase, syndicate listings to the MLS or Zillow, or handle contracts and
              e-signatures. If those are central to your business, compare options in our{" "}
              <Link href="/blog/best-real-estate-photography-software" className="font-medium text-[#4F46E5] underline underline-offset-2">
                guide to the best real estate photography software
              </Link>{" "}
              and{" "}
              <Link href="/blog/shootportal-vs-aryeo-vs-hdphotohub" className="font-medium text-[#4F46E5] underline underline-offset-2">
                ShootPortal vs. Aryeo vs. HDPhotoHub
              </Link>
              .
            </p>
          </div>
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Try it on your next listing" />
          </div>
        </Section>

        <Section tone="cloud" title="Made by someone who shoots for a living">
          <FounderNote />
        </Section>

        <Section eyebrow="Pricing" title="One plan. Every feature.">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Real estate photography software questions" tone="cloud">
          <SolutionFaq
            items={[
              {
                q: "What does real estate photography software do?",
                a: (
                  <p>
                    It runs the business around the shoot: taking requests, quoting, scheduling, talking to agents, collecting payment, and
                    delivering files. ShootPortal keeps all of that on one project per listing, in a portal branded to you.
                  </p>
                ),
              },
              {
                q: "Does ShootPortal edit photos?",
                a: (
                  <p>
                    Yes. The built-in editor opens RAW files, merges HDR brackets and saves edits back to the project. You can also keep Lightroom, an
                    editing service or an outsourced editor and just upload the finished files. See the{" "}
                    <Link href="/real-estate-photo-editor" className="font-medium text-[#4F46E5] underline underline-offset-2">
                      photo editor
                    </Link>
                    .
                  </p>
                ),
              },
              {
                q: "Can agents book a time slot on their own?",
                a: (
                  <p>
                    Yes, with Instant Booking. After requesting, the agent picks an open time that fits your working hours, the shoot length, your drive
                    from the previous job, and your Google or Outlook calendar. You can also leave it off and offer times yourself.
                  </p>
                ),
              },
              {
                q: "How do I get paid?",
                a: (
                  <p>
                    You connect your own Stripe account during setup. Agents pay by card through Stripe Checkout and the money goes to your account.
                    Stripe&apos;s standard processing fees apply. You can require a deposit on approval and lock downloads until the final payment.
                  </p>
                ),
              },
              {
                q: "Do agents need an account?",
                a: <p>{CLIENT_ACCESS_ANSWER}</p>,
              },
              {
                q: "Is there a free trial?",
                a: (
                  <p>
                    Yes. {ctx.trialDays > 0 ? `${ctx.trialDays} days free, ` : ""}no credit card required. Sign up with Google or a five-field form, and a
                    guided setup walks you through branding, services, and connecting Stripe.
                  </p>
                ),
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides for real estate photographers">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <RelatedNext heading="Free tools and templates" tools={["real-estate-pricing", "quote-builder"]} resources={["real-estate-photography-pricing-sheet", "real-estate-photography-shot-list"]} />

        <AlsoIncluded />

        <Testimonials only={["CV Drone and Photo"]} title="What a photographer says" />

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="Ready to run your real estate photography business in one place?"
          body="Put your next listing through ShootPortal, from the agent's request to paid and delivered, and see how much of the back-and-forth disappears."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
