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

const REDFIN_2013 = "https://www.redfin.com/blog/professional-photos-2013";
const NAR_PHOTOS_2013 = "https://www.nar.realtor/news/styled-staged-sold/why-you-need-to-add-more-photos-to-your-listing-now";
const NAR_2024_HIGHLIGHTS =
  "https://www.nar.realtor/sites/default/files/2024-11/2024-profile-of-home-buyers-and-sellers-highlights-11-04-2024_2.pdf";
const NAR_STAGING_2025 = "https://www.nar.realtor/sites/default/files/2025-05/2025-profile-of-home-staging-05-06-2025.pdf";
const ZG_2024 =
  "https://zillow.mediaroom.com/2024-04-16-Showcase-listings-on-Zillow-are-more-than-just-cutting-edge-featured-homes-sell-faster-and-for-more-money";
const NAR_SPENDING = "https://www.nar.realtor/magazine/real-estate-news/technology/real-estate-pros-up-spending-on-photos-videos";
const THUMBTACK = "https://www.thumbtack.com/p/real-estate-photography-prices";

export const article: BlogArticle = {
  slug: "do-professional-photos-sell-homes-faster",
  title: "Do professional photos sell homes faster? What the data says",
  seoTitle: "Do Professional Photos Sell Homes Faster? What the Data Says",
  description:
    "Redfin found homes near $400,000 with pro photos sold about three weeks faster. See every study, where the evidence is weak, and a short version for agents.",
  excerpt:
    "The honest answer to whether professional photos sell homes faster: what Redfin, an academic MLS study, Zillow and NAR's surveys actually found, where the evidence is thin, how the cost compares with the price effect, and how photographers can present the data to agents without overselling it.",
  category: "real-estate-photography",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-01",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "do professional photos sell homes faster",
  secondaryKeywords: [
    "do professional photos help sell a house",
    "professional real estate photography statistics",
    "is professional real estate photography worth it",
    "professional photos time on market",
    "real estate photos sell for more",
    "why agents should hire a real estate photographer",
  ],
  readingMinutes: 8,
  cover: {
    variant: "funnel",
    tint: "emerald",
    label: "Data Article",
    alt: "Illustration of a sales funnel on an emerald background, representing listing views turning into offers",
  },
  quickAnswer: {
    heading: "Do professional photos sell homes faster?",
    points: [
      <>
        <strong>Probably yes, for mid-priced homes.</strong> Redfin found homes around $400,000 with professional photos
        sold about three weeks faster and over $10,000 closer to list price.
      </>,
      <>
        <strong>The price effect is better documented than speed.</strong> Redfin saw $3,400 to $11,200 more relative to
        list price between $200,000 and $1 million, and no clear gain above $1 million.
      </>,
      <>
        <strong>Buyers start online:</strong> 43% of buyers said their first step was looking at listings on the internet
        (NAR, 2024).
      </>,
      <>
        <strong>Agents agree:</strong> 88% of sellers&apos; agents said photos were more or much more important to their
        clients (NAR, 2025).
      </>,
      <>
        <strong>The data is old and correlational,</strong> so present it as strong evidence, not a guarantee.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The best available evidence says professional photos help homes sell faster and closer to list price, at least in
        the middle of the market: Redfin&apos;s study found homes around $400,000 with professional photos sold about three
        weeks faster and for more than $10,000 closer to list price than homes with amateur photos. The effect faded for
        homes above $1 million, and most of the research is more than a decade old.
      </p>
      <p>
        This page is for photographers who get asked &quot;do professional photos sell homes faster, really?&quot; and for
        the agents asking. It pulls together every credible number we could verify, says plainly where the evidence is
        weak, and ends with a short version you can send to an agent without overselling.
      </p>
      <Callout tone="note" title="How to read these numbers">
        <p>
          None of these studies is a randomized experiment. Listings that get professional photos may also get better
          pricing, staging and marketing. Treat the figures as consistent evidence pointing one way, not proof of cause
          and effect. Sources were checked December 16, 2026.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "research",
      title: "What does the research say about professional photos and selling time?",
      tocLabel: "What the research says",
      body: () => (
        <>
          <ComparisonTable
            caption="Studies on listing photos, sale price and time on market"
            columns={["Source", "What was measured", "Finding"]}
            rows={[
              [
                "Redfin (2013 study)",
                "Listings shot on DSLR cameras vs amateur photos",
                "Around $400,000: about 3 weeks faster and over $10,000 more relative to list price. $200,000 to $1 million: $3,400 to $11,200 more. Above $1 million: no clear difference.",
              ],
              [
                "Redfin (same study)",
                "Photo sharpness",
                "The sharpest 10% of listing photos sold at or above list price 44% of the time, vs 13% for average sharpness.",
              ],
              [
                "Benefield, Cain and Johnson, about 4,000 homes (as reported by NAR, 2013)",
                "Number and type of MLS photos",
                "At least one photo: up to 3.9% higher price; interior photos added more than exterior. More photos also went with about 16.5 more days on market.",
              ],
              [
                "Zillow Showcase (2024)",
                "Premium listings with large photos, floor plan and 3D tour vs similar nearby listings",
                "20% more likely to get an accepted offer within 14 days; 2% higher sale price (Zillow's own data).",
              ],
            ]}
            note={
              <>
                Sources: <Ext href={REDFIN_2013}>Redfin</Ext>, <Ext href={NAR_PHOTOS_2013}>NAR (2013)</Ext>,{" "}
                <Ext href={ZG_2024}>Zillow (April 2024)</Ext>. Checked December 16, 2026.
              </>
            }
          />
          <p>
            The Redfin numbers are the most quoted, and they come from a brokerage that promotes professional photography
            as part of its own listing service, so it had a reason to publish them. They still line up with the academic study and
            with Zillow&apos;s Showcase data: better and more complete visuals go with stronger outcomes.
          </p>
          <p>
            The academic finding on time on market is the interesting wrinkle. More photos went with higher prices but also
            a longer time on market. One plausible reading is that photos attract more qualified interest and help sellers
            hold out for a better offer, but the study design can&apos;t say why. That&apos;s also why &quot;faster&quot;
            is the weaker half of the claim; &quot;closer to list price&quot; is better supported.
          </p>
        </>
      ),
    },
    {
      id: "why",
      title: "Why would better photos help a home sell faster?",
      tocLabel: "Why photos matter",
      body: () => (
        <>
          <p>
            Because the first showing happens on a phone. NAR&apos;s{" "}
            <Ext href={NAR_2024_HIGHLIGHTS}>2024 Profile of Home Buyers and Sellers</Ext> found:
          </p>
          <ul>
            <li>43% of buyers said their first step was looking at properties online.</li>
            <li>51% found the home they bought through an online search.</li>
            <li>Buyers typically viewed seven homes, two of them online only.</li>
            <li>41% of buyers found photos very useful, ahead of detailed property information (39%) and floor plans (31%).</li>
          </ul>
          <p>
            If two of seven homes are judged entirely from the listing, the photos decide whether a house makes the
            in-person list at all. Agents see the same thing from their side. In NAR&apos;s{" "}
            <Ext href={NAR_STAGING_2025}>2025 Profile of Home Staging</Ext>, 88% of sellers&apos; agents and 73% of
            buyers&apos; agents said having photos was more or much more important to their clients, well ahead of videos
            and <BlogLink slug="how-to-make-virtual-tour">virtual tours</BlogLink>. And 76% of sellers&apos; agents said they recommend professional photos to sellers before
            listing.
          </p>
          <p>
            How many photos a listing needs is its own question; the guide on{" "}
            <BlogLink slug="how-many-photos-for-real-estate-listing">how many photos a real estate listing needs</BlogLink>{" "}
            covers MLS limits and room-by-room counts.
          </p>
        </>
      ),
    },
    {
      id: "weak-spots",
      title: "Where is the evidence weak?",
      tocLabel: "Where evidence is weak",
      body: () => (
        <>
          <p>If you&apos;re going to quote these numbers to agents, know their limits:</p>
          <ul>
            <li>
              <strong>Age.</strong> The Redfin and academic studies are from 2011 to 2013, before phone cameras improved and
              before most agents expected professional photos as standard. The gap between &quot;professional&quot; and
              &quot;amateur&quot; may be smaller now, or the penalty for amateur photos may be larger. Nobody has published
              a clean update.
            </li>
            <li>
              <strong>Correlation.</strong> Agents who hire photographers may also price, stage and market better.
            </li>
            <li>
              <strong><BlogLink slug="luxury-real-estate-photography">Luxury</BlogLink>.</strong> Redfin found no clear sale-price difference above $1 million, likely because almost
              every listing at that level already has professional photos.
            </li>
            <li>
              <strong>Vendor data.</strong> Zillow&apos;s Showcase figures are Zillow&apos;s own and its releases don&apos;t
              publish the matching method.
            </li>
            <li>
              <strong>Hot markets.</strong> NAR&apos;s 2024 report put the typical seller&apos;s time on market at three
              weeks. When homes sell that fast anyway, there&apos;s less room to speed them up.
            </li>
          </ul>
          <p>
            The honest framing is this: photos are the cheapest part of listing marketing, they&apos;re what most buyers
            judge first, and the evidence that exists all points the same direction.
          </p>
        </>
      ),
    },
    {
      id: "worth-it",
      title: "Is professional photography worth the cost for a listing?",
      tocLabel: "Is it worth it",
      body: () => (
        <>
          <p>
            Compare the cost with the size of the effect. Thumbtack&apos;s{" "}
            <Ext href={THUMBTACK}>real estate photography cost guide</Ext> puts the typical national range at about $185 to
            $343 (updated October 2026), and a HomeJab analysis of more than 43,000 orders found an average of about $229
            per order (<Ext href={NAR_SPENDING}>reported by NAR in 2022</Ext>).
          </p>
          <ComparisonTable
            caption="Cost of photos vs the price effect Redfin measured"
            columns={["", "Low end", "High end"]}
            rows={[
              ["Typical photo cost (Thumbtack range)", "$185", "$343"],
              ["Redfin price effect, $200,000 to $1 million homes", "$3,400", "$11,200"],
              ["Effect divided by cost", "About 10x", "About 60x"],
            ]}
            note={
              <>
                Illustrative only: low end divided by high cost, high end divided by low cost. Sources:{" "}
                <Ext href={THUMBTACK}>Thumbtack</Ext>, <Ext href={REDFIN_2013}>Redfin</Ext>.
              </>
            }
          />
          <p>
            Even if the real effect today is a fraction of what Redfin measured, a photo package that costs a few hundred
            dollars only has to move the final price by a small amount to pay for itself. For <BlogLink slug="real-estate-photography-pricing-guide">pricing your own packages</BlogLink>, the{" "}
            <SiteLink href="/tools/real-estate-photography-pricing-calculator">real estate photography pricing calculator</SiteLink>{" "}
            helps you set a number that works for both sides.
          </p>
        </>
      ),
    },
    {
      id: "pitch",
      title: "How can photographers use this data with agents?",
      tocLabel: "Using it with agents",
      body: () => (
        <>
          <p>
            Agents don&apos;t need a lecture. They need one or two credible numbers and proof that you deliver. A simple
            approach:
          </p>
          <Steps
            items={[
              {
                title: "Lead with one number and its source",
                body: (
                  <>
                    &quot;Redfin found homes around $400,000 with professional photos sold about three weeks faster and
                    $10,000 closer to list.&quot; Link the source; agents respect that.
                  </>
                ),
              },
              {
                title: "Add the buyer behavior",
                body: <>43% of buyers start by browsing listings online, and photos are the feature they rate most useful.</>,
              },
              {
                title: "Show a before and after",
                body: (
                  <>
                    A <BlogLink slug="real-estate-photography-iphone">phone photo</BlogLink> next to your finished shot of the same room is more persuasive than any statistic.
                  </>
                ),
              },
              {
                title: "Be honest about limits",
                body: (
                  <>
                    Say it&apos;s older data and not a guarantee. Agents who sense overselling stop listening.
                  </>
                ),
              },
              {
                title: "Make the next step easy",
                body: <>A <BlogLink slug="set-up-booking-system-real-estate-photography">booking link</BlogLink> with clear prices beats &quot;let me know if you&apos;re interested.&quot;</>,
              },
            ]}
          />
          <p>
            For full outreach scripts, see the{" "}
            <BlogLink slug="cold-email-templates-real-estate-agents">email templates for real estate agents</BlogLink> and the
            broader guide on <BlogLink slug="how-to-get-real-estate-photography-clients">getting real estate photography clients</BlogLink>.
            More sourced figures on video, drones and tours are collected in the{" "}
            <BlogLink slug="real-estate-photography-statistics">real estate photography statistics</BlogLink> page.
          </p>
          <ProductCallout title="Send the proof as a link, not an attachment" href="/how-it-works">
            <p>
              In ShootPortal, share a portfolio folder or a single listing gallery as a branded link with view-only access, so
              a prospective agent sees finished work at full quality. When they book, the same agent gets an instant estimate
              and, later, their photos in a gallery with MLS-size and full-size downloads.
            </p>
          </ProductCallout>
          <p>
            The <SiteLink href="/photo-video-delivery-software">photo and video delivery</SiteLink> page shows how those
            galleries and share links look to an agent.
          </p>
          <KeyTakeaways
            items={[
              <>Redfin: around $400,000, pro photos sold about three weeks faster and $10,000 closer to list.</>,
              <>The price effect is better supported than the speed effect, and it fades above $1 million.</>,
              <>Buyers judge listings online first; agents rank photos as the most important listing visual.</>,
              <>The studies are old and correlational. Quote them with their sources and limits.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How much faster do homes with professional photos sell?",
      answerText:
        "Redfin's study found homes around $400,000 with professional photos sold about three weeks faster than comparable homes with amateur photos. That figure is from 2013 and applies to that price range; it isn't a guarantee for any single listing.",
      answer: (
        <p>
          <Ext href={REDFIN_2013}>Redfin&apos;s study</Ext> found homes around $400,000 with professional photos sold about
          three weeks faster than comparable homes with amateur photos. That figure is from 2013 and applies to that price
          range; it isn&apos;t a guarantee for any single listing.
        </p>
      ),
    },
    {
      question: "Do professional photos increase sale price?",
      answerText:
        "Redfin found homes listed between $200,000 and $1 million with professional photos sold for $3,400 to $11,200 more relative to list price, with no clear difference above $1 million. An academic study of about 4,000 homes linked listing photos to prices up to 3.9% higher.",
      answer: (
        <p>
          Redfin found homes listed between $200,000 and $1 million with professional photos sold for $3,400 to $11,200
          more relative to list price, with no clear difference above $1 million. An academic study of about 4,000 homes
          linked listing photos to prices up to 3.9% higher (<Ext href={NAR_PHOTOS_2013}>NAR</Ext>).
        </p>
      ),
    },
    {
      question: "Do more listing photos help a home sell faster?",
      answerText:
        "Not necessarily. The academic study reported by NAR found more photos went with higher prices but about 16.5 more days on market. Quality and coverage of the key rooms matter more than raw count.",
      answer: (
        <p>
          Not necessarily. The academic study reported by NAR found more photos went with higher prices but about 16.5 more
          days on market. Quality and coverage of the key rooms matter more than raw count.
        </p>
      ),
    },
    {
      question: "Is there newer data than the Redfin study?",
      answerText:
        "Not an independent study we could verify. NAR's 2024 and 2025 surveys show buyers start online and agents rank photos as the most important listing visual, and Zillow publishes its own Showcase figures, but no recent public study isolates professional photos.",
      answer: (
        <p>
          Not an independent study we could verify. NAR&apos;s 2024 and 2025 surveys show buyers start online and agents
          rank photos as the most important listing visual, and Zillow publishes its own Showcase figures, but no recent
          public study isolates professional photos.
        </p>
      ),
    },
    {
      question: "What do agents say about professional photos?",
      answerText:
        "In NAR's 2025 Profile of Home Staging, 88% of sellers' agents and 73% of buyers' agents said photos were more or much more important to their clients, and 76% of sellers' agents said they recommend professional photos before listing.",
      answer: (
        <p>
          In NAR&apos;s <Ext href={NAR_STAGING_2025}>2025 Profile of Home Staging</Ext>, 88% of sellers&apos; agents and
          73% of buyers&apos; agents said photos were more or much more important to their clients, and 76% of sellers&apos;
          agents said they recommend professional photos before listing.
        </p>
      ),
    },
  ],
  related: ["real-estate-photography-statistics", "how-many-photos-for-real-estate-listing", "how-to-get-real-estate-photography-clients"],
  cta: {
    title: "Turn the pitch into a booked shoot.",
    body: "Send agents a branded portfolio link, let them book with an instant estimate, and deliver MLS-ready photos in a gallery that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
