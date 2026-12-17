import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const FOTELLO_PRICING = "https://www.fotello.co/pricing";
const FOTELLO_HOME = "https://www.fotello.co/";
const AUTOENHANCE_HOME = "https://www.autoenhance.ai/";
const AUTOENHANCE_PRICING = "https://www.autoenhance.ai/pricing";
const AUTOENHANCE_CREDITS = "https://help.autoenhance.ai/en/articles/9388801-how-do-credits-work";
const AUTOHDR_PRICING = "https://www.autohdr.com/pricing";
const AUTOHDR_HOME = "https://www.autohdr.com/";
const AUTOHDR_SETTINGS = "https://knowledge.autohdr.com/sops/recommended-photography-settings";
const IMAGEN_RE = "https://imagen-ai.com/real-estate/";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";

export const article: BlogArticle = {
  slug: "ai-real-estate-photo-editing",
  title: "AI real estate photo editing: Autoenhance, Fotello, AutoHDR and Imagen compared",
  seoTitle: "AI Real Estate Photo Editing: 4 Services Compared",
  description:
    "AI real estate photo editing costs $0.29 to $0.53 a photo on four services we priced. Compare Autoenhance, Fotello, AutoHDR and Imagen by cost per listing.",
  excerpt:
    "A side-by-side look at AI real estate photo editing from Autoenhance, Fotello, AutoHDR and Imagen: what each does, how each bills, what a 25-photo listing costs, how to shoot brackets for AI, and how to test a service on your hardest rooms before you switch.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-23",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "ai real estate photo editing",
  secondaryKeywords: [
    "ai photo editing for real estate",
    "autoenhance vs fotello",
    "autohdr review",
    "imagen real estate",
    "ai hdr editing",
    "real estate photo editing ai",
    "fotello pricing",
    "autohdr pricing",
  ],
  readingMinutes: 8,
  cover: {
    variant: "versus",
    tint: "teal",
    label: "4 Services Compared",
    alt: "Illustration of two panels side by side comparing AI photo editing services on a teal background",
  },
  quickAnswer: {
    heading: "Quick answer",
    points: [
      <>
        <strong>AI real estate photo editing</strong> merges your brackets, pulls windows, straightens verticals and
        fixes color for $0.29 to $0.53 a photo on the services we priced.
      </>,
      <>
        <strong>Lowest listed per-photo price:</strong> Autoenhance ($0.29 advertised) and Imagen ($0.32 pay as you go).
      </>,
      <>
        <strong>Most extras:</strong> Fotello bundles staging, twilight, AI video and a free delivery platform; AutoHDR
        adds grass, twilight and decluttering.
      </>,
      <>
        <strong>Before you switch:</strong> run your three hardest rooms through each free trial. Mixed light, dark wood
        and big windows are where they differ.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>AI real estate photo editing</strong> takes your bracketed exposures and returns finished listing photos
        with balanced windows, straight verticals and clean color, for well under a dollar a photo. On the four services we priced, the listed cost runs from $0.29 to $0.53 a photo.
      </p>
      <p>
        This comparison covers Autoenhance, Fotello, AutoHDR and Imagen: what each does, how it bills, and what a typical
        25-photo listing costs. Every price comes from the vendor&apos;s own page, checked December 16, 2026. We did not
        run a blind quality test, so instead of declaring a winner on looks, the last section shows you how to test them
        on your own hardest rooms, which is the test that matters.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-ai-editing-does",
      title: "What does AI real estate photo editing actually do?",
      tocLabel: "What AI editing does",
      body: () => (
        <>
          <p>
            The four services overlap heavily on the core edit. Each one, according to its own site, handles:
          </p>
          <ul>
            <li>
              <strong>HDR merge:</strong> blending your bracketed exposures into one photo (see{" "}
              <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink> for how to shoot them).
            </li>
            <li>
              <strong><SiteLink href="/glossary#window-pull">Window pulls</SiteLink>:</strong> recovering the view through
              bright windows.
            </li>
            <li>
              <strong>Perspective correction:</strong> straightening converging verticals.
            </li>
            <li>
              <strong><BlogLink slug="sky-replacement-real-estate">Sky replacement</BlogLink></strong> on exteriors, and white balance and color correction inside.
            </li>
          </ul>
          <p>
            Beyond that, they split. Some remove cameras from mirrors, some declutter, some add <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink> and
            twilight. None of them can fix a bad composition, a crooked tripod height or a room the seller didn&apos;t
            tidy.
          </p>
        </>
      ),
    },
    {
      id: "comparison-table",
      title: "How do Autoenhance, Fotello, AutoHDR and Imagen compare?",
      tocLabel: "Comparison table",
      body: () => (
        <>
          <ComparisonTable
            caption="AI real estate photo editing services compared (official pages, checked December 16, 2026)"
            columns={["Service", "Listed price", "How it bills", "Free trial", "Extras listed"]}
            rows={[
              ["Autoenhance", "$0.29 a photo (home page)", "1 credit per downloaded image; previews free", "Watermarked trial, no account needed", "Camera removal, auto privacy, 360 enhancement"],
              ["Fotello", "$0.50 a photo pay as you go; Essential $16 a listing", "Per photo or per listing", "Free tier: up to 30 photos a listing, Fotello branding", "Staging, twilight, AI video, delivery platform"],
              ["AutoHDR", "Standard $265/mo for 500 credits ($0.53 each)", "Credits; extras $0.80 each on Free", "Free plan, 10 credits a month", "Grass, twilight, decluttering, staging"],
              ["Imagen", "$0.32 a photo pay as you go", "Per photo", "100 free edits at sign-up", "Object removal, staging, digital twilight"],
            ]}
            note={
              <>
                Sources: <Ext href={AUTOENHANCE_HOME}>Autoenhance</Ext> and its{" "}
                <Ext href={AUTOENHANCE_CREDITS}>credits help article</Ext>, <Ext href={FOTELLO_PRICING}>Fotello pricing</Ext>,{" "}
                <Ext href={AUTOHDR_PRICING}>AutoHDR pricing</Ext> and <Ext href={IMAGEN_RE}>Imagen for Real Estate</Ext>.
                Autoenhance&apos;s <Ext href={AUTOENHANCE_PRICING}>pricing page</Ext> did not show plan amounts when we
                checked, so the $0.29 figure is the one advertised on its home page.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "each-service",
      title: "Which AI editing service fits which photographer?",
      tocLabel: "Each service",
      body: () => (
        <>
          <h3>Autoenhance</h3>
          <p>
            Autoenhance focuses on the edit itself: HDR merging, <BlogLink slug="window-pull-photoshop">window pulls</BlogLink>, sky replacement, perspective and color
            correction, and removing cameras from mirrors (<Ext href={AUTOENHANCE_HOME}>Autoenhance</Ext>). You can
            preview free and pay one credit per image you download, no matter how many brackets you upload (
            <Ext href={AUTOENHANCE_CREDITS}>Autoenhance help</Ext>). It fits a photographer who already has a delivery
            system and only wants faster edits.
          </p>
          <h3>Fotello</h3>
          <p>
            Fotello is the broadest: AI editing, staging and twilight at $1 a creation, AI video at $28 for 3 videos up
            to 60 seconds, plus a free platform for ordering, delivery and payments (
            <Ext href={FOTELLO_PRICING}>Fotello pricing</Ext>). Its free tier edits up to 30 photos a listing with Fotello
            branding; Essential is $16 a listing and Ultimate $18, billed monthly based on 75 listings. It says edits
            &quot;never alter the property itself&quot; and that staged photos ship with the original (
            <Ext href={FOTELLO_HOME}>Fotello</Ext>). We compare its platform with ours on the{" "}
            <SiteLink href="/compare/fotello">ShootPortal vs Fotello</SiteLink> page.
          </p>
          <h3>AutoHDR</h3>
          <p>
            AutoHDR bills in credits: a free plan with 10 a month, Standard at $265 a month for 500, and Enterprise at
            $960 for 2,000 (<Ext href={AUTOHDR_PRICING}>AutoHDR pricing</Ext>). Beyond HDR it lists sky styles, real
            twilights, grass greening, virtual staging, decluttering, TV screen replacement and fireplace fire (
            <Ext href={AUTOHDR_HOME}>AutoHDR</Ext>). It suits higher-volume shooters who sell exterior upgrades.
          </p>
          <h3>Imagen</h3>
          <p>
            Imagen for Real Estate is a separate web product from Imagen&apos;s desktop editor. It lists HDR
            merge, window pull, perspective correction, sky replacement, object removal, staging in six styles and
            <BlogLink slug="twilight-real-estate-photography">digital twilight</BlogLink> at $0.32 a photo pay as you go, with 100 free edits at sign-up (
            <Ext href={IMAGEN_RE}>Imagen</Ext>). The trial is the most generous of the four for testing.
          </p>
        </>
      ),
    },
    {
      id: "cost-per-listing",
      title: "What does AI editing cost per listing?",
      tocLabel: "Cost per listing",
      body: () => (
        <>
          <p>
            Per-photo prices are easier to compare as a listing cost. Here is a 25-photo listing at each listed rate,
            before any extras or re-edits.
          </p>
          <ComparisonTable
            caption="Editing cost for a 25-photo listing at listed rates"
            columns={["Service", "Rate used", "25 photos"]}
            rows={[
              ["Autoenhance", "$0.29 a photo (advertised)", "$7.25"],
              ["Imagen", "$0.32 a photo", "$8.00"],
              ["Fotello", "$0.50 a photo pay as you go", "$12.50"],
              ["AutoHDR", "$0.53 a credit on Standard", "$13.25"],
              ["Fotello Essential", "$16 a listing (up to 50 photos)", "$16.00"],
            ]}
            note={<>Our arithmetic from each vendor&apos;s listed rate. Subscriptions, minimums and add-ons change the real figure.</>}
          />
          <p>
            Against a typical listing fee, any of these is small. The bigger cost is the time you spend fixing
            photos the AI got wrong, which is why the test below matters more than a few cents of difference. If you
            are weighing AI against a human editor, our guide to{" "}
            <BlogLink slug="outsourcing-real-estate-photo-editing">outsourcing real estate photo editing</BlogLink> covers
            that side.
          </p>
        </>
      ),
    },
    {
      id: "shoot-for-ai",
      title: "How should you shoot for AI editing?",
      tocLabel: "Shooting for AI",
      body: () => (
        <>
          <p>
            AI editors are only as good as the brackets you give them. AutoHDR&apos;s own guidance is a good baseline
            for any of them: shoot 3 or 5 exposures per angle about 2 EV apart, as quickly as possible; a tripod helps
            alignment but is not required; JPEG is preferred and RAW supported (
            <Ext href={AUTOHDR_SETTINGS}>AutoHDR knowledge base</Ext>).
          </p>
          <Steps
            items={[
              {
                title: "Keep brackets together",
                body: <p>Shoot every bracket set in one burst and don&apos;t move the camera between frames, so the merge has nothing to ghost.</p>,
              },
              {
                title: "Level the camera",
                body: <p>Perspective correction works best when you start close to level. Big tilts cost resolution when the AI straightens them.</p>,
              },
              {
                title: "Turn off what you can",
                body: <p>Mixed color temperature is the hardest thing for AI. Turn off or match lamps that fight the daylight.</p>,
              },
              {
                title: "Upload in shot order",
                body: <p>Keep files in the order you shot them so the service groups brackets correctly.</p>,
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "test-ai-editor",
      title: "How do you test an AI editor before switching?",
      tocLabel: "How to test",
      body: () => (
        <>
          <p>Use the free trials, and feed each service the same sets. Pick rooms that break editors:</p>
          <ul>
            <li>A kitchen with warm pendants, cool daylight and stainless appliances.</li>
            <li>A room with dark wood floors or cabinets.</li>
            <li>A living room with a wall of windows and a bright view.</li>
            <li>A bathroom with a mirror that shows you or the tripod.</li>
            <li>An exterior under a flat gray sky.</li>
          </ul>
          <p>
            Score each result on four things: window detail, color accuracy of walls and floors, straight verticals, and
            whether anything about the property changed. Then time how long it takes you to fix the misses. The service
            with the fewest fixes is cheaper than the one with the lowest price.
          </p>
          <Callout tone="warning" title="Watch for edits that change the property">
            <p>
              Color, exposure and straightening are generally fine. Removing objects, replacing grass or adding staging
              can require a &quot;digitally altered&quot; label and the original photo. CRMLS, for example, lists
              lighting, white balance, color, straightening and cropping as minor adjustments, while adding or removing
              elements counts as altered (<Ext href={CRMLS_ALTERED}>CRMLS</Ext>). See our guide to{" "}
              <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "when-not-to-use-ai",
      title: "When should you skip AI editing?",
      tocLabel: "When to skip AI",
      body: () => (
        <>
          <p>
            AI editing is a volume tool. A few kinds of work still reward a human eye or your own hands <BlogLink slug="how-to-edit-real-estate-photos-lightroom">in Lightroom</BlogLink>:
          </p>
          <ul>
            <li>
              <strong><BlogLink slug="luxury-real-estate-photography">Luxury listings</BlogLink>.</strong> When the agent will scrutinize every frame, the minutes you save on
              the edit are small next to the cost of one photo that looks off. Many photographers AI-edit the first pass
              and finish by hand.
            </li>
            <li>
              <strong>Flash or flambient work.</strong> If you light rooms with flash, your blend depends on how you
              mask the flash frame against the ambient frame. Check that a service accepts flash frames before you
              rely on it; see <BlogLink slug="flambient-photography">flambient photography</BlogLink> for the method.
            </li>
            <li>
              <strong>Architectural and design clients.</strong> Designers and builders care about exact paint and
              material color. Automatic color correction tends to neutralize warm or cool palettes that were chosen on
              purpose.
            </li>
            <li>
              <strong>Anything with a defect.</strong> If a wall has damage or a yard has dead grass, an AI that
              &quot;cleans up&quot; the photo may hide something the buyer has a right to see. Turn off grass, cleanup
              and removal options for those listings.
            </li>
          </ul>
          <p>
            For everyday listings, the opposite holds: a consistent AI edit you spot-check is usually more consistent
            than a tired editor at midnight.
          </p>
        </>
      ),
    },
    {
      id: "after-the-edit",
      title: "What happens after the AI edit?",
      tocLabel: "After the edit",
      body: () => (
        <>
          <p>
            AI editing ends at a folder of finished JPEGs. You still need to touch up the misses, size files for the MLS
            and get them to the agent. For a wider view of the field, including Lightroom and human editors, see our{" "}
            <BlogLink slug="best-real-estate-photo-editing-software">best real estate photo editing software</BlogLink>{" "}
            guide and our roundup of <BlogLink slug="ai-tools-real-estate-photographers">AI tools for real estate photographers</BlogLink>.
          </p>
          <ProductCallout title="Deliver AI-edited photos in a branded portal that gets you paid">
            <p>
              ShootPortal has no AI editing. Upload the finished photos from any service to the project, fix a stray
              frame in the <SiteLink href="/real-estate-photo-editor">browser photo editor</SiteLink> (<BlogLink slug="merge-hdr-in-browser">HDR merge</BlogLink>, copy
              and paste adjustments across a batch), and deliver in your branded portal with full-size and MLS-size
              (2048px) downloads that can unlock once the job is paid and Delivered. Our guide to{" "}
              <BlogLink slug="how-to-deliver-real-estate-photos">delivering real estate photos</BlogLink> shows the
              whole handoff.
            </p>
          </ProductCallout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is AI real estate photo editing as good as a human editor?",
      answerText:
        "For standard, well-shot listings it is often close enough to deliver with light touch-ups. Human editors still do better on mixed lighting, complex windows and luxury work where every frame is reviewed. Test both on your hardest rooms.",
      answer: (
        <p>
          For standard, well-shot listings it is often close enough to deliver with light touch-ups. Human editors still
          do better on mixed lighting, complex windows and luxury work where every frame is reviewed. Test both on your
          hardest rooms.
        </p>
      ),
    },
    {
      question: "Which AI editing service is cheapest?",
      answerText:
        "On December 16, 2026, Autoenhance advertised $0.29 a photo and Imagen listed $0.32 a photo pay as you go. Fotello's free tier edits up to 30 photos a listing with Fotello branding. Prices change often, so check each pricing page.",
      answer: (
        <p>
          On December 16, 2026, Autoenhance advertised $0.29 a photo and Imagen listed $0.32 a photo pay as you go.
          Fotello&apos;s free tier edits up to 30 photos a listing with Fotello branding. Prices change often, so check
          each <Ext href={FOTELLO_PRICING}>pricing page</Ext>.
        </p>
      ),
    },
    {
      question: "Do AI editors accept RAW files?",
      answerText:
        "Autoenhance lists RAW support, and AutoHDR says JPEG is preferred but RAW is supported. JPEG brackets upload faster. Check each service's upload page for the formats it accepts.",
      answer: (
        <p>
          Autoenhance lists RAW support, and AutoHDR says JPEG is preferred but RAW is supported (
          <Ext href={AUTOHDR_SETTINGS}>AutoHDR</Ext>). JPEG brackets upload faster. Check each service&apos;s upload page
          for the formats it accepts.
        </p>
      ),
    },
    {
      question: "Do I need to tell agents I use AI editing?",
      answerText:
        "There is no general rule for color and exposure edits. For edits that change the property, such as removing objects or adding staging, many MLSs require a digitally altered label and the original photo, so tell the agent and deliver both.",
      answer: (
        <p>
          There is no general rule for color and exposure edits. For edits that change the property, such as removing
          objects or adding staging, many MLSs require a digitally altered label and the original photo, so tell the
          agent and deliver both.
        </p>
      ),
    },
    {
      question: "Can I use AI editing and ShootPortal together?",
      answerText:
        "Yes. Edit with any AI service, upload the finished photos to the ShootPortal project, and deliver them from your branded portal. ShootPortal itself has no AI editing.",
      answer: (
        <p>
          Yes. Edit with any AI service, upload the finished photos to the ShootPortal project, and deliver them from your
          branded portal. ShootPortal itself has no AI editing.
        </p>
      ),
    },
  ],
  related: ["ai-tools-real-estate-photographers", "best-real-estate-photo-editing-software", "outsourcing-real-estate-photo-editing"],
  cta: {
    title: "Send your next AI-edited gallery with a pay-to-download link.",
    body: "Upload finished photos to the project, and the agent gets a branded portal with MLS-size and full-size downloads that can unlock when the balance is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
