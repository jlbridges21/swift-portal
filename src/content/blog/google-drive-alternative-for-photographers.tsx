import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const DRIVE_SHARING = "https://support.google.com/drive/answer/2494822";
const GMAIL_LIMIT = "https://support.google.com/mail/answer/6584";

export const article: BlogArticle = {
  slug: "google-drive-alternative-for-photographers",
  title: "How do I stop emailing Google Drive links to real estate agents?",
  seoTitle: "Google Drive Alternative for Photographers: Branded Delivery",
  description:
    "Send one branded link with MLS-size and full-size downloads that unlock on payment; Gmail caps attachments at 25 MB. See the 5 steps to switch from Drive.",
  excerpt:
    "The best Google Drive alternative for photographers delivering to real estate agents is a branded delivery link: a gallery with MLS-size and full-size downloads, previews, and downloads that unlock when the agent pays. Here is what changes and how to switch in an afternoon.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "google drive alternative for photographers",
  secondaryKeywords: [
    "stop sending google drive links to clients",
    "google drive photo delivery",
    "professional way to deliver photos to real estate agents",
    "branded photo delivery link",
    "alternative to google drive for client galleries",
    "deliver real estate photos without google drive",
  ],
  readingMinutes: 4,
  cover: {
    variant: "delivery",
    tint: "rose",
    label: "Quick Answer",
    alt: "Illustration of a delivery package moving to a client on a rose background",
  },
  quickAnswer: {
    heading: "What should replace Google Drive links for agents?",
    points: [
      <>
        <strong>One branded delivery link per listing,</strong> with your logo, that opens on any device without a
        Google account.
      </>,
      <>
        <strong>MLS-size and full-size downloads</strong> side by side, so the agent never has to resize.
      </>,
      <>
        <strong>Previews before download,</strong> so the agent can check the set on a phone.
      </>,
      <>
        <strong>Pay-to-download,</strong> so the photos and the invoice arrive in the same link.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Stop emailing Google Drive links by sending one branded delivery link per listing instead: a gallery with your
        logo, MLS-size and full-size downloads, previews, and downloads that unlock when the agent pays. That is the
        practical <strong>Google Drive alternative for photographers</strong> who deliver to real estate agents.
      </p>
      <p>
        Drive is a storage tool, not a delivery tool. I started ShootPortal partly because Google Drive delivery looked
        unprofessional next to the quality of the photos, and agents notice that difference too.
      </p>
          <p>
            For one-off sends, compare these <BlogLink slug="wetransfer-alternatives-for-photographers">WeTransfer alternatives for photographers</BlogLink>.
          </p>
    </>
  ),
  sections: [
    {
      id: "why",
      title: "Why do Google Drive links look unprofessional to agents?",
      tocLabel: "Why Drive falls short",
      body: () => (
        <>
          <p>
            A Drive link works, but every delivery looks like Google, not your business, and the agent does the sorting.
          </p>
          <ComparisonTable
            caption="Google Drive link vs a branded delivery link"
            columns={["", "Google Drive link", "Branded delivery link"]}
            rows={[
              ["Look", "Google's interface and folder names", "Your logo and colors"],
              ["Sizes", "Whatever you uploaded", <><BlogLink slug="mls-photo-size-requirements">MLS-size</BlogLink> and full-size ready</>],
              ["Access", "Set by sharing settings; restricted files ask for access", "Opens from the link, no account"],
              ["Payment", "Separate invoice", <BlogLink key="gp" slug="get-paid-before-delivering-real-estate-photos">Downloads unlock when paid</BlogLink>],
              ["Video and tours", "Separate files or links", "On the same page"],
            ]}
          />
          <p>
            Access is a common snag. Google&apos;s help center says a{" "}
            <Ext href={DRIVE_SHARING}>&quot;Restricted&quot; link opens only for people who have been given access</Ext>,
            so an agent forwarding it to a co-listing agent or stager triggers access requests unless you switch it to
            &quot;Anyone with the link.&quot; Email isn&apos;t the fix either:{" "}
            <Ext href={GMAIL_LIMIT}>personal Gmail attachments are capped at 25 MB</Ext>, far smaller than a listing
            set. For a feature-by-feature look at the two big storage apps, see{" "}
            <BlogLink slug="google-drive-vs-dropbox-photo-delivery">Google Drive vs Dropbox for photographers</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "switch",
      title: "How do you switch from Google Drive to a delivery link?",
      tocLabel: "How to switch",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Pick a delivery tool that makes the MLS size for you",
                body: "Check for a branded gallery, MLS-size and full-size downloads, no client login, and optional pay-to-download.",
              },
              {
                title: "Brand it once",
                body: "Add your logo and colors so every link looks like your business.",
              },
              {
                title: "Deliver your next listing there, not in Drive",
                body: "Upload the full-size edits, add video and the tour link, and send the agent one link with the balance due.",
              },
              {
                title: "Turn on pay-to-download for new clients",
                body: "Agents preview the photos right away, and the downloads unlock when the invoice is paid.",
              },
              {
                title: "Keep Drive for backup only",
                body: "Drive is still useful as your archive. It just stops being what agents see.",
              },
            ]}
          />
          <p>
            Tell your regular agents once: &quot;From now on your photos come in one link with MLS and print sizes, and
            you can pay on the same page.&quot; Most will see it as an upgrade. For the full same-day routine, read{" "}
            <BlogLink slug="fastest-way-to-deliver-real-estate-photos">the fastest way to deliver real estate photos</BlogLink>
            . New to the term? See <SiteLink href="/glossary#pay-to-download">pay-to-download</SiteLink> in the glossary.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does delivery work in ShootPortal?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client portal with the finished listing photo gallery.">
            <AppScreen view="portal-gallery" />
          </Figure>
          <ProductCallout
            title="Send your next listing gallery as one branded link"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal (our product) delivers through your branded <BlogLink slug="how-to-create-photography-client-portal">client portal</BlogLink> with full-size (original),
              MLS-size (2048px) and ZIP downloads, optionally unlocked once the balance is paid. The agent never creates an account
              or password: the link in the project email opens their project already signed in. For a co-listing agent,
              send a view-only link or an email invite with an expiry date. Matterport, Kuula and CloudPano tours and
              video sit on the same page.
            </p>
          </ProductCallout>
          <p>
            See how <SiteLink href="/photo-video-delivery-software">photo and video delivery software</SiteLink> works
            in ShootPortal.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is Google Drive bad for delivering photos to clients?",
      answerText:
        "It works for storage and sharing, but every delivery looks like Google, the agent has to pick the right size, restricted links ask forwarded recipients to request access, and payment happens somewhere else. A branded delivery link solves those problems.",
      answer: (
        <p>
          It works for storage and sharing, but every delivery looks like Google, the agent has to pick the right size,
          restricted links ask forwarded recipients to request access, and payment happens somewhere else. A branded
          delivery link solves those problems.
        </p>
      ),
    },
    {
      question: "Do agents need an account to download from a delivery link?",
      answerText:
        "Not with most delivery tools built for photographers. In ShootPortal, the link in each project email opens the agent's project already signed in, with no account or password.",
      answer: (
        <p>
          Not with most delivery tools built for photographers. In ShootPortal, the link in each project email opens
          the agent&apos;s project already signed in, with no account or password.
        </p>
      ),
    },
    {
      question: "What size should I deliver for the MLS?",
      answerText:
        "It depends on the MLS, so check your local rules. Many photographers deliver a 2048-pixel-wide set alongside the full-size files; ShootPortal offers a 2048px MLS-size download next to the original.",
      answer: (
        <p>
          It depends on the MLS, so check your local rules. Many photographers deliver a 2048-pixel-wide set alongside
          the full-size files; ShootPortal offers a 2048px MLS-size download next to the original.
        </p>
      ),
    },
    {
      question: "Should I still keep my photos in Google Drive?",
      answerText:
        "Yes, as a backup if you like. Drive is a fine archive. The change is that agents get a branded delivery link instead of a Drive folder.",
      answer: (
        <p>
          Yes, as a backup if you like. Drive is a fine archive. The change is that agents get a branded delivery link
          instead of a Drive folder.
        </p>
      ),
    },
  ],
  related: [
    "google-drive-vs-dropbox-photo-delivery",
    "fastest-way-to-deliver-real-estate-photos",
    "get-paid-before-delivering-real-estate-photos",
  ],
  cta: {
    title: "Replace the Drive folder with a link that looks like your business",
    body: "Upload once, and the agent gets a branded page with MLS-size and full-size downloads that unlock when they pay. No client accounts, and 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
