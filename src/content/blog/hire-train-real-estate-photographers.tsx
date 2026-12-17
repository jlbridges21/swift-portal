import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const IRS_CONTRACTOR =
  "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee";
const IRS_1099 =
  "https://www.irs.gov/faqs/small-business-self-employed-other-business/form-1099-nec-independent-contractors/form-1099-nec-independent-contractors";
const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";
const DOL_RULE = "https://www.dol.gov/agencies/whd/flsa/misclassification/2026rulemaking";
const FAA_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_AIRMEN = "https://amsrvs.registry.faa.gov/airmeninquiry/";

export const article: BlogArticle = {
  slug: "hire-train-real-estate-photographers",
  title: "How to hire real estate photographers and train them for your media company",
  seoTitle: "How to hire real estate photographers (and train them)",
  description:
    "The IRS judges contractor status on control and the relationship, so decide that first. Then use our paid test shoot, scorecard and 4-week training plan.",
  excerpt:
    "Hiring your first real estate photographer goes better in a set order: decide contractor or employee, write the job down, find candidates who already shoot interiors, run a paid test shoot, then train them on a written shot list and editing style before they work alone. This guide gives the scorecard and a four-week training plan.",
  category: "business-automation",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-22",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to hire real estate photographers",
  secondaryKeywords: [
    "hire real estate photographers",
    "train real estate photographers",
    "hiring a second shooter",
    "real estate photographer job description",
    "real estate photography contractor or employee",
    "onboard new photographers",
    "real estate photography team training",
  ],
  readingMinutes: 7,
  cover: {
    variant: "crm",
    tint: "rose",
    label: "Guide",
    alt: "Illustration of team contact cards on a rose background",
  },
  quickAnswer: {
    heading: "How do you hire and train real estate photographers?",
    points: [
      <>
        <strong>Decide contractor or employee first,</strong> using the IRS and Labor Department tests, because it
        shapes how you can train them.
      </>,
      <>
        <strong>Write the job down:</strong> services, area, gear, turnaround, pay and conduct in homes.
      </>,
      <>
        <strong>Hire on a paid test shoot,</strong> scored against your own shot list, not on a portfolio alone.
      </>,
      <>
        <strong>Train in four weeks:</strong> shadow, shoot with review, shoot alone with review, then release.
      </>,
      <>
        <strong>Check credentials:</strong> a Part 107 certificate for any drone work, insurance and a W-9 for
        contractors.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to hire real estate photographers</strong> comes down to five steps: decide whether the role is a
        contractor or an employee, write a clear job description, find people who already shoot interiors, hire on a
        paid test shoot scored against your standards, and train them on a written playbook before they shoot alone.
        The order matters, because the classification decision limits how much control you can have over a
        contractor&apos;s work.
      </p>
      <p>
        This guide is for <BlogLink slug="start-real-estate-media-company">real estate media companies</BlogLink> adding their first or fifth shooter. It covers classification,
        the job post, where to find candidates, a scorecard for test shoots, a four-week training plan and the tools
        that keep a team consistent. Pay rates have their own guide:{" "}
        <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "contractor-or-employee",
      title: "Should you hire contractors or employees?",
      tocLabel: "Contractor or employee",
      body: () => (
        <>
          <p>
            Most media companies start with contractors paid per shoot, because the work is uneven and seasonal. But
            the label you choose doesn&apos;t decide the status. The facts of the relationship do.
          </p>
          <ul>
            <li>
              <strong>IRS:</strong> looks at{" "}
              <Ext href={IRS_CONTRACTOR}>behavioral control, financial control and the type of relationship</Ext>. If
              you dictate how, when and with what gear someone works, that points toward employee.
            </li>
            <li>
              <strong>Labor Department (wage and hour law):</strong> a final rule announced November 19, 2026 and{" "}
              <Ext href={DOL_RULE}>effective January 22, 2027</Ext> uses two core factors: the nature and degree of
              control over the work, and the worker&apos;s opportunity for profit or loss based on initiative or
              investment.
            </li>
            <li>
              <strong>Your state:</strong> some states use stricter tests. The DOL rule says it doesn&apos;t preempt
              state law.
            </li>
          </ul>
          <ComparisonTable
            caption="What each choice means in practice for a real estate photography team"
            columns={["", "Contractor", "Employee"]}
            rows={[
              ["Gear", "Usually their own", "You can supply it"],
              ["Training", "Standards and deliverables, not how-to rules on every step", "Full training on your methods"],
              ["Schedule", "They accept or decline jobs", "You can set shifts"],
              [
                "Paperwork",
                <span key="p">
                  <Ext href={IRS_W9}>Form W-9</Ext> before paying; 1099-NEC once payments reach{" "}
                  <Ext href={IRS_1099}>$2,000 (payments after Dec. 31, 2025)</Ext>
                </span>,
                "Payroll, withholding, W-2, workers' comp where required",
              ],
              ["Other clients", "Free to work for others", "You can restrict this"],
            ]}
          />
          <Callout tone="warning" title="Not legal or tax advice">
            <p>
              Classification rules differ by agency and state and are changing in 2027. Read the linked IRS and DOL
              pages and have an accountant or employment attorney review your setup before the first payment.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "job-description",
      title: "What should a real estate photographer job description include?",
      tocLabel: "The job description",
      body: () => (
        <>
          <p>
            A vague post (&quot;photographer wanted&quot;) brings wedding and portrait shooters who have never lit a
            kitchen. Be specific. Copy and adapt this:
          </p>
          <Callout tone="tip" title="Job post template">
            <p>
              <strong>Real estate photographer (contract, per shoot), [your area].</strong> We shoot listing photos,
              drone and video for agents across [towns]. You&apos;ll shoot [number] homes a week on average, usually
              weekdays between [hours]. Each shoot takes about [time] on site.
            </p>
            <p>
              <strong>You bring:</strong> a full-frame or APS-C camera, an ultra-wide lens, a tripod, a flash, a reliable vehicle, and a portfolio with interiors. For drone jobs, a
              current FAA Part 107 certificate.
            </p>
            <p>
              <strong>We provide:</strong> a booked calendar, our shot list and editing style, and pay of [rate] per
              [shoot/service], paid [weekly/biweekly].
            </p>
            <p>
              <strong>To apply:</strong> send 10 interior photos you shot and edited, and the towns you can cover.
              Shortlisted applicants do a paid test shoot.
            </p>
          </Callout>
          <p>
            Fill in the pay rate before posting. Leaving it out filters for the wrong people. Our{" "}
            <BlogLink slug="photographer-contractor-agreement">photographer contractor agreement</BlogLink> covers the
            terms to sign once you choose someone.
          </p>
        </>
      ),
    },
    {
      id: "where-to-find",
      title: "Where do you find real estate photographers to hire?",
      tocLabel: "Finding candidates",
      body: () => (
        <>
          <p>The best candidates usually already shoot interiors or architecture, even if not for agents:</p>
          <ul>
            <li>Local photography groups and camera clubs, where architecture and interior shooters post work.</li>
            <li>Photographers who already shoot for other media companies and want more volume (check non-competes).</li>
            <li>Wedding and event photographers who want weekday work. Test them hard on interiors.</li>
            <li>Drone pilots with a <BlogLink slug="how-to-get-part-107-license">Part 107 certificate</BlogLink> who want to add ground photography.</li>
            <li>Local college photography and media programs, for an assistant you train up.</li>
            <li>Referrals from your <BlogLink slug="outsourcing-real-estate-photo-editing">editor</BlogLink>, agents and other vendors such as stagers.</li>
          </ul>
          <p>
            Contractor platforms are another source; we compare them in{" "}
            <BlogLink slug="real-estate-photography-contractor-platforms">real estate photography contractor platforms</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "test-shoot",
      title: "How do you evaluate a real estate photographer before hiring?",
      tocLabel: "Paid test shoot",
      body: () => (
        <>
          <p>
            Portfolios are edited, chosen and sometimes not theirs. Pay each finalist for a test shoot of a real or
            friendly listing using your shot list, then score it. Give them the same brief you give clients.
          </p>
          <ComparisonTable
            caption="Test shoot scorecard (score each 1 to 5)"
            columns={["Area", "What to look for"]}
            rows={[
              ["Composition", "Straight verticals, camera height around counter level, rooms that read clearly"],
              ["Coverage", "Every shot on your list, no missed rooms, sensible order"],
              ["Light and color", "Clean whites, windows not blown out, no color casts"],
              ["Speed", "On-site time close to what your price assumes"],
              ["Conduct", "On time, shoes covered or off when asked, nothing moved without asking, home left as found"],
              ["Files", "Correct naming, upload by your deadline, no extra or missing frames"],
              ["Drone (if relevant)", "Valid Part 107, airspace checked, safe flight, usable angles"],
            ]}
          />
          <p>
            For drone pilots, ask to see the certificate and the date of their last <BlogLink slug="part-107-recurrent-training">recurrent training</BlogLink>. The FAA
            requires completing recurrent training within the previous 24 calendar months to keep operating under Part
            107, per its <Ext href={FAA_PILOT}>remote pilot page</Ext>. You can also look a pilot up by name in the
            FAA&apos;s <Ext href={FAA_AIRMEN}>Airmen Inquiry</Ext> search. The{" "}
            <SiteLink href="/glossary#part-107">Part 107 glossary entry</SiteLink> explains the certificate.
          </p>
        </>
      ),
    },
    {
      id: "training",
      title: "How do you train a new real estate photographer?",
      tocLabel: "Four-week training plan",
      body: () => (
        <>
          <p>
            Training only works if your standard is written down. Before the first day, have three things ready: a
            shot list by room, an editing style guide with before-and-after examples, and on-site rules. Start the shot
            list from our{" "}
            <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>.
          </p>
          <Steps
            items={[
              {
                title: "Week 1: shadow",
                body: (
                  <p>
                    They ride along on three to five shoots, carry gear and watch. Walk through each room out loud: why
                    this corner, why this height, what you moved and asked about first.
                  </p>
                ),
              },
              {
                title: "Week 2: shoot with you on site",
                body: (
                  <p>
                    They shoot while you watch, then you edit their files together. Correct the same three issues
                    every time until they stop appearing.
                  </p>
                ),
              },
              {
                title: "Week 3: shoot alone, full review",
                body: (
                  <p>
                    They shoot alone and you review every gallery before it goes to the agent. Track misses on the
                    scorecard so feedback is specific.
                  </p>
                ),
              },
              {
                title: "Week 4: release with spot checks",
                body: (
                  <p>
                    They deliver on their own. You spot-check one gallery in five, then less often as scores hold.
                  </p>
                ),
              },
            ]}
          />
          <p>
            With a contractor, keep training about your deliverables and standards (what the finished gallery must
            look like) rather than dictating every method and hour, since control is a factor in classification. For
            the camera side of the playbook, point new shooters to{" "}
            <BlogLink slug="how-to-photograph-real-estate">how to photograph real estate</BlogLink> and{" "}
            <BlogLink slug="real-estate-photography-mistakes">common real estate photography mistakes</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "tools",
      title: "How do you keep a team of photographers consistent?",
      tocLabel: "Running the team",
      body: (ctx) => (
        <>
          <p>
            After training, consistency comes from <BlogLink slug="photography-workflow-automation">the system around each shoot</BlogLink>: the same booking details every time,
            the right person on each job, one place to upload, and a review step before delivery. Give each shooter
            their own login with only what they need; sharing the owner login exposes client balances and payment
            settings. Our answer on{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">managing multiple photographers under one account</BlogLink>{" "}
            covers roles and permissions in detail.
          </p>
          <ProductCallout
            title="Give each new photographer a login, assigned shoots and a pay statement"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal staff accounts are unlimited on one plan. Choose from 31 permissions, all off by default, or
              start from a preset such as Editor or Coordinator; staff see only their assigned projects unless you
              allow more. Instant Booking can assign shoots by each photographer&apos;s base address, hours, qualified
              services and workload, and staff get day-before and morning-of shoot reminders. Team pay (off until you
              turn it on) builds statements from assigned shoots by the hour, shoot, service or percent, with pay stub
              PDFs and CSV exports for <BlogLink slug="quickbooks-for-photographers">QuickBooks</BlogLink> and Gusto. It doesn&apos;t send the money, and editors are paid only
              through manual adjustments.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink> for how assignment and
            pay statements work.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I require contractors to use my editing style?",
      answerText:
        "You can set the standard the finished photos must meet, such as your style guide and shot list, because that defines the deliverable. Dictating how, when and with what tools they work points toward employee status, so check your setup against the IRS and DOL tests and your state's rules.",
      answer: (
        <p>
          You can set the standard the finished photos must meet, such as your style guide and shot list, because that
          defines the deliverable. Dictating how, when and with what tools they work points toward employee status, so
          check your setup against the IRS and DOL tests and your state&apos;s rules.
        </p>
      ),
    },
    {
      question: "Do I need to send a 1099 to every contractor photographer?",
      answerText:
        "The IRS says to report nonemployee payments on Form 1099-NEC once they total $2,000 or more in a year for payments made after December 31, 2025 (it was $600 before). Collect a W-9 before the first payment so you have their taxpayer ID.",
      answer: (
        <p>
          The IRS says to report nonemployee payments on Form 1099-NEC once they total $2,000 or more in a year for
          payments made after December 31, 2025 (it was $600 before). Collect a W-9 before the first payment so you
          have their taxpayer ID.
        </p>
      ),
    },
    {
      question: "Should I pay for a test shoot?",
      answerText:
        "Yes. Paying for the test shoot is fair, attracts working photographers, and avoids asking for free work. Use a real or friendly listing and the same brief and shot list you give paying clients, then score it.",
      answer: (
        <p>
          Yes. Paying for the test shoot is fair, attracts working photographers, and avoids asking for free work. Use
          a real or friendly listing and the same brief and shot list you give paying clients, then score it.
        </p>
      ),
    },
    {
      question: "Can a new photographer fly drone shots under my Part 107 certificate?",
      answerText:
        "No. Each person flying commercially needs their own FAA remote pilot certificate and must complete recurrent training within the previous 24 calendar months. Assign drone jobs only to pilots you have checked.",
      answer: (
        <p>
          No. Each person flying commercially needs their own FAA remote pilot certificate and must complete recurrent
          training within the previous 24 calendar months. Assign drone jobs only to pilots you have checked.
        </p>
      ),
    },
    {
      question: "How long until a new photographer can shoot alone?",
      answerText:
        "With an experienced interior shooter, about four weeks: one week shadowing, one shooting with you, one alone with full review, then release with spot checks. Someone new to interiors usually needs longer in the review weeks.",
      answer: (
        <p>
          With an experienced interior shooter, about four weeks: one week shadowing, one shooting with you, one alone
          with full review, then release with spot checks. Someone new to interiors usually needs longer in the review
          weeks.
        </p>
      ),
    },
  ],
  related: [
    "manage-multiple-photographers-one-account",
    "how-much-to-pay-second-shooter",
    "start-real-estate-media-company",
  ],
  cta: {
    title: "Add your first photographer without sharing your login",
    body: "Staff logins with only the permissions they need, shoots assigned by area and workload, and pay statements from the jobs they did.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
