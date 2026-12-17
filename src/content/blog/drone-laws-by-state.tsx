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

const FAA_STATE_LOCAL = "https://www.faa.gov/uas/state-and-local-regulation-unmanned-aircraft-systems";
const FAA_FACT_SHEET = "https://www.faa.gov/sites/faa.gov/files/State-Local-Regulation-of-Unmanned-Aircraft-Systems-Fact-Sheet.pdf";
const NCSL = "https://www.ncsl.org/transportation/current-unmanned-aircraft-state-law-landscape";
const FL_934_50 = "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0934/Sections/0934.50.html";
const FL_330_41 = "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0300-0399/0330/Sections/0330.41.html";
const TX_423 = "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.423.htm";
const NC_15A = "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_15A/GS_15A-300.1.html";
const NC_63_96 = "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_63/GS_63-96.html";
const NCDOT_UAS = "https://www.ncdot.gov/divisions/aviation/uas/Pages/default.aspx";
const VA_121_3 = "https://law.lis.virginia.gov/vacode/title18.2/chapter5/section18.2-121.3/";
const AZ_13_3729 = "https://www.azleg.gov/ars/13/03729.htm";
const OR_837 = "https://www.oregonlegislature.gov/bills_laws/ors/ors837.html";
const MI_259_305 = "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-259-305";
const LA_14_337 = "https://legis.la.gov/legis/law.aspx?d=919584";

