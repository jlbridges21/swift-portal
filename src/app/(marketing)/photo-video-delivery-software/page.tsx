import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, CircleDashed, Clapperboard, CreditCard, FileText, Images, Link2, MessageSquare, Package, Timer, XCircle } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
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
  Section,
  SolutionHero,
} from "@/components/solutions/solution-sections";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { FloatingChip, VideoReviewCard } from "@/components/solutions/solution-visuals";
import { PaymentFlowDiagram } from "@/components/blog/business-diagrams";
import { ProductPreview } from "@/components/blog/product-preview";

const PAGE = getSolutionPage("media-delivery");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

const linkCls = "font-medium text-[#4F46E5] underline underline-offset-2";

/** Per-item approvals on one delivery (fictional files). */
function ApprovalsCard() {
  const items = [
    { name: "Exterior_01.jpg", state: "ok" },
    { name: "Kitchen_03.jpg", state: "no", note: "Can the window be less bright? Lake view is blown out." },
    { name: "Aerial_02.jpg", state: "ok" },
    { name: "Harbor_Light_Film_v2.mp4", state: "pending" },
    { name: "Floor_plan.pdf", state: "ok" },
  ];
  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_30px_70px_-50px_rgba(15,23,42,0.6)]" aria-hidden>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#0F172A]">27 Harbor Light Lane · Review</p>
        <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">1 change requested</span>
      </div>
      <ul className="mt-4 divide-y divide-[#F1F5F9]">
        {items.map((d) => (
          <li key={d.name} className="py-3">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-[#0F172A]">
                {d.name.endsWith(".pdf") ? (
                  <FileText className="h-4 w-4 text-[#64748B]" />
                ) : d.name.endsWith(".mp4") ? (
                  <Clapperboard className="h-4 w-4 text-[#64748B]" />
                ) : (
                  <Images className="h-4 w-4 text-[#64748B]" />
                )}
                {d.name}
              </span>
              {d.state === "ok" ? (
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approved
                </span>
              ) : d.state === "no" ? (
                <span className="flex items-center gap-1 text-xs font-semibold text-rose-600">
                  <XCircle className="h-3.5 w-3.5" /> Changes requested
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs font-semibold text-[#64748B]">
                  <CircleDashed className="h-3.5 w-3.5" /> In review
                </span>
              )}
            </div>
            {d.note ? <p className="ml-6 mt-1.5 rounded-lg bg-rose-50/60 px-2.5 py-1.5 text-xs text-[#475569]">{d.note}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function PhotoVideoDeliverySoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          layout="stacked"
          eyebrow="Photo and video delivery software"
          title={
            <>
              Professional photo and video delivery, <GradientText>without the chaos</GradientText>
            </>
          }
          subtitle={
            <>
              Give every client one branded place to review, approve, pay for, and download their photos and video. No transfer links that
              expire, no &quot;which folder was it?&quot;
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#delivery-demo", label: "Watch a delivery" }}
          visual={
            <div className="relative px-1 pb-12 pt-4 text-left sm:px-6">
              <ShowcaseImage image={MEDIA.delivery.gallery} frame="dark" priority sizes="(min-width: 1024px) 1024px, 100vw" />
              <FloatingChip icon={CheckCircle2} title="24 of 24 approved" detail="Client signed off on the photos" tone="emerald" className="-top-2 left-2 sm:-left-4" />
              <FloatingChip icon={Link2} title="Share link sent" detail="Invite expires Friday" tone="sky" className="right-0 top-6 sm:-right-4" delayMs={600} />
              <FloatingChip icon={Package} title="ZIP ready" detail="Full-size + MLS (2048px)" tone="indigo" className="bottom-0 left-1/3" delayMs={1200} />
            </div>
          }
        />

        <Section
          eyebrow="The problem with folder links"
          title="A shared folder is storage. A delivery is a handoff."
          intro="Generic file sharing gets files from A to B. It doesn't know which job they belong to, whether the client liked them, or whether the invoice is paid."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: Timer, title: "Links that expire", body: "Transfer links expire before the client opens them, and the client loses the link and asks for it again next month." },
              { icon: MessageSquare, title: "Feedback everywhere", body: "Notes come back by email, text, or not at all, and video notes say \"the part in the middle\" with no timestamp." },
              { icon: CreditCard, title: "Files out before payment", body: "The invoice lives somewhere else, so the files are already downloaded by the time you ask to be paid." },
            ]}
          />
        </Section>

        <DemoShowcase
          id="delivery-demo"
          title="Organize, share, and deliver from one library"
          intro="A 30-second tour of real ShootPortal screens: every file across projects, filters by client and service, the unlock-after-payment setting, share links, and the client's download view."
          video={MEDIA.delivery.demo}
          points={["Find any file by client, service, or property", "Share with one link and control who has access", "Optional: downloads unlock once the balance is paid"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Make your next delivery in ShootPortal"
        />

        <Section eyebrow="What's included" title="Every job gets its own gallery, not another folder">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="One project, every format"
              title="Photos, video, tours, 3D, and documents together"
              body={
                <p>
                  Upload photos into folders (exteriors, interiors, aerials, twilight), add video files or YouTube embeds, drop in a Kuula 360
                  tour, and embed 3D models or maps from Matterport, Polycam, Sketchfab, DroneDeploy, Pix4D, and others. Clients choose the size
                  they need when they download, so you never export two sets by hand.
                </p>
              }
              bullets={[
                "Full-size (original) or MLS-size (2048px), one file or the whole set as a ZIP (files over 400 MB download on their own)",
                "Resumable uploads, so a dropped connection on a large video doesn't mean starting over",
                "You decide which media sections the client sees",
              ]}
              visual={<ProductPreview view="media" />}
              caption="Real ShootPortal screen: the media library with photos from every listing (sample client data)."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Approvals"
              title="Know exactly what the client approved"
              body={
                <p>
                  Clients approve or reject each deliverable and explain why in writing. When they&apos;re ready, they submit a revision request
                  and you see the full list in one place. Fix the items, upload replacements, and the client reviews again on the same project.
                </p>
              }
              bullets={["Each deliverable gets its own approval status", "Clients can heart their favorite photos"]}
              visual={<ApprovalsCard />}
              caption="Illustration of per-item approvals on one project (fictional files)."
            />
            <FeatureSpotlight
              eyebrow="Video review"
              title="Video notes tied to the exact moment"
              body={
                <p>
                  Clients comment on the moment: each note is tied to a timestamp and can be pinned to a spot on the frame. Reply in threads,
                  resolve notes as you fix them, and upload v2 on the same deliverable.
                </p>
              }
              bullets={[
                "Notifications batched, not one email per note",
                <>
                  More on{" "}
                  <Link href="/video-review-approval-software" className={linkCls}>
                    video review and approval
                  </Link>
                </>,
              ]}
              visual={<VideoReviewCard />}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Payment-linked delivery"
              title="Let them see it now. Let them download it once it's paid."
              body={
                <p>
                  Turn on &quot;Unlock downloads after delivery&quot; and clients can view and review everything right away, while downloads open
                  when the project is delivered. The final payment through Stripe Checkout, straight to your own Stripe account, can move the
                  project to Delivered automatically.
                </p>
              }
              bullets={[
                "View-only links so a co-agent, marketer, or builder can see the files without an account",
                "Email invites, one-time or reusable, with an expiry date",
              ]}
              visual={<PaymentFlowDiagram />}
            />
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-[#64748B]">
            There&apos;s no print store: if you sell prints or products from your galleries, a gallery platform is the better fit.{" "}
            <Link href="/features#not-included" className={linkCls}>
              See what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Delivery sits on the same project as the estimate, the shoot, and the invoice, so the files and the balance never drift apart."
          links={[
            { href: "/photography-client-portal", label: "Client portal" },
            { href: "/video-review-approval-software", label: "Video review" },
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          testimonials={["Brenden B.", "Jason Farrier"]}
          testimonialExcerpt="delivery"
          faqTitle="Photo and video delivery software questions"
          faq={[
            {
              q: "Can I deliver large video files?",
              a: (
                <p>
                  Yes. Each video can be up to 5 GB (MP4, MOV or M4V), and uploads are resumable, so an interrupted upload picks up where it
                  left off. The video file you upload is what the client downloads. You can also embed a YouTube link.
                </p>
              ),
            },
            {
              q: "Do clients need an account to download?",
              a: <p>{CLIENT_ACCESS_ANSWER}</p>,
            },
            {
              q: "Can I stop downloads until the client pays?",
              a: (
                <p>
                  Yes. Turn on &quot;Unlock downloads after delivery.&quot; Clients can view everything immediately; downloads open when the
                  project is delivered, which happens automatically when the final payment clears through your Stripe account (with payment
                  automation on). A deposit alone doesn&apos;t unlock them.
                </p>
              ),
            },
            {
              q: "Can clients leave feedback on photos?",
              a: (
                <p>
                  Yes. Clients approve or reject each photo or other deliverable with written feedback and can submit a revision request.
                  Time-stamped and pinned comments are for video.
                </p>
              ),
            },
            {
              q: "Can clients pick favorites or buy prints?",
              a: (
                <p>
                  Clients can heart their favorite photos in the gallery, and you see which ones they picked. There&apos;s no print store:
                  ShootPortal is built for delivering listing and commercial media, not selling prints.
                </p>
              ),
            },
          ]}
          keepReading={{
            articles: [
              "best-photo-video-delivery-platforms",
              "how-to-send-large-video-files-to-clients",
              "google-drive-vs-dropbox-photo-delivery",
              "how-to-deliver-real-estate-photos",
            ],
          }}
          finalTitle="Make your next delivery the best part of the job"
          finalBody="Upload a real project, send your client one branded link, and let review, payment, and downloads happen in one place."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
