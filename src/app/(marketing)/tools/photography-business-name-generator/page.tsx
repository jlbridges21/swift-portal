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
import { ICANN_LOOKUP, SBA_NAME_GUIDE, USPTO_SEARCH, USPTO_WHY_SEARCH } from "@/lib/tools/business-names";
import { BusinessNameGenerator } from "@/components/tools/business-name-generator";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("name-generator");

/** Sources, checked December 16, 2026: USPTO, ICANN and SBA pages linked below. */

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const FAQ = [
  {
    q: "Should my photography business name include my town?",
    a: "It can help locally, because people searching for a photographer in your area see the town right in the name. The trade-off is that it ties you to one place. If you plan to cover a whole region or several metros, a regional or non-place name grows with you.",
  },
  {
    q: "Is a name from this generator free to use?",
    a: "The generator doesn't know. It combines common words, so another business may already use a name or something close to it. Before you commit, search USPTO Trademark Search, your state's business records and the web, and look up the domain.",
  },
  {
    q: "Should I use my own name for my photography business?",
    a: "Many photographers do, and it's easy to remember and hard for anyone else to claim. It's harder to sell or to grow into a team brand later. If you might hire other shooters, a business name that isn't your own gives you more room.",
  },
  {
    q: "Does the domain have to match my business name?",
    a: "No. The SBA notes that your domain doesn't have to match your legal business name. A short, easy-to-spell domain matters more than an exact match, and many businesses add a word like media or photo when the exact name is taken.",
  },
  {
    q: "Can I register a name with an LLC and still use a different brand?",
    a: "Yes. Your legal entity name and the name you trade under can differ. Many states require you to register that trade name, often called a DBA. The SBA's business name guide explains the steps; rules vary by state.",
  },
  {
    q: "Are my ideas saved or sent anywhere?",
    a: "No. Names are generated in your browser from built-in word lists, and your shortlist is saved on this device only. Nothing is sent to ShootPortal.",
  },
];

