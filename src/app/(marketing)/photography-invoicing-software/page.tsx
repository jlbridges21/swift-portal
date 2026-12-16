import type { Metadata } from "next";
import Link from "next/link";
import { SearchX, Send, ShieldCheck, Unlink } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  DemoShowcase,
  FeatureSpotlight,
  GradientText,
  HowItConnects,
  PageClose,
  ProblemGrid,
  REAL_CAPTURE_NOTE,
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { FloatingChip, GalleryCard } from "@/components/solutions/solution-visuals";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { PaymentFlowDiagram } from "@/components/blog/business-diagrams";

const PAGE = getSolutionPage("invoicing");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function PhotographyInvoicingSoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          layout="stacked"
          eyebrow="Photography invoicing software"
          title={
            <>
              Photography invoicing software that <GradientText>lives on the job</GradientText>
            </>
          }
          subtitle={
            <>
              The client approves the price, pays by card, and gets a receipt, all on the project you shot. The money goes
              straight into your own Stripe account, and the balance, the files, and the payment history stay next to the job.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#money-flow", label: "See how payments flow" }}
          visual={
            <div className="relative">
              <ShowcaseImage image={MEDIA.invoicing.hero} frame="dark" priority sizes="(min-width: 1024px) 1024px, 100vw" />
              <FloatingChip icon={ShieldCheck} title="Paid to your Stripe" detail="Stripe's standard fees apply" tone="emerald" className="-top-6 right-4 hidden sm:flex" delayMs={700} />
              <p className="mt-4 text-center text-xs text-[#64748B]">{REAL_CAPTURE_NOTE}</p>
            </div>
          }
        />

        <Section
          eyebrow="Where the money gets stuck"
          title="The work is done. The money isn't in yet."
          intro="Most photographers don't have a pricing problem. They have a follow-through problem between the quote and the payment."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: Unlink, title: "Quote and invoice don't match", body: "The client approved one price by email; the invoice app has another because the travel fee went missing." },
              { icon: Send, title: "Files before money", body: "Once the download link is out, there is little reason for a busy client to pay quickly." },
              { icon: SearchX, title: "No view of who owes what", body: "Outstanding balances live in your head, a spreadsheet, and a banking app." },
            ]}
          />
        </Section>

        <DemoShowcase
          id="money-flow"
          title="From estimate to payment, on real screens"
          intro="One job, start to finish: a $650 proposal, the client's approval with a 30% deposit, the payment link sent on approval, the deposit paid with a receipt, and the $455 balance paid from the portal."
          video={MEDIA.invoicing.demo}
          points={["Official proposals with deposit terms", "The payment link goes out when the client approves", "Card, wallet or bank, straight to your Stripe"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Take your next payment through ShootPortal"
        />

        <Section eyebrow="Invoicing features" title="What you can do with payments in ShootPortal" tone="cloud">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Estimates & proposals"
              title="The price the client approved is the price they pay"
              body={
                <p>
                  Estimates and proposals are built from line items in your service catalog, with an optional travel fee calculated from the
                  driving distance. Sending a revised proposal archives the earlier one, so there is no question about which price was approved. Clients
                  approve or request changes in the portal and can download the estimate as a PDF.
                </p>
              }
              bullets={["A valid-until date shown on each proposal", "Deposit terms per proposal: a percentage or a fixed amount", "Option to let clients pay in full instead of a deposit"]}
              visual={<PaymentFlowDiagram />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Card payments"
              title="A secure checkout page, not a bank transfer request"
              body={
                <p>
                  Each payment request is a Stripe payment link. The client pays by card on Stripe Checkout, and the money goes to your own Stripe
                  account through Stripe Connect. Stripe&apos;s standard processing fees apply. Clients reach the payment from the project in their
                  portal, next to the work it pays for.
                </p>
              }
              bullets={[
                "Multiple payments per project, such as a deposit and a balance",
                "Bank payments (ACH) when your Stripe account supports them, and an optional card fee of up to 3%",
                "Mark cash or check payments as paid",
              ]}
              visual={<ShowcaseImage image={MEDIA.invoicing.clientView} />}
              caption="Your payments screen and what your client sees in their portal. Real ShootPortal screens."
            />
            <FeatureSpotlight
              eyebrow="Tracking"
              title="Know who owes you, without a spreadsheet"
              body={
                <p>
                  Every project shows its payments and what is still owed. Your dashboard lists outstanding payments, and the client list shows
                  lifetime revenue and outstanding balance for each client, with a filter for clients who owe you.
                </p>
              }
              bullets={["Receipt emails to you and the client", "A receipt page and receipt PDF with your logo for every payment", "Admin alert when a card payment fails"]}
              visual={<ShowcaseImage image={MEDIA.invoicing.dashboard} />}
              caption="The payments section of a project. Real ShootPortal screen."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Pay before download"
              title="Let clients see the work. Let payment open the downloads."
              body={
                <p>
                  Downloads can stay locked until the project reaches Delivered, and the project can move to Delivered automatically when payment
                  comes in. Clients preview photos and video in the portal right away, and the download buttons open once they pay.
                </p>
              }
              bullets={[
                <>
                  More on this: our guide to{" "}
                  <Link href="/blog/get-paid-before-delivering-real-estate-photos" className={A}>
                    getting paid before you deliver
                  </Link>
                </>,
              ]}
              visual={<GalleryCard locked />}
              caption="Illustration of a delivery with downloads locked until payment."
            />
          </div>
          <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            ShootPortal takes payment for jobs; it doesn&apos;t replace your accounting software. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="The approved proposal sets the amount, the payment sits on the same project as the shoot, and payment can open the downloads."
          links={[
            { href: "/photography-booking-software", label: "Booking and estimates" },
            { href: "/photo-video-delivery-software", label: "Delivery" },
            { href: "/photography-business-analytics", label: "Revenue and analytics" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Photography invoicing software questions"
          faq={[
            {
              q: "Does ShootPortal create PDF invoices?",
              a: (
                <p>
                  Estimates and proposals download as PDFs, and every payment gets a receipt page and receipt PDF with your logo. Invoices are
                  itemized payment requests on the project, with line items, discounts, a due date and notes, emailed with a payment link.
                  ShootPortal doesn&apos;t produce separate numbered invoice PDFs.
                </p>
              ),
            },
            {
              q: "How do clients pay?",
              a: (
                <p>
                  By card or wallet through Stripe, or by bank (ACH) if your Stripe account has it turned on. You connect your own Stripe account during setup, and payments
                  go directly to it. Stripe&apos;s standard processing fees apply, and you can pass the card fee to the client, up to 3%.
                </p>
              ),
            },
            {
              q: "Can I take a deposit and a balance?",
              a: (
                <p>
                  Yes. Require a percentage or fixed deposit when the proposal is approved, then request the balance later. A project can have several
                  payments, and the client sees what is still owed.
                </p>
              ),
            },
            {
              q: "What about cash, checks, or bank transfers?",
              a: <p>Record them with &quot;mark as paid&quot; on the payment. It updates the project and sends the receipt, just like a card payment.</p>,
            },
            {
              q: "Does it handle sales tax or connect to QuickBooks?",
              a: (
                <p>
                  No. There is no tax line and no accounting integration, and refunds are issued from your Stripe dashboard. Keep your accounting
                  software for bookkeeping and tax; use ShootPortal to get each job paid.
                </p>
              ),
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles.slice(0, 2), tools: ["quote-builder"], resources: ["photography-invoice"] }}
          finalTitle="Get your next job paid from the project"
          finalBody="Send a proposal, collect a deposit if you want one, and let payment open the downloads, all in one place."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
