import type { Metadata } from "next";
import Link from "next/link";
import { Layers, Shuffle, UserCheck } from "lucide-react";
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
import { GalleryCard, VideoReviewCard } from "@/components/solutions/solution-visuals";
import { DeliverableDecisionCard } from "@/components/solutions/solution-scenes";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("video-review");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function VideoReviewApprovalSoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          tone="dark"
          layout="stacked"
          eyebrow="Video review and approval software"
          title={
            <>
              Video review software where feedback <GradientText>lands on the exact moment</GradientText>
            </>
          }
          subtitle={
            <>
              Clients pause your video and leave a note on the exact second, pinned to a spot in the frame if they want. You reply, resolve what&apos;s done, post
              the next version, and deliver the approved video from the same project.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#review-round", label: "Walk through a review round" }}
          visual={
            <figure>
              <ShowcaseImage image={MEDIA.videoReview.hero} frame="dark" priority sizes="(min-width: 1024px) 1024px, 100vw" />
              <figcaption className="mt-3 text-center text-xs text-slate-400">{REAL_CAPTURE_NOTE}</figcaption>
            </figure>
          }
        />

        <Section
          eyebrow="Feedback by email"
          title={'"At about a minute in, the part with the kitchen…"'}
          intro="Video revisions go wrong because feedback arrives without a timestamp, a frame, or a version. Sound familiar?"
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: Shuffle, title: "Notes in four places", body: "Some feedback comes by email, some by text, some on a call, and one note always gets missed." },
              { icon: Layers, title: "Which version?", body: "The client comments on v1 after you've already sent v2, and nobody notices until the second call." },
              { icon: UserCheck, title: "Unclear sign-off", body: "A thumbs-up in a text message isn't a clear approval when there are four deliverables." },
            ]}
          />
        </Section>

        <DemoShowcase
          id="review-round"
          title="Watch a client leave feedback on the exact second"
          intro="30 seconds of real ShootPortal screens: the client pauses the film and leaves a note, you reply and resolve it, and the next version goes up on the same deliverable."
          video={MEDIA.videoReview.demo}
          points={["Every note is pinned to its timestamp", "Reply, then mark it resolved as you revise", "V1, V2, V3 on the same deliverable"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Run your next review round in ShootPortal"
        />

        <Section eyebrow="Review features" title="Built for client feedback, not post-production teams" tone="cloud">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Time-stamped comments"
              title="Every note knows when and where"
              body={
                <p>
                  Comments are tied to the playback time, and the author can pin each one to a point on the frame, so &quot;swap this clip&quot; points
                  at the clip. Timeline markers show where the feedback sits in the video.
                </p>
              }
              bullets={[
                "Threaded replies on each comment",
                "Your client, your team, and people you invite by email can comment, with no account to create",
                "New comments and replies notify the other side by email and in-app (plus push for owners and admins), grouped instead of one per comment",
              ]}
              visual={<ShowcaseImage image={MEDIA.videoReview.features} />}
              caption={REAL_CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Versions"
              title="Version 2 doesn't start a new email thread"
              body={
                <p>
                  Upload a new version to the same review. Versions are numbered, the client is notified, and the comment history stays with the
                  video, so you can see what was asked for on v1 and what changed in v2.
                </p>
              }
              bullets={["Resolve comments as you address them", "Clients can reopen their own feedback if a fix missed the mark", "Uploading versions and resolving comments are separate staff permissions"]}
              visual={<VideoReviewCard className="mx-auto max-w-md" />}
              caption="Product illustration: a video with version tabs and time-stamped comments (demo data)."
            />
            <FeatureSpotlight
              eyebrow="Approval"
              title="Sign-off per deliverable, not per text message"
              body={
                <p>
                  Approval happens at the deliverable level. The client approves each video and photo set, or flags it and writes what needs to
                  change. For bigger changes they can submit a revision request, which you move from pending to in progress to completed.
                </p>
              }
              bullets={["When every deliverable is approved, the project moves to Awaiting Payment automatically", "You and the client are notified of the approval"]}
              visual={<DeliverableDecisionCard className="mx-auto max-w-md" />}
              caption="Product illustration: deliverable review with approved and flagged items (demo data)."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Delivery"
              title="The approved cut is already where the client downloads it"
              body={
                <p>
                  Video review is part of the project, so delivery isn&apos;t a separate step in a separate tool. Approved videos sit alongside the photos,
                  360 tours, and 3D embeds. Downloads can wait until the project is paid and delivered.
                </p>
              }
              bullets={[
                <>
                  Delivery in depth:{" "}
                  <Link href="/photo-video-delivery-software" className={A}>
                    photo and video delivery software
                  </Link>
                </>,
              ]}
              visual={<GalleryCard locked />}
              caption="Illustration of a delivery with downloads locked until payment."
            />
          </div>
          <p className="mx-auto mt-16 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            It&apos;s a client review tool, not an editing suite: there are no drawing tools or NLE integrations. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Review happens on the project, next to the shoot details and photos. When every deliverable is approved the project moves to Awaiting Payment, and the approved cut is delivered from the same place."
          links={[
            { href: "/photo-video-delivery-software", label: "Delivery" },
            { href: "/photography-invoicing-software", label: "Payments" },
            { href: "/photography-client-portal", label: "Client portal" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Video review software questions"
          faq={[
            {
              q: "Do clients need an account to leave feedback?",
              a: (
                <p>
                  No. Clients don&apos;t need to create an account or a password. The link in each project email opens the project already signed in, so the
                  client can comment right away. People you invite by email can comment the same way. A view-only link lets anyone watch the
                  video, but not comment.
                </p>
              ),
            },
            {
              q: "Can clients approve a video?",
              a: (
                <p>
                  Clients approve each deliverable, videos included, or request changes with written feedback. Approval happens on the deliverable
                  rather than on a specific version inside the review player.
                </p>
              ),
            },
            {
              q: "What video formats and sizes are supported?",
              a: <p>MP4, MOV, and M4V files up to 5 GB each, uploaded with resumable uploads. The review page plays your original file, with a 1080p stream one tap away, and the project viewer offers Watch in 4K when the source is larger than 1080p.</p>,
            },
            {
              q: "Can I draw on the frame?",
              a: <p>No. Comments can be pinned to a point on the frame, but there are no drawing or markup tools.</p>,
            },
            {
              q: "Does it replace my video editor?",
              a: <p>No. Edit in Premiere Pro, Final Cut, DaVinci Resolve, or whatever you use. ShootPortal handles the client side: review, approval, payment, and delivery.</p>,
            },
          ]}
          keepReading={{ articles: PAGE.relatedArticles.slice(0, 3), solutions: ["drone-software"] }}
          finalTitle="Make your next revision round the easy part"
          finalBody="Upload a cut, send it for review, and get feedback your editor can act on, with approval, payment, and delivery on the same project."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
