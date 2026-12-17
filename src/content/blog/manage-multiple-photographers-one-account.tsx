import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, ComparisonTable, Ext, Figure, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { AppScreen } from "@/components/blog/app-screen";

const IRS_CONTRACTOR = "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee";
const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";

export const article: BlogArticle = {
  slug: "manage-multiple-photographers-one-account",
  title: "How Do I Manage Multiple Real Estate Photographers Under One Business Account?",
  seoTitle: "Manage Multiple Photographers Under One Business Account",
  description:
    "Give each photographer a staff login with limited permissions, assign shoots by drive time and workload, and run pay from one account. See the setup steps.",
  excerpt:
    "Run one business account and give each photographer their own staff login with only the permissions they need. Then assign shoots by area and workload, keep one shared calendar, and work out pay from the shoots they did. Here is the setup, step by step.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  primaryKeyword: "manage multiple photographers",
  secondaryKeywords: [
    "manage multiple photographers one account",
    "photography team management software",
    "staff accounts for photographers",
    "assign shoots to photographers",
    "multi photographer scheduling",
    "pay photographers per shoot",
    "real estate photography team software",
  ],
  readingMinutes: 4,
  cover: {
    variant: "crm",
    tint: "amber",
    label: "Quick Answer",
    alt: "Illustration of contact cards for a team on an amber background",
  },
  quickAnswer: {
    heading: "How do I manage several photographers under one account?",
    points: [
      <>
        <strong>One business account, one login per person.</strong> Never share the owner login.
      </>,
      <>
        <strong>Permissions by role:</strong> photographers see their assigned shoots; money, billing and settings stay
        with the owner.
      </>,
      <>
        <strong>Assign by area and workload,</strong> with each photographer&apos;s own availability and drive time.
      </>,
      <>
        <strong>Pay from the shoot record:</strong> per shoot, per hour or a percent, exported to payroll or your books.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        To <strong>manage multiple photographers</strong> under one business account, keep one owner account and give
        each photographer a staff login with only the permissions their role needs. Then assign shoots from one shared
        calendar and work out pay from the shoots each person actually did.
      </p>
      <p>
        The mistake to avoid is sharing your own login. It gives every shooter your clients&apos; balances, your payment
        settings and the power to delete projects, and you lose any record of who changed what. Here is the setup.
      </p>
    </>
  ),
  sections: [
    {
      id: "roles",
      title: "What should each photographer be able to see?",
      tocLabel: "Roles and permissions",
      body: () => (
        <>
          <p>Start from the job each person does, not from what is easiest to switch on:</p>
          <ComparisonTable
            caption="Typical access by role on a real estate media team"
            columns={["Role", "Give access to", "Keep with the owner"]}
            rows={[
              ["Photographer", "Their assigned projects, calendar, media upload", "Prices, payments, all clients"],
              ["Editor", "Assigned projects, media, video review", "Scheduling, money, clients"],
              ["Coordinator", "Clients, scheduling, messages, project setup", "Money, billing, staff"],
              ["Owner", "Everything, including billing and payouts", "Not shared"],
            ]}
          />
          <p>
            Write down how you pay each person before the first shoot; see <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink>. Whether a shooter is a contractor or an employee
            depends on the whole relationship: the IRS looks at{" "}
            <Ext href={IRS_CONTRACTOR}>behavioral control, financial control and the type of relationship</Ext>. If
            <BlogLink slug="photographer-contractor-agreement">they are contractors</BlogLink>, collect a <SiteLink href="/glossary#w-9">W-9</SiteLink> before you pay them; the IRS says{" "}
            <Ext href={IRS_W9}>Form W-9 provides your correct taxpayer identification number</Ext> to whoever files the
            information return. This isn&apos;t tax or legal advice, so check your situation with an accountant.
          </p>
        </>
      ),
    },
    {
      id: "scheduling",
      title: "How do I assign shoots across the team?",
      tocLabel: "Assigning shoots",
      body: () => (
        <>
          <p>
            Give each photographer their own working hours and home base, and let the schedule weigh three things: who
            is closest, who has the lightest day, and who does the services ordered. A drone job goes to the pilot with a
            <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink>, not just whoever is free. Color-code the shared calendar by photographer so you can see
            the whole day at a glance.
          </p>
          <p>
            Drive time is what breaks team schedules. Each photographer&apos;s next shoot has to be checked against their
            own previous address, not the business address. Our answer on the{" "}
            <BlogLink slug="scheduling-app-drive-time-real-estate-photographers">scheduling app for real estate photographers</BlogLink>{" "}
            explains how drive-time checks work, and{" "}
            <BlogLink slug="schedule-back-to-back-real-estate-shoots">scheduling back-to-back real estate shoots</BlogLink>{" "}
            covers buffers and the day plan.
          </p>
        </>
      ),
    },
    {
      id: "shootportal",
      title: "How does ShootPortal handle a team on one plan?",
      tocLabel: "In ShootPortal",
      body: (ctx) => (
        <>
          <p>
            ShootPortal has one plan{ctx.studioMonthly ? <>, {ctx.studioMonthly} a month,</> : null} and staff accounts
            are not limited. You <BlogLink slug="hire-train-real-estate-photographers">add photographers</BlogLink> and editors with more than two dozen permissions, start from presets
            such as Editor or Coordinator, and assign staff per project. Staff only see their assigned projects unless you
            let them view all. Billing, the subscription, staff management and Stripe payouts can never be handed to
            staff.
          </p>
          <p>
            Each photographer has a profile and availability, and Instant Booking offers the best combined times across
            the team, weighing shorter drives, lighter schedules and service fit. Each team member can connect their own
            Google Calendar, and the calendar shows a color per photographer.
          </p>
          <Figure caption="Real ShootPortal screen from the Coastal Light Media demo account: a scheduled listing shoot with its services, status and client details.">
            <AppScreen view="project-scheduled" />
          </Figure>
          <ProductCallout
            title="Work out what you owe each photographer from the shoots they did"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              Team pay builds statements from each photographer&apos;s assigned shoots, with pay plans by the hour, shoot,
              service, percent, drive time or mileage, pay periods, pay stub PDFs and CSV exports for QuickBooks and
              Gusto. Staff see their own pay. It calculates pay for photographers on shoots; editors can be added only as
              manual adjustments. It doesn&apos;t send the money: you pay through payroll or your bank.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink> for the full feature list.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I pay more for each photographer I add?",
      answerText:
        "In ShootPortal, no. One plan includes every feature, and staff accounts are not limited. Other tools price by seat, so check each vendor's pricing page before your team grows.",
      answer: (
        <p>
          In ShootPortal, no. One plan includes every feature, and staff accounts are not limited. Other tools price by
          seat, so check each vendor&apos;s pricing page before your team grows.
        </p>
      ),
    },
    {
      question: "Can photographers see what clients paid?",
      answerText:
        "Only if you allow it. In ShootPortal, money permissions such as viewing payments, sending estimates or payment links and marking invoices paid are off by default for staff.",
      answer: (
        <p>
          Only if you allow it. In ShootPortal, money permissions such as viewing payments, sending estimates or payment
          links and marking invoices paid are off by default for staff.
        </p>
      ),
    },
    {
      question: "Can agents choose a specific photographer?",
      answerText:
        "Yes, if you turn it on. ShootPortal can let clients pick a photographer when they book, and can show unavailable photographers greyed out. Otherwise it assigns the best fit for you.",
      answer: (
        <p>
          Yes, if you turn it on. ShootPortal can let clients pick a photographer when they book, and can show
          unavailable photographers greyed out. Otherwise it assigns the best fit for you.
        </p>
      ),
    },
    {
      question: "How do I pay editors if Team pay covers only photographers?",
      answerText:
        "ShootPortal's Team pay builds statements from assigned shoots, so it doesn't calculate editors' pay for you. Track editing work yourself, for example a per-listing rate in a spreadsheet, then add the amount to the editor's statement as a manual adjustment or pay it through your payroll app.",
      answer: (
        <p>
          ShootPortal&apos;s Team pay builds statements from assigned shoots, so it doesn&apos;t calculate editors&apos;
          pay for you. Track editing work yourself, for example a per-listing rate in a spreadsheet, then add the amount
          to the editor&apos;s statement as a manual adjustment or pay it through your payroll app.
        </p>
      ),
    },
  ],
  related: [
    "scheduling-app-drive-time-real-estate-photographers",
    "schedule-back-to-back-real-estate-shoots",
    "real-estate-photography-client-management",
  ],
  cta: {
    title: "Run your whole team from one account",
    body: "Staff logins with only the permissions they need, team booking around each photographer's drive time, and pay statements from the shoots they did.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
