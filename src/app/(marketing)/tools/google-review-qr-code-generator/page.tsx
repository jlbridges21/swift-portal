import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getArticle } from "@/lib/blog/registry";
import { jsonLdString } from "@/lib/blog/structured-data";
import { faqNode, graph, webAppNode, webPageNode } from "@/lib/marketing-jsonld";
import { getTool } from "@/lib/tools/registry";
import { GBP_REVIEW_LINK_HELP, GBP_REVIEW_TIPS, MAPS_CONTENT_POLICY, MAPS_URLS_DOCS, PLACE_ID_DOCS, PLACE_ID_FINDER } from "@/lib/tools/review-link";
import { ReviewQrGenerator } from "@/components/tools/review-qr-generator";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("review-qr");

/** Sources, checked December 16, 2026: see src/lib/tools/review-link.ts. */

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const FAQ = [
  {
    q: "How do I get my Google review link?",
    a: "On a computer, open your Business Profile, select Read Reviews, then Get more reviews, and select Copy. That's the route Google documents in its Business Profile help. Paste the link into the generator above to turn it into a QR code.",
  },
  {
    q: "Can I make a review link from my Place ID?",
    a: "Yes. Find your Place ID with Google's Place ID Finder and paste it above. The tool can build Google's documented Maps link, which opens your listing, or the widely used writereview link, which opens the review box directly. Google doesn't document the second format, so test it before you print it.",
  },
  {
    q: "Can I offer a discount for a Google review?",
    a: "No. Google's Business Profile help and its Maps content policy both prohibit offering incentives, such as discounts or free services, in exchange for reviews. Ask every client the same way and accept whatever they write.",
  },
  {
    q: "Can I only ask happy clients for reviews?",
    a: "Google's Maps content policy says businesses must not selectively solicit positive reviews or discourage negative ones. Send the same request to every client after delivery, not just the ones you expect to be happy.",
  },
  {
    q: "What size should a review QR code be?",
    a: "For a business card or flyer, the 1024 or 2048 pixel PNG gives sharp results. For signs and banners, use the SVG, which scales to any size. Keep the black-on-white colors and the white border around the code, and scan the printed result with your phone before printing a batch.",
  },
  {
    q: "Is the link or QR code sent anywhere?",
    a: "No. The QR code is drawn in your browser with an open-source library, and your settings are saved on this device only. Nothing is sent to ShootPortal.",
  },
];

export default async function GoogleReviewQrGeneratorPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles.map((s) => getArticle(s)).filter((a): a is NonNullable<typeof a> => !!a).map((a) => ({ slug: a.slug, title: a.title }));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "Google Review Link and QR Code Generator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Google review QR code generator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Google Review Link and QR Code Generator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Google review QR code generator" }]}
          title="Google review link and QR code generator"
          intro={
            <p>
              Paste the review link from your Google Business Profile, or build one from your Place ID, and get a QR code to print on cards, flyers and
              leave-behinds. Download a PNG or SVG with a short label. Made in your browser.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <ReviewQrGenerator />
          </div>
        </section>

        <Guide title="Two ways to get your review link">
          <h3>From your Business Profile (recommended)</h3>
          <p>
            Google&apos;s help article <Ext href={GBP_REVIEW_LINK_HELP}>Create a Google link or QR code to request reviews</Ext> describes the official
            route: open your Business Profile, select <strong>Read Reviews</strong>, then <strong>Get more reviews</strong>, and select{" "}
            <strong>Copy</strong>. Google notes that its own review QR codes can only be made in a computer browser, not on a phone. The link it gives you
            is the one Google supports, so it&apos;s the best choice for anything you print. You can use Google&apos;s QR code as is, or paste the link
            here to get a labeled code in the size you need.
          </p>
          <h3>From your Place ID</h3>
          <p>
            Every business on Google Maps has a Place ID, a unique identifier described in Google&apos;s <Ext href={PLACE_ID_DOCS}>Place IDs</Ext>{" "}
            documentation. Search your business in the <Ext href={PLACE_ID_FINDER}>Place ID Finder</Ext> and copy the ID it shows. The generator can
            build two links from it:
          </p>
          <ul>
            <li>
              <strong>Open the listing.</strong> Uses the search format in Google&apos;s <Ext href={MAPS_URLS_DOCS}>Maps URLs</Ext> documentation, with
              your business name and Place ID. It opens your listing, and the client taps Write a review. It&apos;s documented, so it should keep working.
            </li>
            <li>
              <strong>Open the review box.</strong> The <code>search.google.com/local/writereview?placeid=</code> link is widely shared by marketing
              tools and opens the review form directly. We couldn&apos;t find it in any Google documentation as of December 16, 2026, so treat it as
              unofficial: open it on your phone before you print it, and recheck it now and then.
            </li>
          </ul>
        </Guide>

        <Guide title="When to ask agents and clients for a review" tone="cloud">
          <p>
            Timing matters more than wording. In real estate media, the best moment is usually right after delivery, when the agent has just seen the
            photos and is sharing them with the seller. A few habits that work:
          </p>
          <ul>
            <li>
              <strong>Ask once, at delivery.</strong> Put the link in the delivery email or text, with one line asking for an honest review. Google&apos;s{" "}
              <Ext href={GBP_REVIEW_TIPS}>tips to get more reviews</Ext> suggest the same kind of reminder, in thank-you emails and receipts.
            </li>
            <li>
              <strong>Follow up once.</strong> If an agent you work with often hasn&apos;t left one, a single reminder after their listing goes live is
              reasonable. More than that starts to feel like pressure.
            </li>
            <li>
              <strong>Make it easy in person.</strong> A QR code on your business card or a small card left at the property lets someone review from
              their phone in a few seconds.
            </li>
            <li>
              <strong>Reply to reviews.</strong> A short, specific thank-you shows other agents you pay attention. Keep replies conversational, not
              promotional.
            </li>
          </ul>
          <p>
            For a full approach, including what to say to agents who send you repeat work, read{" "}
            <Link href="/blog/how-to-get-reviews-from-real-estate-agents">how to get reviews from real estate agents</Link>.
          </p>
        </Guide>

        <Guide title="Follow Google's review rules">
          <p>
            Google can remove reviews that break its content policy. The rules that matter most for a
            photographer asking for reviews, from Google&apos;s <Ext href={MAPS_CONTENT_POLICY}>Maps user-generated content policy</Ext> and its
            Business Profile help (checked December 16, 2026):
          </p>
          <ul>
            <li>
              <strong>No incentives.</strong> Don&apos;t offer payment, discounts, free edits, free services or anything else in exchange for a review, or
              for changing or removing one.
            </li>
            <li>
              <strong>No selective asking.</strong> Don&apos;t only ask clients you expect to be happy, and don&apos;t discourage negative reviews.
            </li>
            <li>
              <strong>No conflicts of interest.</strong> Reviews from you, your employees or contractors, or people posting for you aren&apos;t allowed.
            </li>
            <li>
              <strong>Real experiences only.</strong> A review has to reflect a genuine experience with your business.
            </li>
          </ul>
          <p>
            The message in the generator asks for an honest review and offers nothing in return, which keeps you inside these rules. Google updates its
            policies, so check the linked pages before you start a new campaign. This page isn&apos;t legal advice.
          </p>
        </Guide>

        <Guide title="Printing a review QR code that scans" tone="cloud">
          <ul>
            <li>
              <strong>Keep it black on white.</strong> High contrast scans in poor light. Colored or inverted codes fail more often.
            </li>
            <li>
              <strong>Keep the white border.</strong> The quiet zone around the code helps phones find it. The downloads include it.
            </li>
            <li>
              <strong>Size it for the distance.</strong> Small codes are fine up close, as long as they scan. Longer links make denser codes, so a
              Business Profile link prints smaller than a Place ID link. For signs read from across a room, go much bigger and use the SVG.
            </li>
            <li>
              <strong>Say what it does.</strong> A short label like &quot;Scan to review us on Google&quot; gets more scans than a bare code.
            </li>
            <li>
              <strong>Test the printed proof.</strong> Scan it with an iPhone and an Android phone if you can, before printing a batch.
            </li>
          </ul>
        </Guide>

        <Guide title="Reviews inside ShootPortal">
          <p>
            ShootPortal&apos;s SEO and Visibility dashboard includes a Google Business Profile setup guide and a review link with a QR code: save your link
            once, then copy it, copy a ready request message or download the QR code. Sending is manual, by copy and paste. ShootPortal doesn&apos;t send
            automatic review requests, and it doesn&apos;t copy Google reviews onto your website; your site can link out to your Google reviews instead.
            Read more about <Link href="/local-seo-for-photographers">local SEO for photographers</Link> or our guide to the{" "}
            <Link href="/blog/google-business-profile-for-photographers">Google Business Profile for photographers</Link>.
          </p>
        </Guide>

        <Section eyebrow="FAQ" title="Google review link questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["name-generator", "real-estate-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:review-qr:final"
            ctx={ctx}
            title="Keep your review link where you deliver the work."
            body={`ShootPortal keeps your Google review link and QR code next to your website and Search Console data, and delivers every shoot in your branded portal, where you can ask for the review.${ctx.studioMonthly ? ` One plan, ${ctx.studioMonthly} a month.` : ""}`}
            secondary={{ href: "/local-seo-for-photographers", label: "Local SEO tools" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}
