import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const GMAIL_LIMIT = "https://support.google.com/mail/answer/6584";
const STRIPE_PRICING = "https://stripe.com/pricing";

export const article: BlogArticle = {
  slug: "one-app-for-booking-and-photo-delivery",
  title: "Is There One App That Handles Booking and Photo Delivery for Real Estate Photographers?",
  seoTitle: "App for Booking and Photo Delivery: One Tool for Both",
  description:
    "Yes. Real estate media platforms take the booking, schedule the shoot, bill it and deliver MLS-size photos from one link. See the checklist of what to expect.",
  excerpt:
    "Yes. A real estate media platform can take the booking, put the shoot on your calendar, bill the agent and deliver the photos from the same project. Here is what one app should cover, where generic tools fall short, and how ShootPortal connects the steps.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  primaryKeyword: "app for booking and photo delivery",
  secondaryKeywords: [
    "one app for booking and delivery",
    "booking and photo delivery software",
    "real estate photography booking and delivery app",
    "all in one app for real estate photographers",
    "photo delivery app with booking",
    "scheduling and gallery delivery in one app",
  ],
  readingMinutes: 4,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Quick Answer",
    alt: "Illustration of stacked app layers on an indigo background",
  },
  quickAnswer: {
    heading: "Is there one app for booking and photo delivery?",
    points: [
      <>
        <strong>Yes.</strong> Real estate media platforms, ShootPortal among them, handle the booking request, the
        schedule, the invoice and the delivery in one project.
      </>,
      <>
        <strong>What makes it one app:</strong> the agent&apos;s booking creates the job, and the same job later holds the
        photos, the payment and the download link.
      </>,
      <>
        <strong>Generic tools split it:</strong> a scheduler, a gallery host and an invoicing app, with you copying
        details between them.
      </>,
      <>
        <strong>Check for:</strong> drive-time scheduling, MLS-size downloads, pay-to-download and no client login.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Yes. An <strong>app for booking and photo delivery</strong> exists for real estate work: platforms built for
        listing media take the agent&apos;s booking, schedule the shoot, bill it and deliver the photos from the same
        project. The agent books, pays and downloads in one place, and you never retype an address.
      </p>
      <p>
        The alternative most photographers start with is three tools: a scheduler, a gallery or cloud folder and an
        invoicing app. That works for a few shoots a week, but every job means copying details between them. Below is
        what a single app should cover and how to tell a real one from a bundle of links.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-it-covers",
      title: "What should one booking and delivery app cover?",
      tocLabel: "What it should cover",
      body: () => (
        <>
          <p>
            Follow one listing from the agent&apos;s first click to the download. Each step below should happen in the same
            app, on the same job record:
          </p>
          <ComparisonTable
            caption="Checklist: one app from booking to delivery"
            columns={["Step", "What the app should do", "With separate tools"]}
            rows={[
              ["Request", "Booking form with your services, address lookup and an instant price", "Contact form, then an email with a quote"],
              ["Schedule", "Offer only times you can drive to, then sync to your calendar", "Generic scheduler with fixed buffers"],
              ["Quote and deposit", <>Estimate the client approves online, with a <BlogLink slug="collect-deposits-online-photographers">deposit link</BlogLink></>, "Separate invoicing app"],
              ["Shoot reminders", "Automatic reminder before the shoot", "Manual text the night before"],
              ["Delivery", "Branded gallery with full-size and MLS-size downloads", "Cloud folder link"],
              ["Payment", <>Downloads <BlogLink slug="get-paid-before-delivering-real-estate-photos">unlock when the invoice is paid</BlogLink></>, "Chase the invoice after delivery"],
            ]}
          />
          <p>
            The delivery step is where separate tools hurt most. Google&apos;s help center says{" "}
            <Ext href={GMAIL_LIMIT}>Gmail attachments are limited to 25 MB</Ext>, so a listing set ends up as a shared
            folder link that has nothing to do with the booking or the invoice. For the delivery side on its own, see{" "}
            <BlogLink slug="fastest-way-to-deliver-real-estate-photos">the fastest way to deliver real estate photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "which-apps",
      title: "Which apps combine booking and photo delivery?",
      tocLabel: "Which apps",
      body: () => (
        <>
          <p>
            Platforms made for real estate media, such as ShootPortal, Aryeo and HDPhotoHub, combine ordering and
            delivery. General creative business tools such as <BlogLink slug="honeybook-pricing">HoneyBook</BlogLink> or Dubsado handle scheduling, proposals and
            invoices well but aren&apos;t built around MLS-size listing delivery, and gallery hosts deliver beautifully but
            don&apos;t take shoot bookings with travel pricing. We compare the real estate platforms side by side in{" "}
            <BlogLink slug="shootportal-vs-aryeo-vs-hdphotohub">ShootPortal vs Aryeo vs HDPhotoHub</BlogLink>.
          </p>
          <p>
            Two questions sort the options quickly. First, does the booking create the job that later holds the photos,
            or do you re-enter it? Second, who processes payments, and what does the app take? Card processing has its
            own cost: Stripe lists <Ext href={STRIPE_PRICING}>2.9% + 30¢ per successful US card charge</Ext>, so check
            whether the app adds a percentage on top.
          </p>
          <p>
            For a booking-only shortlist, read{" "}
            <BlogLink slug="set-up-booking-system-real-estate-photography">how to set up a booking system for real estate photography</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal handle booking and delivery together?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            In ShootPortal, the agent fills in a request form with address lookup and your service catalog and sees a
            preliminary estimate, including travel fees by driving distance. With Instant Booking on, they then pick an
            open time that already accounts for your hours, buffers, existing shoots and drive time. The shoot lands on
            your calendar and is sent to Google Calendar or Outlook, and the same project later holds the photos, video,
            tours and invoice.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client portal shows the media is ready, with a Pay Now button.">
            <AppScreen view="portal-pay" />
          </Figure>
          <ProductCallout
            title="Take the booking and deliver the gallery from the same project"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Delivery goes through your branded client portal with full-size, MLS-size (2048px) and ZIP downloads,
              optionally locked until the project is delivered, which a full payment can do for you. Clients pay by card through Stripe straight to your account,
              ShootPortal takes 0% of what they pay, and clients never create an account.
            </p>
          </ProductCallout>
          <p>
            See every step on the <SiteLink href="/features">ShootPortal features</SiteLink> page, or go deeper on{" "}
            <SiteLink href="/photography-booking-software">photography booking software</SiteLink> and{" "}
            <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do agents need an account to book and download?",
      answerText:
        "Not in ShootPortal. The request form and payment links need no login, and the link in each project email opens the agent's project already signed in, where they pay and download. Agents can set a password later if they want one.",
      answer: (
        <p>
          Not in ShootPortal. The request form and payment links <BlogLink slug="clients-book-online-without-account">need no login</BlogLink>, and the link in each project email opens
          the agent&apos;s project already signed in, where they pay and download. Agents can set a password later if they
          want one.
        </p>
      ),
    },
    {
      question: "Can one app deliver video and 3D tours too?",
      answerText:
        "Yes. ShootPortal keeps video, aerials and Matterport, Kuula or CloudPano tours on the same project page as the photos, and clients can leave time-stamped comments on videos before you deliver the final version.",
      answer: (
        <p>
          Yes. ShootPortal keeps video, aerials and Matterport, Kuula or CloudPano tours on the same project page as the
          photos, and clients can leave time-stamped comments on videos before you deliver the final version.
        </p>
      ),
    },
    {
      question: "Is one app cheaper than separate tools?",
      answerText:
        "Often, because a scheduler, a gallery host and an invoicing app each have their own subscription. Compare the total of the plans you'd need, plus any per-transaction percentage the apps add on top of card processing.",
      answer: (
        <p>
          Often, because a scheduler, a gallery host and an invoicing app each have their own subscription. Compare the
          total of the plans you&apos;d need, plus any per-transaction percentage the apps add on top of card processing.
        </p>
      ),
    },
    {
      question: "Can I keep my own website and still use one app?",
      answerText:
        "Yes. Point your website's Book a Shoot button to the app's booking form. ShootPortal also builds a business website with a Book a Shoot page if you don't have one.",
      answer: (
        <p>
          Yes. Point your website&apos;s Book a Shoot button to the app&apos;s booking form. ShootPortal also builds a business
          website with a Book a Shoot page if you don&apos;t have one.
        </p>
      ),
    },
  ],
  related: [
    "fastest-way-to-deliver-real-estate-photos",
    "scheduling-app-drive-time-real-estate-photographers",
    "set-up-booking-system-real-estate-photography",
  ],
  cta: {
    title: "Book the shoot and deliver the photos from one app",
    body: "Agents book a time you can drive to, approve and pay online, and download MLS-size photos from your branded portal. No client accounts, and 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
