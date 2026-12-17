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

const CRMLS_PHOTO_FAQ = "https://kb.crmls.org/wp-content/uploads/2019/04/2026_Photographs_and_Media_FAQs.pdf";
const CRMLS_ALTERED = "https://kb.crmls.org/knowledgebase/digitally-altered-images-faqs/";
const ARMLS_WATERMARKS = "https://armls.com/watermarks";
const STELLAR_PHOTOS = "https://stellarmls.com/photorules";
const CANOPY_STAGING =
  "https://support.canopymls.com/kb/article/104-digital-images-virtual-staging-and-unauthorized-use-of-listing-content";
const CA_10140_8 =
  "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=10140.8";
const CA_DRE_ADVISORY = "https://www.dre.ca.gov/Licensees/Advisories/Advisory_2026_03_17_AI_in_California_Real_Estate.html";
const NAR_CODE = "https://www.nar.realtor/about-nar/governing-documents/code-of-ethics/2026-code-of-ethics-standards-of-practice";
const FAIR_HOUSING_ADS = "https://www.law.cornell.edu/cfr/text/24/100.75";

export const article: BlogArticle = {
  slug: "mls-photo-rules",
  title: "MLS photo rules: branding, edits, people and what gets photos removed",
  seoTitle: "MLS photo rules: branding, people, edits and removals",
  description:
    "Most MLSs ban branding in listing photos, and CRMLS fines it with no warning. See the rules on people, staging and edits, plus a pre-upload checklist.",
  excerpt:
    "Size rules are easy. Content rules are where listing photos get pulled: logos and signs, people in the frame, virtual staging without a label, and edits that change the property. This guide collects the rules published by several large MLSs and California's new altered-image law, and turns them into a delivery checklist for photographers.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-28",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "mls photo rules",
  secondaryKeywords: [
    "mls photo branding rules",
    "can you have people in mls photos",
    "virtual staging mls disclosure",
    "digitally altered listing photos",
    "mls photo violations",
    "unbranded listing photos",
    "california ab 723 listing photos",
    "mls watermark rules",
  ],
  readingMinutes: 9,
  cover: {
    variant: "checklist",
    tint: "rose",
    label: "Guide",
    alt: "Illustration of a checklist next to a listing photo on a rose background",
  },
  quickAnswer: {
    heading: "What are the main MLS photo rules?",
    points: [
      <>
        <strong>No branding.</strong> Logos, watermarks, contact details, yard signs and text overlays are banned by most
        MLSs. CRMLS treats a For Sale sign as branding and fines it without a warning.
      </>,
      <>
        <strong>No people</strong>, or only incidental ones in the background, depending on the MLS. Stellar MLS bans
        lifestyle photos featuring people outright.
      </>,
      <>
        <strong>Label altered photos.</strong> Virtual staging and edits that add, remove or change elements must be
        disclosed, and several MLSs want the unedited original right next to it.
      </>,
      <>
        <strong>Routine edits are fine:</strong> exposure, white balance, color, straightening and cropping, as long as
        they don&apos;t change how the property is represented.
      </>,
      <>
        <strong>Have written rights.</strong> MLSs require the listing agent to hold a license for every photo, and some
        ban reusing photos from an old listing.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>MLS photo rules</strong> come down to four things: no branding, no people, honest edits with disclosure,
        and written rights to every image. Break one and the photo is removed, and at some MLSs the listing agent is
        fined, often before anyone warns them.
      </p>
      <p>
        Every MLS writes its own rules, so there is no single national rulebook. But the large MLSs publish similar
        language, and California added a state law on digitally altered listing photos that took effect January 1, 2026.
        This guide collects what those published rules say, shows where they differ, and ends with a checklist you can
        run before every delivery. If you&apos;re looking for pixel dimensions and file sizes instead, see{" "}
        <BlogLink slug="mls-photo-size-requirements">MLS photo size requirements</BlogLink>.
      </p>
      <Callout tone="note" title="Rules vary by MLS and change often">
        <p>
          The examples below come from each MLS&apos;s own published pages, checked December 16, 2026. Your agent&apos;s
          MLS may be stricter or looser. Ask agents which MLS they list in and read its current rules. This is not legal
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "who-sets-rules",
      title: "Who sets MLS photo rules, and why do they matter to photographers?",
      tocLabel: "Who sets the rules",
      body: () => (
        <>
          <p>
            Each multiple listing service writes and enforces its own rules for its subscribers: the listing agents and
            brokers. You, the photographer, are not the one who gets cited. But the agent uploads your files, and when a
            photo is pulled or fined, the problem lands on your delivery. Agents remember which photographer cost them a
            fine.
          </p>
          <p>
            Agents who are REALTORS® are also bound by the NAR Code of Ethics. Article 12 says they must present a true
            picture in their advertising, and Standard of Practice 12-10 bars misleading images (
            <Ext href={NAR_CODE}>NAR Code of Ethics and Standards of Practice</Ext>). That ethics duty sits on top of the
            MLS rules, which is why heavy-handed edits can cause trouble even in an MLS with loose written rules.
          </p>
          <ComparisonTable
            caption="Published photo content rules at four large MLSs"
            columns={["MLS", "Branding", "People", "Altered or staged photos"]}
            rows={[
              [
                <Ext key="c" href={CRMLS_PHOTO_FAQ}>CRMLS (California)</Ext>,
                "Banned, including For Sale signs and identifiable persons tied to the agent. Citation and immediate fine.",
                "Identifiable persons count as branding",
                <span key="c2">
                  Label in the photo description; original immediately before or after. Warning, then $250 fine (
                  <Ext href={CRMLS_ALTERED}>CRMLS altered-images FAQ</Ext>)
                </span>,
              ],
              [
                <Ext key="a" href={ARMLS_WATERMARKS}>ARMLS (Arizona)</Ext>,
                "No contact info, names, websites or text overlays. Only ARMLS-provided watermarks.",
                "Not allowed unless in the background (for example, a photo in a frame)",
                "Virtual staging allowed; ARMLS-approved staging watermark is optional",
              ],
              [
                <Ext key="s" href={STELLAR_PHOTOS}>Stellar MLS (Florida)</Ext>,
                "See full rules",
                "Lifestyle photos or tours featuring people are not allowed",
                "Staging may change furnishings that don't convey; can't remove utility lines, change paint or hide flaws",
              ],
              [
                <Ext key="n" href={CANOPY_STAGING}>Canopy MLS (North Carolina)</Ext>,
                "No company, agent or seller contact info in photos or captions",
                "See full rules",
                "Disclosure must be on the image itself; captions alone don't count. Unstaged original before or after",
              ],
            ]}
            note="Summarized from each MLS's published page, checked December 16, 2026. Read the full rules before relying on them."
          />
        </>
      ),
    },
    {
      id: "branding",
      title: "What counts as branding in MLS photos?",
      tocLabel: "Branding",
      body: () => (
        <>
          <p>
            Branding is anything in the media that identifies the agent, brokerage or another business. CRMLS spells it
            out: signs, contact information, identifiable persons, logos, slogans, catchphrases, external links, team
            names, or anything else tied to the broker or agent (
            <Ext href={CRMLS_PHOTO_FAQ}>CRMLS Photographs and Media FAQs</Ext>, updated May 18, 2026). Because a branded
            photo is advertising the moment it publishes, CRMLS skips the warning and issues a citation with an
            immediate fine.
          </p>
          <p>For a photographer, the common branding traps are:</p>
          <ul>
            <li>
              <strong>The yard sign.</strong> A For Sale or brokerage sign in the front exterior counts as branding at
              CRMLS. Shoot around it, ask the agent to pull it for the shoot, or remove it in editing (removing a
              temporary sign is not changing the property).
            </li>
            <li>
              <strong>Your own <BlogLink slug="how-to-watermark-photos-for-clients">watermark</BlogLink> or logo.</strong> A photographer credit is still a business name on the image.
              ARMLS allows only its own watermark and bans adding text to photos except to mark location features (
              <Ext href={ARMLS_WATERMARKS}>ARMLS Rule 8.23</Ext>).
            </li>
            <li>
              <strong>Text overlays and QR codes.</strong> &quot;Just listed&quot; banners, phone numbers and QR codes
              belong on social graphics and flyers, not MLS uploads.
            </li>
            <li>
              <strong>Branded video and tours.</strong> CRMLS allows YouTube links in the unbranded virtual tour field
              only when the channel carries no agent or brokerage details.
            </li>
            <li>
              <strong>Reflections.</strong> ARMLS lists the photographer visible in a mirror as a violation. Check
              mirrors, ovens, TV screens and glass doors.
            </li>
          </ul>
          <p>
            The fix is to deliver two sets: an unbranded MLS set and, if the agent wants it, a branded marketing set. The
            glossary entry on <SiteLink href="/glossary#branded-unbranded">branded vs unbranded media</SiteLink> covers
            where each version is allowed.
          </p>
        </>
      ),
    },
    {
      id: "people-pets",
      title: "Can people or pets appear in MLS photos?",
      tocLabel: "People and pets",
      body: () => (
        <>
          <p>
            Usually not. ARMLS says media may not include people unless they are in the background, and gives examples
            like a person in a picture frame or a silhouette. Stellar MLS says lifestyle photos or virtual tours featuring
            people, including people in costume, are not allowed. CRMLS counts identifiable persons connected to the agent
            as branding.
          </p>
          <p>
            Fair housing is part of the reason. Federal rules make it unlawful to use words, photographs or illustrations
            in housing ads that signal a preference or limitation based on a protected class (
            <Ext href={FAIR_HOUSING_ADS}>24 CFR 100.75</Ext>). An MLS that bans people from listing photos removes that
            risk entirely.
          </p>
          <p>
            Pets are not named in every rulebook, but the safest approach is the same: crate or remove them for the
            shoot, and move bowls and beds out of frame. Ask sellers to clear family photos and anything with names on it
            too, for privacy as much as for rules.
          </p>
        </>
      ),
    },
    {
      id: "edits",
      title: "Which edits are allowed, and which need a disclosure?",
      tocLabel: "Edits and disclosure",
      body: () => (
        <>
          <p>
            Corrections that make a photo look like the room did are fine everywhere. Edits that add, remove or change
            elements of the property need a disclosure, and some edits are not allowed at all.
          </p>
          <p>
            California put this into law. Business and Professions Code section 10140.8, added by AB 723 and in effect
            since January 1, 2026, requires agents (and anyone acting for them) who use a digitally altered image in
            advertising to say so in a reasonably conspicuous statement on or next to the image, and to give access to the
            unaltered original through a link, URL or QR code (
            <Ext href={CA_10140_8}>Cal. Bus. &amp; Prof. Code 10140.8</Ext>;{" "}
            <Ext href={CA_DRE_ADVISORY}>California DRE advisory</Ext>). The law excludes common adjustments such as
            lighting, sharpening, white balance, color correction, angle, straightening, cropping and exposure, as long as
            they don&apos;t change the representation.
          </p>
          <ComparisonTable
            caption="How common real estate edits are usually treated"
            columns={["Edit", "Usually", "Why"]}
            rows={[
              [<>Exposure, <BlogLink slug="hdr-real-estate-photography">HDR blending</BlogLink>, white balance, color correction</>, "Allowed", "Common adjustments named in the California law"],
              ["Vertical correction, cropping, straightening", "Allowed", "Same; doesn't change the property"],
              [<><BlogLink slug="window-pull-photoshop">Window pulls</BlogLink>, flash blending</>, "Allowed", "Shows what was there, with better light"],
              [<>Removing a yard sign, <BlogLink slug="remove-clutter-real-estate-photos">car or trash can</BlogLink></>, "Allowed at most MLSs", "Temporary items, not the property. When in doubt, disclose"],
              [<>Sky replacement, <BlogLink slug="day-to-dusk-photoshop">day-to-dusk</BlogLink></>, "Check your MLS; disclose when unsure", "Changes the scene; CRMLS says err on the side of caution"],
              ["Virtual staging", "Allowed with a label and the original", "Adds elements; CRMLS, Canopy and California law require disclosure"],
              ["Changing paint, flooring or fixtures", "Often banned (Stellar) or disclosed (Canopy)", "Changes the property itself"],
              ["Removing power lines, cracks, stains or neighbors", "Banned", "Hides material facts; Canopy and Stellar both prohibit it"],
            ]}
            note="General patterns from the CRMLS, Canopy and Stellar pages and Cal. Bus. & Prof. Code 10140.8. Your MLS's text controls."
          />
          <p>
            Placement of the label differs. CRMLS wants terms like &quot;virtually staged&quot; or &quot;digitally
            altered&quot; in the photo description with the original immediately before or after, and moves from a warning
            to a $250 fine if it isn&apos;t corrected (<Ext href={CRMLS_ALTERED}>CRMLS</Ext>). Canopy MLS says a caption
            alone is not enough: the disclosure has to be visible on the image itself. That is the one place a text mark
            on an MLS photo is required rather than banned, so deliver staged files with and without the on-image label.
          </p>
          <p>
            For the craft side of these edits, see{" "}
            <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging for real estate photographers</BlogLink>{" "}
            and <BlogLink slug="sky-replacement-real-estate">sky replacement for real estate photos</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "rights-reuse",
      title: "Do MLSs require written rights to your photos?",
      tocLabel: "Rights and reuse",
      body: () => (
        <>
          <p>
            Yes. When an agent uploads photos, they promise the MLS they have the right to use them. CRMLS requires
            written permission from the photographer and says the license must let the MLS use, store, reproduce,
            display and distribute the images, with rights that are irrevocable, perpetual, royalty-free and
            sublicensable. It also notes that photographer-made license forms rarely include that language, even when they
            mention the MLS.
          </p>
          <p>
            Two practical points follow. First, put an MLS <BlogLink slug="photography-contract-template">license clause in your terms</BlogLink> that matches what your agents&apos;
            MLS requires, so the agent is covered the day you deliver. Second, expect the reuse question. CRMLS prohibits
            copying photos from an old listing into a new one, even with permission, because its watermark carries over.
            The agent needs the original files from you. The full picture on ownership and licensing is in{" "}
            <BlogLink slug="real-estate-photo-copyright">who owns real estate photos</BlogLink>.
          </p>
          <p>
            Some MLSs also set minimums. CRMLS requires at least one photo showing a substantial part of the exterior
            within two calendar days of entry, including Coming Soon listings, though it doesn&apos;t have to be the
            primary photo.
          </p>
        </>
      ),
    },
    {
      id: "checklist",
      title: "What should you check before delivering MLS photos?",
      tocLabel: "Pre-delivery checklist",
      body: () => (
        <>
          <p>Run this before every delivery. It takes a few minutes and catches nearly every removal reason above.</p>
          <Steps
            items={[
              {
                title: "Ask which MLS the listing goes in",
                body: "Put it in your booking form or job notes. Rules on people, staging labels and watermarks differ by MLS.",
              },
              {
                title: "Scan every frame for branding",
                body: "Yard signs, lockbox logos, agent cars, brokerage folders on counters, your watermark, text overlays and QR codes.",
              },
              {
                title: "Check for people, pets and reflections",
                body: "Mirrors, glass doors, ovens and TV screens. Remove or reshoot anything identifiable.",
              },
              {
                title: "Sort edits into routine and altered",
                body: "Exposure, color and straightening need nothing. Staging, sky swaps and removed objects get a label and an unedited original.",
              },
              {
                title: "Deliver labeled pairs",
                body: "Name files so the original sits next to the altered version, for example 07-living.jpg and 07-living-virtually-staged.jpg, and tell the agent where each label goes.",
              },
              {
                title: "Deliver MLS-sized, unbranded files",
                body: "Separate from any branded social graphics, sized to the MLS limits.",
              },
              {
                title: "Include the license",
                body: "A written license that covers MLS use, in the terms the agent accepted or with the delivery.",
              },
            ]}
          />
          <p>
            The free <SiteLink href="/tools/mls-photo-resizer">MLS photo resizer</SiteLink> handles the sizing step if
            your editor doesn&apos;t export to MLS dimensions.
          </p>
          <ProductCallout title="Deliver an MLS-size set and an unbranded property website from one project">
            <p>
              In ShootPortal, agents download each photo or the whole gallery in an MLS size (fit within 2048 px) or the
              full-size original, so they never upload a 40 MB file. If you sell property websites, one switch hides the
              agent block and logo for an unbranded version. It&apos;s the same site, so the branded and unbranded versions
              can&apos;t both be live at once.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Branding includes signs, logos, contact details, text overlays and your own watermark.</>,
              <>Most MLSs ban people in photos; fair housing ad rules are part of the reason.</>,
              <>Routine corrections are fine. Staging and changed elements need a label and the original.</>,
              <>California law has required disclosure of altered listing images since January 1, 2026.</>,
              <>Agents need written rights that match their MLS&apos;s license language.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I put my watermark on MLS photos?",
      answerText:
        "Usually not. Most MLSs treat any business name or logo on a listing photo as branding. ARMLS allows only its own watermark, and CRMLS fines branding without a warning. Deliver a clean MLS set and keep credits for social graphics where the agent agrees to them.",
      answer: (
        <p>
          Usually not. Most MLSs treat any business name or logo on a listing photo as branding. ARMLS allows only its
          own watermark, and CRMLS fines branding without a warning. Deliver a clean MLS set and keep credits for social
          graphics where the agent agrees to them.
        </p>
      ),
    },
    {
      question: "Is removing a yard sign or a car considered digital alteration?",
      answerText:
        "Generally no, because temporary items are not part of the property, and a For Sale sign must be removed anyway at MLSs like CRMLS that treat it as branding. California's law targets edits that change how the property is represented, such as fixtures, walls, landscaping or neighboring properties. When unsure, CRMLS advises erring on the side of disclosure.",
      answer: (
        <p>
          Generally no, because temporary items are not part of the property, and a For Sale sign must be removed anyway at
          MLSs like CRMLS that treat it as branding. California&apos;s law targets edits that change how the property is
          represented, such as fixtures, walls, landscaping or neighboring properties. When unsure, CRMLS advises erring
          on the side of disclosure.
        </p>
      ),
    },
    {
      question: "Do I need to label virtually staged photos?",
      answerText:
        "Yes, in nearly every MLS that addresses it. CRMLS wants a label like Virtually Staged in the photo description with the original immediately before or after. Canopy MLS requires the disclosure on the image itself. In California, state law also requires a disclosure and access to the unaltered original.",
      answer: (
        <p>
          Yes, in nearly every MLS that addresses it. CRMLS wants a label like &quot;Virtually Staged&quot; in the photo
          description with the original immediately before or after. Canopy MLS requires the disclosure on the image
          itself. In California, state law also requires a disclosure and access to the unaltered original.
        </p>
      ),
    },
    {
      question: "Who gets fined for an MLS photo violation, the photographer or the agent?",
      answerText:
        "The MLS cites its subscriber, which is the listing agent or broker, not the photographer. In practice the agent will expect you to fix the files, and repeat problems cost you the client, so build the checks into your delivery.",
      answer: (
        <p>
          The MLS cites its subscriber, which is the listing agent or broker, not the photographer. In practice the agent
          will expect you to fix the files, and repeat problems cost you the client, so build the checks into your
          delivery.
        </p>
      ),
    },
    {
      question: "Can the agent reuse my photos when the home is relisted?",
      answerText:
        "Only if your license allows it and the MLS permits it. CRMLS prohibits copying photos from an old listing even with permission, because its watermark carries over; the agent must upload original files. Spell out relisting and reuse in your license terms.",
      answer: (
        <p>
          Only if your license allows it and the MLS permits it. CRMLS prohibits copying photos from an old listing even
          with permission, because its watermark carries over; the agent must upload original files. Spell out relisting
          and reuse in your license terms.
        </p>
      ),
    },
  ],
  related: ["mls-photo-size-requirements", "real-estate-photo-copyright", "virtual-staging-for-real-estate-photographers"],
  cta: {
    title: "Deliver MLS-ready photos agents can upload without a second thought.",
    body: "Give agents MLS-size and full-size downloads from one gallery, sell an unbranded property website as an add-on, and keep every job from quote to paid delivery on one project.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
