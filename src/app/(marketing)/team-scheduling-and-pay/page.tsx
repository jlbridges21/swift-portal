import type { Metadata } from "next";
import { CalendarClock, CalendarDays, Car, FileSpreadsheet, FileText, HandCoins, ShieldCheck, Timer } from "lucide-react";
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
  FeatureCards,
  FeatureSpotlight,
  FinalCta,
  GradientText,
  PricingStrip,
  RelatedReading,
  RelatedSolutions,
  ScopeCard,
  Section,
  SolutionFaq,
  SolutionHero,
  StepTimeline,
  TrialButton,
} from "@/components/solutions/solution-sections";
import { AppWindow, CAPTURE_NOTE } from "@/components/marketing/growth/growth-parts";
import { MEDIA } from "@/lib/solution-media";
import { EXPORT_FORMATS } from "@/lib/team-pay/export";

const PAGE = getSolutionPage("team");
const cta = (p: CtaPlacement) => solutionCtaId(PAGE.key, p);

export const revalidate = 300;
export const metadata: Metadata = solutionMetadata(PAGE);

export default async function TeamSchedulingAndPayPage() {
  await requirePlatformMarketingHost();
  const ctx = await loadBlogRenderContext();

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <MarketingShell trialNote={ctx.trialDays > 0 ? `${ctx.trialDays} days free. No credit card required.` : null}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(solutionJsonLd(PAGE, ctx)) }} />

        <SolutionHero
          eyebrow="Photography team management software"
          title={
            <>
              Schedule your team. <GradientText>Pay them right.</GradientText>
            </>
          }
          subtitle={
            <>
              Add photographers with their own logins and permissions. Clients book open times across your whole team. At the end of each
              pay period, ShootPortal adds up every shoot, hour, and mile so you can review, approve, and export pay.
            </>
          }
          ctaId={cta("hero")}
          ctx={ctx}
          visual={<AppWindow image={MEDIA.team.period} url="yourbusiness.shootportal.app/admin/team-pay" priority />}
        />

        <DemoShowcase
          title="Team scheduling and pay in 37 seconds"
          intro="Real ShootPortal screens from a demo business, with music."
          video={MEDIA.team.video}
          points={["Services and hours per photographer", "One calendar, a color each, drive times shown", "Pay statements, pay stubs and CSV exports"]}
          ctaId={cta("demo")}
          trialDays={ctx.trialDays}
        />

        <Section eyebrow="How it works" title="From a new hire to an approved pay period" tone="cloud">
          <StepTimeline
            steps={[
              { tag: "You", title: "Add a team member", body: "Invite them by email and pick a permission preset, or set each permission by hand." },
              { tag: "You", title: "Set services and hours", body: "Choose the services they can be booked for and their working hours, or use the business hours." },
              { tag: "Automatic", title: "Shoots get booked", body: "Clients pick an open time and the shoot goes to the best fit. You can also schedule and assign by hand." },
              { tag: "You", title: "Review and approve pay", body: "Each person's shoots, time on site, and driving are added up for the period. Check it, approve it, export it." },
            ]}
          />
          <AppWindow image={MEDIA.booking.calendar} url="yourbusiness.shootportal.app/admin/calendar" className="mk-reveal mx-auto mt-12 max-w-5xl" />
          <p className="mt-3 text-center text-xs text-[#64748B]">The shoot calendar in month view, with month, week, day, and agenda views. {CAPTURE_NOTE}</p>
        </Section>

        <Section eyebrow="Inside the team" title="Scheduling and pay in the same place as the shoots">
          <div className="space-y-20 lg:space-y-28">
            <FeatureSpotlight
              eyebrow="Team scheduling"
              title="Every photographer has a profile, hours, and services"
              body={
                <p>
                  Each person on the team gets a profile with a title, phone, and home base. You choose which services they can be booked for,
                  their working hours (or the business hours), their max shoots per day, and how far they will drive. Vacations and sick days
                  block their time.
                </p>
              }
              bullets={[
                "Instant Booking shows one list of open times across the team, each time given to the best-scoring photographer",
                "Choose how much drive distance, workload, and service fit count",
                "Each photographer can connect their own Google Calendar",
                "A color per photographer on the shoot calendar",
              ]}
              visual={<AppWindow image={MEDIA.team.availability} url="yourbusiness.shootportal.app/admin/settings" />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              reverse
              eyebrow="Team pay"
              title="Pay plans that match how you pay people"
              body={
                <p>
                  Build a pay plan and put people on it. Pay by the hour on site, a flat amount per shoot, a rate for each service, or a percent
                  of the shoot. Add driving by the hour, by the mile, or both, or pass along the client&apos;s travel fee. Give one person a
                  custom rate without a new plan.
                </p>
              }
              bullets={[
                "Pay periods every week, every 2 weeks, twice a month, or monthly",
                "Drive time and miles worked out from each photographer's home base or last shoot",
                "Optional minimum per shoot and pay for late cancellations",
                "Mark each person a contractor or an employee",
              ]}
              visual={<AppWindow image={MEDIA.team.plans} url="yourbusiness.shootportal.app/admin/settings" />}
              caption={CAPTURE_NOTE}
            />
            <FeatureSpotlight
              eyebrow="Statements and exports"
              title="Review, approve, and hand it to your payroll tool"
              body={
                <p>
                  Each person gets a statement for the period that shows every shoot and how its pay was worked out. Add bonuses,
                  reimbursements, or deductions. Flags point out shoots that ran long, time change requests, and missing rates. Approve the
                  statement, download a pay stub PDF, and export a CSV.
                </p>
              }
              bullets={[
                "CSV exports laid out for QuickBooks bills, QuickBooks time, and Gusto hours",
                "A summary file or every shoot on its own row",
                "Mark paid with the method and a reference, such as Gusto, Zelle, or check",
                "Your team sees their own pay and pay stubs in My pay",
              ]}
              visual={
                <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_30px_70px_-55px_rgba(79,70,229,0.7)]">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4F46E5]">Export a pay period</p>
                  <ul className="mt-4 divide-y divide-[#E2E8F0]">
                    {EXPORT_FORMATS.map((f) => (
                      <li key={f.id} className="flex items-center justify-between gap-4 py-3">
                        <span className="flex items-center gap-2 font-medium text-[#0F172A]">
                          <FileSpreadsheet className="h-4 w-4 text-[#4F46E5]" aria-hidden /> {f.label}
                        </span>
                        <span className="text-right text-sm text-[#64748B]">{f.hint}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-[#64748B]">CSV files. Plus a pay stub PDF for each person.</p>
                </div>
              }
            />
          </div>
        </Section>

        <Section eyebrow="Details" title="Built in" tone="cloud">
          <FeatureCards
            columns={4}
            items={[
              { icon: ShieldCheck, title: "Granular permissions", body: "More than two dozen permissions, with Editor, Coordinator, and Full access except money presets." },
              { icon: CalendarDays, title: "Assigned per project", body: "Staff see the projects they're assigned to unless you let them see all of them." },
              { icon: CalendarClock, title: "Best time, best person", body: "Open times are merged across the team and ranked by drive, workload, and fit." },
              { icon: Car, title: "Drive time and miles", body: "Planned driving to each shoot and home again, counted the way your plan says." },
              { icon: Timer, title: "Check-in and time requests", body: "Optional Arrived and Done taps on the day, and requests when a shoot runs long." },
              { icon: HandCoins, title: "Adjustments", body: "Bonuses, reimbursements, deductions, and late cancellation pay on the statement." },
              { icon: FileText, title: "Pay stub PDFs", body: "A one-page record of each person's pay for the period." },
              { icon: FileSpreadsheet, title: "CSV for QuickBooks and Gusto", body: "Bills for contractors and hours for employees, ready to import." },
            ]}
          />
        </Section>

        <Section title="Where it fits">
          <ScopeCard
            does={[
              "Staff logins with the permissions you choose, at no extra cost per person",
              "Booking across your team with each photographer's services and hours",
              "Adding up each photographer's pay from their shoots, time, and driving",
              "Statements, pay stub PDFs, and CSV exports for QuickBooks and Gusto",
            ]}
            doesNot={[
              "Run payroll, send payments, or file taxes (pay people in your payroll tool or bank, then mark it paid)",
              "Pay editors: Team pay is built from shoots, so it covers photographers",
              "Turn on by itself: Team pay stays off until you switch it on in Settings",
            ]}
          />
          <div className="mt-10 flex justify-center">
            <TrialButton ctaId={cta("mid")} trialDays={ctx.trialDays} label="Add your first team member" />
          </div>
        </Section>

        <Section eyebrow="Pricing" title="Staff, scheduling, and Team pay are in the one plan" tone="cloud">
          <PricingStrip ctx={ctx} ctaId={cta("pricing")} />
        </Section>

        <Section eyebrow="FAQ" title="Team scheduling and pay questions">
          <SolutionFaq
            items={[
              {
                q: "Do I pay extra for each team member?",
                a: <p>No. Staff accounts are not counted against your plan. Only admin seats are counted, and every feature is in the one ShootPortal plan.</p>,
              },
              {
                q: "Does ShootPortal pay my photographers?",
                a: (
                  <p>
                    No. ShootPortal works out what each photographer earned for the period and gives you statements, pay stub PDFs, and CSV
                    exports. You pay them through your payroll tool or bank, then mark the statement paid with the method and a reference.
                  </p>
                ),
              },
              {
                q: "How can I pay photographers per shoot?",
                a: (
                  <p>
                    Create a pay plan set to per shoot and enter the amount. You can also pay by the hour on site, by service, or as a percent of
                    the shoot, and add drive time or mileage on top.
                  </p>
                ),
              },
              {
                q: "Can I pay a second shooter differently from my lead photographer?",
                a: <p>Yes. Put each person on their own pay plan, or keep one plan and give a person a custom rate.</p>,
              },
              {
                q: "Can my photographers see what clients paid?",
                a: (
                  <p>
                    Not in My pay. A photographer sees their own shoots, hours, miles, and pay, and a percent plan reads as a percent of the shoot
                    without the client&apos;s price. Estimates and payments are hidden from staff unless you give them that permission.
                  </p>
                ),
              },
              {
                q: "Does it work with QuickBooks and Gusto?",
                a: (
                  <p>
                    Team pay exports CSV files laid out for QuickBooks bills (one bill per contractor), QuickBooks time (employee hours by day),
                    and Gusto hours. There is no direct connection; you import the file.
                  </p>
                ),
              },
              {
                q: "Are editors paid through Team pay?",
                a: <p>No. Team pay is built from the shoots on your calendar, so it covers photographers. Editors can still have staff accounts with their own permissions.</p>,
              },
            ]}
          />
        </Section>

        <Section eyebrow="Keep reading" title="Guides on growing a photography business" tone="cloud">
          <RelatedReading slugs={PAGE.relatedArticles} />
        </Section>

        <Section eyebrow="More of ShootPortal" title="Around the team">
          <RelatedSolutions keys={["booking", "crm", "business-management"]} />
        </Section>

        <FinalCta
          ctaId={cta("final")}
          ctx={ctx}
          title="Bring your team into one schedule"
          body="Start free, add a photographer, and see their shoots and pay add up in one place."
        />
      </MarketingShell>
    </BrandProvider>
  );
}