export const article: BlogArticle = {
  slug: "drone-laws-by-state",
  title: "Drone laws by state: what commercial drone pilots need to know in 8 key states",
  seoTitle: "Drone Laws by State: 8 States Checked Against Statutes",
  description:
    "States can't set airspace or pilot rules, but they do regulate privacy, trespass and critical sites. See 8 states' drone laws, each linked to its statute.",
  excerpt:
    "How federal and state drone law split, then a state-by-state table for Florida, Texas, North Carolina, Virginia, Arizona, Oregon, Michigan and Louisiana, each checked against the state's own statute, plus a pre-shoot checklist for listing work.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-22",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone laws by state",
  secondaryKeywords: [
    "state drone laws",
    "drone laws florida",
    "texas drone laws",
    "north carolina drone permit",
    "drone privacy laws",
    "drone critical infrastructure law",
    "can cities regulate drones",
    "commercial drone laws by state",
  ],
  readingMinutes: 9,
  cover: {
    variant: "roadmap",
    tint: "emerald",
    label: "Drone Laws",
    alt: "Roadmap illustration on an emerald background for the state drone laws guide",
  },
  quickAnswer: {
    heading: "How do drone laws differ by state?",
    points: [
      <>
        <strong>The FAA controls flight:</strong> airspace, altitude, pilot certification and aircraft rules. States
        can&apos;t set their own versions, according to the FAA.
      </>,
      <>
        <strong>States regulate around the flight:</strong> privacy, surveillance, trespass, critical infrastructure,
        schools, prisons and local preemption.
      </>,
      <>
        <strong>Common thread:</strong> recording people or private property without consent is where most state laws bite.
        Get written owner consent for listing shoots.
      </>,
      <>
        <strong>North Carolina ended its state drone permit</strong> on December 1, 2024. Many older guides still list it.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>Drone laws by state</strong> mostly cover privacy, trespass and sensitive sites, not how you fly: the FAA
        alone regulates airspace, altitude and pilot certification, and state laws that try to do that are generally
        preempted. What changes when you cross a state line is who you can record without consent, where you can&apos;t fly
        over (critical infrastructure, schools, prisons), and whether a town can add its own rules.
      </p>
      <p>
        This hub covers how the federal and state layers fit, then eight states checked line by line against the
        state&apos;s own statute. Other states will be added the same way, one verified statute at a time. If you&apos;re
        planning a flight near an airport, the federal side is in{" "}
        <BlogLink slug="drone-airspace-classes">drone airspace classes</BlogLink>.
      </p>
      <Callout tone="warning" title="Not legal advice">
        <p>
          Each state entry below links to the statute as published by the state on December 16, 2026. Laws change every
          session and courts interpret them. Read the current text, check city and county rules, and talk to a lawyer in
          that state before relying on any of this for a job.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "federal-vs-state",
      title: "What can states regulate about drones, and what can't they?",
      tocLabel: "Federal vs state",
      body: () => (
        <>
          <p>
            The FAA and the U.S. Department of Transportation laid this out in a{" "}
            <Ext href={FAA_FACT_SHEET}>fact sheet on state and local regulation</Ext> dated July 14, 2023 (linked from the
            FAA&apos;s <Ext href={FAA_STATE_LOCAL}>state and local regulation page</Ext>). The short version:
          </p>
          <ul>
            <li>
              <strong>The FAA has exclusive authority</strong> over aviation safety and the efficient use of airspace. State
              and local attempts to regulate in those fields are preempted, at any altitude.
            </li>
            <li>
              <strong>Laws that conflict with FAA rules are preempted</strong>, for example by making it impossible to comply
              with both.
            </li>
            <li>
              <strong>Laws aimed at commercial operators are more likely to be preempted</strong> than laws aimed at
              recreational flyers.
            </li>
            <li>
              <strong>States generally remain free to regulate outside those fields</strong>: privacy, voyeurism, trespass,
              harassment, land use and similar traditional state matters.
            </li>
          </ul>
          <p>
            That leaves plenty of law. The National Conference of State Legislatures counted at least 44 states with
            drone-related laws in its <Ext href={NCSL}>state law overview</Ext> (its tracking runs through 2021, so the real
            number is likely higher). For a <BlogLink slug="how-to-get-part-107-license">Part 107 pilot</BlogLink>, the practical question isn&apos;t whether a state can ground you;
            it&apos;s whether what you record, and where you take off, breaks a state law.
          </p>
        </>
      ),
    },
    {
      id: "state-table",
      title: "What are the drone laws in each state?",
      tocLabel: "State-by-state table",
      body: () => (
        <>
          <ComparisonTable
            caption="State drone laws that matter most to commercial pilots (each row checked against the state's statute, December 16, 2026)"
            columns={["State", "What to know", "Statute"]}
            rows={[
              [
                "Florida",
                "No drone surveillance of private property or people there without written consent; no flying over K-12 schools without school consent; local drone ordinances preempted",
                <Ext key="fl" href={FL_934_50}>Fla. Stat. 934.50</Ext>,
              ],
              [
                "Texas",
                "Capturing images of people or private property with intent to surveil is a crime; owner consent and a real estate broker exception apply; local drone ordinances mostly barred",
                <Ext key="tx" href={TX_423}>Tex. Gov&apos;t Code ch. 423</Ext>,
              ],
              [
                "North Carolina",
                "State commercial drone permit repealed December 1, 2024; no surveillance of people or private property without consent",
                <Ext key="nc" href={NC_15A}>N.C.G.S. 15A-300.1</Ext>,
              ],
              [
                "Virginia",
                "Crime to fly onto property within 50 feet of a home to harass, or after being told to stay away; FAA-compliant operations and consent are exceptions",
                <Ext key="va" href={VA_121_3}>Va. Code 18.2-121.3</Ext>,
              ],
              [
                "Arizona",
                "Crime to fly in violation of FAA rules or to interfere with first responders; limits near ticketed events and critical facilities",
                <Ext key="az" href={AZ_13_3729}>A.R.S. 13-3729</Ext>,
              ],
              [
                "Oregon",
                "Landowners can sue over repeated overflights after notice, with treble damages, but not over FAA-authorized commercial flights",
                <Ext key="or" href={OR_837}>ORS 837.380</Ext>,
              ],
              [
                "Michigan",
                "Cities, townships and counties generally can't regulate drone ownership or operation",
                <Ext key="mi" href={MI_259_305}>MCL 259.305</Ext>,
              ],
              [
                "Louisiana",
                "Recording refineries, chemical plants, schools and other listed sites without written consent is a crime, but FAA-compliant operations are exempt",
                <Ext key="la" href={LA_14_337}>La. R.S. 14:337</Ext>,
              ],
            ]}
          />
          <p>The details behind each row, and what they mean on a real job, follow.</p>
        </>
      ),
    },
    {
      id: "florida",
      title: "What are Florida's drone laws?",
      tocLabel: "Florida",
      body: () => (
        <>
          <p>
            Florida&apos;s <Ext href={FL_934_50}>Freedom from Unwarranted Surveillance Act (934.50)</Ext> bars a person from
            using a drone with a camera to record privately owned property, or the people on it, with intent to conduct
            surveillance in violation of their reasonable expectation of privacy, without written consent. A person is
            presumed to have that expectation if they can&apos;t be seen from ground level by someone standing where they have
            a legal right to be. Property owners can <BlogLink slug="drone-insurance-for-business">sue for damages</BlogLink> and attorney fees. The law exempts aerial mapping done in
            compliance with FAA rules.
          </p>
          <p>
            The <Ext href={FL_330_41}>Unmanned Aircraft Systems Act (330.41)</Ext> reserves drone regulation to the state, so
            counties and cities generally can&apos;t pass their own drone ordinances. It also makes it a crime to fly over a
            K-12 school without prior written consent from the principal, district or school governing board, and to fly over
            listed critical infrastructure unless the flight is for a commercial purpose and complies with FAA rules.
          </p>
        </>
      ),
    },
    {
      id: "texas",
      title: "What are Texas drone laws?",
      tocLabel: "Texas",
      body: () => (
        <>
          <p>
            Texas <Ext href={TX_423}>Government Code chapter 423</Ext> makes it a Class C misdemeanor to use a drone to capture
            an image of a person or privately owned real property with intent to conduct surveillance, and a Class B
            misdemeanor to disclose or distribute such an image. The chapter lists 21 lawful uses. Two matter most to
            photographers:
          </p>
          <ul>
            <li>
              <strong>Consent:</strong> images captured with the consent of the person who owns or lawfully occupies the
              property.
            </li>
            <li>
              <strong>Real estate:</strong> images captured by a Texas licensed real estate broker in connection with the
              marketing, sale or financing of property, as long as no individual is identifiable.
            </li>
          </ul>
          <p>
            Read that second exception closely: it names the broker, not the photographer they hire. The safer path for a
            listing shoot is the first exception, written consent from the owner. Chapter 423 also creates offenses for flying
            over listed critical infrastructure and sports venues, and section 423.009 bars most local drone ordinances
            except for special events, the city&apos;s own drones, and FAA-approved restrictions near city facilities.
          </p>
        </>
      ),
    },
    {
      id: "north-carolina",
      title: "Does North Carolina still require a drone permit?",
      tocLabel: "North Carolina",
      body: () => (
        <>
          <p>
            No. The statute that created the state commercial operator permit,{" "}
            <Ext href={NC_63_96}>G.S. 63-96</Ext>, was repealed by Session Laws 2024-15, effective December 1, 2024, and the
            NCDOT <Ext href={NCDOT_UAS}>Division of Aviation UAS page</Ext> confirms that commercial and government operators
            no longer need an N.C. permit.
          </p>
          <p>
            The privacy rules remain. <Ext href={NC_15A}>G.S. 15A-300.1</Ext> bars using a drone to surveil a person, an
            occupied dwelling and its curtilage, or private property without consent, and to photograph an individual without
            consent for the purpose of publishing the photo (news, newsworthy events and events open to the public are
            excepted). A person photographed in violation can sue and may elect $5,000 per photograph instead of proving
            actual damages.
          </p>
        </>
      ),
    },
    {
      id: "other-states",
      title: "What about Virginia, Arizona, Oregon, Michigan and Louisiana?",
      tocLabel: "Five more states",
      body: () => (
        <>
          <p>
            <strong>Virginia.</strong> <Ext href={VA_121_3}>Section 18.2-121.3</Ext> makes it a Class 1 misdemeanor to
            knowingly fly a drone onto someone&apos;s property within 50 feet of a dwelling to coerce, intimidate or harass,
            or after receiving actual notice to stay away. Flying over listed utilities and critical infrastructure without
            authorization is a Class 4 felony. The section doesn&apos;t apply with consent or to operators who are federally
            authorized and follow federal regulations.
          </p>
          <p>
            <strong>Arizona.</strong> <Ext href={AZ_13_3729}>A.R.S. 13-3729</Ext> makes it a crime to fly in a way FAA rules
            prohibit, to interfere with police, fire or emergency operations, or to photograph or loiter near a critical
            facility in furtherance of a crime. It limits commercial drones within one mile of a ticketed entertainment event
            without consent, though the section also says it doesn&apos;t apply to operators acting within their FAA
            authorization or FAA rules. Read the text before event work.
          </p>
          <p>
            <strong>Oregon.</strong> Under <Ext href={OR_837}>ORS 837.380</Ext>, a property owner or occupant who has told a
            drone operator not to fly over their property can sue if it happens again, for treble damages. The section
            doesn&apos;t allow that action against a commercial flight that complies with FAA authorization, but other privacy
            claims remain available.
          </p>
          <p>
            <strong>Michigan.</strong> <Ext href={MI_259_305}>MCL 259.305</Ext> says a political subdivision may not enact or
            enforce an ordinance regulating drone ownership or operation unless a statute expressly allows it, so local drone
            bans are limited. A township can still regulate its own use of drones.
          </p>
          <p>
            <strong>Louisiana.</strong> <Ext href={LA_14_337}>R.S. 14:337</Ext> makes it a crime to use a drone to survey or
            record a &quot;targeted facility&quot; (refineries, chemical plants, nuclear plants, schools, critical
            infrastructure and grain elevators) without the owner&apos;s written consent, and to fly over the state capitol
            grounds, governor&apos;s mansion or jails without consent. The section exempts anyone operating in compliance with
            federal law or FAA authorization or regulations.
          </p>
        </>
      ),
    },
    {
      id: "listing-checklist",
      title: "How do you stay legal in any state on a listing shoot?",
      tocLabel: "Pre-shoot checklist",
      body: () => (
        <>
          <p>
            The pattern across these statutes is consistent: FAA compliance gets you out of a lot, and consent from the property
            owner gets you out of most of the rest. A routine that works in every state:
          </p>
          <Steps
            items={[
              {
                title: "Get written consent from the property owner",
                body: (
                  <>
                    Not just the agent. Texas and Florida both turn on the owner or occupant&apos;s consent, and Florida&apos;s
                    says written. A short line in your <BlogLink slug="photography-contract-template">booking or listing paperwork</BlogLink> covers it.
                  </>
                ),
              },
              {
                title: "Frame out the neighbors",
                body: (
                  <>
                    Most privacy statutes target identifiable people and private property you weren&apos;t hired to shoot.
                    Keep neighbors&apos; yards and people out of the final frames, and don&apos;t linger over them.
                  </>
                ),
              },
              {
                title: "Check for schools, prisons and infrastructure nearby",
                body: (
                  <>
                    Florida, Louisiana, Texas, Virginia and Arizona all protect sensitive sites. Plan the flight path so it
                    doesn&apos;t cross them.
                  </>
                ),
              },
              {
                title: "Know where you take off",
                body: (
                  <>
                    State law can&apos;t restrict airspace, but parks and public land can restrict launching from their
                    ground. See <BlogLink slug="fly-drone-national-parks">flying a drone in national parks</BlogLink>.
                  </>
                ),
              },
              {
                title: "Do the federal checks last",
                body: (
                  <>
                    Airspace authorization through <BlogLink slug="laanc-explained">LAANC</BlogLink>, TFRs and weather on the
                    day. The federal layer always applies on top of the state one.
                  </>
                ),
              },
            ]}
          />
          <ProductCallout title="Keep the owner's consent with the job" href="/how-it-works">
            <p>
              ShootPortal can e-sign a PDF you upload. Put your own consent or authorization form in the project&apos;s Files,
              send your client a login-free signing link, and the signed copy and signature certificate are saved back to the
              job. It doesn&apos;t provide the form itself; use one your attorney has reviewed for your state.
            </p>
          </ProductCallout>
          <p>
            For the wider aerial workflow, see the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page. If you
            serve towns in more than one state, each town page on your site should say which areas you cover; the guide to{" "}
            <BlogLink slug="local-seo-for-real-estate-photographers">local SEO for real estate photographers</BlogLink> covers
            that, and the glossary explains <SiteLink href="/glossary#tfr">temporary flight restrictions</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>The FAA owns airspace and pilot rules; states regulate privacy, trespass and sensitive sites.</>,
              <>Written owner consent is the single best protection across Florida, Texas and North Carolina.</>,
              <>North Carolina&apos;s state drone permit ended December 1, 2024.</>,
              <>Several states exempt FAA-compliant operations from parts of their drone laws, but not from privacy claims.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do any states require a separate drone pilot license?",
      answerText:
        "The FAA's 2023 fact sheet lists state pilot licensing schemes among laws likely to be preempted. North Carolina, the best-known state permit, repealed its commercial drone permit effective December 1, 2024. Check the state aviation agency for current rules.",
      answer: (
        <p>
          The FAA&apos;s 2023 <Ext href={FAA_FACT_SHEET}>fact sheet</Ext> treats state pilot licensing schemes as likely to
          be preempted. North Carolina, the best-known state permit, repealed its commercial drone permit effective December
          1, 2024 (<Ext href={NCDOT_UAS}>NCDOT</Ext>). Check the state aviation agency for current rules.
        </p>
      ),
    },
    {
      question: "Can a city ban drones?",
      answerText:
        "Generally not over its airspace; the FAA says a ban on drone operations above an entire city would very likely be preempted. Several states also bar local drone ordinances, including Florida (330.41), Texas (423.009) and Michigan (MCL 259.305). Cities can still control takeoff and landing on their own land, such as parks.",
      answer: (
        <p>
          Generally not over its airspace; the FAA&apos;s <Ext href={FAA_FACT_SHEET}>fact sheet</Ext> says a ban on drone
          operations above an entire city would very likely be preempted. Several states also bar local drone ordinances, including Florida (330.41), Texas (423.009) and
          Michigan (<Ext href={MI_259_305}>MCL 259.305</Ext>). Cities can still control takeoff and landing on their own land,
          such as parks.
        </p>
      ),
    },
    {
      question: "Is it legal to fly over my neighbor's house?",
      answerText:
        "Federal rules govern the flight itself, but state privacy and trespass laws can apply to what you record and how you fly. Virginia, Oregon, Florida and North Carolina all have provisions on this. Don't hover over or record a neighbor's property without consent.",
      answer: (
        <p>
          Federal rules govern the flight itself, but state privacy and trespass laws can apply to what you record and how you
          fly. Virginia, Oregon, Florida and North Carolina all have provisions on this. Don&apos;t hover over or record a
          neighbor&apos;s property without consent; more in{" "}
          <BlogLink slug="fly-drone-over-private-property">flying a drone over private property</BlogLink>.
        </p>
      ),
    },
    {
      question: "Why isn't my state in the table?",
      answerText:
        "Every row is checked against the state's own published statute, and states are added only after that check. Until yours is added, search your legislature's code for 'unmanned aircraft' and check your state aviation agency.",
      answer: (
        <p>
          Every row is checked against the state&apos;s own published statute, and states are added only after that check.
          Until yours is added, search your legislature&apos;s code for &quot;unmanned aircraft&quot; and check your state
          aviation agency.
        </p>
      ),
    },
    {
      question: "Does Part 107 protect me from state privacy laws?",
      answerText:
        "Partly. Some statutes exempt FAA-compliant operations, such as Louisiana's R.S. 14:337 and Oregon's overflight action. Others, like Florida's 934.50 and Texas chapter 423, apply to anyone recording with intent to surveil, certified or not.",
      answer: (
        <p>
          Partly. Some statutes exempt FAA-compliant operations, such as Louisiana&apos;s{" "}
          <Ext href={LA_14_337}>R.S. 14:337</Ext> and Oregon&apos;s overflight action. Others, like Florida&apos;s 934.50 and
          Texas chapter 423, apply to anyone recording with intent to surveil, certified or not.
        </p>
      ),
    },
  ],
  related: ["fly-drone-over-private-property", "drone-airspace-classes", "laanc-explained"],
  cta: {
    title: "Run every state's jobs from one place.",
    body: "Let agents book aerials online with an instant estimate, keep signed PDFs with each job, and deliver in a branded gallery that unlocks when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
