import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { PhoneScreen } from "@/components/blog/app-screen";

const CALENDLY_SHARE = "https://calendly.com/help/how-to-share-your-scheduling-link";
const CALENDLY_BUFFERS = "https://community.calendly.com/featured-tips-tricks-32/using-buffers-for-travel-time-3815";
const ROUTES_TRADEOFFS = "https://developers.google.com/maps/documentation/routes/config_trade_offs";

export const article: BlogArticle = {
  slug: "booking-link-with-available-times",
  title: "How do I send agents a booking link with available times?",
  seoTitle: "Booking link with available times for agents",
  description:
    "Calendly can send a one-time link that expires once booked, but buffers are fixed. Here is how to send agents open shoot times that fit your drive time.",
  excerpt:
    "Send each agent a booking link with available times that already account for your working hours, calendar and the drive from your previous shoot. Or, when you want control, offer two or three times and let them pick. Here is how both work and when to use each.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-25",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "booking link with available times",
  secondaryKeywords: [
    "send clients available times",
    "offer shoot times to agents",
    "photography booking link",
    "let clients pick a time slot",
    "scheduling link for photographers",
    "real estate photography booking link",
  ],
  readingMinutes: 4,
  cover: {
    variant: "calendar",
    tint: "emerald",
    label: "Quick Answer",
    alt: "Illustration of a calendar with open time slots highlighted on an emerald background",
  },
  quickAnswer: {
    heading: "How do I let agents pick from my open shoot times?",
    points: [
      <>
        <strong>Send a booking link with available times</strong> that only shows slots you can actually reach.
      </>,
      <>
        <strong>Or offer 2 to 3 specific times</strong> when you want to group shoots by area.
      </>,
      <>
        <strong>Make sure open times include drive time</strong> from the shoot before, not just empty calendar space.
      </>,
      <>
        <strong>No login for the agent:</strong> one tap to pick, with a confirmation email.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Send the agent a booking link with available times: a page showing only the slots you can really do, where they
        tap one and get a confirmation. For a real estate shooter, &quot;available&quot; has to mean free on your
        calendar and reachable from your previous shoot.
      </p>
      <p>
        Generic schedulers handle the first part well. Calendly, for example, lets you{" "}
        <Ext href={CALENDLY_SHARE}>set up a one-time link that expires after it&apos;s booked</Ext> or select and share
        specific times. Travel is the gap: Calendly&apos;s community manager wrote in 2025 that there isn&apos;t{" "}
        <Ext href={CALENDLY_BUFFERS}>a way to automatically determine the travel buffer between two addresses</Ext>, so
        a fixed buffer has to cover a 5-minute hop and a 45-minute drive alike.
      </p>
    </>
  ),
  sections: [
    {
      id: "two-ways",
      title: "Should you send open times or offer a few specific ones?",
      tocLabel: "Open times or offered times",
      body: () => (
        <>
          <ComparisonTable
            caption="Two ways to let an agent pick a shoot time"
            columns={["", "Booking link with open times", "Offer 2 to 3 times"]}
            rows={[
              ["Agent sees", "Every open slot in your booking window", "Only the times you chose"],
              ["Best for", "Busy agents, repeat clients", "Tight days, grouping shoots by area"],
              ["Your effort", "None once your rules are set", "A minute per job"],
              ["Risk", "Scattered days if drive time is ignored", "Slower if none of the times work"],
            ]}
          />
          <p>
            Most businesses use both: open times for regular agents, offered times for twilight shoots or far-away
            listings. If you are setting this up for the first time, our guide to{" "}
            <BlogLink slug="set-up-booking-system-real-estate-photography">setting up a booking system</BlogLink> covers
            hours, buffers and notice.
          </p>
        </>
      ),
    },
    {
      id: "message",
      title: "What should you write when you send the link?",
      tocLabel: "Message to send",
      body: () => (
        <>
          <p>Keep it to three lines the agent can act on from a phone between showings:</p>
          <blockquote>
            <p>
              Hi Dana, thanks for the order for 27 Harbor Light Lane. Pick any open time here: [link]. Every slot shown
              works for me, so no need to check first. If nothing fits, reply with two times that do and I will make
              one work.
            </p>
          </blockquote>
          <p>
            Offering specific times? Name them in the message too (&quot;Tuesday 9 AM, Tuesday 2 PM or Wednesday 10
            AM&quot;) so the agent can answer even before opening the link. More ready-to-send wording is in our{" "}
            <SiteLink href="/resources/photography-email-templates">photography email templates</SiteLink>.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How do you send a booking link with available times in ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            Turn on Instant Booking in Settings. Then, on any project with a client, the booking card gives you two
            buttons:
          </p>
          <ul>
            <li>
              <strong>Copy booking link:</strong> the client&apos;s personal page to book any open time, with no
              password. Text or email it. Picking a time holds it for 10 minutes so two agents can&apos;t grab the same
              slot.
            </li>
            <li>
              <strong>Offer times:</strong> choose up to 3 times, each checked against your schedule. The client picks
              one. Offered times aren&apos;t held, so if one gets booked first, the client is asked to pick another and
              you are notified.
            </li>
          </ul>
          <p>
            Open times respect your working hours, minimum notice, booking window, buffers, maximum <BlogLink slug="how-many-shoots-per-day-real-estate-photographer">shoots per day</BlogLink>, busy
            times on connected Google or Outlook calendars, and the drive from your previous shoot and to your next one,
            plus a safety margin you choose. Agents who request a shoot through your booking form can also pick a time
            right after they submit it.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: open times for the chosen day on a phone.">
            <PhoneScreen view="phone-booking-times" />
          </Figure>
          <ProductCallout
            title="Send agents only the shoot times you can actually drive to"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Copy a booking link or offer three checked times from the project. See{" "}
              <SiteLink href="/photography-booking-software">photography booking software</SiteLink> for every setting.
            </p>
          </ProductCallout>
          <Callout tone="note" title="Limits to know">
            <p>
              Each booking link belongs to one project, so it is not one public link for every job. Drive times come
              from Google&apos;s Routes API without live traffic (Google describes this mode as{" "}
              <Ext href={ROUTES_TRADEOFFS}>calculated without accounting for current traffic conditions</Ext>), so set
              a safety margin. Times show in your business time zone, and booking doesn&apos;t take a payment.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Does the agent need an account to book?",
      answerText:
        "No. In ShootPortal the booking link opens the client's booking page directly, with no password. The link stays valid for 90 days.",
      answer: (
        <p>
          No. In ShootPortal the booking link opens the client&apos;s booking page directly, with no password. The link
          stays valid for 90 days.
        </p>
      ),
    },
    {
      question: "Can agents reschedule from the same link?",
      answerText:
        "Yes, if you allow it. ShootPortal lets clients reschedule or cancel up to a notice you set, 24 hours by default, and you can turn either off.",
      answer: (
        <p>
          Yes, if you allow it. ShootPortal lets clients reschedule or cancel up to a notice you set, 24 hours by
          default, and you can turn either off.
        </p>
      ),
    },
    {
      question: "How many shoots should my link allow per day?",
      answerText:
        "Work it out from shoot length plus drive time, then set your daily maximum. The free shoots per day calculator does the math.",
      answer: (
        <p>
          Work it out from shoot length plus drive time, then set your daily maximum. The{" "}
          <SiteLink href="/tools/shoots-per-day-calculator">shoots per day calculator</SiteLink> does the math.
        </p>
      ),
    },
    {
      question: "Is this better than Calendly for photographers?",
      answerText:
        "For general meetings, Calendly is excellent. For shoots at different addresses, you want open times that include drive time. Our Calendly for photographers guide compares the options.",
      answer: (
        <p>
          For general meetings, Calendly is excellent. For shoots at different addresses, you want open times that
          include drive time. Our{" "}
          <BlogLink slug="calendly-alternatives-for-photographers">Calendly for photographers</BlogLink> guide compares
          the options.
        </p>
      ),
    },
  ],
  related: [
    "scheduling-app-drive-time-real-estate-photographers",
    "calendly-alternatives-for-photographers",
    "clients-book-online-without-account",
  ],
  cta: {
    title: "Let agents book times that fit your route",
    body: "Copy a booking link or offer three checked times, and every open slot already accounts for your calendar, buffers and drive time.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
