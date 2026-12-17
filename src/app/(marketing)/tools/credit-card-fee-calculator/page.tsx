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
import { CARD_FEE_DEFAULTS, RATES_CHECKED, SOURCES, compareFees, money, pct, shootPortalCardFeeCents } from "@/lib/tools/card-fee-calc";
import { CardFeeCalculator } from "@/components/tools/card-fee-calculator";
import { Guide, RelatedNext, ToolHero } from "@/components/tools/tool-page-parts";
import { FinalCta, SECTION_X, Section, SolutionFaq } from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { Ext } from "@/components/blog/article-parts";

const TOOL = getTool("card-fee");

export const revalidate = 300;
export const metadata: Metadata = {
  ...marketingPageMetadata({ fileOgImage: true, title: TOOL.seoTitle, description: TOOL.description, path: TOOL.path }),
  keywords: [TOOL.primaryKeyword, ...TOOL.secondaryKeywords],
};

const EX_AMOUNTS = [150, 500, 1500] as const;
const EX = EX_AMOUNTS.map((amount) => ({ amount, rows: compareFees({ ...CARD_FEE_DEFAULTS, amount }) }));
const EX_IDS = ["stripe-card", "square-card", "paypal-card", "stripe-ach", "square-ach", "paypal-ach"] as const;
const EX_LABELS: Record<(typeof EX_IDS)[number], string> = {
  "stripe-card": "Stripe card",
  "square-card": "Square card (Free plan)",
  "paypal-card": "PayPal invoice, card",
  "stripe-ach": "Stripe ACH",
  "square-ach": "Square ACH (Free plan)",
  "paypal-ach": "PayPal Pay by Bank",
};
const fee500 = (id: string) => EX[1].rows.find((r) => r.id === id);
const stripe500 = fee500("stripe-card");

const FAQ = [
  {
    q: "How much does Stripe charge a photographer per invoice?",
    a: "Stripe's standard US rate for online card payments is 2.9% + 30¢, and ACH Direct Debit is 0.8% with a $5 cap. If you send invoices through Stripe Invoicing, the Starter plan adds 0.4% per paid invoice. Rates checked on stripe.com in December 2026.",
  },
  {
    q: "Is Square or PayPal cheaper than Stripe for invoices?",
    a: "On a card payment, Square Plus and Premium match Stripe at 2.9% + 30¢, Square Free charges 3.3% + 30¢, and a card paid through a PayPal invoice costs 2.99% + 49¢. For bank payments, Stripe ACH is 0.8% capped at $5, Square is 1% with a $1 minimum (capped at $10 on Plus and Premium), and PayPal Pay by Bank is 1% capped at $10. The calculator shows the exact amounts for your invoice.",
  },
  {
    q: "Can I pass credit card fees to my clients?",
    a: "Often, but with rules. Visa says a surcharge can only go on credit cards (not debit or prepaid), can't be more than your cost of accepting the card or 3%, must be disclosed to the customer and shown on the receipt, and needs 30 days' notice to your processor. Some states prohibit or limit surcharges. Check your state's current rules and your processor's terms before you start.",
  },
  {
    q: "How do I work out a fee so I still get the full invoice amount?",
    a: "Divide the invoice plus the fixed fee by one minus the percentage. For $500 at 2.9% + 30¢ that's (500 + 0.30) / 0.971, or $515.24, so the added line is $15.24. It's more than 2.9% of $500 because the processor also takes a cut of the added line.",
  },
  {
    q: "Should I offer ACH to clients?",
    a: "On larger invoices it costs much less. On a $1,500 invoice, a card payment at 2.9% + 30¢ costs $43.80, while Stripe ACH costs $5. ACH takes a few days to clear, so many photographers offer it for big jobs and keep cards for quick payments.",
  },
  {
    q: "Is anything I enter saved or sent anywhere?",
    a: "The calculator runs in your browser. The amount and settings are saved in this browser and in the page link so you can share it. Nothing is sent to ShootPortal.",
  },
];

