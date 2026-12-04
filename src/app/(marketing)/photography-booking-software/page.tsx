import { RelatedNext } from "@/components/tools/tool-page-parts";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarCheck,
  CalendarX2,
  ClipboardList,
  FileQuestion,
  Inbox,
  MessagesSquare,
  Repeat,
  UserPlus,
} from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { AlsoIncluded, DeviceDuo, AppWindow } from "@/components/marketing/growth/growth-parts";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  ApproachCompare,
  DemoShowcase,
  FeatureSpotlight,
  FinalCta,
  FounderNote,
  GradientText,
  PricingStrip,
  ProblemGrid,
  REAL_CAPTURE_NOTE,
  RelatedReading,
  RelatedSolutions,
  Section,
  SolutionFaq,
  SolutionHero,
  StepTimeline,
  ToolsVsPlatform,
  TrialButton,
} from "@/components/solutions/solution-sections";
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { WorkflowCoverageMap } from "@/components/blog/conversion-parts";
import { BookingFlowDiagram } from "@/components/blog/diagrams";
import { SampleEstimate, ServiceMenu } from "@/components/blog/business-diagrams";

const PAGE = getSolutionPage("booking");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function PhotographyBookingSoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Instant Booking and requests"
          title={
            <>
              Photography booking software, from inquiry to <GradientText>confirmed shoot</GradientText>
            </>
          }
          subtitle={
            <>
              ShootPortal is photography booking software for client-commissioned work. Clients pick a service from your menu, get an
              instant estimate, and either book an open time on the spot or request one for you to confirm. Every booking becomes one
              project that carries straight through to payment and delivery.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#instant-booking", label: "See Instant Booking" }}
          visual={
            <div className="relative pb-12 pt-4">
              <AppWindow image={MEDIA.booking.hero} url="yourbusiness.shootportal.app/admin/calendar" priority />
              <FloatingChip icon={Inbox} title="New request" detail="Project created" tone="sky" className="-left-1 top-[8%] hidden sm:-left-6 sm:flex" />
              <FloatingChip icon={CalendarCheck} title="Time booked" detail="On your calendar" tone="emerald" className="-right-1 bottom-0 sm:right-2" delayMs={900} />
            </div>
          }
        />

        <Section
          eyebrow="Why booking takes so long"
          title="The shoot takes an hour. Booking it takes a week of messages."
          intro="Most of the friction in booking photography isn't the calendar. It's the details, the price, and the back-and-forth around the date."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: FileQuestion, title: "Missing details", body: "The request arrives as a text with no address, no service, and no idea what the client expects to pay." },
              { icon: ClipboardList, title: "Quoting from scratch", body: "Every inquiry means retyping packages and prices into an email, and remembering the travel fee." },
              { icon: MessagesSquare, title: "Date ping-pong", body: "Three messages to agree on a time, then two more when the weather or the client's plans change." },
              { icon: CalendarX2, title: "Double booking risk", body: "Your personal calendar and your shoot calendar live in different places, so conflicts slip through." },
              { icon: UserPlus, title: "Retyping client info", body: "Name, email, company, and address get copied by hand into a spreadsheet, an invoice app, and a folder name." },
              { icon: Repeat, title: "Repeat clients start over", body: "Your best clients have to explain everything again because nothing remembers the last job." },
            ]}
          />
        </Section>

        <Section
          id="how-booking-works"
          eyebrow="How booking works in ShootPortal"
          title="Four steps from inquiry to scheduled"
          intro="With Instant Booking on, the client picks a real open time in step four. With it off, you confirm the time yourself. Here is exactly what happens."
        >
          <StepTimeline
            steps={[
              {
                tag: "Client",
                title: "Request from your menu",
                body: "On your branded form, the client enters contact details, the address, one service from your catalog, a preferred date, and notes. Submitting creates their client account.",
              },
              {
                tag: "Automatic",
                title: "Project and estimate created",
                body: "The request becomes a project with the client attached, and ShootPortal can send a preliminary estimate from your catalog right away. The client gets a confirmation email.",
              },
              {
                tag: "You",
                title: "Send the official proposal",
                body: "Review the details, adjust line items, and send the proposal. The client approves it or asks for changes in the portal.",
              },
              {
                tag: "Client",
                title: "Book the shoot time",
                body: "With Instant Booking, the client picks an open time right after requesting, and it's confirmed. Otherwise you offer up to three times and the client picks one, or suggests another. Either way the shoot lands on your calendar.",
              },
            ]}
          />
        </Section>

        <DemoShowcase
          title="Watch a client book a shoot"
          intro="33 seconds of real ShootPortal screens: the client requests a shoot, sees an instant estimate, picks an open time, and confirms. Then it's on your calendar and in your pipeline."
          video={MEDIA.growth.bookingVideo}
          points={["Request with services, address, and notes", "An instant estimate, then only real open times", "Booked straight onto your calendar and pipeline"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Book your next shoot through ShootPortal"
        />

        <Section eyebrow="Booking features" title="Everything the booking needs, on the project" tone="cloud">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Service catalog"
              title="Clients choose from your packages, not a blank text box"
              body={
                <p>
                  Build your services once, with descriptions, what&apos;s included, and &quot;starting at&quot; prices. Mark one as recommended or hide
                  prices for custom work. The request form shows the catalog, so every inquiry arrives tied to a real service.
                </p>
              }
              bullets={["Starter service templates during setup", "Line items carry through to the estimate", "Inquiry-only mode if you'd rather quote everything by hand"]}
              visual={
                <ServiceMenu
                  packages={[
                    { name: "Essentials", price: "from $175", blurb: "Up to 25 photos", includes: ["HDR interiors", "Exteriors", "MLS-size files"] },
                    { name: "Signature", price: "from $325", blurb: "Photos + aerials", includes: ["Up to 35 photos", "5 drone stills", "Twilight exterior"], highlight: true },
                    { name: "Cinematic", price: "from $575", blurb: "Photos + video", includes: ["Up to 40 photos", "60–90s walkthrough film", "Aerial clips"] },
                  ]}
                />
              }
              caption="Example service menu with illustrative prices. Your catalog sets the real ones."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Estimates"
              title="A price in the client's inbox before you've opened the email"
              body={
                <p>
                  With automatic estimates on, a preliminary estimate is created and sent as soon as the request comes in, with an optional travel
                  fee based on driving distance. When you&apos;re ready, convert it to an official proposal with versions, an expiry date, and a
                  PDF. The client approves the proposal or requests changes in the portal.
                </p>
              }
              bullets={["Travel fees by distance tiers, or a free radius plus a per-mile rate with a cap", "Optional deposit requested when the proposal is approved"]}
              visual={
                <SampleEstimate
                  title="Signature package · 214 Oak Street"
                  client="Avery Chen, Northside Realty"
                  lines={[
                    { label: "Signature: photos + aerials", amount: 325 },
                    { label: "Twilight exterior", amount: 75 },
                    { label: "Travel fee", detail: "26–50 miles from your base", amount: 40 },
                  ]}
                />
              }
              caption="Example estimate with illustrative prices."
            />
            <FeatureSpotlight
              eyebrow="Scheduling"
              title="Confirm the time in one tap, not five texts"
              body={
                <p>
                  Offer up to three times from the project, checked against your calendar and drive times, and the client picks one in their
                  portal or from the email. Or copy the client&apos;s personal booking link. Reschedules happen on the same project, so the history
                  stays with the job.
                </p>
              }
              bullets={[
                "Shoots are written to your Google or Outlook calendar",
                "Busy times on those calendars block booking automatically",
                "Shoot reminders to the client and photographer, 2 to 48 hours before",
              ]}
              visual={<BookingFlowDiagram />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Calendar"
              title="See every booked shoot next to the rest of your life"
              body={
                <p>
                  The ShootPortal calendar shows confirmed shoots for their booked length, with the project, client, and address. Connect Google and
                  your own events appear alongside them. Turn on drive time and the calendar shows the drive between shoots, and each photographer
                  on a team gets their own color.
                </p>
              }
              visual={<ShowcaseImage image={MEDIA.booking.calendar} />}
              caption={REAL_CAPTURE_NOTE}
            />
          </div>
        </Section>

        <Section
          id="instant-booking"
          eyebrow="Instant Booking"
          title="Let clients book an open time, without losing control"
          intro="Turn on Instant Booking and clients pick a time that actually works: your hours, the shoot length, and the drive from your last job are all checked first."
        >
          <DeviceDuo desktop={MEDIA.growth.bookingTimes} phone={MEDIA.growth.bookingTimesPhone} url="yourbusiness.com/request/schedule" className="mk-reveal mx-auto mb-4 max-w-4xl" />
          <p className="mb-10 text-center text-xs text-[#64748B]">The client picks an open time right after requesting, with the instant estimate above. {REAL_CAPTURE_NOTE}</p>
          <ApproachCompare
            left={{
              label: "Generic scheduling tools",
              title: "Clients pick any open slot",
              points: [
                "Availability is a fixed grid of time slots",
                "No idea where the shoot is or how long the drive takes",
                "Separate from quoting, delivery, and payment for the finished work",
              ],
              fit: "Fixed-length sessions in one place, like headshots or mini-sessions.",
            }}
            right={{
              label: "ShootPortal Instant Booking",
              title: "Clients pick a time that really works",
              points: [
                "Times come from your working hours, service lengths, buffers, and daily limits",
                "Drive time between shoots is checked, and Google or Outlook busy times block slots",
                "Teams: each photographer's own calendar and availability, ranked automatically",
                "The booking is the project that carries the estimate, review, payment, and delivery",
              ],
              fit: "Real estate, drone, commercial, and video work where location and scope vary.",
            }}
          />
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            Instant Booking can be off, optional, or required. Leave it off for jobs you&apos;d rather confirm by hand, and use offered times instead.
            A time is held for 10 minutes while the client confirms, and two clients can never book the same slot.
          </p>
          <figure className="mk-reveal mx-auto mt-10 max-w-4xl">
            <AppWindow image={MEDIA.booking.settings} url="yourbusiness.shootportal.app/admin/settings" />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">Your rules: booking mode, calendars that block time, working hours, notice, buffers and a daily limit. {REAL_CAPTURE_NOTE}</figcaption>
          </figure>
        </Section>

        <Section eyebrow="Before and after" title="What booking looks like with one system" tone="cloud">
          <figure className="mk-reveal mx-auto mb-10 max-w-4xl">
            <AppWindow image={MEDIA.growth.messages} url="yourbusiness.shootportal.app/admin/messages" />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">The conversation, the proposal, the payment and the confirmed shoot, all on one project. {REAL_CAPTURE_NOTE}</figcaption>
          </figure>
          <ToolsVsPlatform
            leftTitle="Texts, email, and a calendar app"
            rows={[
              { task: "Inquiry", before: "A text with half the details", after: "A request form with address, service, preferred date, and notes" },
              { task: "Client record", before: "Typed into a spreadsheet later", after: "Created from the request; returning clients request from their portal" },
              { task: "Price", before: "Quoted by email from memory", after: "Preliminary estimate from your catalog, then an official proposal" },
              { task: "Time", before: "Back-and-forth until someone agrees", after: "An open time the client picks, or up to three times you offer" },
              { task: "Calendar", before: "Entered by hand, sometimes twice", after: "Written to your Google or Outlook calendar" },
              { task: "After the shoot", before: "A new thread for files and invoices", after: "The same project handles review, payment, and delivery" },
            ]}
          />
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Book your next shoot through ShootPortal" />
          </div>
        </Section>

        <Section
          eyebrow="Booking is step one"
          title="The booking turns into the whole job"
          intro="Because the booking is a project, nothing is re-entered when the shoot is done. These are the verified features at every stage."
        >
          <LoopVideo video={MEDIA.booking.workflowLoop} frame="dark" className="mk-reveal mx-auto mb-10 max-w-4xl" />
          <figure>
            <WorkflowCoverageMap highlight={["request", "estimate", "schedule"]} />
            <figcaption className="mt-3 text-center text-xs text-[#64748B]">Booking stages highlighted; the rest of the job continues on the same project.</figcaption>
          </figure>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[#475569]">
            Taking payment after the booking is covered on our{" "}
            <Link href="/photography-invoicing-software" className={A}>
              photography invoicing software
            </Link>{" "}
            page, and what runs automatically from request to delivery is on the{" "}
            <Link href="/real-estate-photography-workflow-software" className={A}>
              workflow software
            </Link>{" "}
            page.
          </p>
        </Section>

        <Section tone="cloud" title="Built around real booking headaches">
          <FounderNote detail="Weather reschedules, occupied homes, and last-minute add-ons shaped how requests, proposals, and counter-offers work." />
        </Section>

        <Section eyebrow="Pricing" title="Booking is included in the one plan">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Photography booking software questions" tone="cloud">
          <SolutionFaq
            items={[
              {
                q: "Can clients book an open time slot themselves?",
                a: (
                  <p>
                    Yes, with Instant Booking. Clients see open times based on your working hours, the service length, buffers, daily limits, drive
                    time from your other shoots, and busy times on your Google or Outlook calendar. You can make it optional, required, or turn it off
                    and offer times yourself.
                  </p>
                ),
              },
              {
                q: "What does the request form ask for?",
                a: (
                  <p>
                    Name, email, phone, company, the property or location address, one service from your catalog, an optional preferred date, notes,
                    and a password for the client&apos;s account. You can switch it to an inquiry form with no service picker if you quote everything by
                    hand.
                  </p>
                ),
              },
              {
                q: "Does it send an estimate automatically?",
                a: (
                  <p>
                    It can. With automatic estimates on, a preliminary estimate is created from the chosen service and sent when the request arrives.
                    The client approves the official proposal you send afterwards, so you always review the final price.
                  </p>
                ),
              },
              {
                q: "Does it work with Google Calendar and Outlook?",
                a: (
                  <p>
                    Yes. Shoots are written to the Google or Outlook calendar you choose, and busy times on those calendars block booking. Your Google
                    events also show on the ShootPortal calendar, and each team member can connect their own Google Calendar. Editing an event in
                    Google or Outlook doesn&apos;t move the shoot; reschedule it in ShootPortal.
                  </p>
                ),
              },
              {
                q: "Can I take a deposit when the client books?",
                a: (
                  <p>
                    You can require a deposit, as a percentage or a fixed amount, when the client approves the proposal. Clients pay by card through
                    Stripe Checkout into your own Stripe account.
                  </p>
                ),
              },
              {
                q: "Is there a free trial?",
                a: (
                  <p>
                    Yes. {ctx.trialDays > 0 ? `${ctx.trialDays} days free, ` : ""}no credit card required. Sign up with Google or a five-field form, add
                    your services in the guided setup, and send your request link to a client.
                  </p>
                ),
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides on booking and scheduling">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <Section eyebrow="More of ShootPortal" title="What happens after the booking" tone="cloud">
          <RelatedSolutions keys={["invoicing", "workflow", "client-portal"]} />
        </Section>

        <RelatedNext heading="Free tools and templates" tools={["quote-builder"]} resources={["photography-client-questionnaire"]} />

        <AlsoIncluded />

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="Turn your next inquiry into a confirmed shoot"
          body="Set up your services, share your request link, and watch the request, estimate, and shoot time land on one project."
        />
      </MarketingShell>
    </BrandProvider>
  );
}

