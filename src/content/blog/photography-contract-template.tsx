import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink, Steps } from "@/components/blog/article-parts";
import { DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout, TrialCard } from "@/components/blog/conversion-parts";

// Official sources checked December 16, 2026.
const COPYRIGHT_CIRC1 = "https://www.copyright.gov/circs/circ01.pdf";
const COPYRIGHT_FAQ = "https://www.copyright.gov/help/faq/faq-general.html";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";
const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";

export const article: BlogArticle = {
  slug: "photography-contract-template",
  title: "Photography Contract Template: Sample Clauses for Real Estate, Drone and Commercial Shoots",
  seoTitle: "Photography Contract Template: Sample Clauses to Copy",
  description:
    "US copyright starts with the photographer, and a transfer must generally be signed in writing. Copy sample clauses for payment, cancellation, MLS and drones.",
  excerpt:
    "A clause-by-clause photography contract template for real estate, drone and commercial work: scope, deliverables, turnaround, payment and deposit, cancellation and weather, copyright and usage license, MLS use, releases, liability and drone clauses, each with sample wording to adapt and have a lawyer review.",
  category: "pricing-payments",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "photography contract template",
  secondaryKeywords: [
    "real estate photography contract template",
    "drone photography contract template",
    "photography contract sample",
    "photography usage license clause",
    "photography cancellation clause",
    "commercial photography contract",
    "photographer copyright clause",
    "photography service agreement",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "indigo",
    label: "Template",
    alt: "Illustration of a checklist with ticked items on an indigo background",
  },
  quickAnswer: {
    heading: "What should a photography contract template include?",
    points: [
      <>
        <strong>Scope and deliverables:</strong> the address, services, file counts, sizes and the turnaround time.
      </>,
      <>
        <strong>Payment terms:</strong> price, deposit, when the balance is due and late fees.
      </>,
      <>
        <strong>Cancellation and weather:</strong> notice periods, fees and who decides a drone flight is safe.
      </>,
      <>
        <strong>Copyright and usage license:</strong> you keep the copyright; the client gets a defined license,
        including MLS use.
      </>,
      <>
        <strong>Releases, liability and drone clauses,</strong> then a signature from the client before the shoot.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        A <strong>photography contract template</strong> for real estate, drone and commercial work needs ten clauses:
        scope, deliverables, turnaround, payment and deposit, cancellation and weather, copyright and usage license,
        MLS use, releases, liability and drone operations. Each one below has plain sample wording you can copy into
        your own agreement and adapt.
      </p>
      <p>
        The wording is a starting point, not a finished contract. Contract and consumer law differ by state, and a
        clause that works in one place can fail in another, so have a lawyer licensed in your state review your final
        version.
      </p>
      <Callout tone="warning" title="Sample wording, not legal advice">
        Every clause in this guide is a sample for illustration. Have a lawyer review your contract before you use it
        with clients.
      </Callout>
    </>
  ),
  sections: [
    {
      id: "clauses",
      title: "What clauses does a photography contract need?",
      tocLabel: "The 10 clauses",
      body: () => (
        <>
          <ComparisonTable
            caption="The clauses in a real estate, drone or commercial photography contract"
            columns={["Clause", "What it settles", "Skip it and..."]}
            rows={[
              ["Scope", "Property, services, date and who attends", "The agent expects twilight you never quoted"],
              ["Deliverables", "File counts, sizes, formats, video length", "\"I thought we'd get 50 photos\""],
              ["Turnaround", "When files arrive, and rush options", "Daily \"are they ready?\" texts"],
              ["Payment and deposit", "Price, deposit, balance due date, late fees", "Invoices that sit for weeks"],
              ["Cancellation and weather", "Notice, fees, reschedules, no-shows", "Lost days with no pay"],
              ["Copyright and usage license", "Who owns the files and who can use them how", "Your photos in a builder's ad without pay"],
              ["MLS use", "Listing use by the agent and the MLS", "Disputes when the listing changes agents"],
              ["Releases", "Permission for people and private property", "Complaints about a face or a neighbor's yard"],
              ["Liability", "Limits if files are lost or the shoot fails", "Claims larger than the job"],
              ["Drone operations", "Part 107, airspace, weather and pilot decisions", "Pressure to fly when it isn't legal or safe"],
            ]}
          />
          <p>
            Use one master agreement for repeat agents, signed once, and a short scope (or the approved quote) for each
            job. That saves a signature on every listing.
          </p>
        </>
      ),
    },
    {
      id: "scope-deliverables",
      title: "How do you word scope, deliverables and turnaround?",
      tocLabel: "Scope and deliverables",
      body: () => (
        <>
          <p>
            Be specific enough that a stranger could tell whether you delivered. Numbers beat adjectives.
          </p>
          <DocumentCard eyebrow="Sample wording" title="Scope, deliverables and turnaround">
            <p>
              <strong>Scope.</strong> Photographer will photograph the property at [address] on [date] at [time] and
              provide the services listed in the approved quote dated [date]. Work not listed in the quote is outside
              this agreement and will be quoted separately.
            </p>
            <p>
              <strong>Deliverables.</strong> Photographer will deliver [number] edited photos in full size and MLS size
              (2048 pixels on the long side), [video length and format], and [other items]. Photographer selects and
              edits the images in its professional judgment.
            </p>
            <p>
              <strong>Turnaround.</strong> Files will be delivered within [number] business hours of the shoot. Rush
              delivery within [number] hours is available for [fee].
            </p>
            <p>
              <strong>Revisions.</strong> One round of edit changes is included when requested within [number] days of
              delivery. Further changes are billed at [rate].
            </p>
          </DocumentCard>
        </>
      ),
    },
    {
      id: "payment-cancellation",
      title: "How do you word payment, deposit and cancellation terms?",
      tocLabel: "Payment and cancellation",
      body: () => (
        <>
          <p>
            Say what is paid when, and what the client loses if they cancel late. Decide whether you take a{" "}
            <SiteLink href="/glossary#deposit">deposit</SiteLink> or a <SiteLink href="/glossary#retainer">retainer</SiteLink>,
            because the word changes what clients expect about refunds. The full set of choices is in the{" "}
            <BlogLink slug="photography-deposit-and-cancellation-policy">photography deposit policy</BlogLink> guide.
          </p>
          <DocumentCard eyebrow="Sample wording" title="Payment and cancellation">
            <p>
              <strong>Payment.</strong> The total fee is [amount]. A deposit of [amount or percent] is due when this
              agreement is signed and is applied to the total. The balance is due [before download / within (number)
              days of delivery]. Final full-size files are released when the balance is paid.
            </p>
            <p>
              <strong>Late payment.</strong> Balances unpaid [number] days after the due date incur a late fee of
              [amount], where permitted by law.
            </p>
            <p>
              <strong>Cancellation.</strong> Client may reschedule once without charge with at least [number] hours&apos;
              notice. Cancellations with less notice forfeit the deposit. If no one provides access at the scheduled
              time, the shoot is treated as a late cancellation.
            </p>
            <p>
              <strong>Weather.</strong> If weather prevents the shoot or the drone portion, Photographer will reschedule
              at no charge.
            </p>
          </DocumentCard>
          <p>
            For payment reminder wording when a balance runs late, use the{" "}
            <BlogLink slug="late-payment-email-templates-photographers">late payment email templates</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "copyright-usage",
      title: "Who owns the photos? Copyright, usage license and MLS use",
      tocLabel: "Copyright and usage",
      body: () => (
        <>
          <p>
            Under US law the <BlogLink slug="real-estate-photo-copyright">photographer usually owns the copyright</BlogLink>. The US Copyright Office&apos;s{" "}
            <Ext href={COPYRIGHT_CIRC1}>Copyright Basics (Circular 1)</Ext> says copyright initially belongs to the
            author who created the work, and that owning a copy of a work does not give you the copyright. Its{" "}
            <Ext href={COPYRIGHT_FAQ}>general FAQ</Ext> adds that a work is protected the moment it is created and fixed
            in a tangible form.
          </p>
          <p>Three rules from Circular 1 shape your contract:</p>
          <ul>
            <li>
              <strong>Works made for hire</strong> belong to the hiring party when the creator is an employee working in
              their regular duties, or when a commissioned work falls in listed categories (one is part of a motion
              picture or other audiovisual work) and both sides sign a written agreement calling it a work made for
              hire. Read agency and brokerage agreements for that phrase.
            </li>
            <li>
              <strong>Transferring the copyright</strong> generally must be in writing and signed by the owner.
            </li>
            <li>
              <strong>A nonexclusive license</strong> does not require a written agreement, but writing it down avoids
              arguments about what was allowed.
            </li>
          </ul>
          <p>
            So most real estate photographers keep the copyright and grant a{" "}
            <SiteLink href="/glossary#usage-license">usage license</SiteLink>: the agent can market that listing, and
            other uses need permission or a fee.
          </p>
          <DocumentCard eyebrow="Sample wording" title="Copyright, usage license and MLS use">
            <p>
              <strong>Copyright.</strong> Photographer owns the copyright in all photos and video created under this
              agreement.
            </p>
            <p>
              <strong>License.</strong> Once paid in full, Client receives a nonexclusive, non-transferable license to
              use the files to market the property at [address] for as long as Client lists it, in print, online, on
              social media and on the MLS. Client may allow the MLS and listing websites to display the files for that
              listing.
            </p>
            <p>
              <strong>Not included.</strong> Use by another agent, builder, architect, stager, seller or publication, or
              use after the listing ends, requires Photographer&apos;s written permission and may require a fee.
            </p>
            <p>
              <strong>Portfolio.</strong> Photographer may use the files to promote its business, without the street
              address if Client asks.
            </p>
          </DocumentCard>
          <p>
            MLS rules on photo uploads differ by MLS. Read your local MLS&apos;s rules, and the agent&apos;s, before you
            finalize the MLS line.
          </p>
        </>
      ),
    },
    {
      id: "releases-liability",
      title: "What about model releases, property releases and liability?",
      tocLabel: "Releases and liability",
      body: () => (
        <>
          <p>
            Listing photos rarely show people, but agent headshots, lifestyle shots and commercial work often do. Get a
            <SiteLink href="/resources/property-release-form">signed model release</SiteLink> from anyone who can be identified in images used for advertising. For private property
            you shoot from inside, the client confirms they have the right to let you in and photograph it.
          </p>
          <DocumentCard eyebrow="Sample wording" title="Access, releases and liability">
            <p>
              <strong>Access and permission.</strong> Client confirms it has the owner&apos;s permission for
              Photographer to enter and photograph the property, and will secure pets and valuables.
            </p>
            <p>
              <strong>People.</strong> Client will obtain written releases from any identifiable person who appears in
              images used for advertising, unless Photographer obtains them.
            </p>
            <p>
              <strong>Limit of liability.</strong> If Photographer cannot deliver the files because of equipment
              failure, data loss, illness or events outside its control, Photographer&apos;s liability is limited to
              refunding the amounts paid for the affected work.
            </p>
          </DocumentCard>
        </>
      ),
    },
    {
      id: "drone-clauses",
      title: "What drone clauses should a photography contract include?",
      tocLabel: "Drone clauses",
      body: () => (
        <>
          <p>
            Drone work adds rules the client can&apos;t see. The contract should make it clear that the pilot decides
            whether a flight is legal and safe, and that a <BlogLink slug="real-estate-photography-bad-weather">weather or airspace delay</BlogLink> is a reschedule, not a failure.
            Under <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>, a Part 107 flight needs at least 3 statute miles of
            visibility and must stay at least 500 feet below clouds. Controlled airspace needs an authorization, often
            through <Ext href={FAA_LAANC}>LAANC</Ext>, and flying over people has its own{" "}
            <Ext href={FAA_OOP}>FAA operations-over-people rules</Ext>.
          </p>
          <p>
            Equipment fails too. I once <BlogLink slug="drone-crash-flyaway-what-to-do">lost a drone</BlogLink> when its return-to-home climbed into a tree canopy, which is why
            a limit-of-liability clause and a weather clause sit next to each other in my own agreements.
          </p>
          <DocumentCard eyebrow="Sample wording" title="Drone operations">
            <p>
              <strong>Compliance.</strong> All drone flights are flown by a pilot holding an FAA Remote Pilot Certificate
              under 14 CFR Part 107 and follow FAA rules, airspace authorizations and any temporary flight restrictions.
            </p>
            <p>
              <strong>Pilot decision.</strong> The remote pilot in command decides whether a flight can be made legally
              and safely. A decision not to fly, or to end a flight, because of weather, airspace, people or safety is
              not a breach, and the drone portion will be rescheduled at no charge.
            </p>
            <p>
              <strong>Neighbors and people.</strong> Client will tell Photographer about any people, events or
              restrictions at the property on the shoot date.
            </p>
            <p>
              <strong>Insurance.</strong> Photographer carries <BlogLink slug="photography-business-insurance">liability insurance</BlogLink> for drone operations of [amount] and
              will provide proof on request.
            </p>
          </DocumentCard>
        </>
      ),
    },
    {
      id: "get-it-signed",
      title: "How do you get a photography contract signed?",
      tocLabel: "Getting it signed",
      body: (ctx) => (
        <>
          <Steps
            items={[
              {
                title: "Finish the document",
                body: "Fill the brackets, have a lawyer review the final wording, and save it as a PDF.",
              },
              {
                title: "Send it with the quote",
                body: "Agree the scope and price, then send the agreement before the shoot date is confirmed.",
              },
              {
                title: "Collect the signature and the deposit",
                body: "Don't hold a date for a client who hasn't signed and paid the deposit.",
              },
              {
                title: "Keep the signed copy with the job",
                body: "File it where you can find it if a usage or payment question comes up a year later.",
              },
            ]}
          />
          <ProductCallout
            title="Send your PDF contract for signature from the client's project"
            href="/signup"
            linkLabel={ctx.trialDays > 0 ? `Try it free for ${ctx.trialDays} days` : "Try ShootPortal"}
          >
            <p>
              ShootPortal can e-sign PDFs: upload your own contract to a project&apos;s Files, place signature, initials,
              date, name, text and checkbox fields, and the client signs from a login-free link. The signed PDF is saved
              back to Files with a signature certificate. There are no contract templates or builder, so you bring the
              PDF. See the <SiteLink href="/photography-client-portal">client portal for photographers</SiteLink>.
            </p>
          </ProductCallout>
          <p>
            For how other tools handle contracts, see{" "}
            <BlogLink slug="client-portal-with-contracts-and-invoices">which client portal has contracts and invoices</BlogLink>.
          </p>
          <TrialCard
            trialDays={ctx.trialDays}
            title="Get the agreement signed and the deposit paid before the shoot"
            body={
              <>
                Upload your contract to the project, send a login-free signing link, and take the deposit when the client
                approves the quote.
              </>
            }
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Is a photography contract template legally binding?",
      answerText:
        "A template becomes binding only when both sides agree to it, usually by signing, and only to the extent its terms are lawful where you work. Have a lawyer in your state review your final version.",
      answer: (
        <p>
          A template becomes binding only when both sides agree to it, usually by signing, and only to the extent its
          terms are lawful where you work. Have a lawyer in your state review your final version.
        </p>
      ),
    },
    {
      question: "Do real estate agents own the photos they pay for?",
      answerText:
        "Not by default. The US Copyright Office says copyright initially belongs to the author who created the work, and owning a copy doesn't transfer it. Agents get a license to use the photos, and a transfer of copyright generally must be in writing and signed by the owner.",
      answer: (
        <p>
          Not by default. The US Copyright Office says copyright initially belongs to the author who created the work,
          and owning a copy doesn&apos;t transfer it. Agents get a license to use the photos, and a transfer of copyright
          generally must be in writing and signed by the owner.
        </p>
      ),
    },
    {
      question: "Do I need a new contract for every shoot?",
      answerText:
        "Not necessarily. Many photographers have repeat agents sign one master agreement, then attach each job's approved quote as the scope. Update the master when your terms change.",
      answer: (
        <p>
          Not necessarily. Many photographers have repeat agents sign one master agreement, then attach each job&apos;s
          approved quote as the scope. Update the master when your terms change.
        </p>
      ),
    },
    {
      question: "Can a client sign a photography contract electronically?",
      answerText:
        "Yes, e-signatures are widely used for service agreements. Use a tool that records who signed and when. In ShootPortal you upload your own PDF contract, and the client signs from a login-free link, with a signature certificate saved to the project's Files.",
      answer: (
        <p>
          Yes, e-signatures are widely used for service agreements. Use a tool that records who signed and when. In
          ShootPortal you upload your own PDF contract, and the client signs from a login-free link, with a signature
          certificate saved to the project&apos;s Files.
        </p>
      ),
    },
    {
      question: "What should a drone photography contract add?",
      answerText:
        "State that flights are made under Part 107 by a certificated pilot, that the pilot decides whether a flight is legal and safe, that weather or airspace delays mean a free reschedule, and what insurance you carry.",
      answer: (
        <p>
          State that flights are made under Part 107 by a certificated pilot, that the pilot decides whether a flight is
          legal and safe, that weather or airspace delays mean a free reschedule, and what insurance you carry.
        </p>
      ),
    },
  ],
  related: [
    "client-portal-with-contracts-and-invoices",
    "photography-deposit-and-cancellation-policy",
    "drone-insurance-for-business",
  ],
  cta: {
    title: "Get the contract signed and the deposit in before you drive",
    body: "Upload your PDF agreement to the project, send a login-free signing link, and take the deposit when the client approves the quote.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
