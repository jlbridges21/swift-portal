import type { Metadata } from "next";
import Link from "next/link";
import { Check, Hand } from "lucide-react";
import { BrandProvider } from "@/components/brand/brand-provider";
import { MarketingShell } from "@/components/marketing/marketing-chrome";
import { AppWindow } from "@/components/marketing/growth/growth-parts";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { requirePlatformMarketingHost } from "@/lib/marketing-host";
import { loadBlogRenderContext } from "@/lib/blog/render-context";
import { getSolutionPage, solutionCtaId, type CtaPlacement } from "@/lib/solutions";
import { solutionJsonLd, solutionMetadata } from "@/lib/solutions-seo";
import { jsonLdString } from "@/lib/blog/structured-data";
import {
  FeatureSpotlight,
  GradientText,
  HowItConnects,
  PageClose,
  REAL_CAPTURE_NOTE,
  Section,
  SolutionHero,
  TrialButton,
} from "@/components/solutions/solution-sections";
import { LoopVideo, ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";

const PAGE = getSolutionPage("workflow");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);
const A = "font-medium text-[#4F46E5] underline underline-offset-2";

/**
 * Every row is checked against the code:
 * request: api/request (new_project_request) · estimate: lib/preliminary-estimates (proposals.autoPreliminaryEstimate)
 * payment on approval: lib/approval-payment (payments.autoCreatePaymentLinkOnApproval, depositMode)
 * shoot reminders: lib/booking/reminders (24h default, 2/12/24/48) · stage reminders: api/cron/workflow-reminders
 * (reminders.proposal/scheduling/review 3d, payment 7d) · awaiting payment: api/asset-reviews
 * paid: lib/stripe-payments handlePaymentSuccess (autoSendReceipt, autoMoveOnStripePaid, autoUnlockDownloads), also on mark-as-paid.
 */
const AUTOMATIONS: { what: string; when: string; byHand: string }[] = [
  {
    what: "A project is created with the client attached, the client gets a \"we received your request\" email, and you get an alert.",
    when: "An agent submits your request form",
    byHand: "Retype the address and package into a calendar, a spreadsheet, and a reply.",
  },
  {
    what: "A preliminary estimate is built from your service catalog, plus your travel fee by driving distance if you charge one, and emailed to the agent.",
    when: "The request names a service",
    byHand: "Work out the price and the drive, then write the quote.",
  },
  {
    what: "A payment for the total, or the deposit you require, is created on the project, ready to pay by card.",
    when: "The agent approves your proposal",
    byHand: "Make an invoice in another app and email the link.",
  },
  {
    what: "The shoot date is set, other offered times are declined, your Google or Outlook calendar is updated, and the agent is told.",
    when: "The agent books an open time or picks one you offered",
    byHand: "Confirm by text and add the event to your calendar.",
  },
  {
    what: "A reminder goes to the agent and the photographer.",
    when: "24 hours before the shoot (or 2, 12, or 48)",
    byHand: "Text everyone the night before.",
  },
  {
    what: "A \"your deliverables are ready to review\" email goes to the agent.",
    when: "You send the media for review",
    byHand: "Write the \"your photos are ready\" email.",
  },
  {
    what: "The project moves to Awaiting Payment, and you and the agent are notified.",
    when: "The agent approves every deliverable",
    byHand: "Notice the approval and send the final invoice.",
  },
  {
    what: "One reminder email to the agent.",
    when: "A proposal, shoot time, or review sits for 3 days, or a payment for 7 (24 hours, 3 days, 7 days, or off)",
    byHand: "Send \"just following up\" emails.",
  },
  {
    what: "A receipt is emailed, the payment link is turned off, the project moves to Delivered, and the downloads unlock.",
    when: "The final payment clears, or you mark it paid",
    byHand: "Check Stripe, send a receipt, then send the download link.",
  },
];

