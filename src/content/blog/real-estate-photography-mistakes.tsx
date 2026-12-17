import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  SiteLink,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const NAR_GEN_TRENDS =
  "https://cms.nar.realtor/sites/default/files/2025-03/2025-home-buyers-and-sellers-generational-trends-report-04-01-2025.pdf";
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";
const ARMLS_ALTERED = "https://armls.com/digitally-altered-media";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const ECFR_107_12 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-C/section-107.12";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";

export const article: BlogArticle = {
  slug: "real-estate-photography-mistakes",
  title: "Real estate photography mistakes that cost you agents (and how to fix them)",
  seoTitle: "Real Estate Photography Mistakes: 14 That Cost You Agents",
  description:
    "83% of online buyers rate listing photos very useful, so small errors cost agents. See 14 real estate photography mistakes in shooting, editing and delivery.",
  excerpt:
    "The real estate photography mistakes that quietly cost you repeat agents: crooked verticals, blown windows, distorted rooms, over-editing that breaks MLS rules, missing shots, slow or messy delivery and hard-to-book websites, each with the fix.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-27",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "real estate photography mistakes",
  secondaryKeywords: [
    "common real estate photography mistakes",
    "bad real estate photos",
    "real estate photography tips for beginners",
    "real estate photo mistakes to avoid",
    "why agents don't rebook photographers",
    "real estate photography errors",
  ],
  readingMinutes: 8,
  cover: {
    variant: "review",
    tint: "rose",
    label: "14 Mistakes",
    alt: "Illustration of a photo review panel with comments on a rose background",
  },
  quickAnswer: {
    heading: "The mistakes that cost the most agents",
    points: [
      <>
        <strong>Shooting:</strong> crooked verticals, blown-out windows, rooms stretched by too wide a view, and camera
        height that is too high or too low.
      </>,
      <>
        <strong>Editing:</strong> mixed color casts, inconsistent sets, and over-editing that changes the property and
        breaks MLS rules.
      </>,
      <>
        <strong>Business:</strong> slow or messy delivery, missing shots, files the MLS rejects, and making agents work
        to book or pay you.
      </>,
      <>
        <strong>The fix:</strong> a repeatable shot list, a consistent edit, and a delivery that looks professional and
        arrives when promised.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>real estate photography mistakes</strong> that cost you agents are rarely dramatic. They are crooked
        walls, blown-out windows, a missing bathroom shot, a cluttered counter, or a gallery that arrives a day late as a
        Google Drive link. Each one is small; together they are why an agent quietly books someone else next time.
      </p>
      <p>
        The stakes are real for the agent. In NAR&apos;s 2025 generational trends report, 83% of buyers who searched
        online rated photos &quot;very useful,&quot; more than any other website feature (
        <Ext href={NAR_GEN_TRENDS}>NAR, Exhibit 3-6</Ext>). I run Swift Aerial Media on the Gulf Coast of Alabama, and
        the list below is the one I check my own work against: 14 mistakes in shooting, editing and running the job, each
        with the fix.
      </p>
    </>
  ),
  sections: [
    {
      id: "summary-table",
      title: "What are the most common real estate photography mistakes?",
      tocLabel: "All 14 at a glance",
      body: () => (
        <>
          <ComparisonTable
            caption="14 real estate photography mistakes and the fix for each"
            columns={["#", "Mistake", "Fix"]}
            rows={[
              ["1", "Crooked verticals", "Level the camera; correct in post"],
              ["2", "Blown-out windows or dark rooms", "Bracket for HDR or use flash"],
              ["3", "Rooms stretched too wide", "Back off the widest focal length"],
              ["4", "Camera too high or too low", "Chest height, lower in kitchens and baths"],
              ["5", "Clutter in frame", "Send a prep list; tidy before shooting"],
              ["6", "Mixed color casts", "Match lights; correct white balance"],
              ["7", "Inconsistent edits across the set", "Sync settings; one style per listing"],
              ["8", "Over-editing that changes the property", "Label altered photos; deliver originals"],
              ["9", "Missing shots", "Use the same shot list every time"],
              ["10", "Files the MLS rejects", "Deliver JPEG at MLS size"],
              ["11", "Slow delivery", "Promise a time and beat it"],
              ["12", "Messy delivery links", "Use a branded gallery"],
              ["13", "Hard to book or get a price", "Publish prices and take requests online"],
              ["14", "Drone shortcuts", "Part 107, airspace checks, safe return-to-home"],
            ]}
          />
        </>
      ),
    },
    {
      id: "shooting-mistakes",
      title: "Which shooting mistakes make listings look worse?",
      tocLabel: "Shooting mistakes",
      body: () => (
        <>
          <h3>1. Crooked verticals</h3>
          <p>
            Walls that lean in or out make a room look like it is tipping over, and agents notice even when buyers
            can&apos;t say why. Level the camera on a <BlogLink slug="best-tripod-real-estate-photography">tripod</BlogLink> instead of tilting it, and finish with{" "}
            <SiteLink href="/glossary#vertical-correction">vertical correction</SiteLink> in post.
          </p>
          <h3>2. Blown-out windows or dark rooms</h3>
          <p>
            A single exposure can&apos;t hold a bright window and a shaded room. Bracket exposures and blend them (see{" "}
            <BlogLink slug="hdr-real-estate-photography">HDR real estate photography</BlogLink>), or light the room with
            flash using the <BlogLink slug="flambient-photography">flambient method</BlogLink>.
          </p>
          <h3>3. Rooms stretched too wide</h3>
          <p>
            <BlogLink slug="best-lens-for-real-estate-photography">Ultra-wide lenses</BlogLink> make small rooms look bigger, until furniture at the edges stretches and the buyer feels
            misled at the showing. Zoom in a little from your widest setting and keep important furniture out of the
            corners of the frame. Our guide to{" "}
            <BlogLink slug="how-to-photograph-small-rooms">photographing small rooms</BlogLink> has more on this.
          </p>
          <h3>4. Camera too high or too low</h3>
          <p>
            Shooting at eye height shows too much ceiling and the tops of counters; shooting from the floor makes rooms
            feel cavernous. Start around chest height, drop lower in kitchens and bathrooms, and keep the height
            consistent through the house. Our{" "}
            <BlogLink slug="how-to-photograph-real-estate">guide to photographing real estate</BlogLink> walks through
            heights and angles room by room.
          </p>
          <h3>5. Clutter in frame</h3>
          <p>
            Dish soap, phone chargers, toothbrushes and trash cans make a home look lived-in in the wrong way. Send the
            agent a prep list the day before (our{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">home prep checklist</BlogLink> is ready to send)
            and do a 30-second sweep of each room before you set up.
          </p>
        </>
      ),
    },
    {
      id: "editing-mistakes",
      title: "Which editing mistakes cost you repeat agents?",
      tocLabel: "Editing mistakes",
      body: () => (
        <>
          <h3>6. Mixed color casts</h3>
          <p>
            Warm bulbs, cool daylight and green-tinted fluorescents in one room give walls three colors. Turn off or
            match lights where you can, then correct{" "}
            <SiteLink href="/glossary#white-balance">white balance</SiteLink> locally in post. White walls should look
            white.
          </p>
          <h3>7. Inconsistent edits across the set</h3>
          <p>
            A listing where the kitchen is warm and the living room is cool looks like two different photographers. Edit
            one hero image, sync its settings across the set, then adjust only what needs it. Our{" "}
            <BlogLink slug="how-to-edit-real-estate-photos-lightroom">Lightroom editing guide</BlogLink> shows the
            workflow.
          </p>
          <h3>8. Over-editing that changes the property</h3>
          <p>
            Neon-green grass, <BlogLink slug="sky-replacement-real-estate">a sky that doesn&apos;t match the shadows</BlogLink>, or a removed power line can get the agent in
            trouble. MLSs now write this down: ARMLS requires a &quot;Digitally Altered&quot; disclosure and the original
            photo for altered media and says it will fine $200 per violation from December 2026 (
            <Ext href={ARMLS_ALTERED}>ARMLS</Ext>), and CRMLS requires a label and the original next to it, with a $250
            fine if a warning isn&apos;t corrected (<Ext href={CRMLS_ALTERED}>CRMLS</Ext>). The NAR Code of Ethics bars
            misleading images in advertising (<Ext href={NAR_CODE}>NAR, Article 12</Ext>). Keep edits to light, color
            and straightening unless the agent asks for more, and then label it. See{" "}
            <BlogLink slug="mls-photo-rules">MLS photo rules</BlogLink>.
          </p>
          <Callout tone="note" title="Rules vary by MLS">
            <p>
              These are two examples, not a national rule. Check the current photo rules for each MLS your agents use.
              Not legal advice.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "delivery-mistakes",
      title: "Which delivery and business mistakes lose agents?",
      tocLabel: "Business mistakes",
      body: () => (
        <>
          <h3>9. Missing shots</h3>
          <p>
            Forgetting the second bathroom or the laundry room means a return trip or an agent who lists with a gap.
            Shoot from the same list every time; our{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            covers every room and exterior.
          </p>
          <h3>10. Files the MLS rejects</h3>
          <p>
            Huge files, HEIC files from a phone or the wrong dimensions mean the agent has to resize them, or worse, the
            MLS compresses them badly. Deliver an MLS-size JPEG set alongside full-size files. The free{" "}
            <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink> batch resizes in your browser, and{" "}
            <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink> explains the limits.
          </p>
          <h3>11. Slow delivery</h3>
          <p>
            Agents schedule the listing launch around your photos. Promise a delivery time you can beat, and beat it.
            Our answer on the <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fastest way to deliver real estate photos</BlogLink>{" "}
            covers how to cut the hours between the shoot and the gallery.
          </p>
          <h3>12. Messy delivery links</h3>
          <p>
            This was one of the reasons I built ShootPortal. Sending agents a <BlogLink slug="google-drive-alternative-for-photographers">Google Drive folder</BlogLink> looked unprofessional
            next to the work in it: no branding, files named by the camera, and no way to tell which size to upload.
            A branded gallery with clear MLS and full-size downloads looks like the business you want to be.
          </p>
          <h3>13. Hard to book or get a price</h3>
          <p>
            If an agent has to text you to find out what a shoot costs, some won&apos;t bother. A free instant quote on my
            website set me apart from photographers who answered &quot;it depends.&quot; Publish your packages, show the
            travel fee, and <BlogLink slug="set-up-booking-system-real-estate-photography">let agents request a time online</BlogLink>.
          </p>
          <h3>14. Drone shortcuts</h3>
          <p>
            Flying listing aerials for pay requires an <BlogLink slug="how-to-get-part-107-license">FAA remote pilot certificate</BlogLink> under Part 107 (
            <Ext href={ECFR_107_12}>14 CFR 107.12</Ext>), and near many airports you need airspace authorization, often
            through <Ext href={FAA_LAANC}>LAANC</Ext>. Check your return-to-home altitude at every site, too. I once lost
            a drone when return-to-home climbed straight into a tree canopy after an antenna fault. Our{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink> cover the
            rest.
          </p>
          <ProductCallout title="Fix the business mistakes in one place">
            <p>
              ShootPortal handles mistakes 11 to 13: agents request a shoot from your website and see an instant estimate
              with travel priced from driving distance, and you deliver in a branded portal with full-size, MLS-size
              (2048px) and ZIP downloads that open without an account and can stay locked until the job is paid and
              Delivered. See the <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink>{" "}
              features, or read how to <BlogLink slug="get-paid-before-delivering-real-estate-photos">get paid before delivering photos</BlogLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "how-to-check-your-work",
      title: "How do you catch these mistakes before the agent does?",
      tocLabel: "Check your work",
      body: () => (
        <>
          <p>Run every gallery through a two-minute review before it goes out:</p>
          <ul>
            <li>Scroll the whole set at thumbnail size: does it look like one consistent listing?</li>
            <li>Check every vertical line at the frame edges.</li>
            <li>Look at every window: is the view there, and does it look natural?</li>
            <li>Tick off the shot list: every bedroom, bathroom, kitchen angle and exterior.</li>
            <li>Zoom in on counters, mirrors and floors for clutter, reflections and your tripod.</li>
            <li>Confirm the MLS-size files are JPEG and within your MLS&apos;s limits.</li>
            <li>Check that anything altered is labeled and the original is included.</li>
          </ul>
          <p>
            Then ask one agent you trust what they would change. The mistakes they mention are the ones costing you
            bookings.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the most common real estate photography mistake?",
      answerText:
        "Crooked verticals, from tilting the camera instead of keeping it level. It's easy to fix with a tripod, a level and vertical correction in post, and it's the first thing agents and other photographers notice.",
      answer: (
        <p>
          Crooked verticals, from tilting the camera instead of keeping it level. It&apos;s easy to fix with a tripod, a
          level and vertical correction in post, and it&apos;s the first thing agents and other photographers notice.
        </p>
      ),
    },
    {
      question: "Why do my real estate photos look unnatural?",
      answerText:
        "Usually over-editing: HDR pushed too far, oversaturated grass and skies, or a lens so wide that rooms stretch. Pull back saturation and clarity, zoom in slightly from your widest setting, and keep white walls white.",
      answer: (
        <p>
          Usually over-editing: HDR pushed too far, oversaturated grass and skies, or a lens so wide that rooms stretch.
          Pull back saturation and clarity, zoom in slightly from your widest setting, and keep white walls white.
        </p>
      ),
    },
    {
      question: "Can over-edited listing photos get an agent fined?",
      answerText:
        "Yes, in some MLSs. ARMLS says it will fine $200 for undisclosed digitally altered media from December 2026, and CRMLS lists a $250 fine if a warning isn't corrected. Rules vary, so check each MLS.",
      answer: (
        <p>
          Yes, in some MLSs. <Ext href={ARMLS_ALTERED}>ARMLS</Ext> says it will fine $200 for undisclosed digitally
          altered media from December 2026, and <Ext href={CRMLS_ALTERED}>CRMLS</Ext> lists a $250 fine if a warning
          isn&apos;t corrected. Rules vary, so check each MLS.
        </p>
      ),
    },
    {
      question: "How fast should I deliver real estate photos?",
      answerText:
        "There is no official standard. Agree a delivery time with each agent when they book, put it in writing, and deliver before it. Consistency matters more than raw speed.",
      answer: (
        <p>
          There is no official standard. Agree a delivery time with each agent when they book, put it in writing, and
          deliver before it. Consistency matters more than raw speed.
        </p>
      ),
    },
    {
      question: "Do I need a license to shoot drone photos for listings?",
      answerText:
        "Yes. Flying for pay falls under Part 107, which requires a remote pilot certificate (14 CFR 107.12). Near many airports you also need airspace authorization, often through LAANC.",
      answer: (
        <p>
          Yes. Flying for pay falls under Part 107, which requires a remote pilot certificate (
          <Ext href={ECFR_107_12}>14 CFR 107.12</Ext>). Near many airports you also need airspace authorization, often
          through <Ext href={FAA_LAANC}>LAANC</Ext>.
        </p>
      ),
    },
  ],
  related: ["how-to-photograph-real-estate", "fastest-way-to-deliver-real-estate-photos", "mls-photo-rules"],
  cta: {
    title: "Deliver like a business agents rebook.",
    body: "Agents get an instant estimate when they request a shoot, and you deliver MLS-size and full-size photos in a branded portal that can unlock when the job is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
