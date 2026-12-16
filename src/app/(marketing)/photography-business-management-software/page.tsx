import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, FileStack, Inbox, MessagesSquare, Upload } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { AppWindow, CAPTURE_NOTE, DeviceDuo } from "@/components/marketing/growth/growth-parts";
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
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("business-management");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function PhotographyBusinessManagementSoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="All-in-one photography business software"
          title={
            <>
              Photography business management software for <GradientText>video and brand work</GradientText>
            </>
          }
          subtitle={
            <>
              Send a proposal, take a deposit, collect feedback on the exact second of the film, and deliver large files in a portal
              with your brand. Built for commercial, brand, and video clients who come back with the next job.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#video-review", label: "See video review" }}
          visual={
            <div className="relative px-2 pb-10 pt-6 sm:px-4">
              <ShowcaseImage image={MEDIA.videoReview.hero} priority sizes="(min-width: 1024px) 50vw, 100vw" />
              <FloatingChip icon={Inbox} title="New request" detail="Commercial interiors · Oct 21" tone="sky" className="-left-2 top-[46%] hidden sm:-left-10 sm:flex" />
              <FloatingChip icon={CreditCard} title="Payment received" detail="Receipt emailed" tone="emerald" className="-right-1 bottom-0 hidden sm:-right-6 sm:flex" delayMs={800} />
              <p className="mt-4 text-center text-xs text-[#64748B]">{REAL_CAPTURE_NOTE}</p>
            </div>
          }
        />

        <Section
          eyebrow="The other half of the job"
          title="The shoot is the easy part"
          intro="Commercial and video jobs come with rounds of quotes, rounds of notes, and files too big to email."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: FileStack, title: "Quotes rewritten every round", body: "The client wants one more deliverable, and you retype the quote and lose track of which version they saw." },
              { icon: MessagesSquare, title: "Notes scattered across emails", body: "\"At about the 40 second mark…\" arrives in three threads, and nobody is sure which cut it was about." },
              { icon: Upload, title: "Files too big to send", body: "The final film needs a transfer service, a link that expires, and a separate invoice." },
            ]}
          />
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-[#475569]">
            Shooting listings for agents? The listing tools, like travel fees, MLS-size downloads, and property websites, are on the{" "}
            <Link href="/real-estate-photography-software" className={A}>
              real estate photography software
            </Link>{" "}
            page.
          </p>
        </Section>

        <DemoShowcase
          title="One commercial job, from inquiry to paid"
          intro="A 45-second walkthrough of real ShootPortal screens on one job: the request, a proposal approved online, the shoot on the calendar, the files and a share link, the deposit already paid, and the client paying the balance."
          video={MEDIA.drone.lifecycle}
          points={["Proposal approved online", "Deposit first, balance at delivery", "Files and share links on the same project"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Run your next job in ShootPortal"
        />

        <Section eyebrow="What's included" title="Everything a client job needs, on one project">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Proposals and deposits"
              title="Quote once, revise in versions, take a deposit"
              body={
                <p>
                  Build the proposal from your service catalog, with discounts per line or on the total. Send a new version when the scope
                  changes, with a valid-until date and a PDF. The client approves online, and a deposit, as a percent or a fixed amount, is
                  ready to pay into your own Stripe account.
                </p>
              }
              bullets={["Hide the price on a custom service and show \"Custom Quote\" instead", "The balance is requested on the same project"]}
              visual={<ShowcaseImage image={MEDIA.realEstate.twoSided} />}
              caption="Your estimate (left) and the client's approval view (right). Real ShootPortal screens."
            />
            <div id="video-review" className="scroll-mt-24">
              <FeatureSpotlight
                reverse
                eyebrow="Video review"
                title="Feedback on the exact second, version by version"
                body={
                  <p>
                    Clients pause the film and leave a comment pinned to that second. You reply, resolve it, and upload the next version on
                    the same deliverable. The client approves each deliverable or asks for changes, so you always know which cut is final.
                  </p>
                }
                bullets={[
                  <>
                    More on{" "}
                    <Link href="/video-review-approval-software" className={A}>
                      video review software
                    </Link>
                  </>,
                ]}
                visual={<ShowcaseImage image={MEDIA.videoReview.features} />}
                caption={REAL_CAPTURE_NOTE}
              />
            </div>
            <FeatureSpotlight
              eyebrow="Delivery and client portal"
              title="Large files, delivered in your brand"
              body={
                <p>
                  Upload MP4, MOV, or M4V files up to 5 GB each, with uploads that resume if the connection drops. The client opens a
                  portal with your logo and colors and downloads one file or everything as a ZIP (files over 400 MB download one at a time). Downloads can wait until
                  the final payment clears.
                </p>
              }
              bullets={[
                "Share links for a photo or a folder, with an expiry date",
                "Public video pages and an embeddable player",
                "No client account or password to create",
              ]}
              visual={<DeviceDuo desktop={MEDIA.portal.desktop} phone={MEDIA.portal.phone} url="yourbusiness.shootportal.app/dashboard/projects" />}
              caption={`What your client sees in their portal. ${CAPTURE_NOTE}`}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Team"
              title="Add a second shooter without sharing a login"
              body={
                <p>
                  Give each person their own account with the permissions their role needs, and assign them to the projects they shoot or
                  edit. Team pay builds pay statements for photographers from the shoots on the calendar.
                </p>
              }
              bullets={[
                "More than two dozen staff permissions",
                "CSV exports for QuickBooks and Gusto. ShootPortal never moves the money",
                <>
                  More on{" "}
                  <Link href="/team-scheduling-and-pay" className={A}>
                    team scheduling and pay
                  </Link>
                </>,
              ]}
              visual={<AppWindow image={MEDIA.team.period} url="yourbusiness.shootportal.app/admin/team-pay" />}
              caption={CAPTURE_NOTE}
            />
          </div>
          <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            Wedding and portrait studios that rely on contract templates, questionnaires, and print sales may be better served by a studio CRM. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Each client job is one project: the proposal, the deposit, the review rounds, the final payment, and the download link."
          links={[
            { href: "/video-review-approval-software", label: "Video review" },
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
            { href: "/photo-video-delivery-software", label: "Delivery" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Photography business management questions"
          faq={[
            {
              q: "What is photography business management software?",
              a: (
                <p>
                  Software that runs the business side of client work: inquiries, proposals, deposits, scheduling, feedback, payment, and
                  delivery. ShootPortal keeps them on one project per job, with a portal branded to you.
                </p>
              ),
            },
            {
              q: "Is ShootPortal only for real estate photographers?",
              a: (
                <p>
                  No. It fits any commissioned, project-based photo or video business, including commercial, brand, and drone work. The
                  listing-specific tools are covered on the{" "}
                  <Link href="/real-estate-photography-software" className={A}>
                    real estate photography software
                  </Link>{" "}
                  page.
                </p>
              ),
            },
            {
              q: "How large can video files be?",
              a: (
                <p>
                  MP4, MOV, and M4V files up to 5 GB each. Uploads are resumable, so an interrupted upload picks up where it left off. The
                  file you upload is the file the client downloads.
                </p>
              ),
            },
            {
              q: "Do clients need an account?",
              a: <p>{CLIENT_ACCESS_ANSWER}</p>,
            },
            {
              q: "Can my team use it?",
              a: (
                <p>
                  Yes. Add staff accounts with granular permissions, assign them to projects, and pay photographers with Team pay. Staff
                  accounts are not limited.
                </p>
              ),
            },
          ]}
          keepReading={{
            solutions: ["video-review", "media-delivery"],
            articles: ["how-to-send-large-video-files-to-clients", "best-photography-crm-software"],
          }}
          finalTitle="Run your next client job in one place"
          finalBody="Set up your services and branding, send a proposal, and take the job from deposit to final download."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