export default async function CardFeeCalculatorPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const articles = TOOL.articles
    .map((s) => getArticle(s))
    .filter((a): a is NonNullable<typeof a> => !!a)
    .map((a) => ({ slug: a.slug, title: a.title }));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                webPageNode(TOOL.path, "Credit Card Fee Calculator for Photographers", TOOL.description, [
                  { name: "Free tools", path: "/tools" },
                  { name: "Credit card fee calculator", path: TOOL.path },
                ]),
                webAppNode(TOOL.path, "Credit Card Fee Calculator for Photographers", TOOL.description),
                faqNode(FAQ)
              )
            ),
          }}
        />

        <ToolHero
          crumbs={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Credit card fee calculator" }]}
          title="Credit card fee calculator for photographers"
          intro={
            <p>
              Type an invoice amount and see what Stripe, Square and PayPal take for a card or a bank (ACH) payment, what you keep, and what you&apos;d
              need to add to keep the full amount. Rates come from each company&apos;s own pricing page, checked {RATES_CHECKED}.
            </p>
          }
        />

        <section id="calculator" className="scroll-mt-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className={`${SECTION_X} py-10 lg:py-14`}>
            <CardFeeCalculator />
          </div>
        </section>

        <Guide title="The rates, and where they come from">
          <p>
            Each processor publishes a standard US rate: a percentage of the payment plus, for cards, a fixed amount. These are the rates the calculator
            uses for a domestic payment on an invoice or online checkout. All were checked on the official pages on {RATES_CHECKED}. Rates change, so
            follow the links before you rely on them.
          </p>
          <ul>
            <li>
              <strong>Stripe:</strong> cards 2.9% + 30¢, ACH Direct Debit 0.8% with a $5 cap (<Ext href={SOURCES.stripe}>Stripe pricing</Ext>). Stripe
              Invoicing Starter adds 0.4% per paid invoice, on top of payment pricing (<Ext href={SOURCES.stripeInvoicing}>Stripe Invoicing pricing</Ext>
              ).
            </li>
            <li>
              <strong>Square:</strong> online and invoice card payments 3.3% + 30¢ on the Free plan and 2.9% + 30¢ on Plus and Premium. ACH bank
              transfers on an invoice are 1% with a $1 minimum, capped at $10 on Plus and Premium (<Ext href={SOURCES.square}>Square pricing</Ext>,{" "}
              <Ext href={SOURCES.squareHelp}>Square processing fees</Ext>).
            </li>
            <li>
              <strong>PayPal:</strong> on an invoice, a card or Apple Pay payment is 2.99% + 49¢, PayPal, Venmo or guest checkout is 3.49% + 49¢, and Pay
              by Bank (ACH) is 1% capped at $10 (<Ext href={SOURCES.paypal}>PayPal merchant fees</Ext>, last updated November 23, 2026).
            </li>
          </ul>
          <figure className="my-6 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
            <table className="w-full min-w-[30rem] text-sm">
              <caption className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-left font-medium text-[#0F172A]">
                Fees on three invoice amounts, standard US rates
              </caption>
              <thead>
                <tr className="text-left text-xs text-[#64748B]">
                  <th scope="col" className="px-5 py-2 font-medium">
                    Method
                  </th>
                  {EX.map((e) => (
                    <th key={e.amount} scope="col" className="px-5 py-2 text-right font-medium">
                      {money(e.amount * 100)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] tabular-nums">
                {EX_IDS.map((id) => (
                  <tr key={id}>
                    <th scope="row" className="px-5 py-2.5 text-left font-medium text-[#0F172A]">
                      {EX_LABELS[id]}
                    </th>
                    {EX.map((e) => (
                      <td key={e.amount} className="px-5 py-2.5 text-right">
                        {money(e.rows.find((r) => r.id === id)?.feeCents ?? 0)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption className="border-t border-[#E2E8F0] px-5 py-2.5 text-xs text-[#64748B]">
              Excludes Stripe Invoicing&apos;s 0.4%. International cards, keyed-in cards and in-person payments are priced differently.
            </figcaption>
          </figure>
          <p>
            The fixed part matters most on small invoices: 49¢ on a {money(15000)} payment is a third of a percent on its own. The percentage matters
            most on large ones. Your processor may also charge more for international cards, cards typed in by hand, refunds or disputes; those
            aren&apos;t in the calculator, so check the pricing page for anything you use often.
          </p>
          <p>
            The pattern is clear: card fees grow with the invoice, while ACH fees stop at a cap. On a small invoice the difference is a few dollars. On a
            large one, a bank payment can save you tens of dollars per job. For a fuller comparison of the three, read{" "}
            <Link href="/blog/stripe-vs-square-vs-paypal-for-photographers">Stripe vs Square vs PayPal for photographers</Link>.
          </p>
        </Guide>

        <Guide title="Passing the fee to the client" tone="cloud">
          <h3>The math</h3>
          <p>
            If you add exactly 2.9% to a {money(50000)} invoice, the processor takes its fee on the larger total, and you end up short. To keep the full
            amount, gross it up: (invoice + fixed fee) / (1 - percentage). At Stripe&apos;s card rate that&apos;s{" "}
            {stripe500?.passCents != null ? money(stripe500.passCents) : ""} on {money(50000)}, or{" "}
            {stripe500?.passPct != null ? pct(stripe500.passPct) : ""}. Turn on &quot;Show what to add&quot; in the calculator to see it for every
            processor.
          </p>
          <h3>The rules</h3>
          <p>
            Card networks and states set rules for surcharges, and those rules change. According to{" "}
            <Ext href={SOURCES.visaSurcharge}>Visa&apos;s merchant surcharging requirements</Ext> (checked {RATES_CHECKED}):
          </p>
          <ul>
            <li>Surcharges apply to credit cards only. Debit and prepaid cards can&apos;t be surcharged.</li>
            <li>A surcharge can&apos;t be more than your cost of accepting the card, and never more than 3%.</li>
            <li>You must tell your processor 30 days before you start.</li>
            <li>You must disclose it before payment and show it as its own amount on the receipt.</li>
            <li>The same document lists Connecticut, Maine, Massachusetts and Oklahoma as states that prohibit or limit surcharging.</li>
          </ul>
          <p>
            Mastercard, American Express and Discover publish their own rules, and state laws are updated from time to time. Check the current rules for
            your state and your processor before adding a fee. This page is general information, not legal advice. Notice that a grossed-up fee at 2.9% +
            30¢ lands just above 3% on any invoice under about $2,300; the calculator flags those.
          </p>
          <h3>Other options</h3>
          <ul>
            <li>Build card costs into your prices, which avoids surcharge rules altogether.</li>
            <li>Offer ACH on large invoices, where the fee is capped.</li>
            <li>
              Take a deposit up front and the balance before delivery, so the money arrives on time. See{" "}
              <Link href="/blog/collect-deposits-online-photographers">collecting deposits online</Link>.
            </li>
          </ul>
          <p>
            To see what card fees do to the profit on a whole job, use the <Link href="/tools/photography-profit-calculator">profit per shoot
            calculator</Link>. For tracking fees at tax time, see <Link href="/blog/photography-accounting-software">photography accounting software</Link>.
          </p>
        </Guide>

        <section className="tool-page-chrome border-b border-[#E2E8F0] bg-[#0B1124]">
          <div className={`${SECTION_X} grid gap-10 py-14 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:py-20`}>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">How card fees work in ShootPortal</h2>
              <p className="mt-3 leading-relaxed text-slate-300">
                ShootPortal uses Stripe only, and payments go straight to your own Stripe account: ShootPortal takes 0% of what clients pay, and
                Stripe&apos;s own fees apply. Clients pay by card, Apple Pay or Google Pay, or ACH when your Stripe account supports it. You can choose to pass
                the card fee to the client: it grosses up 2.9% + 30¢, is capped at 3% (so {money(shootPortalCardFeeCents(500))} on a {money(50000)} payment),
                and is never added to ACH payments. ShootPortal doesn&apos;t check state surcharge rules for you, and it doesn&apos;t work with Square or
                PayPal. See{" "}
                <Link href="/photography-invoicing-software" className="font-medium text-white underline underline-offset-2">
                  photography invoicing software
                </Link>
                .
              </p>
            </div>
            <figure>
              <ShowcaseImage image={MEDIA.invoicing.clientView} frame="dark" />
              <figcaption className="mt-2 text-center text-xs text-slate-400">Real ShootPortal screens, shown with sample client data.</figcaption>
            </figure>
          </div>
        </section>

        <Section eyebrow="FAQ" title="Card fee questions">
          <SolutionFaq items={FAQ.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} />
        </Section>

        <RelatedNext tools={["profit-per-shoot", "quote-builder"]} resources={TOOL.resources} articles={articles} solution={TOOL.solution} />

        <div className="tool-page-chrome">
          <FinalCta
            ctaId="toolpage:card-fee:final"
            ctx={ctx}
            title="Get paid by card or bank, on your terms."
            body={
              ctx.studioMonthly
                ? `ShootPortal sends Stripe payment links for deposits and balances, with an optional card fee capped at 3%, for ${ctx.studioMonthly} a month. ShootPortal takes 0% of what your clients pay.`
                : "ShootPortal sends Stripe payment links for deposits and balances, with an optional card fee capped at 3%. ShootPortal takes 0% of what your clients pay."
            }
            secondary={{ href: "/photography-invoicing-software", label: "Invoicing software" }}
          />
        </div>
      </MarketingShell>
    </BrandProvider>
  );
}
