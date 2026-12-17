import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const FOTELLO_PRICING = "https://www.fotello.co/pricing";
const AUTOENHANCE_HOME = "https://www.autoenhance.ai/";
const AUTOENHANCE_CREDITS = "https://help.autoenhance.ai/en/articles/9388801-how-do-credits-work";
const AUTOHDR_PRICING = "https://www.autohdr.com/pricing";
const AUTOHDR_HOME = "https://www.autohdr.com/";
const VSAI_PRICING = "https://www.virtualstagingai.app/pricing";
const BOXBROWNIE_PRICING = "https://www.boxbrownie.com/pricing";
const ADOBE_PLANS = "https://www.adobe.com/products/photoshop-lightroom/plans.html";
const ADOBE_GEN_REMOVE = "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/remove-tool.html";
const CHATGPT_PRICING = "https://chatgpt.com/pricing";
const ARMLS_ALTERED = "https://armls.com/digitally-altered-media";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";

export const article: BlogArticle = {
  slug: "ai-tools-real-estate-photographers",
  title: "AI tools for real estate photographers in 2027 (editing, staging, video, admin)",
  seoTitle: "AI Tools for Real Estate Photographers (2027 Guide)",
  description:
    "AI editing runs $0.29 to $0.53 a photo at Autoenhance, Fotello and AutoHDR. See which AI tools for real estate photographers are worth paying for, by job.",
  excerpt:
    "A job-by-job look at the AI tools for real estate photographers worth testing in 2027: AI editing services, generative removal in Lightroom, virtual staging and twilight, AI listing video and writing help, with prices checked on each vendor's site and the MLS disclosure rules that come with them.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-20",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "ai tools for real estate photographers",
  secondaryKeywords: [
    "ai for real estate photography",
    "ai real estate photo editing tools",
    "ai virtual staging tools",
    "ai tools for photographers",
    "best ai tools for real estate photos",
    "ai listing video",
    "ai photo editing service real estate",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "2027 Guide",
    alt: "Illustration of stacked layers representing AI editing, staging and video tools on an indigo background",
  },
  quickAnswer: {
    heading: "Which AI tools are worth it?",
    points: [
      <>
        <strong>Editing:</strong> AI editing services (Fotello, AutoHDR, Autoenhance, Imagen) merge brackets, pull
        windows and replace skies for well under a dollar a photo. This is where AI saves the most time.
      </>,
      <>
        <strong>Cleanup:</strong> Lightroom&apos;s Generative Remove and the iPhone Photos Clean Up tool handle cords,
        cars and clutter without a separate subscription.
      </>,
      <>
        <strong>Staging and twilight:</strong> AI staging costs a few dollars or less per image, but many MLSs now
        require a &quot;digitally altered&quot; label and the original photo.
      </>,
      <>
        <strong>Video and admin:</strong> AI listing video from stills is still a novelty; AI writing help for captions
        and emails is cheap and useful if you edit what it writes.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>AI tools for real estate photographers</strong> that pay off in 2027 are AI editing services that
        turn your brackets into finished photos for well under a dollar each, generative removal tools for clutter, and
        AI staging and twilight that you sell as add-ons. AI listing video and AI-written copy exist too, but they save
        less time and need more checking.
      </p>
      <p>
        This guide goes job by job: what each kind of tool does, what it costs on the vendor&apos;s own pricing page,
        and where it gets you in trouble with MLS rules. One honest note up front: ShootPortal, our product, has no AI
        features. It runs the business around the edits (booking, delivery, payment), and I&apos;ll say where that fits
        and where it doesn&apos;t.
      </p>
      <Callout tone="note" title="Prices checked December 16, 2026">
        <p>
          AI vendors change plans often. Every price below links to the vendor&apos;s own page; check it before you
          commit.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "ai-tools-by-job",
      title: "Which AI tools do real estate photographers actually use?",
      tocLabel: "AI tools by job",
      body: () => (
        <>
          <p>
            Most of the useful AI in this business does one of six jobs. The table maps each job to example tools and
            the entry price we found on each vendor&apos;s site.
          </p>
          <ComparisonTable
            caption="AI tools for real estate photographers, by job (prices from official pages, December 16, 2026)"
            columns={["Job", "Example tools", "Entry price we found", "Worth it?"]}
            rows={[
              ["HDR blending and color", "Fotello, AutoHDR, Autoenhance, Imagen", "Fotello $0.50 a photo pay as you go; AutoHDR Standard $265/mo for 500 credits", "Yes, if you edit your own work today"],
              ["Object and clutter removal", "Lightroom Generative Remove, iPhone Clean Up, AutoHDR", "Included in a Lightroom plan (from $11.99/mo)", "Yes, for small items"],
              ["Virtual staging", "Virtual Staging AI, Fotello", "Virtual Staging AI $16/mo billed yearly for 6 photos; Fotello $1 a creation", "Yes, as a paid add-on"],
              ["Virtual twilight", "Fotello, AutoHDR", "Fotello $1 a creation", "Yes, as a paid add-on"],
              ["Listing video from photos", "Fotello AI video", "$28 for 3 videos up to 60 seconds", "Test first"],
              ["Writing and admin", "ChatGPT and similar assistants", "Free plan; Plus $20/mo", "Yes, with editing"],
            ]}
            note={
              <>
                Sources: <Ext href={FOTELLO_PRICING}>Fotello pricing</Ext>, <Ext href={AUTOHDR_PRICING}>AutoHDR pricing</Ext>,{" "}
                <Ext href={VSAI_PRICING}>Virtual Staging AI pricing</Ext>, <Ext href={ADOBE_PLANS}>Adobe Lightroom plans</Ext>{" "}
                and <Ext href={CHATGPT_PRICING}>ChatGPT pricing</Ext>, all checked December 16, 2026.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "ai-editing-services",
      title: "Are AI photo editing services good enough for listings?",
      tocLabel: "AI editing services",
      body: () => (
        <>
          <p>
            For most standard listings, yes. You upload your brackets, the service merges them, pulls the windows,
            straightens verticals and balances color, and you download finished JPEGs. The big change is price: AI editing costs a fraction of a <BlogLink slug="outsourcing-real-estate-photo-editing">human editing service</BlogLink>, where BoxBrownie, for
            example, lists image enhancement at US$2 an image (<Ext href={BOXBROWNIE_PRICING}>BoxBrownie pricing</Ext>).
          </p>
          <h3>What the main services charge</h3>
          <ul>
            <li>
              <strong>Fotello</strong> lists AI editing at $0.50 a photo pay as you go, a free tier that edits up to 30
              photos a listing with Fotello branding, and Essential at $16 a listing billed monthly based on 75 listings (
              <Ext href={FOTELLO_PRICING}>Fotello pricing</Ext>). It also bundles ordering, delivery and payments.
            </li>
            <li>
              <strong>AutoHDR</strong> has a free plan with 10 credits a month and a Standard plan at $265 a month for 500
              credits, or $0.53 a credit (<Ext href={AUTOHDR_PRICING}>AutoHDR pricing</Ext>). Its site also lists <BlogLink slug="sky-replacement-real-estate">sky
              replacement</BlogLink>, grass greening, decluttering and virtual twilight (<Ext href={AUTOHDR_HOME}>AutoHDR</Ext>).
            </li>
            <li>
              <strong>Autoenhance</strong> advertises $0.29 a photo on its home page (
              <Ext href={AUTOENHANCE_HOME}>Autoenhance</Ext>) and charges one credit per image you download, however many
              brackets you upload, with free previews (<Ext href={AUTOENHANCE_CREDITS}>Autoenhance help</Ext>).
            </li>
          </ul>
          <p>
            The catch is consistency. AI editors still miss on mixed color temperature, dark wood, strong window
            reflections and rooms with odd angles. Plan to spot-check every set and redo a few photos by hand. We tested
            the services against each other in our{" "}
            <BlogLink slug="ai-real-estate-photo-editing">AI real estate photo editing comparison</BlogLink>, and our
            broader guide to <BlogLink slug="best-real-estate-photo-editing-software">real estate photo editing software</BlogLink>{" "}
            covers Lightroom, Photomatix and human editors too.
          </p>
        </>
      ),
    },
    {
      id: "ai-in-lightroom",
      title: "What AI is already inside Lightroom and your phone?",
      tocLabel: "AI in Lightroom and phones",
      body: () => (
        <>
          <p>
            Before you add a subscription, check what you already pay for. Adobe&apos;s Lightroom plan is listed at
            $11.99 a month (annual, billed monthly) and the Photography plan at $19.99 a month, with 250 and 1,000
            monthly generative credits (<Ext href={ADOBE_PLANS}>Adobe plans</Ext>).
          </p>
          <p>
            Lightroom&apos;s <strong>Generative Remove</strong> lets you brush over an object and pick from three
            generated fills, and Adobe says it does not deduct generative credits for it (
            <Ext href={ADOBE_GEN_REMOVE}>Adobe help</Ext>). For a real estate photographer that covers the daily stuff:
            a trash can by the garage, a cord behind the TV, your own reflection in a range hood. Our step-by-step guide
            on how to <BlogLink slug="remove-clutter-real-estate-photos">remove objects from real estate photos</BlogLink>{" "}
            walks through it, plus the iPhone&apos;s built-in Clean Up tool.
          </p>
          <p>
            AI is not a substitute for a tidy room. Removing a pile of laundry is quick; rebuilding a whole countertop
            under twenty items is where fills start to smear. A <BlogLink slug="how-to-prepare-home-for-real-estate-photos">prep checklist</BlogLink> sent to the agent before the shoot still
            saves more editing time than any tool.
          </p>
        </>
      ),
    },
    {
      id: "ai-staging-twilight",
      title: "Should you sell AI virtual staging and twilight?",
      tocLabel: "AI staging and twilight",
      body: () => (
        <>
          <p>
            AI staging and virtual twilight are the easiest AI products to resell, because agents already understand
            them and your cost per image is low. Virtual Staging AI lists plans from $16 a month billed yearly for 6
            photos a month, with furniture removal included (<Ext href={VSAI_PRICING}>Virtual Staging AI pricing</Ext>).
            Fotello lists staging and twilight at $1 a creation (<Ext href={FOTELLO_PRICING}>Fotello pricing</Ext>). For
            comparison, BoxBrownie&apos;s virtual staging is listed at US$30 an image and <BlogLink slug="day-to-dusk-photoshop">day to dusk</BlogLink> at US$5 (
            <Ext href={BOXBROWNIE_PRICING}>BoxBrownie pricing</Ext>).
          </p>
          <p>
            The rules are what you have to get right. MLSs have started writing them down:
          </p>
          <ul>
            <li>
              <strong>ARMLS (Arizona)</strong> allows digitally altered media, including virtual staging and decluttering,
              only with a &quot;Digitally Altered&quot; disclosure and the original photo uploaded next to it, and says it
              will fine $200 per violation from December 2026 (<Ext href={ARMLS_ALTERED}>ARMLS</Ext>).
            </li>
            <li>
              <strong>CRMLS (California)</strong> requires altered images to be labeled and the original placed
              immediately before or after it, under rules that took effect January 1, 2026 to implement state bill AB 723 (
              <Ext href={CRMLS_ALTERED}>CRMLS</Ext>).
            </li>
          </ul>
          <p>
            For REALTORS®, the NAR Code of Ethics also requires a &quot;true picture&quot; in advertising and bars
            misleading images (<Ext href={NAR_CODE}>NAR Code of Ethics, Article 12</Ext>). Deliver the unaltered original
            with every staged or twilight image so the agent can comply. Our guides to{" "}
            <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging for photographers</BlogLink> and{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> go deeper, and the glossary defines{" "}
            <SiteLink href="/glossary#virtual-staging">virtual staging</SiteLink> and{" "}
            <SiteLink href="/glossary#day-to-dusk">day-to-dusk</SiteLink> if an agent asks.
          </p>
          <Callout tone="warning" title="Not legal advice">
            <p>
              MLS rules differ by market and change often. Check your own MLS&apos;s current rules before you sell
              altered images.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "ai-listing-video",
      title: "Can AI make listing videos from photos?",
      tocLabel: "AI listing video",
      body: () => (
        <>
          <p>
            It can, with limits. Fotello lists AI video at $28 for 3 videos up to 60 seconds (
            <Ext href={FOTELLO_PRICING}>Fotello pricing</Ext>). These tools animate your stills with slow pans and
            generated camera moves. They work for a social post on a listing that didn&apos;t book video. They do not
            replace a <BlogLink slug="real-estate-video-shot-list">real walkthrough</BlogLink> or drone footage: generated motion can bend walls and invent details, which runs
            into the same &quot;true picture&quot; problem as staging. Review every frame before it goes to the agent.
          </p>
          <p>
            If you shoot real video, the time savers are elsewhere: templates, <BlogLink slug="royalty-free-music-real-estate-video">music libraries</BlogLink> and a review link the
            agent can comment on, rather than generation.
          </p>
        </>
      ),
    },
    {
      id: "ai-for-admin",
      title: "Where does AI help with the business side?",
      tocLabel: "AI for admin",
      body: () => (
        <>
          <p>
            General AI assistants are good at first drafts: Instagram captions, a <BlogLink slug="how-to-pitch-real-estate-brokerages">cold email to a new brokerage</BlogLink>, a
            polite reply to a reshoot request, a services page. ChatGPT lists a free plan, Go at $8 a month and Plus at
            $20 a month (<Ext href={CHATGPT_PRICING}>ChatGPT pricing</Ext>). Edit what it writes; generic copy reads as
            generic, and agents notice.
          </p>
          <p>
            Most admin time, though, is not writing. It&apos;s chasing: the quote, the calendar slot, the deposit, the
            delivery email, the unpaid balance. That work is rule-based, and it is better handled by automation you set
            once than by a chatbot. Our guide to the <BlogLink slug="ai-crm-for-photographers">AI CRM for photographers</BlogLink>{" "}
            separates what is truly automated from what is marketing.
          </p>
          <ProductCallout title="Let the edits be AI, and the admin be automatic">
            <p>
              ShootPortal has no AI editing, staging or video. What it does is the business around them: agents request a
              shoot and see an instant estimate with travel priced from driving distance, payment links go out on
              approval, reminders follow up on their own, and you deliver finished photos in a branded portal with
              downloads that can unlock once the project is Delivered. Its{" "}
              <SiteLink href="/real-estate-photo-editor">browser photo editor</SiteLink> <BlogLink slug="merge-hdr-in-browser">merges HDR brackets</BlogLink> and pastes
              edits across a batch, but you run it yourself. See how the{" "}
              <SiteLink href="/real-estate-photography-workflow-software">workflow automations</SiteLink> work.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "how-to-choose-ai-tools",
      title: "How do you choose which AI tools to pay for?",
      tocLabel: "How to choose",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Find your biggest time cost",
                body: <p>Track one week. If editing takes longer than shooting, start with an AI editing service. If admin does, start with automation.</p>,
              },
              {
                title: "Test on three of your own listings",
                body: <p>Use a bright condo, a dark interior and a twilight exterior. Vendor demo images are chosen to flatter the tool.</p>,
              },
              {
                title: "Work out the real cost per listing",
                body: <p>Multiply the per-photo or per-credit price by your average photo count, then add the time you spend fixing misses.</p>,
              },
              {
                title: "Check your MLS rules before selling staging",
                body: <p>Read the altered-image rule for every MLS your agents list in, and deliver originals with every altered image.</p>,
              },
              {
                title: "Keep your originals",
                body: <p>Store the RAW or bracketed files for every job so you can re-edit if a tool changes or a client disputes an edit.</p>,
              },
            ]}
          />
          <KeyTakeaways
            items={[
              <>AI editing is the biggest time saver, at well under a dollar a photo on several services.</>,
              <>Use the generative removal you already pay for in Lightroom before adding another tool.</>,
              <>Sell staging and twilight as labeled add-ons and always deliver the original.</>,
              <>Admin is best handled by automation, not a chatbot.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Will AI replace real estate photographers?",
      answerText:
        "Not the shoot itself. Someone still has to be in the house with a camera, compose the rooms and fly the drone. AI is replacing parts of editing, and it lowers the cost of add-ons like staging and twilight.",
      answer: (
        <p>
          Not the shoot itself. Someone still has to be in the house with a camera, compose the rooms and fly the drone.
          AI is replacing parts of editing, and it lowers the cost of add-ons like staging and twilight.
        </p>
      ),
    },
    {
      question: "What is the cheapest AI editing for real estate photos?",
      answerText:
        "Among the services we checked on December 16, 2026, Autoenhance advertised $0.29 a photo and Fotello listed $0.50 a photo pay as you go, with a free tier for up to 30 photos a listing with Fotello branding. Check each pricing page, since plans change often.",
      answer: (
        <p>
          Among the services we checked on December 16, 2026, Autoenhance advertised $0.29 a photo and Fotello listed
          $0.50 a photo pay as you go, with a free tier for up to 30 photos a listing with Fotello branding. Check each{" "}
          <Ext href={FOTELLO_PRICING}>pricing page</Ext>, since plans change often.
        </p>
      ),
    },
    {
      question: "Do I have to disclose AI edits on listing photos?",
      answerText:
        "For anything that changes the property, such as staging, removed objects or a fake twilight, usually yes. ARMLS and CRMLS both require a digitally altered label and the original photo next to it. Basic color, exposure and cropping fixes are generally exempt. Check your own MLS rules.",
      answer: (
        <p>
          For anything that changes the property, such as staging, removed objects or a fake twilight, usually yes.{" "}
          <Ext href={ARMLS_ALTERED}>ARMLS</Ext> and <Ext href={CRMLS_ALTERED}>CRMLS</Ext> both require a digitally
          altered label and the original photo next to it. Basic color, exposure and cropping fixes are generally exempt.
          Check your own MLS rules.
        </p>
      ),
    },
    {
      question: "Does ShootPortal have AI editing?",
      answerText:
        "No. ShootPortal has a browser photo editor with RAW previews, HDR merge and batch adjustments that you run yourself, and no AI editing, staging or video. Many photographers edit with an AI service and deliver through ShootPortal.",
      answer: (
        <p>
          No. ShootPortal has a <SiteLink href="/real-estate-photo-editor">browser photo editor</SiteLink> with RAW
          previews, HDR merge and batch adjustments that you run yourself, and no AI editing, staging or video. Many
          photographers edit with an AI service and deliver through ShootPortal.
        </p>
      ),
    },
    {
      question: "Is Lightroom's Generative Remove free to use?",
      answerText:
        "It's included in Lightroom plans, and Adobe's help page says generative credits are not deducted for Generative Remove. It needs an internet connection.",
      answer: (
        <p>
          It&apos;s included in Lightroom plans, and Adobe&apos;s <Ext href={ADOBE_GEN_REMOVE}>help page</Ext> says
          generative credits are not deducted for Generative Remove. It needs an internet connection.
        </p>
      ),
    },
  ],
  related: ["ai-real-estate-photo-editing", "best-real-estate-photo-editing-software", "ai-crm-for-photographers"],
  cta: {
    title: "Spend the time AI saves on more shoots.",
    body: "Agents request the shoot with an instant estimate, you schedule around real drive time, and finished photos go out in a branded portal that can unlock downloads when the job is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
