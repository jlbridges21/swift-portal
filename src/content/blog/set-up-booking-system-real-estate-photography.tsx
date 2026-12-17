import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const CALENDLY_BUFFERS = "https://calendly.com/help/how-to-use-buffers";
const STRIPE_PRICING = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "set-up-booking-system-real-estate-photography",
  title: "How Do I Set Up a Booking System for My Real Estate Photography Business?",
  seoTitle: "Booking System for Real Estate Photography: 8-Step Setup",
  description:
    "Set your services, prices by home size, travel fees, hours and buffers, then add a booking page, deposits, reminders and calendar sync. See the 8 steps.",
  excerpt:
    "A booking system for real estate photography is your service menu, prices, travel rules and hours turned into a page agents can book from. Here are the eight setup steps in order, what to decide at each one, and how ShootPortal handles them.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "booking system for real estate photography",
  secondaryKeywords: [
    "real estate photography booking system",
    "how to set up online booking for photographers",
    "real estate photography booking page",
    "photography booking setup",
    "online booking for real estate photographers",
    "booking form for real estate photography",
  ],
  readingMinutes: 4,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "Quick Answer",
    alt: "Illustration of a setup checklist on a teal background",
  },
  quickAnswer: {
    heading: "How do I set up a booking system?",
    points: [
      <>
        <strong>Decide the rules first:</strong> services, prices by home size, travel fees, hours and buffers.
      </>,
      <>
        <strong>Then publish the page:</strong> a booking form on your website that shows a price and open times.
      </>,
      <>
        <strong>Then automate the follow-up:</strong> deposits, confirmations, reminders and calendar sync.
      </>,
      <>
        <strong>Test it as an agent</strong> on your phone before you share the link.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To set up a <strong>booking system for real estate photography</strong>, first write down your services,
        prices by home size, travel fees, hours and buffers, then turn them into a booking page agents can use without
        calling you. The software is the last step: it can only enforce rules you&apos;ve already decided.
      </p>
      <p>
        On my own site on the Alabama coast, a free instant quote was what set my business apart from other
        photographers. Here are the steps in order.
      </p>
    </>
  ),
  sections: [
    {
      id: "steps",
      title: "What are the steps to set up booking?",
      tocLabel: "The 8 steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "List services and packages",
                body: (
                  <>
                    Photos, drone, video, twilight, <BlogLink slug="how-to-make-floor-plans-real-estate">floor plans</BlogLink> and tours, plus two or three packages. Give each service a
                    shoot length so the schedule can size the slot.
                  </>
                ),
              },
              {
                title: "Price by home size",
                body: (
                  <>
                    <BlogLink slug="how-to-measure-square-footage">Square footage</BlogLink> bands keep quotes fair and predictable. The{" "}
                    <SiteLink href="/resources/real-estate-photography-pricing-template">real estate photography pricing template</SiteLink>{" "}
                    gives you a starting price sheet.
                  </>
                ),
              },
              {
                title: "Set travel fee rules",
                body: "Free miles then a per-mile rate, or distance tiers, with a maximum beyond which you quote by hand.",
              },
              {
                title: "Set hours, notice and buffers",
                body: (
                  <>
                    Working hours per day, minimum notice, how far ahead agents can book, and buffers. Generic schedulers
                    such as Calendly apply <Ext href={CALENDLY_BUFFERS}>buffers set per event type</Ext>; for listings,
                    look for drive time between addresses too.
                  </>
                ),
              },
              {
                title: "Put a booking page on your website",
                body: "Link every Book a Shoot button to one form that takes the address, services and contact details and shows a price.",
              },
              {
                title: "Decide on deposits",
                body: (
                  <>
                    A <SiteLink href="/glossary#deposit">deposit</SiteLink> protects your calendar from no-shows. Card
                    processing has a cost: Stripe lists <Ext href={STRIPE_PRICING}>2.9% + 30¢ per US card charge</Ext>.
                  </>
                ),
              },
              {
                title: "Automate confirmations and reminders",
                body: "A confirmation when the shoot is booked and a reminder the day before, with the address and prep notes.",
              },
              {
                title: "Sync your calendar",
                body: "Shoots should appear on your phone's calendar, and personal events should block booking.",
              },
            ]}
          />
          <p>
            Deposits get their own answer:{" "}
            <BlogLink slug="collect-deposits-online-photographers">how photographers collect deposits online</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "choose-software",
      title: "Which booking software should I use?",
      tocLabel: "Choosing software",
      body: () => (
        <>
          <p>
            Use one built for location work if you can: it should quote travel by driving distance, offer only times you
            can drive to, and turn each booking into a job you deliver from later. If you also want delivery in the same
            place, see whether there is <BlogLink slug="one-app-for-booking-and-photo-delivery">one app for booking and photo delivery</BlogLink>.
            Our comparison of{" "}
            <BlogLink slug="best-real-estate-photography-booking-software">real estate photography booking software</BlogLink>{" "}
            covers the main tools and prices, and{" "}
            <BlogLink slug="schedule-back-to-back-real-estate-shoots">scheduling back-to-back real estate shoots</BlogLink>{" "}
            covers slot lengths and buffers in practice.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How do I set up booking in ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            You add services with durations, set travel fees per mile with free miles or by distance tiers with a
            maximum, and choose working hours, minimum notice, booking window and buffers. The request form uses address
            lookup and your service catalog and shows a preliminary estimate including travel. Instant Booking can be
            off, optional or required.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the branded Book a Shoot request form.">
            <AppScreen view="request-form" />
          </Figure>
          <ProductCallout
            title="Give agents an instant quote and a time they can book"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Clients get a confirmation email, a reminder goes out 2, 12, 24 or 48 hours before the shoot (you choose),
              and confirmed shoots are sent to Google Calendar or Outlook. Deposits, as a percent or fixed amount, are collected when the client
              approves your proposal.
            </p>
          </ProductCallout>
          <p>
            See the <SiteLink href="/photography-booking-software">photography booking software</SiteLink> page for
            every setting.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Should I show prices on my booking page?",
      answerText:
        "Usually yes for standard listings. A starting price or instant estimate filters out tire-kickers and saves a round of emails. Keep custom quotes for large or unusual properties.",
      answer: (
        <p>
          Usually yes for standard listings. A <BlogLink slug="real-estate-photography-pricing-guide">starting price</BlogLink> or instant estimate filters out tire-kickers and saves a
          round of emails. Keep custom quotes for large or unusual properties.
        </p>
      ),
    },
    {
      question: "Should agents book instantly or request a time?",
      answerText:
        "Instant booking suits repeat agents and standard shoots. Requests suit new clients, large homes and jobs outside your area. ShootPortal lets you set booking to off, optional or required, and addresses outside your area can require a quote.",
      answer: (
        <p>
          Instant booking suits repeat agents and standard shoots. Requests suit new clients, large homes and jobs
          outside your area. ShootPortal lets you set booking to off, optional or required, and addresses outside your
          area can require a quote.
        </p>
      ),
    },
    {
      question: "Do I need a deposit for every real estate shoot?",
      answerText:
        "Not always. You might skip deposits for repeat agents and require one for new clients or large jobs. Put the rule in writing so it's applied the same way every time.",
      answer: (
        <p>
          Not always. You might skip deposits for repeat agents and require one for new clients or large jobs.
          Put the rule in <BlogLink slug="photography-deposit-and-cancellation-policy">writing</BlogLink> so it&apos;s applied the same way every time.
        </p>
      ),
    },
    {
      question: "Can I use the booking system without a website?",
      answerText:
        "Yes. Share the booking link directly by email or text. ShootPortal also builds a business website with a Book a Shoot page, and after a request it emails the client a personal link to schedule.",
      answer: (
        <p>
          Yes. Share the booking link directly by email or text. ShootPortal also builds a business website with a Book
          a Shoot page, and after a request it emails the client a personal link to schedule.
        </p>
      ),
    },
  ],
  related: [
    "best-real-estate-photography-booking-software",
    "schedule-back-to-back-real-estate-shoots",
    "collect-deposits-online-photographers",
  ],
  cta: {
    title: "Turn your price list into a booking page agents can use",
    body: "Agents see an instant estimate with travel, pick a time you can drive to, and get a confirmation and reminder. No client accounts.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
