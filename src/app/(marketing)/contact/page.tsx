import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode } from "@/lib/marketing-jsonld";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { SolutionFaq, TrialButton, TrialFacts } from "@/components/solutions/solution-sections";
import {
  MARKETING_HELLO_EMAIL,
  MARKETING_SUPPORT_EMAIL,
  marketingPageMetadata,
} from "@/lib/marketing";

export const revalidate = 3600;

const DESCRIPTION =
  "Email ShootPortal sales or support. Questions before you start, or help with your account, go to a real person.";

export const metadata: Metadata = marketingPageMetadata({
  title: "Contact ShootPortal: Sales and Support",
  description: DESCRIPTION,
  path: "/contact",
});

const NEXT_LINKS = [
  { href: "/how-it-works", label: "How it works", body: "Follow one job from booking to paid delivery." },
  { href: "/pricing", label: "Pricing", body: "One plan with every feature." },
  { href: "/features", label: "Features", body: "Everything ShootPortal does, and what it doesn't." },
] as const;

export default async function ContactPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(graph(webPageNode("/contact", "Contact ShootPortal", DESCRIPTION, [{ name: "Contact", path: "/contact" }]))) }}
        />
        <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4F46E5]">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#0F172A]">
            Talk to us
          </h1>
          <p className="mt-4 text-lg text-[#475569]">
            Questions before you start, or help with your account? Email us and a real person replies.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#0F172A]">Before you start</h2>
              <p className="mt-2 text-sm text-[#475569]">
                Pricing, the free trial, or whether ShootPortal fits how you work.
              </p>
              <a
                href={`mailto:${MARKETING_HELLO_EMAIL}`}
                className="mt-4 inline-flex min-h-11 items-center text-base font-semibold text-[#4F46E5] hover:underline"
              >
                {MARKETING_HELLO_EMAIL}
              </a>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#0F172A]">Help with your account</h2>
              <p className="mt-2 text-sm text-[#475569]">
                Signing in, billing, uploads, and day-to-day help.
              </p>
              <a
                href={`mailto:${MARKETING_SUPPORT_EMAIL}`}
                className="mt-4 inline-flex min-h-11 items-center text-base font-semibold text-[#4F46E5] hover:underline"
              >
                {MARKETING_SUPPORT_EMAIL}
              </a>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-[#C7D2FE] bg-[#EEF2FF]/60 p-6 sm:p-8">
            <h2 className="text-xl font-semibold tracking-tight text-[#0F172A]">The fastest answer is often to try it</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Set up your website, booking link and client portal, then run a real job before you pay anything.
            </p>
            <div className="mt-5">
              <TrialButton ctaId="contact:trial" trialDays={ctx.trialDays} />
            </div>
            <TrialFacts trialDays={ctx.trialDays} className="mt-4" />
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {NEXT_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-white p-4 transition hover:border-[#C7D2FE] hover:bg-[#FAFBFF]"
                >
                  <span className="flex items-center justify-between text-sm font-semibold text-[#0F172A]">
                    {l.label}
                    <ArrowRight className="h-4 w-4 text-[#4F46E5] transition group-hover:translate-x-0.5" aria-hidden />
                  </span>
                  <span className="mt-1 text-sm text-[#475569]">{l.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[#E2E8F0] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <h2 className="text-center text-3xl font-semibold tracking-tight text-[#0F172A]">Common questions</h2>
            <div className="mt-10">
              <SolutionFaq
                items={[
                  {
                    q: "Is there a free trial?",
                    a: (
                      <p>
                        {ctx.trialDays > 0 ? `Yes. You get ${ctx.trialDays} days free, ` : "You can start free, "}
                        and you don&apos;t need a credit card to sign up.
                      </p>
                    ),
                  },
                  {
                    q: "Can I get help setting up?",
                    a: (
                      <p>
                        Yes. The ShootPortal Academy has short video lessons for setup, your domain, Stripe, projects and delivery. If
                        you get stuck, email <a href={`mailto:${MARKETING_SUPPORT_EMAIL}`}>{MARKETING_SUPPORT_EMAIL}</a>.
                      </p>
                    ),
                  },
                  {
                    q: "Can I keep my domain and my old links?",
                    a: <p>Yes. Connect the domain you already own, and point up to 30 old page addresses to their new pages.</p>,
                  },
                  {
                    q: "Does ShootPortal take a cut of my client payments?",
                    a: <p>No. Client payments go to your own Stripe account and ShootPortal takes 0%. Stripe&apos;s standard fees apply.</p>,
                  },
                  {
                    q: "Do you have a partner program?",
                    a: (
                      <p>
                        Yes. If you teach or advise photographers, see the <Link href="/partners">Partner Program</Link>.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </section>
      </MarketingShell>
    </BrandProvider>
  );
}