const STILL_YOURS = [
  "Pricing custom jobs and sending the official proposal",
  "Offering shoot times, when Instant Booking is off",
  "Shooting and editing, then marking the shoot complete",
  "Uploading the media and sending it for review",
  "Following up after the one automatic reminder",
];

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function RealEstatePhotographyWorkflowSoftwarePage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          layout="stacked"
          eyebrow="Real estate photography workflow software"
          title={
            <>
              Real estate photography workflow software that <GradientText>runs while you shoot</GradientText>
            </>
          }
          subtitle={
            <>
              Estimates, status emails, payment links, receipts, reminders, and download unlocks go out on their own. Here is each one,
              when it fires, and what you would otherwise do by hand.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#automations", label: "See what runs on its own" }}
          visual={
            <figure>
              <ShowcaseImage image={MEDIA.workflow.hero} frame="dark" priority sizes="(min-width: 1024px) 1024px, 100vw" />
              <figcaption className="mt-3 text-xs text-[#64748B]">Automatic client emails, payment automations, and delivery receipts. {REAL_CAPTURE_NOTE}</figcaption>
            </figure>
          }
        />

        <Section
          id="automations"
          eyebrow="What runs on its own"
          title="Nine hand-offs you stop doing yourself"
          intro="Listing work rarely stalls on the shoot. It stalls between steps, waiting for you to send the next email. These are the steps ShootPortal takes for you."
          tone="cloud"
        >
          <div className="mk-reveal mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">ShootPortal automations: what happens, when it fires, and what you would otherwise do by hand</caption>
              <thead className="hidden bg-[#F8FAFC] text-xs font-bold uppercase tracking-[0.1em] text-[#475569] md:table-header-group">
                <tr>
                  <th scope="col" className="w-[42%] px-5 py-3.5">What happens on its own</th>
                  <th scope="col" className="w-[28%] px-5 py-3.5">When it fires</th>
                  <th scope="col" className="px-5 py-3.5">Otherwise, by hand</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {AUTOMATIONS.map((row) => (
                  <tr key={row.what} className="block px-5 py-4 md:table-row md:p-0">
                    <td className="block md:table-cell md:px-5 md:py-4 md:align-top">
                      <span className="flex gap-2.5 font-medium leading-relaxed text-[#0F172A]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden />
                        {row.what}
                      </span>
                    </td>
                    <td className="mt-2 block pl-[1.625rem] leading-relaxed text-[#334155] md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                      <span className="font-semibold text-[#4F46E5] md:hidden">When: </span>
                      {row.when}
                    </td>
                    <td className="mt-1 block pl-[1.625rem] leading-relaxed text-[#64748B] md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                      <span className="font-semibold md:hidden">By hand: </span>
                      {row.byHand}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed text-[#475569]">
            The emails, estimates, payment steps, and reminders can each be turned off. Automatic estimates use your service catalog,
            and payments need a connected Stripe account.
          </p>
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Run a listing through it free" />
          </div>
        </Section>

        <Section eyebrow="Automatic, and still yours" title="Automations you control">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Emails in your words"
              title="The automatic emails sound like your business"
              body={
                <p>
                  Ten client email templates are editable, and each one can be switched off. When something you do in the portal, like moving
                  a stage, triggers a client email, you see the exact email first and choose to send it or not. Emails triggered by the client,
                  a payment, or a scheduled reminder go out on their own.
                </p>
              }
              bullets={["Every message and event stays on the project timeline"]}
              visual={<AppWindow image={MEDIA.growth.messages} url="yourbusiness.shootportal.app/admin/messages" />}
              caption="The client's messages next to what happened on the project: proposal approved, payment received, shoot confirmed."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Stages that move themselves"
              title="Each listing moves to the next stage on its own"
              body={
                <p>
                  Projects move through eight stages from New Request to Delivered. Choose which stages advance automatically and which
                  wait for you. The agent sees friendlier stage names in the portal, so they don&apos;t have to ask where the photos are.
                </p>
              }
              visual={<ShowcaseImage image={MEDIA.workflow.stages} />}
              caption="Your pipeline and the client's progress tracker. Real ShootPortal screens."
            />
            <FeatureSpotlight
              eyebrow="Paid means delivered"
              title="Payment opens the downloads, without you"
              body={
                <p>
                  When the agent pays, the receipt goes out, the project moves to Delivered, and the downloads unlock, even if you&apos;re on
                  the next shoot. If a deposit leaves a balance, the receipt says what is still due and the downloads wait.
                </p>
              }
              visual={<LoopVideo video={MEDIA.shared.checkout} frame="dark" />}
            />
          </div>
        </Section>

        <Section eyebrow="What still needs you" title="The steps that stay yours" tone="cloud">
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {STILL_YOURS.map((item) => (
              <li key={item} className="flex gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 text-sm leading-relaxed text-[#1E293B]">
                <Hand className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-[#64748B]">
            There is no Zapier integration, and you can&apos;t add your own stages. See{" "}
            <Link href="/features#not-included" className={A}>
              what&apos;s not included
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Every automation reads from the same project, so the request, the estimate, the payment, and the downloads never need typing twice."
          links={[
            { href: "/photography-booking-software", label: "Instant Booking" },
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
            { href: "/real-estate-photography-software", label: "Listing shoots" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          faqTitle="Workflow automation questions"
          faq={[
            {
              q: "What does ShootPortal automate?",
              a: (
                <p>
                  New projects from requests, preliminary estimates, the payment on approval, shoot confirmations and reminders, review and
                  payment reminders, moving to Awaiting Payment when everything is approved, receipts, and moving to Delivered with the
                  downloads unlocked when payment clears.
                </p>
              ),
            },
            {
              q: "Can I turn automations off?",
              a: (
                <p>
                  Yes. Automatic estimates, deposits, the payment on approval, delivery after payment, payment-gated downloads, reminders,
                  and each email are settings. Stages can advance on their own or wait for you.
                </p>
              ),
            },
            {
              q: "Can I check an email before it goes out?",
              a: <p>Yes, for emails your own actions trigger: when you change a stage, propose a shoot time, or create an invoice, ShootPortal shows the exact email and asks whether to send it. Emails triggered by the client, a payment, or a scheduled reminder send right away. You can also edit the wording of the client email templates.</p>,
            },
            {
              q: "How do reminders work?",
              a: (
                <p>
                  If a proposal, a shoot time, or a review waits for the agent, one reminder goes out after 3 days by default, and after 7
                  days for a project waiting on its final payment. Choose 24 hours, 3 days, 7 days, or off for each. Shoot reminders go out before the shoot.
                </p>
              ),
            },
            {
              q: "Does it integrate with Zapier or other apps?",
              a: <p>There is no Zapier integration. ShootPortal connects to Stripe for payments and to Google Calendar and Outlook for scheduling, and it can post new requests to a GoHighLevel webhook. The goal is to need fewer connections.</p>,
            },
          ]}
          keepReading={{
            articles: ["real-estate-photography-automation", "photography-workflow-automation"],
            resources: ["photography-project-workflow-checklist"],
          }}
          finalTitle="Let the hand-offs run while you shoot"
          finalBody="Put one listing through ShootPortal and see which steps take care of themselves."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
