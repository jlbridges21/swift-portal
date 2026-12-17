import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official Google Business Profile Help pages (checked December 16, 2026).
const GBP_ADD = "https://support.google.com/business/answer/2911778";
const GBP_VERIFY = "https://support.google.com/business/answer/7107242";
const GBP_GUIDELINES = "https://support.google.com/business/answer/3038177";
const GBP_SERVICE_AREAS = "https://support.google.com/business/answer/9157481";
const GBP_CATEGORIES = "https://support.google.com/business/answer/7249669";
const GBP_SERVICES = "https://support.google.com/business/answer/9455399";
const GBP_PHOTOS = "https://support.google.com/business/answer/6103862";
const GBP_POSTS = "https://support.google.com/business/answer/7342169";
const GBP_REVIEW_TIPS = "https://support.google.com/business/answer/3474122";
const GBP_REVIEW_LINK = "https://support.google.com/business/answer/16816815";
const GBP_REPLY = "https://support.google.com/business/answer/3474050";
const GBP_LINKS = "https://support.google.com/business/answer/6218037";
// Industry report of Google's Q&A change (no Google help page states it yet).
const SER_QA = "https://www.seroundtable.com/google-maps-qa-feature-ask-40594.html";

export const article: BlogArticle = {
  slug: "google-business-profile-for-photographers",
  title: "Google Business Profile for Photographers: Setup, Verification, Reviews and Posts",
  seoTitle: "Google Business Profile for Photographers: Setup Guide",
  description:
    "Google lets service-area businesses hide their address and list up to 20 service areas. Set up, verify and grow your photography profile with this checklist.",
  excerpt:
    "A step-by-step Google Business Profile guide for real estate, drone and media photographers: creating and verifying the profile, service-area settings, categories, services, photos, posts, asking for and replying to reviews, the Q&A change, and linking your booking page.",
  category: "getting-clients",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "google business profile for photographers",
  secondaryKeywords: [
    "google business profile photographer",
    "google my business for photographers",
    "google business profile service area business",
    "best google business category for photographer",
    "how to get google reviews as a photographer",
    "google review link qr code",
    "google business profile posts for photographers",
    "verify google business profile",
  ],
  readingMinutes: 9,
  cover: {
    variant: "review",
    tint: "emerald",
    label: "Google Profile",
    alt: "Illustration of a business listing with review stars on an emerald background",
  },
  quickAnswer: {
    heading: "How do photographers set up a Google Business Profile?",
    points: [
      <>
        <strong>Create the profile at business.google.com</strong> and complete whichever verification method Google
        offers you (video, phone, email or postcard).
      </>,
      <>
        <strong>Set it up as a service-area business:</strong> hide your home address and list up to 20 towns or ZIP codes
        within about two hours&apos; drive.
      </>,
      <>
        <strong>Pick a specific primary category,</strong> add services and your own best photos, and use your real
        business name with no keywords.
      </>,
      <>
        <strong>Ask every happy client for a review</strong> with Google&apos;s review link or QR code, never in exchange
        for anything, and reply to each one.
      </>,
      <>
        <strong>Link to your booking page</strong> and post updates now and then so the profile looks active.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A Google Business Profile for photographers is the free listing that puts your business in Google Maps and the
        local results when someone searches for a photographer in your area. To set one up, create the profile, verify
        it, mark it as a service-area business with the towns you serve, then fill in categories, services and photos and
        start collecting reviews.
      </p>
      <p>
        Most real estate and drone photographers travel to the client, so a few settings work differently for you than
        for a shop with a front door. This guide walks through each part in order, with every rule linked to
        Google&apos;s own help pages. It goes deeper on the profile itself than our broader guide to{" "}
        <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink>,
        which also covers your website and town pages.
      </p>
    </>
  ),
  sections: [
    {
      id: "setup-verification",
      title: "How do you create and verify a Google Business Profile?",
      tocLabel: "Setup and verification",
      body: () => (
        <>
          <p>
            Google&apos;s <Ext href={GBP_ADD}>add or claim your Business Profile</Ext> page starts at
            business.google.com/add. Search first, in case a profile for your business already exists, then follow the
            prompts. Google notes a new profile can take up to 30 days to show consistently in results.
          </p>
          <p>
            Then verify. Google&apos;s <Ext href={GBP_VERIFY}>verification page</Ext> lists phone or text, email, a
            video recording, a live video call, and a postcard with a code. Google decides which methods you&apos;re
            offered, and some businesses need more than one. For a live video call, Google says you&apos;ll show your
            location, business items and proof that you manage the business, so have your camera, drone and business
            documents ready.
          </p>
          <Callout tone="warning" title="Don't edit while you wait">
            <p>
              Google says not to change your business name, address or category while a postcard verification is pending,
              or you may have to start over. Get the details right before you request verification.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "service-area",
      title: "What service-area settings should a photographer use?",
      tocLabel: "Service-area settings",
      body: () => (
        <>
          <p>
            You go to the property, so you&apos;re a service-area business. Google&apos;s{" "}
            <Ext href={GBP_SERVICE_AREAS}>service area guidance</Ext> says to remove your address from the profile if you
            don&apos;t serve customers there. You can list up to 20 service areas by city, postal code or other area, and
            the overall area should stay within about two hours of driving from where you&apos;re based. Google
            doesn&apos;t let you set a radius.
          </p>
          <p>
            List the towns where you want work and will happily drive, not the whole state. On the Gulf Coast of Alabama,
            for example, the beach and condo towns are close together but each one is its own search, so each is worth
            its own entry.
          </p>
          <p>
            Use your real business name exactly as it appears on your website and invoices. Google&apos;s{" "}
            <Ext href={GBP_GUIDELINES}>guidelines for representing your business</Ext> don&apos;t allow keywords or
            locations that aren&apos;t part of your name, and stuffing them in can get a profile suspended.
          </p>
        </>
      ),
    },
    {
      id: "categories-services",
      title: "Which categories and services should a photographer choose?",
      tocLabel: "Categories and services",
      body: () => (
        <>
          <p>
            Google&apos;s <Ext href={GBP_CATEGORIES}>category guidance</Ext> says to pick the most specific primary
            category that describes your business and add only a few additional categories for real services. You
            can&apos;t invent your own. Search the category list as you type: Photographer is the usual starting point,
            and more specific options may fit your main line of work. Add a secondary category only if you really offer
            that service.
          </p>
          <p>
            Then add <Ext href={GBP_SERVICES}>services</Ext>. Google suggests service types based on your category and lets
            you add custom ones. Its help page says custom service names containing prices or phone numbers are
            rejected, so put pricing in the description, not the name.
          </p>
          <ComparisonTable
            caption="Example services for a real estate photography profile"
            columns={["Service", "What to say in the description"]}
            rows={[
              ["Real estate photography", "Interiors and exteriors, MLS-ready files, your turnaround"],
              ["Drone photography", <>Aerial photos and video, <BlogLink slug="how-to-get-part-107-license">Part 107 certified</BlogLink>, areas you fly</>],
              ["Real estate video", "Walkthrough films and vertical reels"],
              [<BlogLink key="tw" slug="twilight-real-estate-photography">Twilight photography</BlogLink>, "Dusk exteriors, how you schedule them"],
              [<>3D tours and <BlogLink slug="how-to-make-floor-plans-real-estate">floor plans</BlogLink></>, "Only if you offer them"],
            ]}
          />
          <p>
            Work out your <BlogLink slug="photography-packages">package prices</BlogLink> before you write descriptions. Our{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">
              real estate photography pricing calculator
            </SiteLink>{" "}
            helps you set them.
          </p>
        </>
      ),
    },
    {
      id: "photos-posts",
      title: "What photos and posts should go on your profile?",
      tocLabel: "Photos and posts",
      body: () => (
        <>
          <p>
            Your profile is a portfolio, so this is where photographers have an edge. Google&apos;s{" "}
            <Ext href={GBP_PHOTOS}>photo and video guidelines</Ext> accept JPG or PNG between 10 KB and 5 MB, recommend
            720 by 720 pixels, and allow videos up to 30 seconds. Photos appear only after the profile is verified.
          </p>
          <ul>
            <li>Your logo and a cover photo that shows your best kind of work.</li>
            <li>A few strong exteriors, interiors, aerials and twilights, refreshed as you shoot.</li>
            <li>Only images you have the right to publish, with no house numbers or personal items in view.</li>
          </ul>
          <p>
            <Ext href={GBP_POSTS}>Posts</Ext> come in three types: updates, offers and events. Updates can include a photo
            and a button linking to your <BlogLink slug="set-up-booking-system-real-estate-photography">booking page</BlogLink>. Google archives posts older than six months unless you set a date
            range, so an occasional update (a new service, a recent shoot, open dates) keeps the profile looking active.
          </p>
        </>
      ),
    },
    {
      id: "reviews",
      title: "How do photographers get and respond to Google reviews?",
      tocLabel: "Reviews",
      body: () => (
        <>
          <p>
            Ask right after delivery, while the client is looking at the photos. Google&apos;s{" "}
            <Ext href={GBP_REVIEW_LINK}>review link and QR code page</Ext> shows how to get yours: open your profile,
            choose Read reviews, then Get more reviews, and copy the link or save the QR code. Google says QR codes can
            only be generated in a computer browser.
          </p>
          <p>
            See <BlogLink slug="how-to-get-reviews-from-real-estate-agents">how to get reviews from real estate agents</BlogLink> for scripts.
          </p>
          <Steps
            items={[
              {
                title: "Ask personally, the day you deliver",
                body: "Send the link in your delivery email or text, with a one-line thank-you that mentions the shoot.",
              },
              {
                title: "Put the QR code on print",
                body: "Business cards, leave-behinds and flyers at open houses.",
              },
              {
                title: "Never offer anything for a review",
                body: (
                  <>
                    Google&apos;s <Ext href={GBP_REVIEW_TIPS}>review tips</Ext> say offering free or discounted services in
                    exchange for reviews is strictly prohibited. Don&apos;t ask friends who never hired you either.
                  </>
                ),
              },
              {
                title: "Reply to every review",
                body: "Short, specific and by name. Answer critical ones calmly and offer to sort it out by phone or email.",
              },
            ]}
          />
          <p>
            To <Ext href={GBP_REPLY}>reply to a review</Ext>, your profile must be verified. Google checks replies against
            its policies before they appear, and the reviewer gets a notification. Don&apos;t paste the same reply
            everywhere or stuff town names into replies.
          </p>
          <Figure caption="A review request you can adapt. Send it with the delivery.">
            <DocumentCard eyebrow="Review request" title="Quick favor?">
              <p>Hi [first name],</p>
              <p>
                Thanks again for [street]. If you&apos;re happy with the photos, a short Google review helps other agents
                find a small business like mine: [your review link].
              </p>
              <p>Thanks either way, and good luck with the listing.</p>
            </DocumentCard>
          </Figure>
          <p>
            For a full set of follow-up emails, including this one, see our{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "qa-booking",
      title: "What about Q&A and booking links?",
      tocLabel: "Q&A and booking links",
      body: () => (
        <>
          <p>
            <strong>Q&amp;A is being replaced.</strong> In December 2025, Search Engine Roundtable{" "}
            <Ext href={SER_QA}>reported</Ext> that a Google Product Specialist confirmed Google is essentially removing
            the Q&amp;A feature in Maps in favor of an AI-powered Ask button that answers from your profile and reviews.
            What you see may depend on your category and region. Either way, the fix is the same: put the answers to
            common questions (areas, turnaround, drone, pricing) in your description, services and website FAQ, where
            Google can read them.
          </p>
          <p>
            <strong>Link to where people book.</strong> Use your website address for the main link. Google&apos;s{" "}
            <Ext href={GBP_LINKS}>local business links page</Ext> also lets you add booking links from the Booking option
            on your profile. Point both at a page that shows your services and lets the client request a shoot, not a
            bare contact form.
          </p>
        </>
      ),
    },
    {
      id: "local-seo",
      title: "How does your profile fit into local SEO?",
      tocLabel: "Local SEO tie-in",
      body: (ctx) => (
        <>
          <p>
            Your profile wins the map results; your website wins the regular results, and Google reads both. Keep your
            business name and phone identical in both places, give each town you serve a useful page on your site, and
            link from the profile to your site. The{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO guide</BlogLink> covers the website side,
            and you can grow the review side faster by pairing the profile with outreach and social posts, as in{" "}
            <BlogLink slug="instagram-for-real-estate-photographers">Instagram for real estate photographers</BlogLink>.
          </p>
          <ProductCallout title="A setup guide, a review QR code, and profile management once you connect">
            <p>
              ShootPortal&apos;s SEO &amp; Visibility dashboard includes a step-by-step Google Business Profile setup guide
              that suggests categories, drafts a business description you can edit, suggests service areas and keeps a
              checklist. Save your review link and ShootPortal makes a QR code you can download as a PNG or SVG, plus a
              review request message you can copy. You still create and verify the profile on Google. Once it&apos;s
              verified, connect your Google account to edit the profile, reply to reviews, publish posts and photos, and
              see performance from inside ShootPortal.
            </p>
          </ProductCallout>
          <p>
            The same dashboard sits on top of your{" "}
            <SiteLink href="/real-estate-photography-website">real estate photography website</SiteLink>, with a page for
            each town you serve. See what&apos;s included on the{" "}
            <SiteLink href="/local-seo-for-photographers">local SEO for photographers</SiteLink> page.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Set up your Google profile and the website it links to"
            body={
              <>
                Follow the setup guide, print your review QR code, and publish a website with a Book a Shoot page and a
                page for every town you serve.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can a photographer have a Google Business Profile without a studio?",
      answerText:
        "Yes. Set it up as a service-area business. Google says to remove your address if you don't serve customers there, and you can list up to 20 service areas within about two hours' drive of where you're based.",
      answer: (
        <p>
          Yes. Set it up as a service-area business. Google says to remove your address if you don&apos;t serve customers
          there, and you can list up to 20 service areas within about two hours&apos; drive of where you&apos;re based.
        </p>
      ),
    },
    {
      question: "What is the best Google Business Profile category for a real estate photographer?",
      answerText:
        "Choose the most specific category that describes your main service. Photographer is the usual starting point; check the list for more specific options and add a few secondary categories only for services you really offer, such as video or aerial work.",
      answer: (
        <p>
          Choose the most specific category that describes your main service. Photographer is the usual starting point;
          check the list for more specific options and add a few secondary categories only for services you really
          offer, such as video or aerial work.
        </p>
      ),
    },
    {
      question: "How long does Google Business Profile verification take?",
      answerText:
        "It depends on the method. Google says reviews can take up to 5 business days, postcards can take up to 14 days to arrive, and a new profile can take up to 30 days to show consistently in results.",
      answer: (
        <p>
          It depends on the method. Google says reviews can take up to 5 business days, postcards can take up to 14 days
          to arrive, and a new profile can take up to 30 days to show consistently in results.
        </p>
      ),
    },
    {
      question: "Can I offer a discount for a Google review?",
      answerText:
        "No. Google's review guidance says offering free or discounted goods or services in exchange for reviews is strictly prohibited. Share your review link or QR code right after delivery instead.",
      answer: (
        <p>
          No. Google&apos;s review guidance says offering free or discounted goods or services in exchange for reviews is
          strictly prohibited. Share your review link or QR code right after delivery instead.
        </p>
      ),
    },
    {
      question: "Does ShootPortal manage my Google Business Profile?",
      answerText:
        "It can, once the profile exists and is verified on Google. Connect your Google account in ShootPortal's SEO & Visibility dashboard to edit your profile details, reply to reviews, publish posts and photos, and see performance. ShootPortal also gives you a setup guide, a place to save your review link, a downloadable QR code and a review request message. You still create and verify the profile on Google.",
      answer: (
        <p>
          It can, once the profile exists and is verified on Google. Connect your Google account in ShootPortal&apos;s
          SEO &amp; Visibility dashboard to edit your profile details, reply to reviews, publish posts and photos, and
          see performance. ShootPortal also gives you a setup guide, a place to save your review link, a downloadable QR
          code and a review request message. You still create and verify the profile on Google.
        </p>
      ),
    },
  ],
  related: [
    "local-seo-for-real-estate-photographers",
    "how-to-get-real-estate-photography-clients",
    "cold-email-templates-real-estate-agents",
  ],
  cta: {
    title: "Give your Google profile a website that books shoots",
    body: "A Google Business Profile setup guide and review QR code, a website with a page for each town you serve, and a Book a Shoot page with an instant estimate.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
