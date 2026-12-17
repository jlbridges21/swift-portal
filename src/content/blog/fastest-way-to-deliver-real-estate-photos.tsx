import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const GMAIL_LIMIT = "https://support.google.com/mail/answer/6584";
const CANOPY_MLS = "https://support.canopymls.com/kb/article/125-matrix-images-a-guide";
const FLEXMLS = "https://help.flexmls.com/en/add-or-change-listing-photos.html";

export const article: BlogArticle = {
  slug: "fastest-way-to-deliver-real-estate-photos",
  title: "What's the Fastest Way to Deliver Real Estate Photos to Agents?",
  seoTitle: "Fastest Way to Deliver Real Estate Photos to Agents",
  description:
    "Send one branded link with MLS-size and full-size downloads, the same day. Gmail caps attachments at 25 MB, so skip email. See the 5-step workflow inside.",
  excerpt:
    "The fastest way to get listing photos to an agent is one branded link with both MLS-size and full-size downloads, sent the evening of the shoot. Here is the five-step workflow that gets you there, and why email and shared folders slow everyone down.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "fastest way to deliver real estate photos",
  secondaryKeywords: [
    "best way to deliver real estate photos to agents",
    "deliver real estate photos quickly",
    "same day real estate photo delivery",
    "how to send listing photos to agents",
    "fastest photo delivery platform for real estate photographers",
    "MLS size photo delivery",
  ],
  readingMinutes: 4,
  cover: {
    variant: "delivery",
    tint: "emerald",
    label: "Quick Answer",
    alt: "Illustration of a delivery package moving to a client on an emerald background",
  },
  quickAnswer: {
    heading: "What's the fastest way to deliver real estate photos?",
    points: [
      <>
        <strong>One branded link per listing</strong> that opens a gallery the agent can download from on any device,
        with no login.
      </>,
      <>
        <strong>Two sizes ready:</strong> an MLS-size set for the listing and full-size files for print and social.
      </>,
      <>
        <strong>Downloads that unlock on payment,</strong> so getting paid doesn&apos;t add a second round of emails.
      </>,
      <>
        <strong>Sent the same evening</strong> with a fixed cull, edit, export, upload and notify routine.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>fastest way to deliver real estate photos</strong> to agents is one branded link that holds the
        whole listing, with MLS-size and full-size downloads ready, sent the same evening as the shoot. Ideally the
        downloads unlock when the agent pays, so delivery and payment happen in one step.
      </p>
      <p>
        Speed is mostly about removing back-and-forth: no attachments that bounce, no folders the agent has to
        request access to, and no separate invoice chase. I started ShootPortal partly because Google Drive delivery
        looked unprofessional next to the quality of the photos. Here is the workflow, then the tools.
      </p>
    </>
  ),
  sections: [
    {
      id: "workflow",
      title: "What does a fast real estate photo delivery workflow look like?",
      tocLabel: "The 5-step workflow",
      body: () => (
        <>
          <p>Run the same five steps after every shoot so the routine never needs thinking about:</p>
          <Steps
            items={[
              {
                title: "Cull on import",
                body: "Pick one frame or bracket set per composition and delete the rest before you edit anything. Most delivery delays start with editing shots that were never going to be sent.",
              },
              {
                title: "Edit in a batch",
                body: (
                  <>
                    Correct one room, then copy the adjustments to every similar frame. Fix verticals, white balance and{" "}
                    <BlogLink slug="window-pull-photoshop">window pulls</BlogLink> once per set, not once per photo.
                  </>
                ),
              },
              {
                title: "Export two sizes",
                body: "A full-size set for print and social, and an MLS-size set. Use an export preset so this is one click, or use a delivery tool that makes the MLS size for you.",
              },
              {
                title: "Upload to one link",
                body: "Photos, video, aerials and the tour link go on the same listing page, organized by type. One address, one link.",
              },
              {
                title: "Notify with the link",
                body: "Send a short email or text with the link and the balance due. If downloads unlock on payment, the agent can pay and download in the same visit.",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "why-not-email",
      title: "Why are email and shared folders slower?",
      tocLabel: "Email and folders",
      body: () => (
        <>
          <p>
            A listing set doesn&apos;t fit in an email. Google&apos;s help center says{" "}
            <Ext href={GMAIL_LIMIT}>Gmail attachments are limited to 25 MB</Ext>, and larger files are swapped for a
            Google Drive link. That leaves the agent with a folder to open, files to rename, and no idea which set is
            the one sized for the MLS.
          </p>
          <p>
            Sizes matter because each MLS sets its own rules; see <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink> for eight MLSs&apos; limits. Canopy MLS{" "}
            <Ext href={CANOPY_MLS}>recommends 2048 x 1536 pixels</Ext> as a minimum and accepts files up to 6 MB, while
            Flexmls <Ext href={FLEXMLS}>lists a 15 MB or 3000 x 2000 pixel maximum</Ext>. Delivering a ready-made{" "}
            <SiteLink href="/glossary#mls-compliant">MLS-compliant</SiteLink> set saves the agent from resizing photos
            themselves, which is where many upload errors come from. Check your local MLS&apos;s current photo rules.
          </p>
          <p>
            For the full process, including naming and revisions, see{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">how to deliver real estate photos to clients</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "tools",
      title: "Which tools make delivery fastest?",
      tocLabel: "Tools",
      body: (ctx) => (
        <>
          <p>
            Look for a delivery tool that creates the MLS size for you, needs no client login, unlocks downloads after
            payment and keeps video and tours on the same page. Our comparison of{" "}
            <BlogLink slug="best-real-estate-photography-delivery-software">real estate photo delivery software</BlogLink>{" "}
            covers the main options and their prices.
          </p>
          <p>
            If you also want booking in the same place, see <BlogLink slug="one-app-for-booking-and-photo-delivery">one app for booking and photo delivery</BlogLink>.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: the client portal shows the listing media is ready, with a Pay Now button.">
            <AppScreen view="portal-pay" />
          </Figure>
          <ProductCallout title="Send your next listing gallery with a pay-to-download link" href="/signup" linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}>
            <p>
              ShootPortal delivers through a branded client portal with full-size, MLS-size (2048px) and ZIP downloads,
              optionally unlocked once the balance is paid. The client gets a &quot;deliverables are ready&quot; email whose button
              signs them in with no account or password, and Matterport, Kuula or CloudPano tours sit on the same
              page.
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
      question: "How fast should real estate photos be delivered?",
      answerText:
        "There's no industry rule, so agree a turnaround with each agent and put it on your price list. With a fixed cull, edit, export routine, same evening or next morning is realistic for a standard photo shoot.",
      answer: (
        <p>
          There&apos;s no industry rule, so agree a turnaround with each agent and put it on your price list. With a
          fixed <BlogLink slug="real-estate-photography-automation">cull, edit, export routine</BlogLink>, same evening or next morning is realistic for a standard photo shoot.
        </p>
      ),
    },
    {
      question: "What size should real estate photos be for the MLS?",
      answerText:
        "It varies by MLS. Canopy MLS recommends at least 2048 x 1536 pixels with a 6 MB file limit, and Flexmls allows up to 15 MB or 3000 x 2000 pixels. A 2048-pixel-wide set fits many systems, but check your local MLS's rules.",
      answer: (
        <p>
          It varies by MLS. Canopy MLS recommends at least 2048 x 1536 pixels with a 6 MB file limit, and Flexmls allows
          up to 15 MB or 3000 x 2000 pixels. A 2048-pixel-wide set fits many systems, but check your local MLS&apos;s
          rules.
        </p>
      ),
    },
    {
      question: "Should I deliver before the agent pays?",
      answerText:
        "You can let them view the gallery right away and unlock downloads when they pay. That keeps delivery fast without sending full-size files before the invoice is settled.",
      answer: (
        <p>
          You can let them view the gallery right away and <BlogLink slug="get-paid-before-delivering-real-estate-photos">unlock downloads when they pay</BlogLink>. That keeps delivery fast
          without sending full-size files before the invoice is settled.
        </p>
      ),
    },
    {
      question: "Is Dropbox or Google Drive fine for delivering listing photos?",
      answerText:
        "They work, but the agent sees a generic folder, has to pick the right size themselves and pays you separately. A branded delivery page with MLS-size downloads and payment on the same page is faster for both of you.",
      answer: (
        <p>
          They work, but the agent sees a generic folder, has to pick the right size themselves and pays you separately.
          A branded delivery page with MLS-size downloads and payment on the same page is faster for both of you.
         See this <BlogLink slug="google-drive-alternative-for-photographers">Google Drive alternative for photographers</BlogLink>.</p>
      ),
    },
  ],
  related: [
    "how-to-deliver-real-estate-photos",
    "best-real-estate-photography-delivery-software",
    "get-paid-before-delivering-real-estate-photos",
  ],
  cta: {
    title: "Deliver the listing and get paid from one link",
    body: "Upload once, and the agent gets a branded page with MLS-size and full-size downloads that unlock when they pay. No client accounts, and 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
