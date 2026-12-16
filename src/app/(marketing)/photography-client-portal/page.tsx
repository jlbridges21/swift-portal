import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BellRing, CalendarCheck, Check, CreditCard, Download, Globe, Link2, Mail, Moon, Palette } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { CAPTURE_NOTE, DeviceDuo, PhoneFrame } from "@/components/marketing/growth/growth-parts";
import { CLIENT_ACCESS_ANSWER } from "@/lib/product-facts";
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
import { MEDIA } from "@/lib/solution-media";
import { PaymentFlowDiagram } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";

const PAGE = getSolutionPage("client-portal");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

const LINK = "font-medium text-[#4F46E5] underline underline-offset-2";

/** Studio stage names and the labels clients see for the same stage (src/lib/constants.ts). */
const STAGE_LABELS = [
  { studio: "New Request", client: "Request Received" },
  { studio: "Quote Sent", client: "Review Proposal" },
  { studio: "Proposal Approved", client: "Scheduling Your Shoot" },
  { studio: "Scheduled", client: "Shoot Scheduled" },
  { studio: "Shoot Complete", client: "Media in Production" },
  { studio: "Review", client: "Review Your Deliverables" },
  { studio: "Awaiting Payment", client: "Final Payment" },
  { studio: "Delivered", client: "Project Complete" },
];

function ConnectorHorizontal() {
  return (
    <svg viewBox="0 0 96 160" className="hidden h-auto w-full lg:block" aria-hidden>
      <path d="M6 58 H84" fill="none" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" className="mk-flow-line" />
      <path d="M78 51 L88 58 L78 65" fill="none" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M90 102 H12" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" className="mk-flow-line" />
      <path d="M18 95 L8 102 L18 109" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="48" cy="58" r="5" fill="#4F46E5" className="mk-pulse" />
      <circle cx="48" cy="102" r="5" fill="#10B981" className="mk-pulse" />
      <text x="48" y="40" textAnchor="middle" fontSize="9" fontWeight="600" fill="#4F46E5">
        updates
      </text>
      <text x="48" y="126" textAnchor="middle" fontSize="9" fontWeight="600" fill="#047857">
        approvals
      </text>
    </svg>
  );
}

