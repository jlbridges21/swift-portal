import type { Metadata } from "next";
import { CalendarCheck, ClipboardList, FileQuestion, Inbox, MessagesSquare } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { DeviceDuo, AppWindow } from "@/components/marketing/growth/growth-parts";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  DemoShowcase,
  FeatureSpotlight,
  GradientText,
  HowItConnects,
  PageClose,
  ProblemGrid,
  REAL_CAPTURE_NOTE,
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { SampleEstimate, ServiceMenu } from "@/components/blog/business-diagrams";

const PAGE = getSolutionPage("booking");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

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
          eyebrow="Photography booking software"
          title={
            <>
              Photography booking software, from inquiry to <GradientText>confirmed shoot</GradientText>
            </>
          }
          subtitle={
            <>
              Clients pick a service and send a request, see the price, then book a real open time that fits your hours, your calendar, and
              the drive from your last shoot. Every booking becomes a project that carries through to payment and delivery.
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

        <Section
          id="instant-booking"
          eyebrow="Instant Booking"
          title="Clients book an open time that really works"
          intro="Times come from your working hours, the shoot length, buffers, and the drive from your last job. Busy times on your Google calendars (and the owner&apos;s Outlook calendar) are blocked, and two clients can never book the same slot."
          tone="cloud"
        >
          <DeviceDuo desktop={MEDIA.growth.bookingTimes} phone={MEDIA.growth.bookingTimesPhone} url="yourbusiness.com/request/schedule" className="mk-reveal mx-auto mb-4 max-w-4xl" />
          <p className="text-center text-xs text-[#64748B]">The client picks an open time right after requesting, with the instant estimate above. {REAL_CAPTURE_NOTE}</p>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-[#475569]">
            Instant Booking can be off, optional, or required. Leave it off and offer up to three times yourself; the client picks one from the
            portal or the email.
          </p>
        </Section>

        <Section eyebrow="What's included" title="Everything the booking needs, on one project">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Service catalog"
              title="Clients choose from your packages, not a blank text box"
              body={
                <p>
                  Build your services once, with descriptions, what&apos;s included, and &quot;starting at&quot; prices. The request form shows the
                  catalog, so every inquiry arrives tied to a real service. Prefer to quote by hand? Switch to an inquiry form.
                </p>
              }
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
              eyebrow="Instant estimates"
              title="A price in the client's inbox before you've opened the email"
              body={
                <p>
                  A preliminary estimate is created and sent as soon as the request comes in, with an optional travel fee based on driving
                  distance. Then send the official proposal with versions, a PDF, and a valid-until date, and take a deposit when it&apos;s approved.
                </p>
              }
              visual={
                <SampleEstimate
                  title="Signature package · 27 Harbor Light Lane"
                  client="Example client"
                  lines={[
                    { label: "Signature: photos + aerials", amount: 325 },
                    { label: "Twilight exterior", amount: 75 },
                    { label: "Travel fee", detail: "34 driving miles", amount: 40 },
                  ]}
                />
              }
              caption="Example estimate with illustrative prices."
            />
            <FeatureSpotlight
              eyebrow="Calendar"
              title="Every shoot on your calendar, with the drive between them"
              body={
                <p>
                  Booked shoots are written to your Google or Outlook calendar and shown on the ShootPortal calendar with the client and address.
                  Turn on drive time to see the drive between shoots, and each photographer on a team gets their own color.
                </p>
              }
              bullets={["Shoot reminders to the client and photographer, 2 to 48 hours before", "Reschedules happen on the same project"]}
              visual={<ShowcaseImage image={MEDIA.booking.calendar} />}
              caption={REAL_CAPTURE_NOTE}
            />
          </div>
        </Section>

        <HowItConnects
          body="The booking is the project. The estimate, payment, review, and delivery all happen on it, so nothing is typed in twice."
          links={[
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
            { href: "/photography-client-portal", label: "Client portal" },
            { href: "/real-estate-photography-workflow-software", label: "Automations" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Photography booking software questions"
          faq={[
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
                  Name, email, phone, company, the property or location address, one or more services from your catalog, an optional preferred
                  date, and notes. There is no password or account to create; new clients can set a portal password afterward if they want one. You can
                  switch it to an inquiry form with no service picker if you quote everything by hand.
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
                  Stripe Checkout into your own Stripe account. Booking a time never requires a payment on its own.
                </p>
              ),
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles.slice(0, 2), tools: ["quote-builder"], resources: ["photography-client-questionnaire"] }}
          finalTitle="Turn your next inquiry into a confirmed shoot"
          finalBody="Set up your services, share your request link, and watch the request, estimate, and shoot time land on one project."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
