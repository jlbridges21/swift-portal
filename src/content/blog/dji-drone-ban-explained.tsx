import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// FCC primary sources (checked 2026-12-16).
const FCC_COVERED = "https://www.fcc.gov/supplychain/coveredlist";
const FCC_UAS_FAQ = "https://www.fcc.gov/covered-list-faqs-uas-and-uas-critical-components";
const FCC_DEC2025 = "https://docs.fcc.gov/public/attachments/DA-25-1086A1.pdf";
const FCC_MILGRADE = "https://docs.fcc.gov/public/attachments/DA-26-758A1.pdf";
const FCC_FIRMWARE = "https://docs.fcc.gov/public/attachments/DA-26-454A1.pdf";
const FCC_DEC2026 = "https://docs.fcc.gov/public/attachments/DA-26-1284A1.pdf";
// FAA and state sources.
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const ECFR_48 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-48";
const FL_934_50 =
  "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0934/Sections/0934.50.html";
// Press: court case.
const DRONEXL_MANDAMUS = "https://dronexl.co/2026/12/05/dji-mandamus-fcc-ordered-to-answer/";

export const article: BlogArticle = {
  slug: "dji-drone-ban-explained",
  title: "DJI ban in the US explained: what drone pilots can still buy, fly and sell",
  seoTitle: "DJI ban explained: what US pilots can buy, fly and sell",
  description:
    "The FCC's DJI ban blocks new foreign-made drone models, not flying: models it already approved can still be sold and flown. See the timeline and what's next.",
  excerpt:
    "What the so-called DJI ban actually is, in plain terms and with every step linked to the FCC: what you can still fly, buy, sell and repair, the pending proposal that targets thermal and LiDAR drones, the court case, state rules for government work, and a short plan for drone businesses that depend on one aircraft.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-17",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "dji ban",
  secondaryKeywords: [
    "is dji banned in the us",
    "dji drone ban",
    "fcc covered list drones",
    "can i still fly my dji drone",
    "can you still buy dji drones",
    "dji ban update",
    "fcc drone ban",
    "selling used dji drone",
  ],
  readingMinutes: 8,
  cover: {
    variant: "drone",
    tint: "rose",
    label: "Drone Rules",
    alt: "Illustration of a drone over a map grid on a rose background",
  },
  quickAnswer: {
    heading: "Is DJI banned in the US?",
    points: [
      <>
        <strong>Flying is not banned.</strong> The FCC says you can keep using drones you bought lawfully, and FAA rules
        are unchanged.
      </>,
      <>
        <strong>New models are blocked.</strong> Since December 22, 2025, foreign-made drones and their critical parts
        can&apos;t get new FCC equipment authorization, so new DJI models can&apos;t be sold in the US.
      </>,
      <>
        <strong>Existing models can still be sold.</strong> Models the FCC authorized before then can still be imported,
        sold and used, so retailers and used sellers can keep selling them.
      </>,
      <>
        <strong>Pending:</strong> a July 2026 FCC proposal would stop import and marketing of already-authorized
        foreign drones with thermal or LiDAR sensors. No final order as of December 16, 2026.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>The DJI ban is not a ban on flying.</strong> It is an FCC rule that stops new foreign-made drone models,
        including every new DJI model, from getting the equipment authorization they need to be sold in the US, while
        drones the FCC already authorized can still be sold, bought and flown. If you own a DJI drone today, you can keep
        flying it under the same FAA rules as before.
      </p>
      <p>
        The details matter if a drone pays your bills, because a pending proposal could narrow what stores may sell, and
        parts and replacements are already harder to find. This page lays out what happened in date order, what you can
        still do, and what to plan for, with each point linked to the FCC document behind it. If you&apos;re choosing an
        aircraft right now, the guide to the{" "}
        <BlogLink slug="best-drone-for-real-estate-photography">best drone for real estate photography</BlogLink> compares
        the models you can still buy.
      </p>
      <Callout tone="note" title="Checked December 16, 2026">
        <p>
          This page reflects FCC and FAA sources as of December 16, 2026. The FCC updates its{" "}
          <Ext href={FCC_COVERED}>Covered List page</Ext> often, and a court case is pending, so check it before you
          spend money. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-is-banned",
      title: "What does the DJI ban actually ban?",
      tocLabel: "What is banned",
      body: () => (
        <>
          <p>
            There is no federal law that names DJI and bans the drones. What exists is the FCC&apos;s Covered List: a list
            of equipment the government says poses an unacceptable national security risk. Equipment on the list
            can&apos;t receive new FCC equipment authorization, and most radio devices need that authorization before they
            can be imported, marketed or sold in the US (<Ext href={FCC_UAS_FAQ}>FCC Covered List FAQ</Ext>).
          </p>
          <p>
            On December 22, 2025, the FCC added &quot;UAS and UAS critical components produced in a foreign country&quot;
            to the list, along with the equipment named in section 1709 of the FY2025 National Defense Authorization Act (
            <Ext href={FCC_DEC2025}>FCC Public Notice DA 25-1086</Ext>). So the rule is wider than DJI: it covers foreign-made
            drones in general, plus parts such as flight controllers, cameras, batteries and motors designed for drones.
          </p>
          <ComparisonTable
            caption="What you can and can't do with a DJI drone in the US (as of December 16, 2026)"
            columns={["Action", "Allowed?", "Source"]}
            rows={[
              ["Fly a DJI drone you already own", "Yes, under normal FAA rules", "FCC FAQ"],
              ["Buy a model the FCC authorized before Dec. 22, 2025", "Yes, where retailers still have stock", "FCC FAQ"],
              ["Buy a new DJI model released for the US after the listing", "No, it can't get FCC authorization", "FCC FAQ"],
              ["Sell your used, previously authorized DJI drone", "Yes", "FCC FAQ"],
              ["Repair it or swap in identical parts", "Yes", "FCC FAQ"],
              ["Install firmware updates", "Yes, under an FCC waiver until at least Jan. 1, 2029", "FCC DA 26-454"],
              ["Buy a thermal or LiDAR DJI drone", "Yes today; a pending proposal would stop sales", "FCC DA 26-758"],
            ]}
            note={
              <>
                Sources: <Ext href={FCC_UAS_FAQ}>FCC Covered List FAQ</Ext>,{" "}
                <Ext href={FCC_FIRMWARE}>FCC Public Notice DA 26-454</Ext> and{" "}
                <Ext href={FCC_MILGRADE}>FCC Public Notice DA 26-758</Ext>, checked December 16, 2026.
              </>
            }
          />
        </>
      ),
    },
    {
      id: "timeline",
      title: "How did the DJI ban happen? A dated timeline",
      tocLabel: "Timeline",
      body: () => (
        <>
          <p>Here is the official record in date order. Each item links to the document itself.</p>
          <ul>
            <li>
              <strong>December 22, 2025:</strong> foreign-made drones and critical components are added to the Covered List
              (<Ext href={FCC_DEC2025}>DA 25-1086</Ext>). New models can no longer be authorized.
            </li>
            <li>
              <strong>March 2026:</strong> the FCC announces its first &quot;Conditional Approvals&quot;, exemptions the
              Department of War grants to specific foreign-made products whose makers commit to an onshoring plan. The
              current list is on the <Ext href={FCC_COVERED}>Covered List page</Ext>. We found no DJI product on it.
            </li>
            <li>
              <strong>May 8, 2026:</strong> the FCC extends its waiver so covered drones can keep getting basic software
              and firmware updates until at least January 1, 2029 (<Ext href={FCC_FIRMWARE}>DA 26-454</Ext>).
            </li>
            <li>
              <strong>July 21, 2026:</strong> the FCC proposes stopping further import and marketing of
              previously authorized foreign drones it calls &quot;military-grade&quot;, a group that includes any drone
              with a thermal or LiDAR sensor (<Ext href={FCC_MILGRADE}>DA 26-758</Ext>). The same month, the exemption for
              drones on the Blue UAS Cleared List is extended to January 1, 2028 (
              <Ext href={FCC_DEC2026}>as summarized in DA 26-1284</Ext>).
            </li>
            <li>
              <strong>August 28, 2026:</strong> the FCC denies a request to extend the comment period on the
              military-grade proposal (listed on the <Ext href={FCC_COVERED}>Covered List page</Ext>).
            </li>
            <li>
              <strong>November to December 2026:</strong> DJI asks the Ninth Circuit Court of Appeals to order the FCC to
              rule on DJI&apos;s January petition for reconsideration of its listing. On December 3 the court ordered the
              FCC to answer (<Ext href={DRONEXL_MANDAMUS}>DroneXL, Dec. 5, 2026</Ext>). The case doesn&apos;t change
              anything for pilots yet.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "can-you-fly",
      title: "Can you still fly a DJI drone in the US?",
      tocLabel: "Flying",
      body: () => (
        <>
          <p>
            Yes. The FCC&apos;s <Ext href={FCC_UAS_FAQ}>FAQ</Ext> says the Covered List doesn&apos;t restrict continued use
            of devices people already bought, and consumers can keep using any device that received equipment
            authorization. The FAA hasn&apos;t changed any flying rule because of the listing.
          </p>
          <p>
            That means the usual rules still apply to every DJI flight: register the drone (the guide on how to{" "}
            <BlogLink slug="how-to-register-drone-faa">register a drone with the FAA</BlogLink> walks through it),
            broadcast <SiteLink href="/glossary#remote-id">Remote ID</SiteLink>, and fly paid jobs under{" "}
            <SiteLink href="/glossary#part-107">Part 107</SiteLink> with your <BlogLink slug="how-to-get-part-107-license">remote pilot certificate</BlogLink>. The one exception
            the FCC notes: a covered drone bought outside the US that never received FCC authorization generally can&apos;t
            be operated here.
          </p>
        </>
      ),
    },
    {
      id: "can-you-buy",
      title: "Can you still buy a DJI drone?",
      tocLabel: "Buying",
      body: () => (
        <>
          <p>
            Yes, if the model was authorized before the listing. The FCC says that if a drone or component was already
            authorized, it can continue to be imported, sold and used (<Ext href={FCC_UAS_FAQ}>FCC FAQ</Ext>). Models such
            as the Mini 4 Pro, Air 3S and Mavic 3 Pro fall in that group. What you can&apos;t buy is a new DJI model that
            launches after the listing, because it can&apos;t get through FCC authorization.
          </p>
          <p>In practice, buying has become a supply question more than a legal one:</p>
          <ul>
            <li>Stock at US retailers is uneven, so check several stores and confirm the exact model before you plan a job around it.</li>
            <li>
              Make sure the unit is a US model. A drone bought abroad without FCC authorization is the case the FCC says
              generally can&apos;t be operated here.
            </li>
            <li>
              Ask who honors the warranty and handles repairs before you pay. Gray-market units can be hard to service.
            </li>
            <li>
              DJI&apos;s accident replacement plan isn&apos;t currently offered to US buyers; the guide on whether{" "}
              <BlogLink slug="dji-care-refresh-worth-it">DJI Care Refresh is worth it</BlogLink> explains what to use
              instead.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "can-you-sell",
      title: "Can you sell a used DJI drone?",
      tocLabel: "Selling used",
      body: () => (
        <>
          <p>
            Yes. A previously authorized model can still be sold under the FCC&apos;s{" "}
            <Ext href={FCC_UAS_FAQ}>guidance</Ext>, and that includes private resale. Even the pending military-grade
            proposal says it would not affect continued use of drones people already own; it targets importing and
            marketing.
          </p>
          <p>
            Two FAA steps go with a sale. Under <Ext href={ECFR_48}>14 CFR 48.115</Ext>, the registration holder must
            update the registration within 14 calendar days of a sale or transfer, and the buyer registers the drone under
            their own name. Remove your registration number label so the next owner can apply theirs.
          </p>
        </>
      ),
    },
    {
      id: "pending-proposal",
      title: "What would the pending thermal and LiDAR proposal change?",
      tocLabel: "Pending proposal",
      body: () => (
        <>
          <p>
            The July 2026 proposal (<Ext href={FCC_MILGRADE}>DA 26-758</Ext>) is the part most likely to change what you
            can buy next year. It would stop the continued importation and marketing of already-authorized foreign drones
            that are both on the Covered List and &quot;military-grade&quot;. The proposal defines that as any of:
          </p>
          <ul>
            <li>Drones weighing 55 pounds or more</li>
            <li>Drones that can dispense pesticides and similar substances</li>
            <li>Drones with a thermal imaging sensor</li>
            <li>Drones with a LiDAR sensor</li>
            <li>Docking stations</li>
            <li>Drones designed to incorporate a defense article</li>
            <li>Swarming drones, including light-show drones</li>
          </ul>
          <p>
            Note the LiDAR line. It isn&apos;t limited to mapping payloads: DJI&apos;s spec page lists a forward-facing
            LiDAR sensor in the Air 3S obstacle sensing system, so a popular real estate drone could fall in scope.
            Thermal inspection drones such as the Mavic 3T and Matrice 4T would too, which matters if you sell{" "}
            <BlogLink slug="thermal-drone-inspections">thermal drone inspections</BlogLink>.
          </p>
          <p>
            The proposal suggests sales stop 180 days after a final order is published in the Federal Register, and it
            says owners could keep using drones they already have. As of December 16, 2026 we found no final order. If
            your business depends on a thermal or LiDAR-equipped DJI aircraft, a spare bought while stock exists is cheap
            insurance.
          </p>
        </>
      ),
    },
    {
      id: "repairs-firmware",
      title: "What about repairs, parts and firmware updates?",
      tocLabel: "Repairs and firmware",
      body: () => (
        <>
          <p>
            The FCC&apos;s <Ext href={FCC_UAS_FAQ}>FAQ</Ext> says the Covered List rules don&apos;t prohibit repairing
            already-authorized drones that people own, or replacing parts with identical parts. Firmware is covered by a
            separate waiver: covered drones can keep receiving basic software and firmware updates until at least
            January 1, 2029 (<Ext href={FCC_FIRMWARE}>DA 26-454</Ext>).
          </p>
          <p>
            Legal isn&apos;t the same as available, though. Replacement units and parts depend on what gets imported, and
            a model with a thermal or LiDAR sensor could lose new supply if the proposal is adopted. Keep spare
            propellers, batteries and a backup controller on hand, and read the guide to{" "}
            <BlogLink slug="drone-battery-care">drone battery care</BlogLink> to make the batteries you have last longer.
          </p>
        </>
      ),
    },
    {
      id: "government-clients",
      title: "Do state rules or government clients restrict DJI drones?",
      tocLabel: "State and client rules",
      body: () => (
        <>
          <p>
            Some do, separately from the FCC. <BlogLink slug="drone-laws-by-state">Florida law</BlogLink>, for example, requires governmental agencies to buy and use
            drones only from manufacturers on a state-approved list, and required agencies to stop using other drones by
            January 1, 2023 (<Ext href={FL_934_50}>Florida Statutes 934.50</Ext>). Other states and federal agencies have
            their own procurement rules.
          </p>
          <p>
            For a private drone business, these rules usually reach you through a contract. A city, county, utility or
            large contractor may require a drone that isn&apos;t made by a Covered List company, or one on the Blue UAS
            Cleared List. Ask before you quote, and read the bid documents for an equipment clause. Real estate agents and
            homeowners don&apos;t have these requirements.
          </p>
        </>
      ),
    },
    {
      id: "what-to-do",
      title: "What should a drone business do now?",
      tocLabel: "Plan for your business",
      body: () => (
        <>
          <p>
            You don&apos;t need to panic-buy, but you shouldn&apos;t run a business on a single aircraft you can&apos;t
            replace. A short plan:
          </p>
          <Steps
            items={[
              {
                title: "List what earns money",
                body: (
                  <>
                    Write down each aircraft, its model and whether it has a thermal or LiDAR sensor. Those are the models
                    the pending proposal could take off store shelves.
                  </>
                ),
              },
              {
                title: "Decide on a backup",
                body: (
                  <>
                    If one drone does most of your jobs, a second unit of the same model means one set of batteries,
                    settings and editing workflow. Budget for it the way you&apos;d budget for{" "}
                    <BlogLink slug="drone-insurance-for-business">drone insurance for your business</BlogLink>.
                  </>
                ),
              },
              {
                title: "Keep your paperwork current",
                body: (
                  <>
                    Registration ($5 per drone for three years under Part 107, per the{" "}
                    <Ext href={FAA_REGISTER}>FAA</Ext>), labels and <BlogLink slug="remote-id-drone-requirements">Remote ID</BlogLink> apply to every aircraft you add, including a
                    backup.
                  </>
                ),
              },
              {
                title: "Price the risk in",
                body: (
                  <>
                    Equipment now costs more to replace and takes longer to source. Revisit <BlogLink slug="drone-photography-pricing-guide">your rates</BlogLink> with the{" "}
                    <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
                    so equipment replacement is part of each job&apos;s price.
                  </>
                ),
              },
              {
                title: "Check the FCC page monthly",
                body: (
                  <>
                    Watch the <Ext href={FCC_COVERED}>Covered List page</Ext> for a final order on the military-grade
                    proposal and for any change from the court case.
                  </>
                ),
              },
            ]}
          />
          <ProductCallout title="Keep the business side steady while the hardware market shifts">
            <p>
              The aircraft is the part you can&apos;t control. In ShootPortal, clients request a drone shoot and see an
              instant estimate with travel priced from real drive time, you book around your other shoots, and the
              finished aerials go out in a branded gallery that can unlock downloads when the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            See everything it covers on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>You can keep flying the DJI drones you own under the same FAA rules.</>,
              <>New foreign-made drone models can&apos;t get FCC authorization; older authorized models can still be sold.</>,
              <>Repairs with identical parts are allowed, and firmware updates are waived until at least 2029.</>,
              <>A pending proposal targets thermal and LiDAR drones, which can include the Air 3S. No final order yet.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Will my DJI drone stop working because of the ban?",
      answerText:
        "No. The FCC says the Covered List doesn't restrict continued use of devices people already bought lawfully, and covered drones can keep getting basic firmware updates until at least January 1, 2029 under an FCC waiver.",
      answer: (
        <p>
          No. The FCC says the Covered List doesn&apos;t restrict continued use of devices people already bought lawfully (
          <Ext href={FCC_UAS_FAQ}>FCC FAQ</Ext>), and covered drones can keep getting basic firmware updates until at least
          January 1, 2029 under an FCC waiver (<Ext href={FCC_FIRMWARE}>DA 26-454</Ext>).
        </p>
      ),
    },
    {
      question: "Is it legal to use a DJI drone for paid work?",
      answerText:
        "Yes. The FCC listing doesn't change FAA rules. Paid flights still need a Part 107 remote pilot certificate, a registered and labeled drone, and Remote ID, whatever the brand.",
      answer: (
        <p>
          Yes. The FCC listing doesn&apos;t change FAA rules. Paid flights still need a Part 107 remote pilot certificate,
          a registered and labeled drone (<Ext href={FAA_REGISTER}>FAA</Ext>) and Remote ID, whatever the brand.
        </p>
      ),
    },
    {
      question: "Why can't I buy the newest DJI drones in the US?",
      answerText:
        "New models of foreign-made drones can't receive FCC equipment authorization while they're on the Covered List, and without it they can't be imported or sold in the US. Models authorized before December 22, 2025 are not affected by that part of the rule.",
      answer: (
        <p>
          New models of foreign-made drones can&apos;t receive FCC equipment authorization while they&apos;re on the
          Covered List, and without it they can&apos;t be imported or sold in the US. Models authorized before December 22,
          2025 aren&apos;t affected by that part of the rule (<Ext href={FCC_UAS_FAQ}>FCC FAQ</Ext>).
        </p>
      ),
    },
    {
      question: "Does the DJI ban only apply to DJI?",
      answerText:
        "No. The December 22, 2025 listing covers drones and critical drone components produced in any foreign country, plus equipment named in section 1709 of the FY2025 NDAA. Exemptions exist for products with Conditional Approval, Blue UAS Cleared List products until January 1, 2028, and certain toy drones.",
      answer: (
        <p>
          No. The December 22, 2025 listing covers drones and critical drone components produced in any foreign country,
          plus equipment named in section 1709 of the FY2025 NDAA (<Ext href={FCC_DEC2025}>DA 25-1086</Ext>). Exemptions
          exist for products with Conditional Approval, Blue UAS Cleared List products until January 1, 2028, and certain
          toy drones (<Ext href={FCC_COVERED}>FCC Covered List</Ext>).
        </p>
      ),
    },
    {
      question: "Should I buy a spare DJI drone now?",
      answerText:
        "If one aircraft earns most of your income, a backup of the same model is worth considering, especially if it has a thermal or LiDAR sensor, because a pending FCC proposal could stop new sales of those models 180 days after a final order. It's a business decision, not a legal requirement.",
      answer: (
        <p>
          If one aircraft earns most of your income, a backup of the same model is worth considering, especially if it has
          a thermal or LiDAR sensor, because a pending FCC proposal could stop new sales of those models 180 days after a
          final order (<Ext href={FCC_MILGRADE}>DA 26-758</Ext>). It&apos;s a business decision, not a legal requirement.
        </p>
      ),
    },
  ],
  related: ["best-drone-for-real-estate-photography", "dji-care-refresh-worth-it", "how-to-register-drone-faa"],
  cta: {
    title: "Run the drone business, whatever you fly.",
    body: "Clients request the shoot and see an instant estimate with travel from real drive time, you book it around your other jobs, and the aerials go out in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
