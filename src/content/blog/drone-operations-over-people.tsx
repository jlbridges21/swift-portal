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

const FAA_OOP = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_WAIVER = "https://www.faa.gov/uas/commercial_operators/part_107_waivers";
const ECFR_107_39 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-B/section-107.39";
const ECFR_107_110 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.110";
const ECFR_107_120 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.120";
const ECFR_107_125 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.125";
const ECFR_107_130 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.130";
const ECFR_107_140 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.140";
const ECFR_107_145 = "https://www.ecfr.gov/current/title-14/chapter-I/subchapter-F/part-107/subpart-D/section-107.145";
const MINI4PRO_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/20231221/DJI_Mini_4_Pro_User_Manual-EN.pdf";

export const article: BlogArticle = {
  slug: "drone-operations-over-people",
  title: "Drone flying over people rules: Part 107 operations over people categories explained",
  seoTitle: "Drone flying over people rules: Part 107 categories 1 to 4",
  description:
    "Part 107 allows flying over people only in 4 categories; Category 1 means 0.55 lb or less with no lacerating props. See each category and a shoot checklist.",
  excerpt:
    "The Part 107 rules for flying a drone over people: the three ways a flight over someone is legal, what Categories 1 to 4 require, why most heavier camera drones fit none of them, the moving-vehicle rule that catches pilots crossing busy roads, and a planning checklist for neighborhood and event shoots.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-30",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "drone flying over people rules",
  secondaryKeywords: [
    "part 107 operations over people",
    "can you fly a drone over people",
    "operations over people categories",
    "category 1 drone over people",
    "category 2 declaration of compliance",
    "drone over moving vehicles",
    "open-air assembly drone rule",
    "14 cfr 107.39",
  ],
  readingMinutes: 9,
  cover: {
    variant: "drone",
    tint: "indigo",
    label: "FAA Rules",
    alt: "Illustration of a drone flying above a map grid on an indigo background",
  },
  quickAnswer: {
    heading: "Can you fly a drone over people under Part 107?",
    points: [
      <>
        <strong>Only in three cases</strong> (14 CFR 107.39): the person is directly participating in the flight, the person
        is under a covered structure or inside a stationary vehicle, or the flight meets one of four operations over people
        categories.
      </>,
      <>
        <strong>Category 1:</strong> the drone weighs 0.55 lb (250 g) or less with everything attached and has no exposed
        rotating parts that would lacerate skin.
      </>,
      <>
        <strong>Categories 2 and 3</strong> need a drone listed on an FAA-accepted declaration of compliance and labeled for
        that category. <strong>Category 4</strong> needs an airworthiness certificate.
      </>,
      <>
        <strong>People in moving cars count.</strong> Flying over occupied moving vehicles follows its own rule (107.145).
      </>,
      <>
        <strong>Most heavier camera drones fit no category,</strong> so with them you plan the flight around people, or apply
        for a waiver.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        The <strong>drone flying over people rules</strong> in Part 107 say you may not fly a small drone over a person
        unless that person is directly participating in the flight, is under a covered structure or inside a stationary
        vehicle, or the flight meets one of four operations over people categories. For most working pilots, that means a
        sub-250-gram drone that qualifies for Category 1, a drone the manufacturer has declared for Category 2 or 3, or a
        flight plan that keeps the drone off to the side of everyone else.
      </p>
      <p>
        The rule matters most on the jobs where people are hard to avoid: a listing on a busy street, a neighborhood with
        kids in the yards, a community event or a wedding. This guide walks through the regulation itself, what each
        category demands, the moving-vehicle rule that catches a lot of pilots, and a planning checklist for the shoot. If
        you fly near airports too, pair it with the guide to{" "}
        <BlogLink slug="laanc-explained">LAANC airspace authorization</BlogLink>.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          This guide quotes 14 CFR Part 107 on the eCFR and the FAA&apos;s{" "}
          <Ext href={FAA_OOP}>Operations Over People overview</Ext> as of December 16, 2026. Check those pages before you rely
          on any detail here. Not legal advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "what-the-rule-says",
      title: "What does Part 107 say about flying over people?",
      tocLabel: "What the rule says",
      body: () => (
        <>
          <p>
            The core rule is <Ext href={ECFR_107_39}>14 CFR 107.39</Ext>. No one may operate a small unmanned aircraft over a
            human being unless at least one of these is true:
          </p>
          <ul>
            <li>
              <strong>The person is directly participating in the operation</strong> of the drone, such as the remote pilot
              in command, the person on the sticks or a visual observer.
            </li>
            <li>
              <strong>The person is under a covered structure or inside a stationary vehicle</strong> that can provide
              reasonable protection from a falling drone.
            </li>
            <li>
              <strong>The operation meets one of the categories</strong> in Subpart D (Categories 1 to 4).
            </li>
          </ul>
          <p>
            Before the categories existed, flying over people took a waiver. The FAA&apos;s{" "}
            <Ext href={FAA_OOP}>overview of the final rule</Ext> says it took effect on April 21, 2021, and that it lets
            &quot;typical operations&quot; fly over people without one. The FAA also reminds pilots that the general safety
            rules still apply: you have to consider the drone&apos;s course, speed and trajectory, including a catastrophic
            failure, and avoid flying over nonparticipants who aren&apos;t protected.
          </p>
          <p>
            One practical reading: a listing agent or homeowner who is watching the shoot isn&apos;t part of running the
            flight, so treat them like any other bystander. The safe assumption is that &quot;directly participating&quot;
            means the people the flight needs, not the people who hired it.
          </p>
        </>
      ),
    },
    {
      id: "categories",
      title: "What are the four operations over people categories?",
      tocLabel: "Categories 1 to 4",
      body: () => (
        <>
          <p>
            Each category matches a level of risk to people on the ground. The higher the potential injury, the more paperwork
            sits behind the aircraft and the more limits apply to the flight.
          </p>
          <ComparisonTable
            caption="Part 107 operations over people categories (14 CFR 107.110 to 107.140)"
            columns={["", "Category 1", "Category 2", "Category 3", "Category 4"]}
            rows={[
              [
                "Aircraft test",
                "0.55 lb or less, including everything on board or attached",
                "Injury below an 11 ft-lb rigid-object impact",
                "Injury below a 25 ft-lb rigid-object impact",
                "Airworthiness certificate under Part 21",
              ],
              [
                "Exposed rotating parts",
                "None that would lacerate skin",
                "None that would lacerate skin",
                "None that would lacerate skin",
                "Per the approved Flight Manual",
              ],
              [
                "Paperwork",
                "None filed with the FAA",
                "FAA-accepted declaration of compliance and a Category 2 label",
                "FAA-accepted declaration of compliance and a Category 3 label",
                "Certificate, operating limitations, maintenance rules",
              ],
              [
                "Sustained flight over open-air assemblies",
                "Only with Remote ID compliance",
                "Only with Remote ID compliance",
                "Not allowed",
                "Only with Remote ID compliance",
              ],
              [
                "Extra flight limits",
                "None beyond Part 107",
                "None beyond Part 107",
                "Closed or restricted-access site with people on notice, or no sustained flight over people",
                "Flight Manual limitations",
              ],
            ]}
            note={
              <>
                Sources: <Ext href={ECFR_107_110}>107.110</Ext>, <Ext href={ECFR_107_120}>107.115 and 107.120</Ext>,{" "}
                <Ext href={ECFR_107_125}>107.125</Ext>, <Ext href={ECFR_107_130}>107.130</Ext> and{" "}
                <Ext href={ECFR_107_140}>107.140</Ext>, checked December 16, 2026.
              </>
            }
          />
          <h3>Category 1: the sub-250-gram category</h3>
          <p>
            Category 1 is the only category with no FAA filing. Under <Ext href={ECFR_107_110}>107.110</Ext>, the drone must
            weigh 0.55 pounds or less on takeoff and for the whole flight, &quot;including everything that is on board or
            otherwise attached,&quot; and it must not have exposed rotating parts that would lacerate human skin on impact.
          </p>
          <p>
            Two details trip people up. First, the weight is the whole package. DJI&apos;s{" "}
            <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro user manual</Ext>, for example, lists a takeoff weight under 249 g with the
            standard battery, but says the aircraft weighs more than 249 g with the larger Intelligent Flight Battery Plus.
            Filters, guards and accessories add grams too. Second, the regulation doesn&apos;t list approved Category 1
            drones. Meeting the propeller condition is on you, and a light drone with ordinary exposed propellers doesn&apos;t
            automatically meet it. If you can&apos;t show that your propellers wouldn&apos;t lacerate skin, don&apos;t count on
            Category 1.
          </p>
          <h3>Categories 2 and 3: declared by the manufacturer</h3>
          <p>
            For heavier drones, the test is injury severity, measured against the impact of a rigid object carrying 11 foot-pounds
            (Category 2) or 25 foot-pounds (Category 3) of kinetic energy, plus no lacerating exposed parts and no safety
            defects. The manufacturer or modifier proves this through an FAA-accepted means of compliance and files a
            declaration of compliance. You, the pilot, need a drone that is listed on an accepted declaration and carries the
            permanent English label for that category (<Ext href={ECFR_107_120}>107.120</Ext>,{" "}
            <Ext href={ECFR_107_130}>107.130</Ext>). Declarations can also be rescinded, so check the drone&apos;s current
            status with the manufacturer and the FAA&apos;s declaration system before you plan a job around it.
          </p>
          <p>
            Category 3 has extra limits in <Ext href={ECFR_107_125}>107.125</Ext>: never over open-air assemblies, and over
            people only within a closed or restricted-access site where everyone is on notice, or without sustained flight over
            anyone who isn&apos;t participating or protected.
          </p>
          <h3>Category 4: certificated aircraft</h3>
          <p>
            Category 4 is for drones with a Part 21 airworthiness certificate whose Flight Manual doesn&apos;t prohibit flight
            over people, with ongoing maintenance requirements (<Ext href={ECFR_107_140}>107.140</Ext>). Few photo and video
            pilots will meet it.
          </p>
        </>
      ),
    },
    {
      id: "open-air-assemblies",
      title: "What counts as sustained flight over an open-air assembly?",
      tocLabel: "Open-air assemblies",
      body: () => (
        <>
          <p>
            An open-air assembly is a crowd gathered outdoors: a festival, a parade, a ballgame, an outdoor ceremony. Under
            Categories 1, 2 and 4 you may fly sustained flight over one only if the operation meets the{" "}
            <SiteLink href="/glossary#remote-id">Remote ID</SiteLink> requirements. Category 3 may not fly over one at all.
          </p>
          <p>
            The FAA&apos;s <Ext href={FAA_OOP}>overview</Ext> defines sustained flight as hovering above the heads of the
            gathered people, flying back and forth over them, or circling so the drone stays above part of the crowd. A brief,
            one-time transit over part of the gathering, incidental to a point-to-point flight that has nothing to do with the
            assembly, isn&apos;t sustained flight in Categories 1, 2 or 4.
          </p>
          <p>
            For <BlogLink slug="drone-business-ideas">event work</BlogLink>, that means the classic hovering crowd shot is exactly what the rule targets. Shoot the crowd from
            the side, at an angle, instead of over the top. Weddings and outdoor ceremonies raise the same question; the guide
            to <BlogLink slug="wedding-drone-videography">wedding drone videography</BlogLink> covers how to plan those shots.
          </p>
        </>
      ),
    },
    {
      id: "moving-vehicles",
      title: "Can you fly a drone over moving cars?",
      tocLabel: "Over moving vehicles",
      body: () => (
        <>
          <p>
            People inside moving vehicles have their own rule, <Ext href={ECFR_107_145}>107.145</Ext>. The stationary-vehicle
            exception in 107.39 doesn&apos;t help once the car is moving. You may fly over occupied moving vehicles only if the
            flight meets Category 1, 2, 3 or 4, and, for Categories 1 to 3, either:
          </p>
          <ul>
            <li>
              the drone stays within or over a closed or restricted-access site, and everyone in the moving vehicles there is on
              notice that a drone may fly over them; or
            </li>
            <li>the drone doesn&apos;t maintain sustained flight over moving vehicles.</li>
          </ul>
          <p>
            This is the rule real estate pilots bump into most. A front elevation shot from over the street in front of the
            listing, with traffic passing underneath, is a flight over people in moving vehicles. With a drone that qualifies
            for Category 1 or 2, a brief crossing is workable. With a heavier drone that has no category, the clean answer is to
            wait for a gap in traffic or frame the shot from the side of the road. The same thinking applies to{" "}
            <BlogLink slug="fly-drone-over-private-property">flying over neighbors&apos; property</BlogLink>: plan the flight
            path before you plan the angle.
          </p>
        </>
      ),
    },
    {
      id: "plan-a-shoot",
      title: "How do you plan a real estate or event shoot around people?",
      tocLabel: "Planning checklist",
      body: () => (
        <>
          <p>
            Whatever your drone, these steps keep a shoot inside the rule. They come straight from the conditions in 107.39 and
            Subpart D.
          </p>
          <Steps
            items={[
              {
                title: "Know which category your drone fits, if any",
                body: (
                  <>
                    Weigh it as flown, with the battery, filters and accessories you actually use. For a heavier drone, check
                    for a declaration of compliance and a category label. No label usually means no category.
                  </>
                ),
              },
              {
                title: "Walk the site and mark where people will be",
                body: (
                  <>
                    Sidewalks, yards, pools, the street and the neighbor washing a car. At events, ask the organizer where the
                    crowd will gather and when.
                  </>
                ),
              },
              {
                title: "Draw the flight path around them",
                body: (
                  <>
                    Launch and fly so the drone is never over a nonparticipant who isn&apos;t covered, and think about where it
                    would come down if something failed. Shoot crowds and streets from the side.
                  </>
                ),
              },
              {
                title: "Control the site when you can",
                body: (
                  <>
                    For Category 3 drones, a closed or restricted-access site with people on notice is what opens up flight
                    over them. On private events, a briefing and signage can make that possible; at a public street, it
                    usually can&apos;t.
                  </>
                ),
              },
              {
                title: "Pause when people move under you",
                body: (
                  <>
                    Hover off to the side or reposition until they pass. Ask the agent and homeowner to stay indoors or behind
                    you while you fly over the house.
                  </>
                ),
              },
              {
                title: "Apply for a waiver if the job truly needs it",
                body: (
                  <>
                    Operations over people can be waived. The FAA&apos;s <Ext href={FAA_WAIVER}>Part 107 waiver page</Ext>{" "}
                    explains the process, and the guide to{" "}
                    <BlogLink slug="part-107-waiver-how-to-apply">applying for a Part 107 waiver</BlogLink> walks through a
                    strong application. Plan for it weeks ahead, not the day before.
                  </>
                ),
              },
            ]}
          />
          <p>
            For a deeper look at listing flights, from the shots that sell a home to a safe launch point, see the{" "}
            <BlogLink slug="real-estate-drone-photography-tips">real estate drone photography tips</BlogLink>. And if a shot
            does go wrong over someone&apos;s property, that&apos;s the moment your{" "}
            <BlogLink slug="drone-insurance-for-business">drone business insurance</BlogLink> has to be in place already.
          </p>
          <ProductCallout title="Put the site plan on the quote, not in your head" href="/how-it-works">
            <p>
              Event and street-front jobs take extra planning, and sometimes a second visit. In ShootPortal, send an estimate
              with its own line for site planning or a waiver application, let the client approve it online, and keep the
              shoot notes on the same project as the final delivery.
            </p>
          </ProductCallout>
          <KeyTakeaways
            items={[
              <>Over people is legal only for participants, people under cover or in stationary vehicles, or within a category.</>,
              <>Category 1: 0.55 lb or less as flown, and no exposed rotating parts that would lacerate skin.</>,
              <>Categories 2 and 3 need a drone on an FAA-accepted declaration of compliance, with the label to match.</>,
              <>Occupied moving cars fall under 107.145. Without a category, frame street shots from the side.</>,
            ]}
          />
          <p>
            Running aerial work as a business? The{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page shows how
            quotes, scheduling and delivery fit together, and the free{" "}
            <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink> includes operations over people
            questions.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Can I fly a DJI Mini over people?",
      answerText:
        "Only if it meets Category 1 as flown: 0.55 pounds or less including everything attached, and no exposed rotating parts that would lacerate skin (14 CFR 107.110). A heavier battery or accessories can push it over the limit, and the propeller condition is yours to meet. If you can't show both, fly around people instead.",
      answer: (
        <p>
          Only if it meets Category 1 as flown: 0.55 pounds or less including everything attached, and no exposed rotating
          parts that would lacerate skin (<Ext href={ECFR_107_110}>14 CFR 107.110</Ext>). A heavier battery or accessories
          can push it over the limit, and the propeller condition is yours to meet. If you can&apos;t show both, fly around
          people instead.
        </p>
      ),
    },
    {
      question: "Do the operations over people rules apply to recreational flyers?",
      answerText:
        "The categories in Subpart D are part of Part 107, which governs certificated remote pilots. Recreational flyers follow the Exception for Limited Recreational Operations and the safety guidelines of an FAA-recognized community-based organization, so the Subpart D categories aren't their framework. Check the FAA's recreational flyer page for the current rules.",
      answer: (
        <p>
          The categories in Subpart D are part of Part 107, which governs certificated remote pilots. Recreational flyers
          follow the <BlogLink slug="trust-certificate-drone-test">Exception for Limited Recreational Operations</BlogLink> and the safety guidelines of an FAA-recognized
          community-based organization, so the Subpart D categories aren&apos;t their framework. Check the FAA&apos;s{" "}
          <Ext href="https://www.faa.gov/uas/recreational_flyers">recreational flyer page</Ext> for the current rules.
        </p>
      ),
    },
    {
      question: "Is the client or homeowner directly participating in the flight?",
      answerText:
        "Treat them as bystanders. 14 CFR 107.39 allows flight over people who are directly participating in the operation, which points to the people the flight needs, such as the remote pilot, the person on the controls and a visual observer. Someone watching the shoot isn't running it.",
      answer: (
        <p>
          Treat them as bystanders. <Ext href={ECFR_107_39}>14 CFR 107.39</Ext> allows flight over people who are directly
          participating in the operation, which points to the people the flight needs, such as the remote pilot, the person
          on the controls and a visual observer. Someone watching the shoot isn&apos;t running it.
        </p>
      ),
    },
    {
      question: "Can I get a waiver to fly over people?",
      answerText:
        "Yes. Operations over people can be waived under Part 107. You apply through FAADroneZone and show how the flight stays safe without meeting the category requirements. The FAA's Part 107 waiver page explains the process.",
      answer: (
        <p>
          Yes. Operations over people can be waived under Part 107. You apply through FAADroneZone and show how the flight
          stays safe without meeting the category requirements. The FAA&apos;s <Ext href={FAA_WAIVER}>Part 107 waiver page</Ext>{" "}
          explains the process.
        </p>
      ),
    },
    {
      question: "Does Remote ID matter for flying over people?",
      answerText:
        "For crowds, yes. Under Categories 1, 2 and 4, sustained flight over an open-air assembly is allowed only if the operation complies with Remote ID. Category 3 can't fly over open-air assemblies at all (FAA Operations Over People overview).",
      answer: (
        <p>
          For crowds, yes. Under Categories 1, 2 and 4, sustained flight over an open-air assembly is allowed only if the
          operation complies with <BlogLink slug="remote-id-drone-requirements">Remote ID</BlogLink>. Category 3 can&apos;t fly over open-air assemblies at all (
          <Ext href={FAA_OOP}>FAA Operations Over People overview</Ext>).
        </p>
      ),
    },
  ],
  related: ["real-estate-drone-photography-tips", "part-107-waiver-how-to-apply", "remote-id-drone-requirements"],
  cta: {
    title: "Plan the flight. Let the admin run itself.",
    body: "Clients request the shoot and see an instant estimate, you schedule it with drive time on the calendar, and the aerials go out in a branded gallery that can unlock downloads once the project is paid and delivered.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
