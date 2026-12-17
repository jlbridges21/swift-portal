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

const LR_GEN_REMOVE = "https://helpx.adobe.com/lightroom-classic/desktop/process-and-develop-photos/remove-tool.html";
const PS_REMOVE = "https://helpx.adobe.com/photoshop/desktop/repair-retouch/remove-objects-fill-space/remove-unwanted-objects-and-distractions.html";
const PS_WIRES = "https://helpx.adobe.com/photoshop/desktop/repair-retouch/remove-objects-fill-space/remove-wires-people-distractions.html";
const APPLE_CLEANUP = "https://support.apple.com/guide/iphone/clean-up-extend-and-reframe-photos-xy0grrlxue5w/ios";
const BOXBROWNIE_REMOVAL = "https://www.boxbrownie.com/item-removal";
const ARMLS_ALTERED = "https://armls.com/digitally-altered-media";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";

export const article: BlogArticle = {
  slug: "remove-clutter-real-estate-photos",
  title: "How to remove objects from real estate photos (clutter, cords, cars and more)",
  seoTitle: "How to Remove Objects From Real Estate Photos",
  description:
    "Lightroom's Generative Remove clears cords and clutter without using generative credits. See how to remove objects from real estate photos and stay MLS-safe.",
  excerpt:
    "How to remove objects from real estate photos the right way: what to clear on site, step-by-step removal in Lightroom, Photoshop and on an iPhone, when to send it to an editing service, and which removals your MLS says must be labeled as digitally altered.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-01",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "remove objects from real estate photos",
  secondaryKeywords: [
    "remove clutter from real estate photos",
    "declutter real estate photos",
    "remove furniture from real estate photos",
    "object removal real estate photography",
    "remove cords from photos lightroom",
    "generative remove lightroom real estate",
    "item removal real estate photos",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "amber",
    label: "How-to",
    alt: "Illustration of a checklist with items ticked off on an amber background",
  },
  quickAnswer: {
    heading: "How to remove objects from real estate photos",
    points: [
      <>
        <strong>Clear it on site first.</strong> Moving a trash can takes ten seconds; removing it in post takes longer
        and may need a label.
      </>,
      <>
        <strong>Small items:</strong> Lightroom&apos;s Remove tool with Generative AI on, or Photoshop&apos;s Remove tool,
        handles cords, outlets, toiletries and reflections.
      </>,
      <>
        <strong>On a phone:</strong> the Photos app&apos;s Clean Up tool works on Apple Intelligence iPhones.
      </>,
      <>
        <strong>Big jobs:</strong> outsource furniture removal; BoxBrownie lists US$5 to US$10 an image.
      </>,
      <>
        <strong>Disclose:</strong> many MLSs treat removed objects as &quot;digitally altered,&quot; needing a label and
        the original photo. Never remove permanent features or defects.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To <strong>remove objects from real estate photos</strong>, clear what you can on site, then brush out what&apos;s
        left with Lightroom&apos;s or Photoshop&apos;s Remove tool, or send heavy jobs like furniture removal to <BlogLink slug="outsourcing-real-estate-photo-editing">an
        editing service</BlogLink>. Only remove temporary things such as cords, trash cans and toiletries, and label anything
        bigger as digitally altered if your MLS requires it.
      </p>
      <p>
        The second part matters more every year. MLSs in Arizona and California now fine listings that show altered
        photos without a label, and removing a power line or a crack can mislead a buyer. This guide covers what you
        can safely remove, how to do it in each tool step by step, and how to deliver altered photos so your agents
        stay compliant.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-can-you-remove",
      title: "What can you remove from real estate photos?",
      tocLabel: "What you can remove",
      body: () => (
        <>
          <p>
            The rule of thumb across MLS policies: you can tidy, you can&apos;t change the property. Temporary personal
            items that the seller would move anyway are fair game. Anything that conveys with the house, or any defect
            a buyer would see in person, stays.
          </p>
          <ComparisonTable
            caption="Common removals and how MLS rules tend to treat them"
            columns={["Object", "Remove it?", "Typical MLS treatment"]}
            rows={[
              ["Cords, chargers, remotes, toiletries", "Yes", "Small, but some MLSs count any removal as altered; check yours"],
              ["Your reflection or tripod in a mirror", "Yes", "Not part of the property; still check your MLS"],
              ["Trash cans, hoses, cars in the driveway", "Yes, but better moved on site", "Some MLSs count removal as altered; ARMLS lists decluttering as needing disclosure"],
              ["Personal photos and valuables", "Yes", "ARMLS lists removing valuables as needing disclosure"],
              ["Yard signs", "Blur rather than remove", "ARMLS says blur yard signs instead of watermarking"],
              ["Furniture", "Only with a label", "Altered: label it and include the original"],
              ["Power lines, cell towers, neighbors' houses", "No", "Misleading; BoxBrownie itself warns it may break MLS rules"],
              ["Cracks, stains, damage, dead grass", "No", "Hides a defect; CRMLS bars showing landscaping the seller won't provide"],
            ]}
            note={
              <>
                Sources: <Ext href={ARMLS_ALTERED}>ARMLS digitally altered media</Ext>,{" "}
                <Ext href={CRMLS_ALTERED}>CRMLS digitally altered images FAQ</Ext> and{" "}
                <Ext href={BOXBROWNIE_REMOVAL}>BoxBrownie item removal</Ext>, checked December 16, 2026. Your MLS may
                differ.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "prevent-on-site",
      title: "How do you avoid removing objects in the first place?",
      tocLabel: "Prevent it on site",
      body: () => (
        <>
          <p>
            Every object you move before you press the shutter is one you don&apos;t have to remove, label or explain.
            Do a fast sweep of each room before you set up:
          </p>
          <ul>
            <li>Kitchen: clear counters except one or two styled items; hide dish soap, sponges and towels.</li>
            <li>Bathrooms: put away toiletries, close the toilet lid, straighten towels.</li>
            <li>Living areas: hide remotes, chargers and cords; tuck throws; open blinds evenly.</li>
            <li><BlogLink slug="exterior-real-estate-photography">Exterior</BlogLink>: move cars, trash cans, hoses and toys out of frame; close the garage.</li>
            <li>Mirrors: find an angle where you and the tripod don&apos;t show.</li>
          </ul>
          <p>
            Better still, send the agent a prep list a day ahead so the seller does most of this before you arrive. Our{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">guide to preparing a home for real estate photos</BlogLink>{" "}
            has a checklist you can send as is, and the{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            helps you plan the angles where clutter shows least.
          </p>
        </>
      ),
    },
    {
      id: "lightroom-generative-remove",
      title: "How do you remove objects in Lightroom?",
      tocLabel: "In Lightroom",
      body: () => (
        <>
          <p>
            <BlogLink slug="how-to-edit-real-estate-photos-lightroom">Lightroom&apos;s Remove tool</BlogLink> has a Generative AI option, powered by Adobe Firefly. Adobe says it does not
            deduct generative credits for Generative Remove, though it needs an internet connection (
            <Ext href={LR_GEN_REMOVE}>Adobe help</Ext>).
          </p>
          <Steps
            items={[
              {
                title: "Open the Remove tool",
                body: <p>In the Develop module (or Edit panel), pick the healing tools and make sure the mode is set to Remove.</p>,
              },
              {
                title: "Turn on Use Generative AI",
                body: <p>Tick the option in the Remove panel. Turn on Detect Objects if you want Lightroom to select the object along with its shadow and reflection.</p>,
              },
              {
                title: "Brush over the object",
                body: <p>Paint roughly over it, a little past the edges. Set the brush Size so you don&apos;t cover a nearby edge you need to keep, like a cabinet line.</p>,
              },
              {
                title: "Pick the best variation",
                body: <p>Lightroom produces three options. Cycle through them, or click Generate for three new ones.</p>,
              },
              {
                title: "Check the edges at 100%",
                body: <p>Look along baseboards, tile grout and countertop edges, where fills tend to smear straight lines.</p>,
              },
            ]}
          />
          <Callout tone="tip" title="Sync after, not before">
            <p>
              Do removals after your global edit and after you sync settings across the set. Remove spots belong to one
              frame and shouldn&apos;t be copied to others.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "photoshop-remove",
      title: "How do you remove objects in Photoshop?",
      tocLabel: "In Photoshop",
      body: () => (
        <>
          <p>
            Photoshop is the better choice for big or fiddly removals, such as a car across a driveway or a cord running
            along a patterned rug. Adobe documents three approaches (<Ext href={PS_REMOVE}>Adobe help</Ext>):
          </p>
          <ul>
            <li>
              <strong>Remove tool:</strong> size the brush slightly larger than the object and brush over it or draw a
              loop around it. The Mode setting can be Auto, Generative AI on or Generative AI off.
            </li>
            <li>
              <strong>Find distractions:</strong> Photoshop can detect common distractions, including wires and cables
              and people, and highlight them for you to review before removing (
              <Ext href={PS_WIRES}>Adobe help</Ext>). Power lines are exactly what you should not remove from a listing,
              so use this on indoor cables, not utility lines.
            </li>
            <li>
              <strong>Content-Aware Fill:</strong> the non-generative route. Select the area, right-click, choose
              Content-Aware Fill. It is predictable on simple textures like carpet and lawn.
            </li>
          </ul>
          <p>
            Work on a duplicate layer so you can mask a fill back if it changes something it shouldn&apos;t. Our{" "}
            <BlogLink slug="window-pull-photoshop">window pull in Photoshop</BlogLink> guide uses the same layer habits.
          </p>
        </>
      ),
    },
    {
      id: "iphone-clean-up",
      title: "Can you remove objects on an iPhone?",
      tocLabel: "On an iPhone",
      body: () => (
        <>
          <p>
            Yes, with the Photos app&apos;s Clean Up tool, if your phone supports Apple Intelligence. Apple lists the
            iPhone 15 Pro, iPhone 15 Pro Max and iPhone 16 or later, and notes Clean Up isn&apos;t available in every
            language or region (<Ext href={APPLE_CLEANUP}>Apple Support</Ext>).
          </p>
          <ol>
            <li>Open the photo in Photos and tap Edit, then Tools.</li>
            <li>Tap Clean Up, then tap, brush or circle the object. Some objects are highlighted for one-tap removal.</li>
            <li>Tap Done. To undo later, open the editor and tap Reset.</li>
          </ol>
          <p>
            It is quick for a stray towel on a phone-shot listing. For a full set of professional photos, edit on a
            computer where you can check edges at full size. See{" "}
            <BlogLink slug="real-estate-photography-iphone">real estate photography with an iPhone</BlogLink> for the
            rest of a phone workflow.
          </p>
        </>
      ),
    },
    {
      id: "outsource-removal",
      title: "When should you outsource object removal?",
      tocLabel: "Outsourcing",
      body: () => (
        <>
          <p>
            Outsource when the job is big: emptying a furnished room, removing a whole garage of boxes, or doing
            removal across dozens of images. BoxBrownie lists Minor Item Removal (one or two small items) at US$5 and
            Standard Item Removal (larger items or three or more objects) at US$10, with a 24-hour turnaround shown on
            each service (<Ext href={BOXBROWNIE_REMOVAL}>BoxBrownie</Ext>). AI services that bundle decluttering are
            covered in our <BlogLink slug="ai-real-estate-photo-editing">AI real estate photo editing comparison</BlogLink>.
          </p>
          <p>
            Pass the cost to the agent. Item removal is a reasonable paid add-on, and pricing it as one makes it clear
            the default is a home that was prepared before you arrived.
          </p>
        </>
      ),
    },
    {
      id: "mls-disclosure",
      title: "Do you have to disclose removed objects?",
      tocLabel: "Disclosure rules",
      body: () => (
        <>
          <p>Often, yes. Two examples of rules now in force:</p>
          <ul>
            <li>
              <strong>ARMLS (Arizona)</strong> requires a &quot;Digitally Altered&quot; disclosure and the original,
              unaltered photo uploaded directly before or after it. Its FAQ lists decluttering and removing valuables as
              needing disclosure, while brightness, contrast, color, cropping and sharpening don&apos;t. ARMLS says it
              will fine $200 per violation from December 2026 (<Ext href={ARMLS_ALTERED}>ARMLS</Ext>).
            </li>
            <li>
              <strong>CRMLS (California)</strong> counts adding, removing or changing elements such as furniture or
              appliances as altered, requires a label like &quot;digitally altered&quot; and the original image
              immediately before or after, and lists a $250 fine if a warning isn&apos;t corrected. The rules took effect
              January 1, 2026 under state bill AB 723 (<Ext href={CRMLS_ALTERED}>CRMLS</Ext>).
            </li>
          </ul>
          <p>
            REALTORS® are also bound by the NAR Code of Ethics, which requires a &quot;true picture&quot; in advertising
            and bars misleading images (<Ext href={NAR_CODE}>NAR, Article 12</Ext>). Our guide to{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink> collects more of these policies.
          </p>
          <Callout tone="warning" title="Rules change; not legal advice">
            <p>
              MLS rules vary by market and change often. Check the current rules for each MLS your agents use, and when in
              doubt, deliver the original next to the edited version.
            </p>
          </Callout>
          <ProductCallout title="Deliver the edited photo and the original in one gallery">
            <p>
              In ShootPortal, upload both versions to the project and the agent downloads either at full size or MLS
              size (2048px) from your branded portal, with no account to create. The{" "}
              <SiteLink href="/photo-video-delivery-software">delivery tools</SiteLink> can keep downloads locked until the
              job is paid and Delivered. ShootPortal has no AI or generative removal, so do the removal in Lightroom or
              Photoshop first.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Clear clutter on site; it&apos;s faster and needs no label.</>,
              <>Use Lightroom or Photoshop&apos;s Remove tool for small temporary items.</>,
              <>Never remove permanent features, utility lines or defects.</>,
              <>Label altered photos and deliver the original when your MLS requires it.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is it legal to remove objects from real estate photos?",
      answerText:
        "Removing temporary items is generally allowed, but MLS rules and, in California, state law (AB 723) can require a digitally altered label and the original photo. Removing permanent features or defects can be misleading. This isn't legal advice; check your MLS rules.",
      answer: (
        <p>
          Removing temporary items is generally allowed, but MLS rules and, in California, state law (AB 723, per{" "}
          <Ext href={CRMLS_ALTERED}>CRMLS</Ext>) can require a digitally altered label and the original photo. Removing
          permanent features or defects can be misleading. This isn&apos;t legal advice; check your MLS rules.
        </p>
      ),
    },
    {
      question: "Can I remove power lines from a listing photo?",
      answerText:
        "You shouldn't. Power lines are part of what a buyer sees at the property. BoxBrownie warns that removing them might go against MLS regulations, and ARMLS lists removing power lines as an alteration that needs disclosure.",
      answer: (
        <p>
          You shouldn&apos;t. Power lines are part of what a buyer sees at the property.{" "}
          <Ext href={BOXBROWNIE_REMOVAL}>BoxBrownie</Ext> warns that removing them might go against MLS regulations, and{" "}
          <Ext href={ARMLS_ALTERED}>ARMLS</Ext> lists removing power lines as an alteration that needs disclosure.
        </p>
      ),
    },
    {
      question: "Does Lightroom's Generative Remove cost extra?",
      answerText:
        "No separate fee. It is part of Lightroom, and Adobe says generative credits are not deducted for Generative Remove. It needs an internet connection.",
      answer: (
        <p>
          No separate fee. It is part of Lightroom, and Adobe says generative credits are not deducted for Generative
          Remove (<Ext href={LR_GEN_REMOVE}>Adobe help</Ext>). It needs an internet connection.
        </p>
      ),
    },
    {
      question: "How much does it cost to have objects removed from photos?",
      answerText:
        "BoxBrownie lists US$5 for minor item removal (one or two small items) and US$10 for standard item removal, as of December 16, 2026. Doing it yourself in Lightroom or Photoshop costs only your time.",
      answer: (
        <p>
          BoxBrownie lists US$5 for minor item removal (one or two small items) and US$10 for standard item removal, as of
          December 16, 2026 (<Ext href={BOXBROWNIE_REMOVAL}>BoxBrownie</Ext>). Doing it yourself in Lightroom or Photoshop
          costs only your time.
        </p>
      ),
    },
    {
      question: "Should I charge agents for object removal?",
      answerText:
        "For anything beyond a few small items, yes. Price it as an add-on per image. It covers your time or the outsourcing fee and nudges agents to have the home prepared before the shoot.",
      answer: (
        <p>
          For anything beyond a few small items, yes. Price it as an add-on per image. It covers your time or the
          outsourcing fee and nudges agents to have the home prepared before the shoot.
        </p>
      ),
    },
  ],
  related: ["mls-photo-rules", "how-to-prepare-home-for-real-estate-photos", "ai-real-estate-photo-editing"],
  cta: {
    title: "Deliver clean listing photos, and the originals, in one branded gallery.",
    body: "Upload edited and original photos to the project, and agents download MLS-size or full-size files with no login, unlocked when the job is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
