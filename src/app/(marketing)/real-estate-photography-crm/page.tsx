import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeDollarSign,
  CircleDollarSign,
  ClipboardList,
  FileSpreadsheet,
  History,
  LogIn,
  MapPin,
  MessageSquare,
  NotebookPen,
  Smartphone,
  StickyNote,
  UserPlus,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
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
import { FloatingChip } from "@/components/solutions/solution-visuals";
import { ShowcaseImage } from "@/components/solutions/solution-media";
import { MEDIA } from "@/lib/solution-media";
import { CrmRecordDiagram } from "@/components/blog/diagrams";

const PAGE = getSolutionPage("crm");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

const LINK = "font-medium text-[#4F46E5] underline underline-offset-2";

/** Fictional client record matching the "clients" product demo row (Jordan Blake). */
function HeroRecordCard() {
  const stats = [
    { label: "Lifetime revenue", value: "$18,600" },
    { label: "Outstanding", value: "$890", warn: true },
    { label: "Last payment", value: "Oct 2" },
    { label: "Last portal login", value: "Yesterday" },
  ];
  return (
    <div className="rounded-2xl border border-white/70 bg-white p-4 shadow-[0_40px_80px_-35px_rgba(0,0,0,0.85)] sm:p-5" aria-hidden>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] text-sm font-bold text-white">JB</span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-[#0F172A]">Jordan Blake</p>
          <p className="truncate text-xs text-[#64748B]">Jordan Blake Realty · Referred by Maya Ortiz</p>
        </div>
        <span className="ml-auto shrink-0 rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[11px] font-semibold text-[#4F46E5]">5 projects</span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-[#F8FAFC] px-2.5 py-2">
            <dt className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#64748B]">{s.label}</dt>
            <dd className={s.warn ? "mt-0.5 text-sm font-semibold text-amber-700" : "mt-0.5 text-sm font-semibold text-[#0F172A]"}>{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-100 bg-amber-50/60 px-3 py-2 text-xs text-[#78350F]">
        <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Prefers twilight exteriors. Lockbox on the side gate. Assistant Dana handles downloads.
      </div>
    </div>
  );
}

/** Notes, messages, and activity for one agent, newest first (fictional). */
const TIMELINE: { icon: LucideIcon; kind: string; when: string; text: string; tone: string }[] = [
  { icon: CircleDollarSign, kind: "Payment", when: "Oct 2", text: "Balance paid for 6 Seagrove Walk", tone: "bg-emerald-400/15 text-emerald-300" },
  { icon: MessageSquare, kind: "Message", when: "Sep 29", text: "\"Can we add aerials? The lot backs onto the water.\"", tone: "bg-sky-400/15 text-sky-300" },
  { icon: ClipboardList, kind: "Activity", when: "Sep 28", text: "Estimate approved: listing photos + walkthrough video", tone: "bg-indigo-400/15 text-indigo-300" },
  { icon: NotebookPen, kind: "Note", when: "Sep 12", text: "Team switching brokerages in January. Update company then.", tone: "bg-amber-400/15 text-amber-300" },
  { icon: UserPlus, kind: "Referral", when: "Mar 3", text: "Referral source: Maya Ortiz", tone: "bg-fuchsia-400/15 text-fuchsia-300" },
];

/** Property history by address for one agent (fictional, illustrative amounts). */
const PROPERTIES = [
  {
    address: "27 Harbor Light Lane",
    total: "$1,140",
    visits: [
      { when: "Apr 2025", what: "Listing photos + aerials" },
      { when: "Sep 2026", what: "Relist: refreshed exteriors + video" },
    ],
  },
  { address: "6 Seagrove Walk", total: "$620", visits: [{ when: "Sep 2026", what: "Listing photos + walkthrough video" }] },
  { address: "85 Dune Crest Way", total: "$410", visits: [{ when: "Jun 2026", what: "Listing photos + floor plan" }] },
];

function PropertyHistoryCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_30px_70px_-55px_rgba(15,23,42,0.7)]" aria-hidden>
      <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3">
        <p className="text-sm font-semibold text-[#0F172A]">Property history · Jordan Blake</p>
        <span className="text-[11px] text-[#64748B]">3 addresses</span>
      </div>
      <ul className="divide-y divide-[#F1F5F9]">
        {PROPERTIES.map((p) => (
          <li key={p.address} className="px-5 py-4">
            <div className="flex items-center justify-between gap-3">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                <MapPin className="h-4 w-4 text-[#4F46E5]" />
                {p.address}
              </p>
              <span className="text-xs font-semibold text-[#334155]">{p.total}</span>
            </div>
            <ul className="mt-2 space-y-1.5 pl-6">
              {p.visits.map((v) => (
                <li key={v.when} className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                  <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 font-medium text-[#334155]">{v.when}</span>
                  {v.what}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function RealEstatePhotographyCrmPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          tone="dark"
          eyebrow="CRM for real estate photographers and drone businesses"
          title={
            <>
              Keep every real estate photography <GradientText>client and project</GradientText> organized
            </>
          }
          subtitle={
            <>
              A CRM for real estate photographers is software that keeps each agent you work for in one record: their properties, projects,
              notes, messages, and balance. ShootPortal&apos;s CRM is built for the photographers, drone pilots, and media teams that agents
              hire, not for agents, and every record connects to the booking, delivery, and payment on each job.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          secondary={{ href: "#client-record", label: "Look inside a client record" }}
          visual={
            <div className="relative pb-14 pt-8 [contain:inline-size] sm:pl-4">
              <div className="sm:mr-14">
                <ShowcaseImage image={MEDIA.crm.dashboard} frame="dark" priority className="ring-1 ring-white/15" />
              </div>
              <div className="relative -mt-20 ml-auto w-[94%] sm:-mt-28 sm:w-[80%]">
                <HeroRecordCard />
              </div>
              <FloatingChip icon={History} title="Relist: 27 Harbor Light Lane" detail="2nd project at this address" tone="indigo" className="-top-1 left-0 sm:-left-4" />
              <FloatingChip icon={BadgeDollarSign} title="Outstanding balance" detail="$890 awaiting payment" tone="amber" className="right-0 top-1/3 hidden sm:flex lg:-right-6" delayMs={700} />
              <FloatingChip icon={LogIn} title="Last portal login" detail="Yesterday, 6:40 PM" tone="sky" className="bottom-0 left-2 sm:left-8" delayMs={1400} />
            </div>
          }
        />

        <Section
          eyebrow="The problem"
          title="Client details scattered across five places"
          intro="Search for a real estate CRM and you'll mostly find tools for agents. This is for the photographers and media companies those agents hire, whose client management is usually a spreadsheet, a phone, and memory."
          tone="cloud"
        >
          <ProblemGrid
            items={[
              { icon: FileSpreadsheet, title: "A spreadsheet nobody updates", body: "The client list was accurate in January. Since then three agents changed brokerages and two assistants took over ordering." },
              { icon: Smartphone, title: "Notes trapped in your phone", body: "Gate codes, the agent who hates wide angles, the seller who works nights: all in texts only you can find." },
              { icon: MapPin, title: "No history by property", body: "A relist comes in and you can't quickly find what you shot there last spring or what you charged." },
            ]}
          />
        </Section>

        <DemoShowcase
          title="Every client, connected to their projects"
          intro="A 35-second tour of client management in ShootPortal: the client list, the pipeline, estimates, deposits and payments, the activity timeline, and moving projects between stages."
          video={MEDIA.crm.demo}
          points={["Revenue, balances, and activity for every client", "Estimates, deposits, and payments tracked per project", "A shared activity timeline on every job"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
          ctaLabel="Organize your agents in ShootPortal"
        />

        <Section
          tone="dark"
          eyebrow="Agent relationships"
          title="Remember every agent the way your best clients expect"
          intro="Repeat agents are the business. The record keeps what you know about them where your whole team can find it."
        >
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              <p>
                Add timestamped notes for the things that make an agent happy: preferred shot styles, which assistant handles downloads,
                brokerage quirks, access instructions. There&apos;s no special preferences form; notes are where they live, and they sit on the
                record next to everything else.
              </p>
              <p>
                The timeline merges those notes with project messages and activity such as approved estimates and payments, so you can read an
                agent&apos;s whole history in order before you call them. A referral source field tells you who sent each agent your way.
              </p>
            </div>
            <figure>
              <ol className="mk-plain-list relative space-y-3 rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6" aria-label="Example client timeline">
                <span className="absolute bottom-8 left-[2.6rem] top-8 w-px bg-white/10 sm:left-[2.85rem]" aria-hidden />
                {TIMELINE.map((t) => {
                  const Icon = t.icon;
                  return (
                    <li key={t.when + t.kind} className="relative flex gap-4">
                      <span className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${t.tone}`}>
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1 rounded-2xl bg-white/5 px-4 py-3">
                        <p className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                          <span>{t.kind}</span>
                          <span className="normal-case tracking-normal">{t.when}</span>
                        </p>
                        <p className="mt-1 text-sm text-slate-100">{t.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <figcaption className="mt-3 text-center text-xs text-slate-400">Illustration of one agent&apos;s timeline (fictional data).</figcaption>
            </figure>
          </div>
        </Section>

        <Section id="client-record" eyebrow="What's included" title="The agent, their properties, their jobs, and their money, connected">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Client records"
              title="One record per agent, with the numbers that matter"
              body={
                <p>
                  Open a client and you see who they are, what you&apos;ve done for them, and where the money stands: contact details and
                  company, every project and address, and the payments that roll up from each job.
                </p>
              }
              bullets={[
                "Lifetime revenue, so you know who your best accounts are",
                "Outstanding balance and last payment, before you accept another rush job",
                "Last portal login shows whether they've seen their delivery",
              ]}
              visual={<CrmRecordDiagram />}
              caption="The layers of a ShootPortal client record (fictional client)."
            />
            <FeatureSpotlight
              reverse
              eyebrow="Property history"
              title="When 27 Harbor Light Lane comes back, you're ready"
              body={
                <p>
                  Listings come back: price drops, relists, a new agent on the same house. Property history shows what you&apos;ve shot at each
                  address for a client, with revenue per address, so quoting the relist starts from last season&apos;s project instead of an
                  inbox search.
                </p>
              }
              bullets={["The services, price, media, and messages from each visit", "See which agents send you the most repeat listings"]}
              visual={<PropertyHistoryCard />}
              caption="Illustration of property history with fictional amounts."
            />
            <FeatureSpotlight
              eyebrow="Pipeline, leads, and team"
              title="Every job on a board, new inquiries kept apart"
              body={
                <p>
                  Every project sits on a board by stage, from New Request to Delivered, and agents see friendlier labels in their portal.
                  Inquiries land in their own leads view, flagged until you read them, so your client list stays reserved for people you work
                  with.
                </p>
              }
              bullets={[
                "Staff accounts with granular permissions, assigned to specific projects",
                "Everyone works from the same client history",
              ]}
              visual={<ShowcaseImage image={MEDIA.crm.pipeline} frame="dark" />}
              caption={REAL_CAPTURE_NOTE}
            />
          </div>
          <p className="mx-auto mt-16 max-w-2xl text-center text-sm leading-relaxed text-[#64748B]">
            It&apos;s built for running client work, not sales automation: no lead scoring, marketing sequences, custom stages, or SMS.{" "}
            <Link href="/features#not-included" className={LINK}>
              See what&apos;s not included
            </Link>
            , or compare ShootPortal with HoneyBook, Dubsado, and seven other CRMs in our guide to the{" "}
            <Link href="/blog/best-photography-crm-software" className={LINK}>
              best CRM for real estate photographers
            </Link>
            .
          </p>
        </Section>

        <HowItConnects
          body="Every job hangs off the agent's record. Estimates, payments, and the client portal all happen on the same project, so nothing is copied between tools."
          links={[
            { href: "/photography-booking-software", label: "Booking and estimates" },
            { href: "/photography-invoicing-software", label: "Deposits and payments" },
            { href: "/photography-client-portal", label: "Client portal" },
          ]}
        />

        <PageClose
          ctx={ctx}
          ctaPrefix={`seo:${PAGE.key}`}
          testimonials={["CV Drone and Photo"]}
          faqTitle="Real estate photography CRM questions"
          faq={[
            {
              q: "Is this a CRM for real estate agents?",
              a: (
                <p>
                  No. ShootPortal is for real estate photographers, videographers, and media companies whose clients are agents. Agents use it
                  only through your branded portal to approve estimates, confirm shoot times, pay, and download their media.
                </p>
              ),
            },
            {
              q: "Can I see every listing I've shot for one agent?",
              a: (
                <p>
                  Yes. Property history on the client record lists each address you&apos;ve shot for them, with the projects and revenue at each
                  one, which makes relists and repeat orders quick to quote.
                </p>
              ),
            },
            {
              q: "Can I customize the pipeline stages?",
              a: (
                <p>
                  No. Every project uses the same eight stages, from New Request to Delivered, and clients see friendlier versions of those labels
                  in their portal. If you need custom stages or automation rules, a general-purpose CRM is a better fit.
                </p>
              ),
            },
            {
              q: "Does it send marketing emails to agents?",
              a: (
                <p>
                  No. ShootPortal sends project emails such as estimate, scheduling, review, and payment notifications, but not marketing
                  campaigns or sequences. Use a dedicated email marketing tool for newsletters.
                </p>
              ),
            },
            {
              q: "Does it work as a CRM for drone businesses?",
              a: (
                <p>
                  Yes. Drone and aerial operators get the same client record, plus quotes with travel fees by driving distance, a calendar that
                  shows the drive between jobs, and photos, video, tours, and 3D embeds delivered on the same project. To price aerial work, try
                  the{" "}
                  <Link href="/tools/drone-photography-pricing-calculator" className={LINK}>
                    drone photography pricing calculator
                  </Link>
                  .
                </p>
              ),
            },
          ]}
          keepReading={{
            articles: ["real-estate-photography-client-management", "best-photography-crm-software"],
            tools: ["real-estate-pricing"],
            resources: ["photography-client-questionnaire"],
          }}
          finalTitle="Give every agent one organized record"
          finalBody="Bring your repeat agents into ShootPortal, run their next listing through it, and keep the history, notes, and balances in one place from then on."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
