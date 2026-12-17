import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";
import { FreeResourceCallout } from "@/components/blog/free-resource-callout";

// MLS rules and research (checked December 16, 2026). Every MLS sets its own limits.
const RECOLORADO_PHOTOS = "https://recolorado.com/faqs-photos/";
const BALDWIN_MLS = "https://support.perchwell.com/baldwin/en/articles/14710094-top-compliance-questions";
const CRMLS_FAQ = "https://kb.crmls.org/wp-content/uploads/2019/04/2026_Photographs_and_Media_FAQs.pdf";
const FLEXMLS_PHOTOS = "https://help.flexmls.com/en/add-or-change-listing-photos.html";
const STELLAR_PHOTO_RULES = "https://stellarmls.com/photorules";
const NAR_STAGING_2025 = "https://www.nar.realtor/sites/default/files/2025-05/2025-profile-of-home-staging-05-06-2025.pdf";

export const article: BlogArticle = {
  slug: "how-many-photos-for-real-estate-listing",
  title: "How Many Photos for a Real Estate Listing? Counts by Home Size and MLS Limits",
  seoTitle: "How Many Photos for a Real Estate Listing? Counts by Size",
  description:
    "REcolorado allows up to 50 listing photos and Baldwin MLS up to 100, so the right count depends on your MLS and the home. See common counts by home size.",
  excerpt:
    "There is no single right number of listing photos. This guide shows common photo counts by home size (clearly labeled as practice ranges), real photo limits from MLS help pages, what research says about photos and buyers, and how to choose which shots make the cut.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how many photos for a real estate listing",
  secondaryKeywords: [
    "how many photos should a real estate listing have",
    "how many listing photos",
    "mls photo limit",
    "number of photos for real estate listing",
    "how many pictures for a house listing",
    "real estate photo count by square footage",
  ],
  readingMinutes: 7,
  cover: {
    variant: "folders",
    tint: "emerald",
    label: "Quick Guide",
    alt: "Illustration of photo folders on an emerald background",
  },
  quickAnswer: {
    heading: "How many photos should a real estate listing have?",
    points: [
      <>
        <strong>Common practice is about 15 to 25 photos for a condo, 25 to 35 for a mid-size home and 35 to 50 or
        more for large homes.</strong> These are practice ranges, not survey data.
      </>,
      <>
        <strong>Your MLS sets the ceiling:</strong> REcolorado allows up to 50 photos, Baldwin MLS (Alabama) up to 100.
      </>,
      <>
        <strong>MLSs commonly require at least one photo;</strong> CRMLS requires an exterior photo on Coming Soon
        listings.
      </>,
      <>
        <strong>Cover every room a buyer will ask about</strong> and cut repeats; a smaller, stronger set beats filler.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How many photos for a real estate listing</strong> depends on two things: the size of the home and the
        photo limit of the MLS it is listed on. As a common practice range, many photographers deliver 15 to 25 photos
        for a condo, 25 to 35 for a mid-size home and 35 to 50 or more for a large home, and every MLS sets its own
        maximum, from 50 in some markets to 100 in others.
      </p>
      <p>
        Below you&apos;ll find counts by home size, real photo limits from MLS help pages, what research says about
        photos and buyers, and how to decide which shots make the cut.
      </p>
    </>
  ),
  sections: [
    {
      id: "counts-by-home-size",
      title: "How many listing photos do you need by home size?",
      tocLabel: "Counts by home size",
      body: () => (
        <>
          <p>
            No industry body publishes a standard photo count, and no survey we found measures what photographers
            actually deliver. The ranges below are common practice for a standard listing package, the same ranges used
            in our{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>.
            Treat them as starting points.
          </p>
          <ComparisonTable
            caption="Common listing photo counts by home size (practice ranges, not survey data)"
            columns={["Home size", "Delivered photos", "Where the shots go"]}
            rows={[
              ["Condo or under 1,500 sq ft", "15 to 25", "4 to 6 exterior and view shots, 1 to 2 per room, a few details"],
              ["1,500 to 2,500 sq ft", "25 to 35", "5 to 8 exterior shots, 2 per main room, 1 per secondary room, 3 to 5 details"],
              ["2,500 to 4,000 sq ft", "35 to 50", "8 to 10 exterior shots, 2 to 3 per main room, more details and amenities"],
              [<>Over 4,000 sq ft or <BlogLink slug="luxury-real-estate-photography">luxury</BlogLink></>, "50 or more", "Grounds, amenities and lifestyle details; check the MLS limit"],
            ]}
            note="Starting points to adapt to the home, the package the agent ordered and your MLS limit."
          />
          <p>
            Square footage is only a proxy. A 1,200-square-foot beach condo with a view, a pool and a fitness center can
            need more photos than a 2,000-square-foot house with three similar bedrooms. Count the spaces a buyer will
            want to see, then check the total against the MLS limit.
          </p>
        </>
      ),
    },
    {
      id: "mls-limits",
      title: "How many photos does the MLS allow?",
      tocLabel: "MLS photo limits",
      body: () => (
        <>
          <p>
            Each MLS sets its own limit. The Flexmls help center, used by many MLSs, says it plainly:{" "}
            <Ext href={FLEXMLS_PHOTOS}>the maximum number of photos per listing is set by your MLS</Ext>. Here are
            examples from MLS help pages we could verify:
          </p>
          <ComparisonTable
            caption="Listing photo limits published by MLSs (examples)"
            columns={["MLS", "Region", "Published limit", "Source"]}
            rows={[
              [
                "REcolorado",
                "Colorado",
                "Up to 50 photos; at least one photo unless the seller instructs otherwise",
                <Ext key="rec" href={RECOLORADO_PHOTOS}>REcolorado photo FAQ</Ext>,
              ],
              [
                "Baldwin MLS",
                "Baldwin County, Alabama",
                "Up to 100 photos per listing; at least one photo when the listing is entered",
                <Ext key="bal" href={BALDWIN_MLS}>Baldwin MLS compliance questions</Ext>,
              ],
              [
                "CRMLS",
                "California",
                "Up to 75 photos on a registered listing; Coming Soon listings need at least one exterior photo within 2 calendar days",
                <Ext key="crm" href={CRMLS_FAQ}>CRMLS Photographs and Media FAQs</Ext>,
              ],
            ]}
            note="Checked December 16, 2026. Limits change, and the CRMLS figure is stated for registered listings. Confirm with your own MLS before you set package counts."
          />
          <p>
            Limits are only half the rule set. MLSs also <BlogLink slug="mls-photo-rules">restrict what photos can show</BlogLink>: CRMLS, for example, prohibits
            branding such as signs, logos and contact information in listing media, and{" "}
            <Ext href={STELLAR_PHOTO_RULES}>Stellar MLS&apos;s photo rules page</Ext> says photos must give a true and
            accurate picture of the property. The glossary entry on{" "}
            <SiteLink href="/glossary#mls-compliant">MLS-compliant photos</SiteLink> covers size, count and content
            rules in one place.
          </p>
          <Callout tone="note" title="Shoot for the limit, deliver for the agent">
            <p>
              If you deliver more photos than the MLS allows, the agent has to choose. Number or order the set so the
              strongest shots come first, and note which extras are for the property website and social posts.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "research",
      title: "Do more photos help a listing sell?",
      tocLabel: "What research says",
      body: () => (
        <>
          <p>
            We could not find a credible, current public study that links a specific photo count to faster sales or
            higher prices, so this guide doesn&apos;t quote one. What the research does show is that photos matter to
            buyers. In the National Association of Realtors&apos;{" "}
            <Ext href={NAR_STAGING_2025}>2025 Profile of Home Staging</Ext>, 73 percent of buyers&apos; agents said
            having photos available for their listings was more or much more important to their clients, and 88
            percent of sellers&apos; agents said the same.
          </p>
          <p>
            In practice, that points to quality and coverage over volume. A buyer should be able to answer the basic
            questions from the gallery: what the outside looks like, how the main rooms connect, what the kitchen and
            primary suite look like, and what is special about this home. Ten near-identical bedroom angles don&apos;t
            help with any of that.
          </p>
        </>
      ),
    },
    {
      id: "what-to-include",
      title: "Which photos should make the cut?",
      tocLabel: "Choosing the shots",
      body: (ctx) => (
        <>
          <p>A simple order of priority when the count is tight:</p>
          <ol>
            <li>
              <strong>The <BlogLink slug="exterior-real-estate-photography">hero exterior</BlogLink></strong>, usually the front from a three-quarter angle, which often becomes the
              thumbnail.
            </li>
            <li>
              <strong>Main living spaces:</strong> kitchen, living room, dining and primary bedroom, two angles each.
            </li>
            <li>
              <strong>Bathrooms,</strong> starting with the primary.
            </li>
            <li>
              <strong>Selling features:</strong> the view, pool, outdoor living, garage, workshop or community amenities.
            </li>
            <li>
              <strong>Secondary bedrooms and spaces,</strong> one frame each.
            </li>
            <li>
              <strong>Details,</strong> only if they show something buyers care about, such as finishes or built-ins.
            </li>
          </ol>
          <p>
            Small rooms are where counts creep up without adding value. See{" "}
            <BlogLink slug="how-to-photograph-small-rooms">how to photograph small rooms</BlogLink> for when to skip
            a closet or a duplicate bathroom. Prep matters as much as the count; send sellers the checklist on{" "}
            <BlogLink slug="how-to-prepare-home-for-real-estate-photos">how to prepare a home for real estate photos</BlogLink>{" "}
            before the shoot.
          </p>
          <FreeResourceCallout
            resource="real-estate-photography-shot-list"
            note="Room-by-room shots with common photo counts by home size, plus a prep list for agents and sellers."
          />
          <ProductCallout title="Deliver the full set in two sizes so the agent can upload the right ones">
            <p>
              ShootPortal&apos;s <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink>{" "}
              gives agents a branded portal with full-size, <BlogLink slug="mls-photo-size-requirements">MLS-size</BlogLink> (2048px) and ZIP downloads, optionally unlocked
              once the balance is paid. For tips on getting the set out the same day, see the{" "}
              <BlogLink slug="fastest-way-to-deliver-real-estate-photos">fastest way to deliver real estate photos</BlogLink>.
            </p>
          </ProductCallout>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Deliver your next listing with MLS-size downloads ready to upload"
            body={
              <>
                Send the agent a branded gallery with full-size and MLS-size downloads that unlock once the balance is
                paid.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What is the minimum number of photos for a real estate listing?",
      answerText:
        "The MLS rules we checked all require at least one photo, and some require it to show the exterior. REcolorado and Baldwin MLS both require at least one photo, and CRMLS requires at least one exterior photo on Coming Soon listings within 2 calendar days. Check your own MLS rules.",
      answer: (
        <p>
          The MLS rules we checked all require at least one photo, and some require it to show the exterior. REcolorado and Baldwin MLS both
          require at least one photo, and CRMLS requires at least one exterior photo on Coming Soon listings within 2
          calendar days. Check your own MLS rules.
        </p>
      ),
    },
    {
      question: "Can a listing have too many photos?",
      answerText:
        "Yes, in practice. Repeated angles and filler shots make buyers scroll past the important rooms, and the MLS will cap the count anyway. Deliver a complete set, order the strongest shots first, and keep extras for the property website.",
      answer: (
        <p>
          Yes, in practice. Repeated angles and filler shots make buyers scroll past the important rooms, and the MLS
          will cap the count anyway. Deliver a complete set, order the strongest shots first, and keep extras for the
          property website.
        </p>
      ),
    },
    {
      question: "How many photos should a condo listing have?",
      answerText:
        "A common practice range is 15 to 25 photos for a condo or a home under 1,500 square feet, including the exterior or building, the view and any amenities such as a pool or fitness center. This is a practice range, not survey data.",
      answer: (
        <p>
          A common practice range is 15 to 25 photos for a condo or a home under 1,500 square feet, including the
          exterior or building, the view and any amenities such as a pool or fitness center. This is a practice range,
          not survey data.
        </p>
      ),
    },
    {
      question: "Should drone and twilight photos count toward the total?",
      answerText:
        "Plan as if they do. Aerials and twilight shots are uploaded as listing photos like any other image, so leave room in the count for a few aerials and a twilight hero shot alongside the interiors, and check how your MLS counts them.",
      answer: (
        <p>
          Plan as if they do. Aerials and twilight shots are uploaded as listing photos like any other image, so leave
          room in the count for a few aerials and a twilight hero shot alongside the interiors, and check how your MLS
          counts them.
        </p>
      ),
    },
  ],
  related: ["how-to-prepare-home-for-real-estate-photos", "how-to-photograph-small-rooms", "fastest-way-to-deliver-real-estate-photos"],
  cta: {
    title: "Deliver every listing in a branded gallery, ready for the MLS.",
    body: "Send full-size and MLS-size downloads from one link, unlocked once the balance is paid, and keep every listing's photos organized by project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
