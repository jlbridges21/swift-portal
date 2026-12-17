import type { BlogArticle } from "@/lib/blog/types";
import { BlogLink, Callout, ComparisonTable, Ext, SiteLink } from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

const FAA_STATE_LOCAL = "https://www.faa.gov/sites/faa.gov/files/State-Local-Regulation-of-Unmanned-Aircraft-Systems-Fact-Sheet.pdf";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const ECFR_107_51 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.51";
const FL_934_50 = "http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0900-0999/0934/Sections/0934.50.html";

export const article: BlogArticle = {
  slug: "fly-drone-over-private-property",
  title: "Can you fly a drone over private property or someone's house?",
  seoTitle: "Can you fly a drone over private property?",
  description:
    "Usually yes: the FAA controls the airspace, but states can still enforce privacy, trespass and harassment laws. See where the line is for listing shoots.",
  excerpt:
    "Federal rules don't ban flying over private property, and a homeowner doesn't own the sky above their roof. But the FAA says states and cities can still apply privacy, voyeurism, trespass and harassment laws to drones, and where you take off and land is a ground question. Here is where the line sits on a typical listing shoot.",
  category: "answers",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-19",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "can you fly a drone over private property",
  secondaryKeywords: [
    "fly drone over someone's house",
    "is it legal to fly a drone over private property",
    "drone over my property laws",
    "drone privacy laws",
    "drone trespassing",
    "flying a drone over neighbors house",
    "who owns the airspace above my house",
  ],
  readingMinutes: 4,
  cover: {
    variant: "drone",
    tint: "rose",
    label: "Quick Answer",
    alt: "Illustration of a drone over a map grid on a rose background",
  },
  quickAnswer: {
    heading: "Can you fly a drone over private property?",
    points: [
      <>
        <strong>Usually, yes.</strong> No federal rule bans overflying private property; the FAA regulates the airspace.
      </>,
      <>
        <strong>State and local laws still apply</strong> to privacy, voyeurism, trespass and harassment, and to where you
        take off and land.
      </>,
      <>
        <strong>Part 107 limits still apply:</strong> 400 feet, and no flying over people unless they are covered or the
        drone qualifies.
      </>,
      <>
        <strong>On listing shoots,</strong> frame the subject property, avoid lingering over neighbors, and launch only
        where you have permission.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Can you fly a drone over private property? In most cases, yes: federal rules don&apos;t prohibit flying over
        someone&apos;s land or house, and the FAA, not the homeowner, regulates the airspace. But the FAA itself says states
        and cities can apply privacy, voyeurism, trespass and harassment laws to drone flights, so how you fly over a
        property matters as much as whether you do.
      </p>
      <p>
        For real estate pilots this comes up on almost every shoot, because the best elevated shots of a listing often
        cross a neighbor&apos;s yard. Here is where the line sits.
      </p>
    </>
  ),
  sections: [
    {
      id: "who-controls",
      title: "Who controls the airspace above a house?",
      tocLabel: "Who controls the airspace",
      body: () => (
        <>
          <p>
            The FAA&apos;s 2023 <Ext href={FAA_STATE_LOCAL}>fact sheet on state and local regulation of drones</Ext> says
            states and cities may not regulate aviation safety or airspace. It cites a court case that struck down a
            city&apos;s ban on flying below 400 feet over private property without the owner&apos;s permission, because,
            combined with a ban over public property, it amounted to a ban on drones in the whole city.
          </p>
          <p>
            The same fact sheet lists laws that are likely not preempted: land use and zoning, harassment, privacy,
            voyeurism, trespass on property, and rules on where drones take off and land. It also says states may sanction
            flights in the immediate reaches of a property when they substantially interfere with the owner&apos;s use and
            enjoyment of it. So a quick pass over a roof is one thing; hovering low over a backyard is another.
          </p>
        </>
      ),
    },
    {
      id: "what-applies",
      title: "Which rules apply when you fly over someone's property?",
      tocLabel: "Rules that apply",
      body: () => (
        <>
          <ComparisonTable
            caption="What governs a flight over private property"
            columns={["Question", "Who decides", "What it means for you"]}
            rows={[
              ["How high and how you fly", "FAA (Part 107)", <><BlogLink key="alt" slug="drone-altitude-limit-400-feet">400 feet AGL limit</BlogLink>, visual line of sight, airspace rules</>],
              ["Flying over people", "FAA (14 CFR 107.39)", "Not over people unless they are participating, under cover, or your drone qualifies"],
              ["Taking off and landing", "Property owner, state and local law", "Launch from the client's lot or public land where allowed"],
              ["Photos of people and yards", "State privacy and voyeurism laws", "Don't capture people where they expect privacy"],
              ["Hovering low and repeatedly", "State trespass and nuisance law", "Keep passes short and away from neighbors' yards"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_STATE_LOCAL}>FAA state and local fact sheet (2023)</Ext>,{" "}
                <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>, <Ext href={ECFR_107_51}>14 CFR 107.51</Ext>.
              </>
            }
          />
          <p>
            State laws vary a lot. Florida&apos;s <Ext href={FL_934_50}>section 934.50</Ext>, for example, bars using a drone
            with a camera to record privately owned property or the people on it with intent to conduct surveillance, in
            violation of their reasonable expectation of privacy, without written consent, and lets the owner sue. Our{" "}
            <BlogLink slug="drone-laws-by-state">drone laws by state</BlogLink> guide covers more of them.
          </p>
        </>
      ),
    },
    {
      id: "listing-shoots",
      title: "How do you handle neighbors on a real estate drone shoot?",
      tocLabel: "Listing shoots",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Launch on the listing.</strong> Get the seller&apos;s or agent&apos;s OK in writing, and never take off
              from a neighbor&apos;s yard.
            </li>
            <li>
              <strong>Frame the subject.</strong> Plan elevated shots so neighbors&apos; yards and windows are incidental, not
              the subject, and avoid lingering over them.
            </li>
            <li>
              <strong>Mind people outside.</strong> Under <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>, a neighbor by their
              pool isn&apos;t a participant, so don&apos;t fly over them unless your drone meets an <BlogLink slug="drone-operations-over-people">over-people category</BlogLink>.
            </li>
            <li>
              <strong>Talk first.</strong> A knock on the door to explain the shoot prevents most complaints.
            </li>
            <li>
              <strong>Edit with care.</strong> If a person appears in a neighbor&apos;s yard, crop or retake the frame.
            </li>
          </ul>
          <p>
            In the beach and condo market where I fly, lots are tight, so almost every elevated shot crosses another
            property. Short, high passes centered on the listing keep the focus where the agent wants it. More shooting
            advice is in our <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink>.
          </p>
          <ProductCallout title="Get the seller's OK before the drone goes up" href="/how-it-works">
            <p>
              In ShootPortal, upload your own PDF permission form or drone release and send it with a login-free signing
              link. The signed copy and its signature certificate are saved to the project&apos;s Files, next to the
              booking, estimate and delivered aerials.
            </p>
          </ProductCallout>
          <p>
            See how the rest of the job runs on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page, and
            brush up on the rule with the <SiteLink href="/glossary#vlos">visual line of sight</SiteLink> glossary entry.
          </p>
          <Callout tone="note" title="Not legal advice">
            <p>
              Checked against FAA.gov, the eCFR and Florida&apos;s statutes on December 16, 2026. State and local laws
              change and differ; check your state&apos;s official statutes or ask a local attorney before relying on this.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can my neighbor fly a drone over my house?",
      answerText:
        "Generally yes under federal rules, but if they record you where you expect privacy, hover low in a way that interferes with your use of your property, or harass you, state or local law may apply. Report unsafe flying to local police.",
      answer: (
        <p>
          Generally yes under federal rules, but if they record you where you expect privacy, hover low in a way that
          interferes with your use of your property, or harass you, state or local law may apply (
          <Ext href={FAA_STATE_LOCAL}>FAA fact sheet</Ext>). Report unsafe flying to local police.
        </p>
      ),
    },
    {
      question: "Does Part 107 cover privacy?",
      answerText:
        "No. Part 107 covers how drones fly safely: altitude, airspace, visibility, flying over people. Privacy is left to state and local law, which the FAA's 2023 fact sheet lists among the areas states can still regulate.",
      answer: (
        <p>
          No. <BlogLink slug="how-to-get-part-107-license">Part 107</BlogLink> covers how drones fly safely: altitude, airspace, visibility, flying over people. Privacy is left to
          state and local law, which the FAA&apos;s 2023 <Ext href={FAA_STATE_LOCAL}>fact sheet</Ext> lists among the
          areas states can still regulate.
        </p>
      ),
    },
    {
      question: "How high do I own the airspace above my house?",
      answerText:
        "There's no fixed height in federal drone rules. The FAA regulates the airspace, while states can protect owners from flights in the immediate reaches of their property that substantially interfere with its use.",
      answer: (
        <p>
          There&apos;s no fixed height in federal drone rules. The FAA regulates the airspace, while states can protect
          owners from flights in the immediate reaches of their property that substantially interfere with its use (
          <Ext href={FAA_STATE_LOCAL}>FAA</Ext>).
        </p>
      ),
    },
    {
      question: "Do I need the neighbors' permission for a listing shoot?",
      answerText:
        "Federal rules don't require it to fly over their property, but you need permission to take off or land on it, and state privacy laws can apply to what you record. A courtesy heads-up avoids most problems.",
      answer: (
        <p>
          Federal rules don&apos;t require it to fly over their property, but you need permission to take off or land on
          it, and state privacy laws can apply to what you record. A courtesy heads-up avoids most problems.
        </p>
      ),
    },
  ],
  related: ["real-estate-drone-photography-tips", "drone-laws-by-state", "drone-operations-over-people"],
  cta: {
    title: "Run the listing shoot from request to paid delivery",
    body: "Clients request the shoot with an instant estimate, you sign permission forms online, and the aerials go out in a branded gallery that can unlock downloads when the invoice is paid.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