function ConnectorVertical() {
  return (
    <svg viewBox="0 0 200 64" className="mx-auto block h-16 w-48 lg:hidden" aria-hidden>
      <path d="M80 4 V56" fill="none" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" className="mk-flow-line" />
      <path d="M73 50 L80 60 L87 50" fill="none" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M120 60 V8" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" className="mk-flow-line" />
      <path d="M113 14 L120 4 L127 14" fill="none" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Your board's working labels next to what the client sees for the same stage. */
function StageTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white">
      <div className="grid grid-cols-[1fr_auto_1fr] border-b border-[#E2E8F0] bg-[#F8FAFC] text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
        <p className="px-4 py-3">You see</p>
        <span className="px-2 py-3" aria-hidden />
        <p className="bg-emerald-50/60 px-4 py-3 text-emerald-700">Your client sees</p>
      </div>
      <ol className="mk-plain-list">
        {STAGE_LABELS.map((s) => (
          <li key={s.studio} className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-[#F1F5F9] text-sm last:border-0">
            <span className="px-4 py-2.5 font-medium text-[#334155]">{s.studio}</span>
            <ArrowRight className="h-4 w-4 text-[#CBD5E1]" aria-label="shown to the client as" />
            <span className="bg-emerald-50/30 px-4 py-2.5 font-semibold text-[#0F172A]">{s.client}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default async function PhotographyClientPortalPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          layout="stacked"
          eyebrow="Client portal for photographers"
          title={
            <>
              A branded client portal where clients <GradientText>approve, pay and download</GradientText>
            </>
          }
          subtitle={
            <>
              One branded link where your client handles their whole job with you, from the estimate to the final download, while you work
              from your own dashboard on the same project.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#portal-demo", label: "Walk through the portal" }}
          visual={
            <div className="relative px-1 pb-12 pt-20 text-left [contain:inline-size] sm:px-4">
              <div className="grid items-center gap-2 lg:grid-cols-[1.5fr_96px_1fr] lg:gap-3">
                <div>
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    <span className="h-2 w-2 rounded-full bg-[#4F46E5]" aria-hidden />
                    Your dashboard
                  </p>
                  <ProductPreview view="studio" />
                </div>
                <div>
                  <ConnectorHorizontal />
                  <ConnectorVertical />
                </div>
                <div className="lg:-mt-6">
                  <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
                    Your client&apos;s portal
                  </p>
                  <ProductPreview view="client-portal" />
                </div>
              </div>
              <FloatingChip icon={Check} title="Estimate approved" detail="Brand photography package" tone="emerald" className="-left-1 top-0 sm:-left-4" />
              <FloatingChip icon={CalendarCheck} title="Shoot confirmed" detail="Client accepted Thu 9:00 AM" tone="indigo" className="right-0 top-0 hidden sm:flex" delayMs={500} />
              <FloatingChip icon={CreditCard} title="Payment received" detail="Paid by card through Stripe" tone="amber" className="-bottom-1 left-4 hidden sm:flex lg:left-1/4" delayMs={1000} />
              <FloatingChip icon={Download} title="Files ready" detail="Single files or one ZIP" tone="sky" className="-bottom-1 right-2" delayMs={1500} />
            </div>
          }
        />

        <Section
          eyebrow="The usual way"
          title="Why client communication gets messy"
          intro="Most photographers piece the client experience together from tools the client already has. Each one works on its own. Together they leave the client doing the organizing."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: Mail, title: "Endless email threads", body: "The estimate is in one thread, the shoot time in another, and the revision notes are buried under a reply-all." },
              { icon: Link2, title: "File links everywhere", body: "A cloud folder for photos, a different link for the video, and a third when the client asks for smaller files." },
              { icon: BellRing, title: "\"Any update?\"", body: "Clients can't see where their project stands, so they ask. You stop editing to answer." },
            ]}
          />
        </Section>

        <DemoShowcase
          id="portal-demo"
          eyebrow="What your client sees"
          title="Walk through the portal as your client"
          intro="A 22-second look at the client side: the branded landing page, their projects, progress at every step, media, and downloads."
          video={MEDIA.portal.demo}
          points={["Your client opens your branded portal", "Their projects and next steps are waiting", "Photos and video ready to review and download"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Give your clients this portal"
        />

        <Section
          tone="dark"
          eyebrow="Branded access"
          title="Your logo, your colors, your address"
          intro="Clients open a portal that looks like your business. Set it up once in the guided setup and every project inherits it."
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
            <ul className="mk-plain-list min-w-0 space-y-5">
              {[
                { icon: Palette, title: "Logo and brand color", body: "Buttons, highlights, and headers pick up your color. Your logo sits at the top of every page." },
                { icon: Moon, title: "Light or dark theme", body: "Choose the portal theme that suits your work. A dark theme flatters moody wedding or film work; light suits listings." },
                { icon: Globe, title: "Subdomain or custom domain", body: "Every studio gets yourname.shootportal.app. Connect your own domain, such as portal.yourstudio.com, with DNS verification." },
                { icon: Mail, title: "Email from your domain", body: "Client notifications can be sent from your own domain." },
              ].map((it) => {
                const Icon = it.icon;
                return (
                  <li key={it.title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#A5B4FC]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-semibold text-white">{it.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">{it.body}</p>
                    </div>
                  </li>
                );
              })}
              <li className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-slate-300">
                White-label on every plan, with no upgrade to remove our name. Your brand leads every screen your clients use.
              </li>
            </ul>
            <figure className="min-w-0">
              <PhoneFrame image={MEDIA.portal.phone} className="mx-auto w-full max-w-[280px]" />
              <figcaption className="mt-3 text-center text-xs text-slate-300">A client&apos;s portal on a phone, with the business&apos;s logo and colors. {CAPTURE_NOTE}</figcaption>
            </figure>
          </div>
        </Section>

        <Section eyebrow="What's included" title="A client portal for photographers, from estimate to download">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Stage updates"
              title="The same stage, in words your client understands"
              body={
                <p>
                  Your board uses working labels. The portal translates each one into a client-friendly stage, so a client always knows
                  what&apos;s happening and what&apos;s next. Some stage changes happen automatically; for example, a project can move to
                  Delivered as soon as the final payment clears.
                </p>
              }
              visual={<StageTable />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Messages and payments"
              title="Messages and payments on the project, not in another app"
              body={
                <>
                  <p>
                    Clients message you from the project, and you reply from your dashboard, so a question never gets separated from the job it
                    refers to. Email notifications, from ten editable templates, tell clients when there&apos;s something to approve, confirm,
                    review, or pay.
                  </p>
                  <p>
                    Request payment from the project and clients pay by card through Stripe Checkout, straight into your own Stripe account: a
                    deposit when the estimate is approved, then the balance, or the full amount.
                  </p>
                </>
              }
              bullets={["Clients get email receipts", "Mark cash or check payments as paid"]}
              visual={
                <div className="space-y-4">
                  <ProductPreview view="messages" />
                  <PaymentFlowDiagram />
                </div>
              }
              caption="Real ShootPortal screen: a client conversation next to the project timeline (sample client data)."
            />
            <FeatureSpotlight
              eyebrow="Client access"
              title="No account to create, and share links for everyone else"
              body={
                <p>
                  The link in each project email opens the client&apos;s project, already signed in. There is no password to remember; clients
                  who want one can set a password later. Need a business partner, agent&apos;s assistant, or marketing team to see the files?
                  Send a view-only link or an email invite, one-time or reusable, with an expiry date. Nobody needs an account.
                </p>
              }
              bullets={["You decide which media sections a client sees", "You decide whether downloads wait for payment"]}
              visual={<DeviceDuo desktop={MEDIA.portal.desktop} phone={MEDIA.portal.phone} url="yourbusiness.shootportal.app/dashboard/projects" />}
              caption={`A delivered listing in the client's portal, on a laptop and a phone. ${REAL_CAPTURE_NOTE}`}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Deliverables"
              title="More than a gallery: every deliverable, one place"
              body={
                <p>
                  Photos, video, 360 tours, 3D, and documents arrive in the same portal the client has used since the estimate. Clients approve
                  each item or send written feedback, then download full-size (original) or MLS-size (2048px) versions, one at a time or as a
                  ZIP. Video clients leave time-stamped comments, optionally pinned to a spot in the frame.
                </p>
              }
              bullets={[
                "Downloads can unlock once the final payment clears, while previews stay viewable",
                <>
                  Delivery in depth:{" "}
                  <Link href="/photo-video-delivery-software" className={LINK}>
                    photo and video delivery software
                  </Link>
                </>,
              ]}
              visual={<GalleryCard locked />}
              caption="Illustration of a delivery with downloads waiting on final payment."
            />
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-base leading-relaxed text-[#334155]">
            Built for real estate, drone and video work, and it fits any photographer or videographer who quotes, schedules and delivers
            jobs. On a phone, the portal installs to the Home Screen under your business name and icon. Comparing
            options first? Our guide to{" "}
            <Link href="/blog/best-photography-client-portals" className={LINK}>
              photography client portals
            </Link>{" "}
            compares what clients can do in ten of them.
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-[#64748B]">
            The portal doesn&apos;t do print sales, contract templates, questionnaires, or SMS. Clients can e-sign a PDF contract you send from the project.{" "}
            <Link href="/features#not-included" className={LINK}>
              See what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="The portal is the client's view of the same project you work on. Booking, payment, and delivery all happen on it, so nothing is copied between systems."
          links={[
            { href: "/photography-booking-software", label: "Booking and estimates" },
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
            { href: "/photo-video-delivery-software", label: "Photo and video delivery" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          testimonials={["Brenden B.", "Jason Farrier"]}
          testimonialExcerpt="delivery"
          faqTitle="Photography client portal questions"
          faq={[
            {
              q: "Do my clients need to create an account?",
              a: <p>{CLIENT_ACCESS_ANSWER}</p>,
            },
            {
              q: "Can I use my own domain and branding?",
              a: (
                <p>
                  Yes. Add your logo and brand colors and connect a custom domain like portal.yourstudio.com. ShootPortal is white-label on every
                  plan: emails go out under your business name, the website credit can be switched off, and there&apos;s no upcharge.
                </p>
              ),
            },
            {
              q: "Can clients pay inside the portal?",
              a: (
                <p>
                  Yes. You request payment from the project and the client pays by card through Stripe Checkout, into your own Stripe account.
                  Stripe&apos;s standard processing fees apply. Deposits on approval are optional.
                </p>
              ),
            },
            {
              q: "Can clients choose their own shoot time?",
              a: (
                <p>
                  Yes, if you turn on Instant Booking. After they send their request, clients pick from real open times, checked against your working hours, service lengths,
                  buffers, existing shoots, Google or Outlook busy times, and drive time. With it off, you offer up to three checked times and the
                  client picks one in the portal.
                </p>
              ),
            },
            {
              q: "Is there a client portal app for photographers?",
              a: (
                <p>
                  Yes. ShootPortal&apos;s client portal installs to your client&apos;s phone Home Screen under your business name and icon, so
                  there&apos;s no App Store download. Clients get email and in-app notifications; push notifications go to you and your admins. Clients open it from the link in any project email, with no account
                  or password. You run the business from the same web app in any browser on a phone, tablet or computer.
                </p>
              ),
            },
          ]}
          keepReading={{
            articles: ["how-to-create-photography-client-portal", "best-photography-client-portals"],
            tools: ["quote-builder"],
            resources: ["photography-client-questionnaire"],
          }}
          finalTitle="Give your next client one link for everything"
          finalBody="Set up your branded portal, send your next estimate through it, and let the client take it from approval to download."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
