import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Plane, ShieldCheck } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { marketingPageMetadata, MARKETING_HELLO_EMAIL, MARKETING_SUPPORT_EMAIL } from "@/lib/marketing";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { founderPerson, jsonLdString } from "@/lib/blog/structured-data";
import { graph, webPageNode } from "@/lib/marketing-jsonld";
import { getCanonicalSiteUrl, SITE } from "@/lib/site-metadata";
import { FinalCta, Section, TrialButton, TrialFacts } from "@/components/solutions/solution-sections";
import { Testimonials } from "@/components/marketing/testimonials";

/**
 * /about: who builds ShootPortal and why. Founder details stay inside what is already public
 * (blog author bio): no income, no customer counts, no dates on early jobs.
 */

const PATH = "/about";
const TITLE = "About ShootPortal and Its Founder";
const DESCRIPTION =
  "ShootPortal is built by Jackson Bridges, an FAA Part 107 drone pilot who runs a real estate and aerial media business on the Gulf Coast. Here's why.";

export const revalidate = 300;
export const metadata: Metadata = marketingPageMetadata({
    fileOgImage: true, title: TITLE, description: DESCRIPTION, path: PATH });

const PRINCIPLES = [
  {
    title: "One plan, everything included",
    body: "Small media businesses shouldn't pay for six tools or unlock features one tier at a time. Every ShootPortal account gets every feature.",
  },
  {
    title: "Your clients, your money",
    body: "Payments go straight to your own Stripe account and ShootPortal takes 0% of them. Property websites you sell to agents are yours to price.",
  },
  {
    title: "Built from real jobs",
    body: "Features start from problems on actual shoots: reschedules, travel fees, revision rounds, late payments and agents who need files today.",
  },
  {
    title: "Honest about the limits",
    body: "No contract templates (you can e-sign your own PDFs), no print sales, no MLS syndication. The features page lists what ShootPortal doesn't do, so you can decide before you switch.",
  },
];

export default async function AboutPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();
  const base = getCanonicalSiteUrl();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLdString(
              graph(
                {
                  ...webPageNode(PATH, "About ShootPortal", DESCRIPTION, [{ name: "About", path: PATH }])[0],
                  "@type": "AboutPage",
                  mainEntity: { "@id": `${base}/about#founder` },
                },
                webPageNode(PATH, "About ShootPortal", DESCRIPTION, [{ name: "About", path: PATH }]).slice(1),
                {
                  ...founderPerson(base),
                  description:
                    "Founder and developer of ShootPortal. Owns Swift Aerial Media, a drone and real estate photography business on the Gulf Coast.",
                  worksFor: { "@id": `${base}/#organization` },
                  homeLocation: { "@type": "Place", name: "Gulf Coast, Alabama, United States" },
                  knowsAbout: ["Real estate photography", "Drone photography", "Aerial videography", "Photography business software"],
                },
              ),
            ),
          }}
        />

        <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white">
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 60% at 80% 0%, rgba(99,102,241,0.12), transparent 60%)" }} aria-hidden />
          <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#4F46E5]">About</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#0F172A] sm:text-5xl">Built by a working photographer, for working photographers</h1>
            <p className="mt-5 text-lg leading-relaxed text-[#475569]">{SITE.definition}</p>
            <div className="mt-8">
              <TrialButton ctaId="about:hero" trialDays={ctx.trialDays} />
            </div>
            <TrialFacts trialDays={ctx.trialDays} className="mt-4" />
          </div>
        </section>

        <Section eyebrow="The founder" title="Hi, I'm Jackson" align="left">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[18rem_1fr]">
            <aside className="h-fit rounded-3xl border border-[#E2E8F0] bg-white p-6">
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#312E81] text-2xl font-semibold text-white" aria-hidden>
                JB
              </span>
              <p className="mt-4 text-lg font-semibold text-[#0F172A]">Jackson Bridges</p>
              <p className="text-sm text-[#475569]">Founder &amp; Developer, ShootPortal</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                <li className="flex gap-2">
                  <Plane className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                  Owner of Swift Aerial Media
                </li>
                <li className="flex gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                  FAA Part 107 certified drone pilot
                </li>
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                  Gulf Coast, Alabama
                </li>
              </ul>
            </aside>
            <div className="space-y-5 text-base leading-relaxed text-[#334155]">
              <p>
                I run Swift Aerial Media, a drone and real estate photography business on the Gulf Coast: beach condos, listings and golf
                course flyovers. ShootPortal started as the tool I needed for that business.
              </p>
              <p>
                The first piece was a free instant quote on my own website. Agents could pick their services and see a price right away,
                and it helped me stand out from photographers who made them wait for a reply.
              </p>
              <p>
                The second was delivery. I was sending finished work through Google Drive links, and it never looked as professional as the
                photos did. It&apos;s hard to charge what your work is worth when the handoff looks like a shared folder. So I built a branded
                portal where clients approve, pay and download in one place.
              </p>
              <p>
                Something surprised me after that: clients started complimenting my process as much as my photos. Booking was easy, they
                always knew where their job stood, and the files showed up looking polished. That&apos;s the part of the business ShootPortal
                is for.
              </p>
              <p>
                Today it covers the whole job: your website and city pages, Instant Booking, estimates, the calendar, editing, video review,
                delivery and payments, plus property websites you can sell to agents. I still shoot, and I run my own jobs on ShootPortal.
              </p>
            </div>
          </div>
        </Section>

        <Section eyebrow="How we build" title="What ShootPortal stands for" tone="cloud">
          <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="text-lg font-semibold text-[#0F172A]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{p.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center text-sm text-[#475569]">
            See <Link href="/features" className="font-semibold text-[#4F46E5] hover:underline">every feature</Link> and{" "}
            <Link href="/features#not-included" className="font-semibold text-[#4F46E5] hover:underline">what&apos;s not included</Link>.
          </p>
        </Section>

        <Section eyebrow="Contact" title="Talk to a person">
          <div className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
            <a href={`mailto:${MARKETING_HELLO_EMAIL}`} className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#C7D2FE]">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>
                <span className="block font-semibold text-[#0F172A]">Questions before you start</span>
                <span className="mt-0.5 block text-sm text-[#475569]">{MARKETING_HELLO_EMAIL}</span>
              </span>
            </a>
            <a href={`mailto:${MARKETING_SUPPORT_EMAIL}`} className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 hover:border-[#C7D2FE]">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#4F46E5]" aria-hidden />
              <span>
                <span className="block font-semibold text-[#0F172A]">Help with your account</span>
                <span className="mt-0.5 block text-sm text-[#475569]">{MARKETING_SUPPORT_EMAIL}</span>
              </span>
            </a>
          </div>
          <p className="mt-6 text-center text-sm text-[#475569]">
            Email either address and a real person replies.
          </p>
        </Section>

        <Testimonials />

        <FinalCta
          ctaId="about:final"
          ctx={ctx}
          title="Run your next shoot on ShootPortal"
          body="Start free, add your logo and services, and your website, booking form and client portal are live in about 10 minutes."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