export default async function PhotographyBusinessNameGeneratorPage() {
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
                webPageNode(TOOL.path, "Photography Business Name Generator", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Photography business name generator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Photography Business Name Generator", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Photography business name generator" }]}
          title="Photography business name generator"
          intro={
            <p>
              Name ideas for a real estate photography, drone or video business, built from your town, your region and the style you want. Star the ones
              you like, see how each reads as a web address, then run the checks before you pick.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <BusinessNameGenerator />
          </div>
        </section>

        <Guide title="What makes a good name for a media business">
          <p>
            Your clients are mostly agents, brokers and builders who will type your name into a phone, say it to a colleague and see it in a listing
            credit. A good name survives all three.
          </p>
          <ul>
            <li>
              <strong>Easy to say and spell.</strong> If you have to spell it out on the phone, it will be misspelled in emails and searches. Watch for
              ampersands, double letters and words that sound like other words.
            </li>
            <li>
              <strong>Says what you do, or leaves room to.</strong> &quot;Listing Media&quot; or &quot;Aerials&quot; tells an agent what you sell in a
              second. A broader word like &quot;Media&quot; or &quot;Visuals&quot; leaves room to add video, drone or 3D tours later.
            </li>
            <li>
              <strong>Fits where you want to grow.</strong> A town name helps locally and limits you later. A regional name (a coast, a valley, a county)
              covers more ground. A non-place name travels anywhere.
            </li>
            <li>
              <strong>Short as a web address.</strong> Under about 20 letters is easier to type and fits on a yard sign. The generator shows each name as
              a domain and a social handle so you can judge.
            </li>
            <li>
              <strong>Yours to keep.</strong> A name that&apos;s close to another photographer&apos;s in your market will confuse clients and can lead to
              a legal dispute. That&apos;s what the checks below are for.
            </li>
          </ul>
          <p>
            For more ideas by style, browse our <Link href="/blog/photography-business-name-ideas">photography business name ideas</Link>{" "}
            and <Link href="/blog/drone-business-name-ideas">drone business name ideas</Link>.
          </p>
        </Guide>

        <Guide title="How the generator works" tone="cloud">
          <p>
            It combines your town and region with curated word lists: nouns for what you do (real estate media, aerials, films) and words for the style
            you pick. Classic leans on familiar, trustworthy words. Modern uses short, clean ones. Local puts your town or region first. Premium uses words
            associated with high-end property marketing. About one in five names comes from another style, so the list doesn&apos;t feel repetitive.
          </p>
          <p>
            The list is deterministic: the same inputs always give the same names, and New names moves to the next set. Everything runs in your browser.
            The word lists avoid well-known brand names, but common words can still be part of someone else&apos;s trademark, so a name from this list is
            a starting point, not a cleared name.
          </p>
          <p>
            Local style uses landscape words like bay, ridge or pines. Only keep the ones that are true for your area: a name with &quot;Mesa&quot; in a
            coastal town will read as a mistake.
          </p>
        </Guide>

        <Guide title="Before you pick: four checks">
          <p>
            The generator can&apos;t tell you whether a name is available, and no free tool can promise that. These are the checks the US government and
            ICANN point small businesses to, all free (links checked December 16, 2026).
          </p>
          <ol>
            <li>
              <strong>Federal trademarks.</strong> Search the name and close variations in <Ext href={USPTO_SEARCH}>USPTO Trademark Search</Ext>. The
              USPTO explains in <Ext href={USPTO_WHY_SEARCH}>why search for similar trademarks</Ext> that a mark similar enough to cause a likelihood of
              confusion is one of the most common reasons applications are refused, and that its database doesn&apos;t cover state records or the wider
              market, so search those and the internet too.
            </li>
            <li>
              <strong>State business records.</strong> Your state registers entity names, usually through the Secretary of State. Another LLC with the
              same name in your state can block your filing.
            </li>
            <li>
              <strong>Domain.</strong> <Ext href={ICANN_LOOKUP}>ICANN Lookup</Ext> shows registration data for a domain, which tells you whether
              it&apos;s already registered. A registered domain may still be for sale, but don&apos;t plan around buying it.
            </li>
            <li>
              <strong>Social handles and a plain search.</strong> Check Instagram, Facebook and YouTube for the handle, and search the name plus
              &quot;photography&quot; and your state.
            </li>
          </ol>
          <p>
            The SBA&apos;s <Ext href={SBA_NAME_GUIDE}>guide to choosing a business name</Ext> walks through the four registrations that protect a name:
            entity name, trademark, DBA and domain. This is general information, not legal advice. If you plan to invest heavily in a brand, a trademark
            attorney can run a full clearance search. For the rest of the setup, see{" "}
            <Link href="/blog/how-to-start-real-estate-photography-business">how to start a real estate photography business</Link>.
          </p>
        </Guide>

        <Guide title="Putting the name to work" tone="cloud">
          <p>
            Once you&apos;ve picked a name, it needs to show up the same way everywhere: your website, your Google Business Profile, your invoices and
            the delivery links agents open. Consistency helps clients recognize you.
          </p>
          <p>
            In ShootPortal, your business name, logo and colors carry across your portal, your{" "}
            <Link href="/real-estate-photography-website">business website</Link>, property websites, invoices and emails. Every business gets an
            address on shootportal.app, and you can connect a domain you own. ShootPortal doesn&apos;t sell or register domains, so buy yours from any
            accredited registrar first.
          </p>
        </Guide>

        <Section eyebrow="FAQ" title="Business name questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["review-qr", "real-estate-pricing"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:name-generator:final"
            ctx={ctx}
            title="Found a name? Put it on a website and portal today."
            body={`ShootPortal gives your new business a branded website, client portal, booking requests, invoices and delivery under your name, on a shootportal.app address or a domain you own.${ctx.studioMonthly ? ` One plan, ${ctx.studioMonthly} a month.` : ""}`}
            secondary={{ href: "/real-estate-photography-website", label: "Website builder" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}
