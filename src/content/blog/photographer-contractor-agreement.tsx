import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, Figure, SiteLink, Steps } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";

// Official sources checked December 16, 2026.
const IRS_CONTRACTOR =
  "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee";
const IRS_1099 =
  "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return";
const IRS_W9 = "https://www.irs.gov/forms-pubs/about-form-w-9";
const COPYRIGHT_CIRC30 = "https://www.copyright.gov/circs/circ30.pdf";
const CA_ABC = "https://www.labor.ca.gov/employmentstatus/abctest/";
const FAA_PART107 = "https://www.faa.gov/uas/commercial_operators";

export const article: BlogArticle = {
  slug: "photographer-contractor-agreement",
  title: "Photographer independent contractor agreement: a free template for second shooters",
  seoTitle: "Photographer Independent Contractor Agreement Template",
  description:
    "The IRS weighs behavioral control, financial control and the relationship when you hire a second shooter. Copy our 14-clause contractor agreement template.",
  excerpt:
    "A photographer independent contractor agreement sets the scope, pay, deadlines, image rights and confidentiality before a second shooter or contract photographer works one job for you. Here is a 14-clause template you can copy, plus the IRS, copyright and 1099 rules that shape it.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-27",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "photographer independent contractor agreement",
  secondaryKeywords: [
    "second shooter contract",
    "independent contractor agreement for photographers",
    "contract photographer agreement template",
    "second shooter agreement template",
    "photography subcontractor agreement",
    "1099 photographer contract",
    "work made for hire photography",
  ],
  readingMinutes: 9,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Template",
    alt: "Illustration of a checklist document on an indigo background",
  },
  quickAnswer: {
    heading: "What goes in a photographer independent contractor agreement?",
    points: [
      <>
        <strong>Scope and deliverables per job:</strong> what to shoot, file format, how files are handed over, and the
        deadline.
      </>,
      <>
        <strong>Pay terms:</strong> the rate model (per shoot, hourly, per service or percent), mileage, late-cancel
        fee and when you pay.
      </>,
      <>
        <strong>Image rights in writing:</strong> real estate photos usually aren&apos;t a &quot;work made for
        hire&quot;, so use a signed assignment or license, plus any portfolio permission.
      </>,
      <>
        <strong>Independence:</strong> the contractor uses their own gear, sets their own methods and can work for
        others. The paper alone doesn&apos;t make someone a contractor.
      </>,
      <>
        <strong>Paperwork:</strong> a W-9 before the first payment, and a 1099-NEC once you pay them $2,000 or more
        in 2026.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>photographer independent contractor agreement</strong> is a signed contract between your photography
        business and a second shooter or contract photographer that sets the scope of each job, the pay, delivery
        deadlines and who owns the images. It protects both sides, but it does not by itself make the person a
        contractor: the IRS looks at how the relationship actually works.
      </p>
      <p>
        Your client contract covers the agent or homeowner. This agreement covers the people you send to shoot for you.
        Below is a 14-clause template you can copy into your own document, followed by the rules that shape it: the
        IRS contractor test, copyright ownership, drone requirements and 1099 reporting. Have a lawyer in your state
        review the final version before you use it.
      </p>
      <Callout tone="warning" title="Not legal or tax advice">
        <p>
          Worker classification, copyright and tax rules differ by state and change over time. This template is a
          starting point, checked against the IRS, U.S. Copyright Office and FAA pages linked below on December 16,
          2026. Check the official pages and an attorney or accountant before you rely on it.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "contractor-or-employee",
      title: "Is your second shooter a contractor or an employee?",
      tocLabel: "Contractor or employee",
      body: () => (
        <>
          <p>
            Start here, because the answer decides whether you need this agreement or payroll. The IRS says the facts
            fall into{" "}
            <Ext href={IRS_CONTRACTOR}>three categories: behavioral control, financial control and the type of relationship</Ext>
            . Calling someone a contractor in a contract is one piece of evidence, not the answer.
          </p>
          <ComparisonTable
            caption="How the IRS factors look on a real estate or event photography team"
            columns={["IRS category", "Points toward contractor", "Points toward employee"]}
            rows={[
              [
                "Behavioral control",
                "You define the deliverables; they choose how to light, compose and edit",
                "You dictate methods, require your editing steps, train them on your style",
              ],
              [
                "Financial control",
                "Own camera, lenses and drone; can profit or lose on a job; works for other studios",
                "You supply the gear; paid a steady wage no matter the work; can't take other clients",
              ],
              [
                "Type of relationship",
                "Written agreement per project, no benefits, ends when the work ends",
                "Benefits, open-ended role, shooting is your core service done only for you",
              ],
            ]}
          />
          <p>
            Some states use a stricter test. California applies the{" "}
            <Ext href={CA_ABC}>ABC test</Ext>, where one prong asks whether the work is outside the usual course of the
            hiring business. A photographer shooting for a photography company fails that prong unless a statutory
            exemption applies, and California&apos;s exemptions for photographers carry their own conditions. If you
            hire in California or another state with an ABC-style test, have an employment attorney review the setup.
          </p>
          <p>
            Getting the pay rate right matters as much as the paperwork. Our guide on{" "}
            <BlogLink slug="how-much-to-pay-second-shooter">how much to pay a second shooter</BlogLink> covers per-shoot,
            hourly and percentage pay with sourced ranges.
          </p>
        </>
      ),
    },
    {
      id: "template",
      title: "The template: 14 clauses to copy",
      tocLabel: "The template",
      body: () => (
        <>
          <p>
            Copy the wording below into your own document and replace everything in [brackets]. Keep one master
            agreement per contractor, then send a short job sheet (address, date, shot list, deadline, pay) for each
            assignment so you aren&apos;t re-signing the whole contract every week.
          </p>
          <Figure caption="Part 1 of the template: who, what and how much. Replace every bracket.">
            <DocumentCard eyebrow="Independent contractor agreement" title="Clauses 1 to 5: parties, scope and pay">
              <p>
                <strong>1. Parties.</strong> This agreement is between [Business legal name] (&quot;Company&quot;) and
                [Contractor legal name or business name] (&quot;Contractor&quot;), effective [date].
              </p>
              <p>
                <strong>2. Services.</strong> Contractor will provide photography, video or drone services for
                assignments Company offers and Contractor accepts. Each assignment is described in a job sheet (property
                address, date and time, services, deliverables and deadline). Contractor may decline any assignment.
              </p>
              <p>
                <strong>3. Deliverables and deadline.</strong> Contractor will deliver [all RAW files / edited JPEGs /
                video clips] by [upload method] within [number] hours of the shoot. Files must be complete, named
                [naming format] and free of obvious technical defects.
              </p>
              <p>
                <strong>4. Pay.</strong> Company will pay Contractor [$ per shoot / $ per hour with a [number]-hour
                minimum / $ per service / [number]% of the job price before tax and travel fees] for each completed
                assignment, plus [mileage at $ per mile beyond [number] miles / no travel pay]. If Company cancels an
                accepted assignment less than [number] hours before the start time, Company will pay a late-cancel fee
                of $[amount].
              </p>
              <p>
                <strong>5. Invoicing and payment timing.</strong> Contractor will invoice [after each assignment /
                [weekly / every two weeks]]. Company will pay approved invoices within [number] days by [ACH / check /
                payroll app]. Contractor is responsible for their own taxes. Company will not withhold taxes.
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Part 2: rights to the images, which most templates get wrong.">
            <DocumentCard eyebrow="Independent contractor agreement" title="Clauses 6 to 9: rights, portfolio and confidentiality">
              <p>
                <strong>6. Ownership of work product.</strong> Contractor assigns to Company all copyright and other
                rights in the photographs, video and other material created for each assignment, effective on payment
                for that assignment. Contractor will sign any further document reasonably needed to confirm this.
                [Alternative: Contractor grants Company an exclusive, perpetual, worldwide license to use, edit,
                sublicense and deliver the material to Company&apos;s clients.]
              </p>
              <p>
                <strong>7. Portfolio use.</strong> Contractor may show up to [number] images per assignment in a
                personal portfolio [after the listing goes live / after [number] days], without naming the client or
                the property address, and may not license or sell them to anyone else.
              </p>
              <p>
                <strong>8. Client relationships.</strong> Contractor represents Company on assignments, will not hand
                out their own business cards or pricing to Company&apos;s clients, and will refer any request for more
                work to Company. [Optional, check your state&apos;s rules first: for [number] months after an assignment,
                Contractor will not directly solicit that client for the same type of work.]
              </p>
              <p>
                <strong>9. Confidentiality.</strong> Contractor will keep lockbox codes, gate codes, owner contact
                details, pricing and unreleased listing information confidential, and will delete access codes after
                the shoot.
              </p>
            </DocumentCard>
          </Figure>
          <Figure caption="Part 3: independence, insurance, drone rules and how the agreement ends.">
            <DocumentCard eyebrow="Independent contractor agreement" title="Clauses 10 to 14: independence, insurance and ending">
              <p>
                <strong>10. Independent contractor status.</strong> Contractor is an independent contractor, not an
                employee, partner or agent. Contractor provides their own equipment, decides how to perform the work to
                meet the deliverables, sets their own hours and may work for others, including other photographers.
              </p>
              <p>
                <strong>11. Insurance and equipment.</strong> Contractor carries general liability insurance of at least
                $[amount] [and drone liability coverage for flights] and will provide a certificate on request.
                Contractor is responsible for loss of or damage to their own equipment.
              </p>
              <p>
                <strong>12. Drone flights.</strong> For any drone work, Contractor holds a current FAA Remote Pilot
                Certificate, follows 14 CFR Part 107 and any airspace authorization required, and acts as remote pilot
                in command with sole authority to decline or end a flight for safety.
              </p>
              <p>
                <strong>13. Term and termination.</strong> This agreement continues until either party ends it with
                [number] days&apos; written notice. Company will pay for assignments completed before the end date.
                Clauses 6 to 9 survive termination.
              </p>
              <p>
                <strong>14. General.</strong> This is the whole agreement. Changes must be in writing and signed by both
                parties. [State] law governs. If a clause is unenforceable, the rest stays in effect.
              </p>
              <p>Signed: [Company representative, title, date] and [Contractor, date]</p>
            </DocumentCard>
          </Figure>
          <p>
            Your client-facing contract is a different document with different clauses. For that one, see our{" "}
            <BlogLink slug="photography-contract-template">photography contract template for clients</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "copyright",
      title: "Who owns the photos a second shooter takes?",
      tocLabel: "Who owns the photos",
      body: () => (
        <>
          <p>
            Without a written agreement, usually the person who pressed the shutter. Under U.S. copyright law, a work by
            a contractor is a &quot;work made for hire&quot; only if it falls into one of nine categories listed in the
            Copyright Act and both parties sign a written agreement saying so. The U.S. Copyright Office&apos;s{" "}
            <Ext href={COPYRIGHT_CIRC30}>Circular 30 on works made for hire</Ext> lists four tests that must all be met:
            an eligible category, a written agreement, express work-for-hire wording, and signatures from all parties.
          </p>
          <p>
            Standalone listing photos don&apos;t fit neatly into those categories. Video can: a contribution to a
            motion picture or other audiovisual work is one of the nine. That is why clause 6 uses a written assignment
            of copyright (or an exclusive license) rather than relying on work-for-hire wording alone.
          </p>
          <p>
            This matters most when an agent reuses photos in ways you didn&apos;t license, or another photographer
            claims the images. Our guide to{" "}
            <BlogLink slug="real-estate-photo-copyright">real estate photo copyright</BlogLink> covers licenses to agents,
            and the glossary entry on a{" "}
            <SiteLink href="/glossary#usage-license">usage license</SiteLink> explains the terms you pass to clients.
          </p>
        </>
      ),
    },
    {
      id: "drone-and-insurance",
      title: "What should the agreement say about drones and insurance?",
      tocLabel: "Drones and insurance",
      body: () => (
        <>
          <p>
            If a contractor flies for you, the FAA treats the flight as commercial. The FAA says that to fly a drone
            under 55 pounds for work under <Ext href={FAA_PART107}>Part 107</Ext>, the pilot passes the knowledge test
            and gets a <BlogLink slug="how-to-get-part-107-license">Remote Pilot Certificate</BlogLink>. Ask for a copy of the certificate before the first flight, check that
            their <BlogLink slug="part-107-recurrent-training">recurrent training</BlogLink> is current, and keep both on file.
          </p>
          <p>
            Clause 11 asks the contractor to carry their own liability insurance. Your business policy may or may not
            cover a contractor&apos;s mistakes, so ask your broker. Our guides on{" "}
            <BlogLink slug="drone-insurance-for-business">drone insurance for business</BlogLink> and{" "}
            <BlogLink slug="photography-business-insurance">photography business insurance</BlogLink> explain the
            coverage types.
          </p>
        </>
      ),
    },
    {
      id: "onboarding",
      title: "How do you onboard and pay a contract photographer?",
      tocLabel: "Onboarding and 1099s",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Collect a W-9 before the first payment",
                body: (
                  <>
                    The IRS says <Ext href={IRS_W9}>Form W-9</Ext> gives you the contractor&apos;s correct taxpayer
                    identification number for information returns. Store it securely; it contains their SSN or EIN.
                  </>
                ),
              },
              {
                title: "Sign the master agreement",
                body: "Both parties sign before the first assignment. Keep the signed copy with the W-9, the Remote Pilot Certificate and the insurance certificate.",
              },
              {
                title: "Send a job sheet per assignment",
                body: "Address, time, services, deliverables, deadline and the pay for that job. Their acceptance in writing ties the job to the agreement.",
              },
              {
                title: "Pay against invoices or statements",
                body: "Pay on the schedule in clause 5, and keep a record of each payment with the job it covers.",
              },
              {
                title: "File a 1099-NEC when you cross the threshold",
                body: (
                  <>
                    The IRS says the reporting threshold is $2,000 for payments made in 2026 (it was $600 before 2026),
                    and for later years{" "}
                    <Ext href={IRS_1099}>see Pub. 1099 for the inflation-adjusted figure</Ext>. <BlogLink slug="photography-accounting-software">Ask your accountant</BlogLink>
                    which forms apply to you.
                  </>
                ),
              },
            ]}
          />
          <p>
            If you run more than a couple of shooters, our guide to{" "}
            <BlogLink slug="hire-train-real-estate-photographers">hiring and training real estate photographers</BlogLink>{" "}
            covers trial shoots and style guides, and{" "}
            <BlogLink slug="manage-multiple-photographers-one-account">managing multiple photographers in one account</BlogLink>{" "}
            covers logins and permissions.
          </p>
          <ProductCallout
            title="Work out each contractor's pay from the shoots they did"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal&apos;s Team pay builds statements from each photographer&apos;s assigned shoots. Mark each
              person as a contractor or employee, set a pay plan (hourly, per shoot, per service or a percent), add
              drive pay, a per-shoot minimum and a late-cancel fee, then approve statements by pay period. Each person
              gets a pay stub PDF, and you can export CSVs for <BlogLink slug="quickbooks-for-photographers">QuickBooks</BlogLink> bills or Gusto hours. It doesn&apos;t send
              money or file taxes: you pay through your bank or payroll app.
            </p>
            <p>
              ShootPortal can also e-sign PDFs, but that feature is built for the client on a project, so sign this
              contractor agreement with your usual e-signature tool.
            </p>
          </ProductCallout>
          <p>
            See <SiteLink href="/team-scheduling-and-pay">team scheduling and pay</SiteLink> for how assignments, the
            shared calendar and pay statements fit together.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a contract with a second shooter?",
      answerText:
        "You should have one. Without a written agreement, the photographer who took the pictures usually owns the copyright, and nothing sets the pay, deadline or confidentiality terms. A signed agreement also records the independent relationship, although the IRS decides status from how the work is actually controlled.",
      answer: (
        <p>
          You should have one. Without a written agreement, the photographer who took the pictures usually owns the
          copyright, and nothing sets the pay, deadline or confidentiality terms. A signed agreement also records the
          independent relationship, although the IRS decides status from how the work is actually controlled.
        </p>
      ),
    },
    {
      question: "Can a second shooter use the photos in their portfolio?",
      answerText:
        "Only if your agreement allows it. A common middle ground is a limited portfolio license: a set number of images, shown after the listing goes live, with no client name or address, and no right to sell or license them to anyone else.",
      answer: (
        <p>
          Only if your agreement allows it. A common middle ground is a limited portfolio license: a set number of
          images, shown after the listing goes live, with no client name or address, and no right to sell or license
          them to anyone else.
        </p>
      ),
    },
    {
      question: "Is a 'work made for hire' clause enough to own a contractor's photos?",
      answerText:
        "Often not. The U.S. Copyright Office says a contractor's work is a work made for hire only if it is in one of nine listed categories and both parties sign a written agreement saying so. Standalone listing photos rarely fit, so use a written copyright assignment or an exclusive license instead.",
      answer: (
        <p>
          Often not. The U.S. Copyright Office says a contractor&apos;s work is a work made for hire only if it is in
          one of nine listed categories and both parties sign a written agreement saying so. Standalone listing photos
          rarely fit, so use a written copyright assignment or an exclusive license instead.
        </p>
      ),
    },
    {
      question: "When do I have to send a contract photographer a 1099?",
      answerText:
        "For payments made in 2026, the IRS reporting threshold for nonemployee compensation is $2,000 in the calendar year. Before 2026 it was $600, and for later years the IRS points to Publication 1099 for the inflation-adjusted figure. Confirm the forms and deadlines with your accountant.",
      answer: (
        <p>
          For payments made in 2026, the IRS reporting threshold for nonemployee compensation is $2,000 in the calendar
          year. Before 2026 it was $600, and for later years the IRS points to Publication 1099 for the
          inflation-adjusted figure. Confirm the forms and deadlines with your accountant.
        </p>
      ),
    },
    {
      question: "Can I tell a contractor exactly how to shoot?",
      answerText:
        "You can define the deliverables: the rooms, the number of images, file specs and the deadline. Controlling how they do the work, such as required methods, schedules and training, points toward employment under the IRS behavioral control factors.",
      answer: (
        <p>
          You can define the deliverables: the rooms, the number of images, file specs and the deadline. Controlling
          how they do the work, such as required methods, schedules and training, points toward employment under the
          IRS behavioral control factors.
        </p>
      ),
    },
  ],
  related: ["how-much-to-pay-second-shooter", "photography-contract-template", "hire-train-real-estate-photographers"],
  cta: {
    title: "Pay every contract photographer from the shoots they actually did",
    body: "Assign shoots across your team, set per-shoot, hourly or percentage pay plans, and approve pay statements with stubs and CSV exports for your payroll app.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
