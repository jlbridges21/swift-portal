import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, KeyTakeaways, No, SiteLink, Steps, Yes } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { TwoSidedScreens } from "@/components/blog/app-screen";

const DROPBOX_BRANDING = "https://help.dropbox.com/share/branded-sharing";
const PIXIESET_DOMAIN = "https://website-help.pixieset.com/en/articles/4064131-setting-up-custom-domain-for-your-client-gallery";
const GOOGLE_SENDER = "https://support.google.com/a/answer/81126";

export const article: BlogArticle = {
  slug: "white-label-photo-delivery",
  title: "White label photo delivery: deliver under your brand, not Dropbox's",
  seoTitle: "White Label Photo Delivery: Your Domain, Logo and Email",
  description:
    "Dropbox brands shared links only on paid plans, and the link is still Dropbox's. See the 5 parts of white label photo delivery and how to set each one up.",
  excerpt:
    "White label photo delivery means the client sees only your business: your domain, your logo, emails from your address and no other company's badge. Here is what that takes, how Dropbox, Google Drive and gallery tools compare, and how to set it up step by step.",
  category: "media-delivery",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-19",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "white label photo delivery",
  secondaryKeywords: [
    "white-label photo delivery",
    "branded client gallery",
    "branded photo delivery portal",
    "deliver photos under your own domain",
    "white label client portal for photographers",
    "custom domain photo gallery",
    "branded storefront in a client photo delivery portal",
  ],
  readingMinutes: 8,
  cover: {
    variant: "delivery",
    tint: "indigo",
    label: "Guide",
    alt: "Illustration of a delivery package moving from photographer to client on an indigo background",
  },
  quickAnswer: {
    heading: "What makes photo delivery white label?",
    points: [
      <>
        <strong>Your domain</strong> in the link, such as portal.yourstudio.com, not a file-sharing address.
      </>,
      <>
        <strong>Your logo and colors</strong> on the delivery page, the pay page and the emails.
      </>,
      <>
        <strong>Emails sent from your domain,</strong> authenticated with SPF and DKIM so they reach the inbox.
      </>,
      <>
        <strong>No vendor badge or sign-up prompts</strong> around your photos.
      </>,
      <>
        <strong>One place</strong> for the gallery, downloads and payment, so the client never leaves your brand.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        White label photo delivery means your client receives, views, pays for and downloads their photos on a page that
        carries only your business: your domain, your logo, emails from your address and no other company&apos;s
        branding. A shared Dropbox or Google Drive folder is the opposite, because the client sees the storage
        company&apos;s page and name around your work.
      </p>
      <p>
        I started building ShootPortal partly because delivering listing photos from Google Drive looked unprofessional
        next to the work itself. This guide covers the five parts of a branded delivery, how the common options compare,
        and how to set it up.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-it-matters",
      title: "Why does white label delivery matter to real estate clients?",
      tocLabel: "Why it matters",
      body: () => (
        <>
          <p>
            The delivery is the part of the job your client touches most. An agent opens it on a phone between
            showings, forwards it to a stager, comes back a month later for the twilight shot. Every one of those visits
            either reinforces your name or someone else&apos;s.
          </p>
          <ul>
            <li>
              <strong>It looks like a business, not a favor.</strong> A link on your own domain with your logo reads as a
              service the agent paid for.
            </li>
            <li>
              <strong>It keeps the client on your page.</strong> A storage app&apos;s page invites the client to sign in or
              sign up for that app. Your page invites them to book the next shoot.
            </li>
            <li>
              <strong>It makes add-ons possible.</strong> Payment, extra services and property websites can only sit next
              to the photos if you control the page.
            </li>
            <li>
              <strong>It carries your brand when forwarded.</strong> Agents pass links to sellers, stagers and brokers.
              Each forward is a small ad for you.
            </li>
          </ul>
          <p>
            Our comparison of <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photo delivery</BlogLink>{" "}
            covers the storage side; this guide is about the brand side.
          </p>
        </>
      ),
    },
    {
      id: "options-compared",
      title: "How do Dropbox, Google Drive and gallery tools compare on branding?",
      tocLabel: "Options compared",
      body: () => (
        <>
          <p>
            <strong>Dropbox</strong> offers branded sharing: according to{" "}
            <Ext href={DROPBOX_BRANDING}>Dropbox&apos;s help center</Ext>, customers on Dropbox Professional or Essentials,
            and admins on its team plans, can add a brand name, logo, background, website and social links to shared
            previews, emails and file requests. Logos and backgrounds show only for documents, presentations and image
            files. The page is still a Dropbox page on a Dropbox link, and there is no payment step.
          </p>
          <p>
            <strong>Google Drive</strong> shows your files in Google&apos;s own viewer, under your Google account name.
            It is fine for internal hand-offs, and our{" "}
            <BlogLink slug="google-drive-alternative-for-photographers">Google Drive alternatives for photographers</BlogLink>{" "}
            guide lists what to use instead for clients.
          </p>
          <p>
            <strong>Client gallery platforms</strong> go further. Pixieset, for example, lets users on its upgraded Client
            Gallery or Suite plans{" "}
            <Ext href={PIXIESET_DOMAIN}>connect a custom domain to their client galleries</Ext> and remove its branding.
            Check each platform&apos;s current plan page, since custom domains and badge removal are often paid upgrades.
          </p>
          <ComparisonTable
            caption="Branding options for client photo delivery"
            columns={["", "Dropbox", "Google Drive", "Gallery platforms", "ShootPortal"]}
            highlightColumn={4}
            rows={[
              ["Your logo on the page", <Yes key="a">Paid plans</Yes>, <No key="b" />, <Yes key="c">Often paid plans</Yes>, <Yes key="d" />],
              ["Your own domain in the link", <No key="e" />, <No key="f" />, <Yes key="g">Often paid plans</Yes>, <Yes key="h">Portal, website and property sites</Yes>],
              ["Emails from your domain", <No key="i" />, <No key="j" />, "Varies", <Yes key="k">After DNS verification</Yes>],
              ["Pay before download", <No key="l" />, <No key="m" />, "Varies", <Yes key="n">Unlock on Delivered</Yes>],
              ["Booking and invoices in the same place", <No key="o" />, <No key="p" />, "Varies", <Yes key="q" />],
            ]}
            note={
              <>
                Dropbox details from its branded sharing help page and Pixieset details from its help center, both checked
                December 16, 2026. &quot;Varies&quot; means it depends on the platform and plan.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "five-parts",
      title: "What are the five parts of a white label delivery?",
      tocLabel: "The five parts",
      body: () => (
        <>
          <h3>1. A domain you own</h3>
          <p>
            Buy a domain from any registrar and point a subdomain such as portal.yourstudio.com at your delivery platform.
            If you ever switch platforms, the address your clients bookmarked stays yours.
          </p>
          <h3>2. Logo, colors and name</h3>
          <p>
            Use the same logo and two brand colors on your website, delivery page, invoices and emails. A favicon matters
            more than it seems: it is what an agent sees in a row of browser tabs.
          </p>
          <h3>3. Email from your domain</h3>
          <p>
            Delivery emails should come from your domain, not a generic noreply address at the vendor. To reach the inbox,
            the domain needs authentication: Google&apos;s{" "}
            <Ext href={GOOGLE_SENDER}>email sender guidelines</Ext> require SPF or DKIM for all senders to Gmail accounts,
            and DMARC as well for anyone sending more than 5,000 messages a day.
          </p>
          <h3>4. No badges or sign-up prompts</h3>
          <p>
            Check the footer and every page the client can reach. &quot;Powered by&quot; credits, vendor logos and
            &quot;create a free account&quot; banners all pull the client toward someone else&apos;s brand.
          </p>
          <h3>5. Payment and downloads on the same page</h3>
          <p>
            If the client pays in one app and downloads in another, the hand-off breaks your brand at the moment that
            matters. Ideally the gallery stays viewable, and full-size downloads open once the invoice is paid. Our guide
            on <BlogLink slug="get-paid-before-delivering-real-estate-photos">getting paid before delivering real estate photos</BlogLink>{" "}
            explains how to set that rule without annoying agents, and the{" "}
            <SiteLink href="/glossary#pay-to-download">pay-to-download</SiteLink> glossary entry defines the term.
          </p>
        </>
      ),
    },
    {
      id: "set-up-in-shootportal",
      title: "How do you set up white label photo delivery in ShootPortal?",
      tocLabel: "Set up in ShootPortal",
      body: (ctx) => (
        <>
          <p>
            In ShootPortal, branding isn&apos;t a higher tier: the one plan includes your logo, colors and custom domains.
            Here is the setup, in order.
          </p>
          <Steps
            items={[
              {
                title: "Add your logo, colors and portal name",
                body: (
                  <>
                    In Branding settings, upload your logo and favicon, set your primary and accent colors, and choose a
                    light, dark or brand-colored look. These carry to the client portal, your website, property websites,
                    invoices and emails.
                  </>
                ),
              },
              {
                title: "Connect your own domain",
                body: (
                  <>
                    Your portal starts at yourname.shootportal.app. Connect a domain you own (ShootPortal doesn&apos;t sell
                    domains), add the DNS records it shows you, and check the status. Your portal, your business website and
                    your property websites each take their own domain.
                  </>
                ),
              },
              {
                title: "Send email from your domain",
                body: (
                  <>
                    By default, client emails go out under your business name from a ShootPortal noreply address, with
                    replies going to you. Verify your own domain in the email settings by adding the SPF and DKIM records,
                    and emails come from your address instead.
                  </>
                ),
              },
              {
                title: "Turn off the website credit",
                body: (
                  <>
                    Your business website shows a small &quot;Powered by ShootPortal&quot; footer credit by default. Switch
                    it off in the website&apos;s Appearance settings.
                  </>
                ),
              },
              {
                title: "Deliver from the project",
                body: (
                  <>
                    Upload the edited photos to the project. The client opens the link in their email already signed in,
                    sees the gallery, and downloads full-size or MLS-size (2048px) files, singly or as a ZIP. Turn on
                    &quot;Unlock downloads after delivery&quot; and full-size downloads wait until the project is Delivered,
                    which can happen automatically when they pay the full balance online.
                  </>
                ),
              },
            ]}
          />
          <Figure caption="Real ShootPortal screens from the Coastal Light Media demo account: Branding and Colors settings (left) and the client's finished project with Download All on a phone (right).">
            <TwoSidedScreens business="branding" client="phone-portal-finished" />
          </Figure>
          <ProductCallout
            title="Deliver listing photos on your own domain, with your logo, and unlock downloads when they pay"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Clients open a portal with your name and colors on your domain, approve and pay, then download full-size,
              MLS-size or ZIP files. The portal also installs to their phone&apos;s Home Screen under your business name
              and icon.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> for the full
            delivery feature list.
          </p>
        </>
      ),
    },
    {
      id: "beyond-the-gallery",
      title: "Do property websites and videos need to be white label too?",
      tocLabel: "Websites and video",
      body: () => (
        <>
          <p>
            Yes, because they travel further than the gallery. A property website ends up on the agent&apos;s social
            posts, in emails to buyers and sometimes on the MLS; a listing video gets embedded and shared. If either one
            carries a vendor&apos;s name or address, that vendor gets the exposure, not you.
          </p>
          <p>
            In ShootPortal, property websites are built from the delivered photos, video and tours, and they can live on a
            separate listing domain you own, so each listing gets an address like yourlistings.com/27-harbor-light-lane.
            One switch hides the agent&apos;s branding for an unbranded MLS version. Videos play inside the same branded
            portal, where clients leave timestamped comments for revisions. Our guide to{" "}
            <BlogLink slug="how-to-sell-property-websites-to-agents">selling property websites to agents</BlogLink>{" "}
            covers pricing them as an add-on.
          </p>
          <p>
            Keep the order sensible: connect the portal domain first, because that is where every delivery email points,
            then the website and listing domains. Each takes a few DNS records at your registrar and can be done in an
            afternoon.
          </p>
        </>
      ),
    },
    {
      id: "limits",
      title: "What white label delivery in ShootPortal doesn't do",
      tocLabel: "Limits",
      body: () => (
        <>
          <p>So you can decide with the full picture:</p>
          <KeyTakeaways
            title="Know before you switch"
            items={[
              <>The secure card form says &quot;Secure payment powered by Stripe&quot;, because Stripe processes the payment.</>,
              <>There are no watermarked previews and no password-protected galleries; previews are full previews.</>,
              <>Files over 400 MB, usually long videos, are left out of ZIP downloads and downloaded on their own.</>,
              <>HEIC photos can&apos;t be uploaded; convert them to JPEG first.</>,
              <>It is your own brand, not a reseller program: there are no sub-accounts to sell under your name.</>,
            ]}
          />
          <p>
            If you want watermarks on previews instead of locked downloads, our guide to{" "}
            <BlogLink slug="how-to-watermark-photos-for-clients">watermarking photos for clients</BlogLink> covers the
            options.
          </p>
          <Callout tone="tip" title="Check it as your client would">
            <p>
              Send a delivery to a personal email address and open it on your phone. Read the sender name, the link, the
              page title and the footer. Anything that isn&apos;t your brand is the next thing to fix.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What does white label mean for photo delivery?",
      answerText:
        "It means the client sees only your business during delivery: your domain in the link, your logo and colors, emails from your address, and no other company's badge or sign-up prompts.",
      answer: (
        <p>
          It means the client sees only your business during delivery: your domain in the link, your logo and colors,
          emails from your address, and no other company&apos;s badge or sign-up prompts.
        </p>
      ),
    },
    {
      question: "Can I add my logo to Dropbox shared links?",
      answerText:
        "Yes, on some plans. Dropbox's help center says branded sharing is available on Dropbox Professional and Essentials and to admins on its team plans. The link and page are still Dropbox's, and there is no payment step.",
      answer: (
        <p>
          Yes, on some plans. Dropbox&apos;s help center says branded sharing is available on Dropbox Professional and
          Essentials and to admins on its team plans. The link and page are still Dropbox&apos;s, and there is no payment
          step.
        </p>
      ),
    },
    {
      question: "Do I need my own domain for white label delivery?",
      answerText:
        "For a fully white label delivery, yes. Without one, ShootPortal clients see your name and logo on a yourname.shootportal.app address. Connecting a domain you own puts the whole portal on your address.",
      answer: (
        <p>
          For a fully white label delivery, yes. Without one, ShootPortal clients see your name and logo on a
          yourname.shootportal.app address. Connecting a domain you own puts the whole portal on your address.
        </p>
      ),
    },
    {
      question: "Do clients need an account to download?",
      answerText:
        "No. In ShootPortal, the link in each project email opens the client's project already signed in, in your branded portal. Clients can set a password later if they want one.",
      answer: (
        <p>
          No. In ShootPortal, the link in each project email opens the client&apos;s project already signed in, in your
          branded portal. Clients can set a password later if they want one. Our guide to{" "}
          <BlogLink slug="how-to-create-photography-client-portal">creating a photography client portal</BlogLink> covers
          the rest of the setup.
        </p>
      ),
    },
    {
      question: "Is white label delivery an extra cost in ShootPortal?",
      answerText:
        "No. Your logo, colors, custom domains and email from your own domain are part of the one plan. You pay your domain registrar for the domain itself.",
      answer: (
        <p>
          No. Your logo, colors, custom domains and email from your own domain are part of the one plan. You pay your
          domain registrar for the domain itself.
        </p>
      ),
    },
  ],
  related: ["google-drive-vs-dropbox-photo-delivery", "how-to-deliver-real-estate-photos", "best-real-estate-photography-delivery-software"],
  cta: {
    title: "Deliver your next listing on your own domain",
    body: "Your logo and colors on the portal, emails from your address, full-size and MLS-size downloads that unlock when the client pays.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
