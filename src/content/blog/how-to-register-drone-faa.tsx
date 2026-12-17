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

const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_DRONEZONE = "https://faadronezone.faa.gov/";
const FAA_USER_TOOL = "https://www.faa.gov/uas/getting_started/user_identification_tool";
const FAA_LABEL_PDF = "https://www.faa.gov/sites/faa.gov/files/uas/recreational_fliers/UAS_how_to_label_Infographic.pdf";
const ECFR_48 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-48";
const ECFR_48_100 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-48/subpart-B/section-48.100";
const ECFR_48_115 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-48/subpart-B/section-48.115";
const ECFR_48_205 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-48/subpart-C/section-48.205";

export const article: BlogArticle = {
  slug: "how-to-register-drone-faa",
  title: "How to register a drone with the FAA: Part 107 vs recreational, cost and labeling",
  seoTitle: "How to register a drone with the FAA: cost, labels, rules",
  description:
    "FAA drone registration costs $5 and lasts three years: per drone under Part 107, or one number for all recreational drones. See the steps and labeling rules.",
  excerpt:
    "A step-by-step guide to registering a drone in FAADroneZone: who has to register, Part 107 versus recreational registration, the $5 fee and three-year term, what you need before you start, how to label the aircraft, Remote ID serial numbers, and what to update when you sell or crash a drone.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-17",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "register drone with faa",
  secondaryKeywords: [
    "faa drone registration",
    "how to register a drone",
    "faadronezone registration",
    "drone registration cost",
    "part 107 drone registration",
    "recreational drone registration",
    "how to label a drone faa",
    "do i need to register my drone",
  ],
  readingMinutes: 8,
  cover: {
    variant: "checklist",
    tint: "teal",
    label: "How-to",
    alt: "Illustration of a checklist with check marks on a teal background",
  },
  quickAnswer: {
    heading: "How do you register a drone with the FAA?",
    points: [
      <>
        <strong>Where:</strong> online at FAADroneZone, the FAA&apos;s own site. Nowhere else is needed.
      </>,
      <>
        <strong>Cost:</strong> $5. Under Part 107 that&apos;s per drone; for recreational flyers one $5 registration
        covers every drone you own. Both last three years.
      </>,
      <>
        <strong>Who must register:</strong> every drone flown under Part 107, whatever its weight, and recreational
        drones of 250 grams or more.
      </>,
      <>
        <strong>After you register:</strong> put the registration number on an outside surface of the drone and carry
        the certificate (paper or digital) when you fly.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>
          To register a drone with the FAA, create an account at FAADroneZone, choose Part 107 or recreational
          registration, enter the drone&apos;s make, model and Remote ID serial number, and pay $5.
        </strong>{" "}
        Part 107 registration is per drone, recreational registration covers all your drones, and both last three years,
        according to the <Ext href={FAA_REGISTER}>FAA</Ext>.
      </p>
      <p>
        If you searched &quot;register drone with FAA&quot; because you&apos;re about to fly your first paid job, the
        choice between the two registration types matters more than the $5: a drone registered as recreational can&apos;t
        be flown under Part 107. This guide covers who has to register, which type to pick, the exact steps, how to
        label the aircraft, and what to update when a drone is sold or destroyed.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          Based on the FAA&apos;s <Ext href={FAA_REGISTER}>registration page</Ext> and{" "}
          <Ext href={ECFR_48}>14 CFR Part 48</Ext> as of December 16, 2026. Check them before you register. Not legal
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "who-must-register",
      title: "Do you need to register your drone with the FAA?",
      tocLabel: "Who must register",
      body: () => (
        <>
          <p>
            The FAA&apos;s rule is short: all drones must be registered, except those that weigh 0.55 pounds or less (under
            250 grams) and are flown under the Exception for Limited Recreational Operations (
            <Ext href={FAA_REGISTER}>FAA</Ext>). Two consequences catch new pilots out:
          </p>
          <ul>
            <li>
              <strong>Sub-250 g doesn&apos;t help paid work.</strong> A <BlogLink slug="do-you-need-license-to-fly-drone">Mini-class drone flown for a client</BlogLink> is a Part 107
              operation, so it must be registered like any other aircraft.
            </li>
            <li>
              <strong>&quot;Paid&quot; is broader than you think.</strong> Photos for your own business, a friend&apos;s
              listing in exchange for a favor, or footage you plan to sell are not recreational. The FAA&apos;s{" "}
              <Ext href={FAA_USER_TOOL}>User Identification Tool</Ext> helps if you&apos;re unsure which rules you fly
              under.
            </li>
          </ul>
          <ComparisonTable
            caption="Part 107 vs recreational drone registration"
            columns={["", "Part 107 (commercial)", "Recreational (Exception for Limited Recreational Operations)"]}
            rows={[
              ["Which drones", "Every drone under 55 lb, any weight", "Drones of 250 g or more"],
              ["Fee", "$5 per drone", "$5 for all drones you own"],
              ["Valid for", "3 years", "3 years"],
              ["Registration number", "One per drone", "One number for all your drones"],
              ["Pilot requirement", "Part 107 remote pilot certificate", "TRUST certificate"],
              ["Can switch types later?", "No, registrations can't be transferred between types", "No"],
            ]}
            note={
              <>
                Source: <Ext href={FAA_REGISTER}>FAA, How to Register Your Drone</Ext>, checked December 16, 2026.
              </>
            }
          />
          <p>
            Registration is separate from your pilot credential. Registering the aircraft doesn&apos;t let you fly
            commercially; you also need a <SiteLink href="/glossary#part-107">Part 107</SiteLink> remote pilot certificate,
            covered step by step in{" "}
            <BlogLink slug="how-to-get-part-107-license">how to get your Part 107 license</BlogLink>. Recreational flyers
            take the free TRUST test instead; see the{" "}
            <BlogLink slug="trust-certificate-drone-test">TRUST certificate guide</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "cost",
      title: "How much does FAA drone registration cost, and how long does it last?",
      tocLabel: "Cost and term",
      body: () => (
        <>
          <p>
            $5. Under <Ext href={ECFR_48}>14 CFR 48.30</Ext>, the fee is $5 per aircraft for Part 107 and other
            non-recreational registrations, and $5 per certificate for recreational registration. A certificate lasts
            three years. You can renew in the six months before the month it expires, and the new certificate runs three
            years from the old expiration date (<Ext href={ECFR_48_100}>14 CFR 48.100</Ext>), so renewing early costs you
            nothing.
          </p>
          <p>
            For a business with three drones, that&apos;s $15 every three years. Pay it only on{" "}
            <Ext href={FAA_DRONEZONE}>FAADroneZone</Ext>. Third-party sites that offer to register for you and charge more
            are not the FAA, and you&apos;d still end up with the same $5 registration.
          </p>
        </>
      ),
    },
    {
      id: "what-you-need",
      title: "What do you need before you register?",
      tocLabel: "What you need",
      body: () => (
        <>
          <p>The FAA lists this information (<Ext href={FAA_REGISTER}>FAA</Ext>):</p>
          <ul>
            <li>Physical address, plus a mailing address if it&apos;s different</li>
            <li>Email address and phone number</li>
            <li>The drone&apos;s make and model</li>
            <li>
              The Remote ID serial number from the manufacturer, if the drone has built-in Remote ID or you use a
              broadcast module
            </li>
            <li>A credit or debit card</li>
          </ul>
          <p>
            You must be at least 13 (an adult registers on behalf of a younger owner) and a US citizen or legal permanent
            resident. For foreign operators, the FAA issues a recognition of ownership instead of a US aircraft
            registration. Businesses can register too: Part 48 asks for an authorized representative&apos;s details when
            the applicant isn&apos;t an individual (<Ext href={ECFR_48}>14 CFR 48.110</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "How do you register a drone in FAADroneZone, step by step?",
      tocLabel: "Step by step",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Find the Remote ID serial number",
                body: (
                  <>
                    Check the drone&apos;s app, the box or the manual; manufacturers publish where their Remote ID serial
                    is shown. For a broadcast module, use the module&apos;s serial. If you can&apos;t
                    find it, the FAA says to ask the manufacturer.
                  </>
                ),
              },
              {
                title: "Sign in to FAADroneZone",
                body: (
                  <>
                    Go to <Ext href={FAA_DRONEZONE}>faadronezone.faa.gov</Ext> and create an account, or sign in with the
                    email you used before. Use the same account you&apos;ll use for <BlogLink slug="part-107-waiver-how-to-apply">waivers</BlogLink> and authorizations later.
                  </>
                ),
              },
              {
                title: "Choose the right registration type",
                body: (
                  <>
                    Pick Part 107 if the drone will ever fly paid or business work. Pick the recreational option only for
                    drones flown purely for fun. A registration can&apos;t be moved from one type to the other.
                  </>
                ),
              },
              {
                title: "Add each drone",
                body: (
                  <>
                    Enter make, model and Remote ID serial. Under Part 107, each aircraft gets its own entry and its own
                    registration number.
                  </>
                ),
              },
              {
                title: "Pay and save the certificate",
                body: (
                  <>
                    Pay $5 per drone (Part 107) or $5 total (recreational). Download the certificate and keep a copy on
                    your phone: you must have it with you when you fly, and show it to federal, state or local law
                    enforcement if asked.
                  </>
                ),
              },
              {
                title: "Label the drone before its first flight",
                body: <>Put the registration number on the outside of the aircraft, as the next section explains.</>,
              },
            ]}
          />
          <p>
            If someone else flies your drone, they must carry your registration certificate too, paper or digital (
            <Ext href={FAA_REGISTER}>FAA</Ext>).
          </p>
        </>
      ),
    },
    {
      id: "labeling",
      title: "How do you label a drone with its FAA registration number?",
      tocLabel: "Labeling",
      body: () => (
        <>
          <p>
            Under <Ext href={ECFR_48_205}>14 CFR 48.205</Ext>, the registration number must be legible, attached so it
            stays on for the whole flight, and displayed on an external surface of the aircraft. A label inside the battery
            compartment no longer counts. The FAA&apos;s <Ext href={FAA_LABEL_PDF}>labeling infographic</Ext> shows
            examples.
          </p>
          <ul>
            <li>
              <strong>What goes on it:</strong> the registration number (the FAA&apos;s example reads FA12345678). You don&apos;t need your
              name or phone number, though many pilots add a phone number in case the drone is found after a crash.
            </li>
            <li>
              <strong>How:</strong> a label-maker strip, a small printed sticker or an engraving. Pick a spot on the body
              that you can read without taking anything off, away from vents and sensors.
            </li>
            <li>
              <strong>Recreational flyers:</strong> the single registration number goes on every drone you own.
            </li>
            <li>
              <strong>Check it before jobs:</strong> labels fade and peel. A pre-flight look at the label takes two
              seconds.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "remote-id",
      title: "How does Remote ID fit into registration?",
      tocLabel: "Remote ID",
      body: () => (
        <>
          <p>
            Drones that must be registered, or are registered, also have to comply with{" "}
            <SiteLink href="/glossary#remote-id">Remote ID</SiteLink> (<Ext href={FAA_REGISTER}>FAA</Ext>). The two are
            linked by the serial number you enter: it ties the aircraft&apos;s broadcast to your registration. A broadcast
            module&apos;s serial can only be listed on one registration at a time (<Ext href={ECFR_48}>14 CFR 48.110</Ext>).
          </p>
          <p>
            If you move a broadcast module to a different drone, or replace a drone, update FAADroneZone so the serial
            matches the aircraft you fly. The full rules, including which drones have built-in Remote ID, are in the guide
            to <BlogLink slug="remote-id-drone-requirements">Remote ID drone requirements</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "updates",
      title: "What do you update when you sell, crash or replace a drone?",
      tocLabel: "Sell, crash or replace",
      body: () => (
        <>
          <p>
            Under <Ext href={ECFR_48_115}>14 CFR 48.115</Ext>, you must update your registration within 14 calendar days
            when your details change (a new address, for example) or when a registration needs cancelling because the drone
            was sold, transferred, destroyed or exported. A registration also ends when the drone is totally destroyed or
            scrapped (<Ext href={ECFR_48_100}>14 CFR 48.100</Ext>).
          </p>
          <ComparisonTable
            caption="Registration changes and what to do"
            columns={["What happened", "What to do in FAADroneZone"]}
            rows={[
              ["You sold the drone", "Cancel its registration within 14 days; the buyer registers it under their name"],
              ["The drone was destroyed or lost", "Cancel its registration within 14 days"],
              ["You bought a replacement", "Register the new drone (Part 107: new $5 registration and number)"],
              ["You moved or changed email", "Update your details within 14 days"],
              ["Your certificate is expiring", "Renew in the six months before the expiration month"],
            ]}
          />
          <p>
            I once lost a drone when return-to-home climbed into a tree canopy. The aircraft was the expensive part; the
            paperwork afterward is small but easy to forget, so add it to your crash checklist next to the insurance claim.
            The guide on <BlogLink slug="drone-crash-flyaway-what-to-do">what to do after a drone crash or flyaway</BlogLink>{" "}
            covers the rest.
          </p>
          <p>
            Drones of 55 pounds or more don&apos;t register through this process at all; the FAA&apos;s{" "}
            <Ext href={FAA_REGISTER}>registration page</Ext> links to the separate procedure.
          </p>
        </>
      ),
    },
    {
      id: "business-tips",
      title: "How should a drone business keep track of registrations?",
      tocLabel: "For businesses",
      body: () => (
        <>
          <p>
            Once you have two or three aircraft and a renewal cycle, keep one simple record per drone: model, serial,
            Remote ID serial, FA number, registration date and expiry. Set a calendar reminder six months before each
            expiry, since that&apos;s when renewal opens. Keep a PDF of every certificate in the same folder as your Part
            107 certificate and <BlogLink slug="drone-insurance-for-business">insurance documents</BlogLink>, because clients and property managers sometimes ask for all three.
          </p>
          <ProductCallout title="Once the drone is legal, quote the job in minutes">
            <p>
              In ShootPortal, clients request a drone shoot and see a preliminary estimate from your service prices, with a
              travel fee from real driving distance. You confirm the time around your other shoots, and the finished
              aerials go out in a branded gallery that can unlock downloads when the invoice is paid.
            </p>
          </ProductCallout>
          <p>
            For rates, try the free{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>,
            and see the rest of the business side on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>Register at FAADroneZone only. It costs $5 and lasts three years.</>,
              <>Part 107: register every drone, whatever its weight. Recreational: one number covers all drones of 250 g or more.</>,
              <>A recreational registration can&apos;t be used for Part 107 flights, and you can&apos;t transfer it.</>,
              <>Label the number on an outside surface and carry the certificate on every flight.</>,
              <>Update FAADroneZone within 14 days of selling, losing or destroying a drone.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need to register a drone under 250 grams?",
      answerText:
        "Only if you fly it under Part 107, which includes any paid or business work. Drones under 250 grams flown purely for recreation under the Exception for Limited Recreational Operations don't need registration, according to the FAA.",
      answer: (
        <p>
          Only if you fly it under Part 107, which includes any paid or business work. Drones under 250 grams flown purely
          for recreation under the Exception for Limited Recreational Operations don&apos;t need registration, according to
          the <Ext href={FAA_REGISTER}>FAA</Ext>.
        </p>
      ),
    },
    {
      question: "How long does FAA drone registration take?",
      answerText:
        "The online process takes a few minutes if you have the drone's make, model and Remote ID serial number ready, and you can download the certificate once you pay. Registration is $5 and valid for three years.",
      answer: (
        <p>
          The online process takes a few minutes if you have the drone&apos;s make, model and Remote ID serial number
          ready, and you can download the certificate once you pay. Registration is $5 and valid for three years (
          <Ext href={FAA_REGISTER}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Can I switch my drone from recreational to Part 107 registration?",
      answerText:
        "No. The FAA says a registration can't be transferred between operation types. Register the drone again under Part 107 for $5 before you fly it for work.",
      answer: (
        <p>
          No. The FAA says a registration can&apos;t be transferred between operation types (
          <Ext href={FAA_REGISTER}>FAA</Ext>). Register the drone again under Part 107 for $5 before you fly it for work.
        </p>
      ),
    },
    {
      question: "What happens if I fly without registering?",
      answerText:
        "The FAA says failing to register a drone that requires registration may result in regulatory and criminal penalties. Registration is $5, so there is no reason to risk it.",
      answer: (
        <p>
          The FAA says failing to register a drone that requires registration may result in regulatory and criminal
          penalties (<Ext href={FAA_REGISTER}>FAA</Ext>). Registration is $5, so there is no reason to risk it.
        </p>
      ),
    },
    {
      question: "Where exactly does the registration number go on the drone?",
      answerText:
        "On an external surface, legible and attached so it stays on for the whole flight, under 14 CFR 48.205. Inside the battery compartment doesn't count.",
      answer: (
        <p>
          On an external surface, legible and attached so it stays on for the whole flight, under{" "}
          <Ext href={ECFR_48_205}>14 CFR 48.205</Ext>. Inside the battery compartment doesn&apos;t count.
        </p>
      ),
    },
  ],
  related: ["how-to-get-part-107-license", "remote-id-drone-requirements", "dji-drone-ban-explained"],
  cta: {
    title: "Registered and certified? Start booking drone jobs.",
    body: "Clients request a shoot and see an instant estimate with travel priced from real drive time, and your aerials go out in a branded gallery that unlocks downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
