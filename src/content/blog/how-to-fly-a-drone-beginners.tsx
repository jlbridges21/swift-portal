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

const FAA_REC = "https://www.faa.gov/uas/recreational_flyers";
const FAA_REGISTER = "https://www.faa.gov/uas/getting_started/register_drone";
const FAA_TRUST = "https://www.faa.gov/uas/recreational_flyers/knowledge_test_updates";
const FAA_B4UFLY = "https://www.faa.gov/uas/getting_started/b4ufly";
const FAA_BECOME_PILOT = "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot";
const FAA_REMOTE_ID = "https://www.faa.gov/uas/getting_started/remote_id";
const MINI4PRO_MANUAL = "https://dl.djicdn.com/downloads/DJI_Mini_4_Pro/20231221/DJI_Mini_4_Pro_User_Manual-EN.pdf";

export const article: BlogArticle = {
  slug: "how-to-fly-a-drone-beginners",
  title: "How to fly a drone: a beginner's checklist from unboxing to first flight",
  seoTitle: "How to fly a drone: a beginner's checklist to first flight",
  description:
    "To fly a drone for fun in the US, pass the free TRUST test and register it if it weighs 250 g or more ($5). Then follow this checklist to your first flight.",
  excerpt:
    "A beginner's path from the box to a confident first flight: which FAA rules apply to you, registration, TRUST and Remote ID, setting up the drone and app, checking where you can fly, a preflight checklist, the stick controls, five practice drills, and what to do next if you want to fly for money.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-22",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how to fly a drone",
  secondaryKeywords: [
    "how to fly a drone for beginners",
    "first drone flight checklist",
    "drone controls explained",
    "drone preflight checklist",
    "do i need to register my drone",
    "beginner drone practice drills",
    "drone mode 2 controls",
  ],
  readingMinutes: 8,
  cover: {
    variant: "roadmap",
    tint: "teal",
    label: "Beginner Guide",
    alt: "Illustration of a winding roadmap with milestones on a teal background",
  },
  quickAnswer: {
    heading: "How do you fly a drone for the first time?",
    points: [
      <>
        <strong>Know your rules:</strong> flying for fun means the recreational exception and the free TRUST test; any
        business use means Part 107 and a Remote Pilot Certificate.
      </>,
      <>
        <strong>Register if required:</strong> recreational drones of 250 g or more, and every Part 107 drone, are registered
        at FAADroneZone for $5, valid three years.
      </>,
      <>
        <strong>Set up before the field:</strong> charge everything, update firmware, link the app, and set max altitude and
        return-to-home altitude.
      </>,
      <>
        <strong>First flight:</strong> an open field, no people, low wind. Take off, hover at eye level, then practice slow
        drills before you chase shots.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        Here is <strong>how to fly a drone</strong> as a beginner: learn which FAA rules apply to you, register the drone if it
        needs it, set it up and update it at home, check that your spot is legal to fly, then take off in an open field and
        practice slow, simple drills before you try anything <BlogLink slug="cinematic-drone-shots">cinematic</BlogLink>. With a GPS drone in an open field, a steady hover and a
        clean landing are a realistic goal for the first session.
      </p>
      <p>
        This checklist goes in the order you&apos;ll actually do things, from unboxing to the last battery of the day. The
        stick and setup examples use DJI&apos;s Mini 4 Pro manual because DJI&apos;s layout is the most common, but the steps
        apply to any modern camera drone. If you already know you want to fly for clients, skip ahead to the{" "}
        <BlogLink slug="part-107-study-guide">Part 107 study guide</BlogLink> after you&apos;ve got the basics down.
      </p>
      <Callout tone="note" title="Rules change">
        <p>
          FAA requirements here come from the FAA&apos;s <Ext href={FAA_REC}>recreational flyer</Ext> and{" "}
          <Ext href={FAA_REGISTER}>registration</Ext> pages, checked December 16, 2026. Check them before you fly. Not legal
          advice.
        </p>
      </Callout>
    </>
  ),
  sections: [
    {
      id: "which-rules",
      title: "Which FAA rules apply to your first flight?",
      tocLabel: "Which rules apply",
      body: () => (
        <>
          <p>
            There are two sets of rules for drones under 55 pounds, and the FAA says the deciding factor isn&apos;t whether
            you get paid. It&apos;s whether the flight is purely for fun. The FAA&apos;s{" "}
            <Ext href={FAA_REC}>recreational flyer page</Ext> lists photos taken to help sell a property, roof inspections and
            even volunteer work for a nonprofit as non-recreational. When in doubt, the FAA says to assume Part 107.
          </p>
          <ComparisonTable
            caption="Recreational exception vs Part 107 for a beginner"
            columns={["", "Flying just for fun", "Any business or non-recreational use"]}
            rows={[
              ["Rule", "Exception for Limited Recreational Operations (49 USC 44809)", "14 CFR Part 107"],
              ["Test", "TRUST: free, online, correctable to 100%", "UAG knowledge test at an FAA-approved testing center"],
              ["Credential", "TRUST completion certificate, carried when flying", "Remote Pilot Certificate"],
              ["Registration", "Required at 250 g (0.55 lb) or more; $5 covers all your recreational drones for 3 years", "Every drone, $5 each for 3 years"],
              ["Altitude", "At or below 400 ft in Class G; authorization needed in controlled airspace", "400 ft AGL limit, with an exception near structures; authorization in controlled airspace"],
              ["Remote ID", "Required for drones that must be registered", "Required for registered drones"],
            ]}
            note={
              <>
                Sources: FAA <Ext href={FAA_REC}>recreational flyers</Ext>, <Ext href={FAA_TRUST}>TRUST</Ext>,{" "}
                <Ext href={FAA_REGISTER}>registration</Ext> and <Ext href={FAA_BECOME_PILOT}>become a drone pilot</Ext>{" "}
                pages, checked December 16, 2026.
              </>
            }
          />
          <p>
            For a first flight in your backyard or a park, you&apos;re almost always a recreational flyer. Take{" "}
            <Ext href={FAA_TRUST}>TRUST</Ext> first. Every FAA-approved test administrator offers it free, and you need to save
            or print the certificate, because the administrator doesn&apos;t keep a copy. The full walkthrough is in the guide to
            the <BlogLink slug="trust-certificate-drone-test">TRUST drone test</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "register-and-remote-id",
      title: "Do you need to register your drone before flying?",
      tocLabel: "Registration and Remote ID",
      body: () => (
        <>
          <p>
            According to the FAA&apos;s <Ext href={FAA_REGISTER}>registration page</Ext>, all drones must be registered except
            those that weigh 0.55 pounds (250 grams) or less and are flown only for recreation. Registration is done online at
            FAADroneZone and needs your address, email, phone, the drone&apos;s make and model, its Remote ID serial number if it
            has one, and a card for the $5 fee. You then label the drone with your registration number and carry the
            certificate, paper or digital, when you fly.
          </p>
          <p>
            Weight is as flown. DJI&apos;s <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext> lists it under 249 g with the
            standard battery but over 249 g with the larger Plus battery, which changes the registration answer. A drone
            registered as recreational can&apos;t later be flown under Part 107, so pick the right type. Step-by-step help is in{" "}
            <BlogLink slug="how-to-register-drone-faa">how to register a drone with the FAA</BlogLink>.
          </p>
          <p>
            Any drone that must be registered must also broadcast <Ext href={FAA_REMOTE_ID}>Remote ID</Ext>. Many current camera
            drones broadcast it built in; check with the manufacturer, and know that older drones may need a <BlogLink slug="remote-id-drone-requirements">broadcast module</BlogLink>. The{" "}
            <SiteLink href="/glossary#remote-id">glossary entry on Remote ID</SiteLink> sums up the options.
          </p>
        </>
      ),
    },
    {
      id: "unboxing-setup",
      title: "How do you set up a new drone before the first flight?",
      tocLabel: "Setup at home",
      body: () => (
        <>
          <p>Do all of this at home, the night before. A field with a dead battery and a firmware prompt is a wasted trip.</p>
          <Steps
            items={[
              {
                title: "Charge everything",
                body: <>Every flight battery, the remote controller and your phone. Fly your first session on full batteries.</>,
              },
              {
                title: "Install the app and update firmware",
                body: (
                  <>
                    Link the drone and controller in the manufacturer&apos;s app and install any firmware update while you have
                    good Wi-Fi.
                  </>
                ),
              },
              {
                title: "Learn the stick mode",
                body: (
                  <>
                    The Mini 4 Pro manual says the default is Mode 2: the left stick climbs, descends and turns; the right stick
                    moves forward, back, left and right. Leave it there unless you already fly another mode.
                  </>
                ),
              },
              {
                title: "Set your safety limits",
                body: (
                  <>
                    Set a <BlogLink slug="drone-altitude-limit-400-feet">maximum altitude</BlogLink>, a maximum distance for practice, the signal-lost action, and a{" "}
                    <SiteLink href="/glossary#return-to-home">return-to-home</SiteLink> altitude above the tallest trees and
                    buildings where you&apos;ll fly. DJI&apos;s default RTH altitude is 100 m, per the manual; know what yours
                    is.
                  </>
                ),
              },
              {
                title: "Use the beginner speed mode",
                body: (
                  <>
                    Many drones have a slower mode for learning or filming. On the Mini 4 Pro it&apos;s Cine (C) mode on the
                    flight mode switch, alongside Normal and Sport.
                  </>
                ),
              },
            ]}
          />
          <p>
            I&apos;ll add one rule from my own flying: take return-to-home seriously before you need it. I once <BlogLink slug="drone-crash-flyaway-what-to-do">lost a drone</BlogLink>
            when an antenna fault cut the link and the return-to-home climb took it straight into a tree canopy. Check what is
            above you at the launch point, every time.
          </p>
        </>
      ),
    },
    {
      id: "where-to-fly",
      title: "Where can a beginner fly a drone?",
      tocLabel: "Where to fly",
      body: () => (
        <>
          <p>
            Pick an open field, away from people, roads, trees and power lines, in <BlogLink slug="drone-airspace-classes">Class G (uncontrolled) airspace</BlogLink>. Check the
            spot with a B4UFLY app first. The FAA&apos;s <Ext href={FAA_B4UFLY}>B4UFLY page</Ext> lists the approved apps
            (Airspace Link, Aloft, AutoPylot, Avision, FlightLoop and UASidekick) and says they show controlled airspace,
            special use airspace, temporary flight restrictions, national parks and more, with a status indicator for whether
            it&apos;s safe to fly. The <BlogLink slug="b4ufly-app-guide">B4UFLY app guide</BlogLink> walks through reading the
            map.
          </p>
          <p>
            If the app shows controlled airspace near an airport, you need authorization first, usually through <BlogLink slug="laanc-explained">LAANC</BlogLink>. Also
            check local park rules: many city and state parks restrict takeoffs even where the airspace is open. National parks
            are a separate case covered in{" "}
            <BlogLink slug="fly-drone-national-parks">flying a drone in national parks</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "preflight-first-flight",
      title: "How do you take off, hover and land on your first flight?",
      tocLabel: "First flight",
      body: () => (
        <>
          <p>
            Run the manufacturer&apos;s preflight checklist at the field. DJI&apos;s{" "}
            <Ext href={MINI4PRO_MANUAL}>Mini 4 Pro manual</Ext> includes: remove the gimbal protector, mount the battery and
            propellers securely, unfold the arms, confirm the gimbal and camera work, make sure nothing obstructs the motors,
            connect the app, clean the lenses and sensors, and set obstacle avoidance, max altitude and RTH altitude. Then:
          </p>
          <Steps
            items={[
              {
                title: "Place it on flat, open ground",
                body: (
                  <>
                    The manual says to set the drone in an open, flat area with its rear facing you, so forward on the stick
                    means away from you.
                  </>
                ),
              },
              {
                title: "Wait for a GPS lock and a recorded home point",
                body: (
                  <>
                    Don&apos;t launch until the app shows no warnings and confirms the home point. That&apos;s where
                    return-to-home will go.
                  </>
                ),
              },
              {
                title: "Take off and hover",
                body: (
                  <>
                    Use auto takeoff, which on the Mini 4 Pro hovers at about 1.2 m (3.9 ft), or push the left stick up slowly.
                    Then climb to around eye level and let go of the sticks. A healthy drone holds its position.
                  </>
                ),
              },
              {
                title: "Make small, slow inputs",
                body: (
                  <>
                    Nudge one stick at a time and watch the drone, not the screen. Keep it in your line of sight the whole
                    time; that&apos;s a legal requirement, not just a tip.
                  </>
                ),
              },
              {
                title: "Land deliberately",
                body: (
                  <>
                    Hover over a clear, level spot, descend slowly, and after touchdown hold the left stick down until the
                    motors stop. Power off the drone before the controller.
                  </>
                ),
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "practice-drills",
      title: "What should beginners practice after the first hover?",
      tocLabel: "Practice drills",
      body: () => (
        <>
          <p>Spend your first few batteries on these, in order. Each one builds the next skill.</p>
          <ul>
            <li>
              <strong>Hover and hold:</strong> keep it at one height and spot for a full minute, correcting drift.
            </li>
            <li>
              <strong>The box:</strong> fly a square at eye level, forward, right, back, left, without turning the drone.
            </li>
            <li>
              <strong>Nose-in flying:</strong> turn the drone to face you and fly the box again. Left and right now feel
              reversed; this is the drill that prevents panic later.
            </li>
            <li>
              <strong>Smooth turns:</strong> fly forward slowly while turning gently, then add a gentle climb.
            </li>
            <li>
              <strong>Return-to-home test:</strong> once comfortable, trigger RTH from a short distance in the open and watch
              what the drone does, so you know before you ever need it.
            </li>
          </ul>
          <p>
            Watch the battery percentage and land with a reserve. <BlogLink slug="drone-rain-cold-weather">Cold weather drains batteries</BlogLink> faster; the{" "}
            <BlogLink slug="drone-battery-care">drone battery care</BlogLink> guide covers storage and charging habits that keep
            them healthy.
          </p>
          <KeyTakeaways
            items={[
              <>Recreational: TRUST plus registration at 250 g or more. Business use: Part 107.</>,
              <>Set up, update and set RTH altitude at home, not in the field.</>,
              <>Check the spot with a B4UFLY app; fly in the open, away from people.</>,
              <>Hover, box, nose-in, turns, RTH test, in that order.</>,
            ]}
          />
        </>
      ),
    },
    {
      id: "fly-for-money",
      title: "What's next if you want to fly a drone for money?",
      tocLabel: "Flying for money",
      body: () => (
        <>
          <p>
            Once you&apos;re comfortable, the next step for paid work is the <BlogLink slug="how-to-get-part-107-license">Part 107 Remote Pilot Certificate</BlogLink>. The FAA&apos;s{" "}
            <Ext href={FAA_BECOME_PILOT}>become a drone pilot page</Ext> says you must be at least 16, read, speak, write and
            understand English, be fit to fly safely, and pass the UAG knowledge test at an approved testing center, then
            complete free online recurrent training every 24 calendar months. I passed with a 92 (70 is the passing score)
            after one to two weeks of study, so it&apos;s very doable. Try the free{" "}
            <SiteLink href="/tools/part-107-practice-test">Part 107 practice test</SiteLink> to see where you stand.
          </p>
          <p>
            After that, the business side matters as much as the flying. The guide on{" "}
            <BlogLink slug="how-to-start-drone-photography-business">how to start a drone photography business</BlogLink>{" "}
            covers insurance, gear and finding your first clients.
          </p>
          <ProductCallout title="Give clients an instant quote from day one" href="/how-it-works">
            <p>
              A free instant quote on my website is what set my drone business apart, and it&apos;s why I built
              ShootPortal. Clients request a shoot from your site and see a preliminary estimate from your own prices, with
              travel added by driving distance, and you approve, schedule and deliver from the same project.
            </p>
          </ProductCallout>
          <p>
            See how it fits an aerial business on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "Do I need a license to fly a drone for fun?",
      answerText:
        "No Part 107 certificate is needed for purely recreational flying, but you must pass the free TRUST test and carry proof, follow the recreational rules, and register the drone if it weighs 250 grams or more (FAA recreational flyer page).",
      answer: (
        <p>
          No Part 107 certificate is needed for purely recreational flying, but you must pass the free TRUST test and carry
          proof, follow the recreational rules, and register the drone if it weighs 250 grams or more (
          <Ext href={FAA_REC}>FAA recreational flyer page</Ext>). More detail is in{" "}
          <BlogLink slug="do-you-need-license-to-fly-drone">do you need a license to fly a drone</BlogLink>.
        </p>
      ),
    },
    {
      question: "How high can a beginner fly a drone?",
      answerText:
        "Recreational flyers may fly at or below 400 feet in Class G airspace, and in controlled airspace only with prior authorization and at or below the authorized altitude. For practice, stay much lower, where you can easily see the drone.",
      answer: (
        <p>
          Recreational flyers may fly at or below 400 feet in Class G airspace, and in controlled airspace only with prior
          authorization and at or below the authorized altitude (<Ext href={FAA_REC}>FAA</Ext>). For practice, stay much
          lower, where you can easily see the drone.
        </p>
      ),
    },
    {
      question: "How long does it take to learn to fly a drone?",
      answerText:
        "With GPS and auto takeoff, most people can hover and land in their first session. Smooth, confident flying for photos and video usually takes many practice batteries. Work through the drills in order and don't rush to fly near people, trees or water.",
      answer: (
        <p>
          With GPS and auto takeoff, most people can hover and land in their first session. Smooth, confident flying for photos
          and video usually takes many practice batteries. Work through the drills in order and don&apos;t rush to fly near
          people, trees or water.
        </p>
      ),
    },
    {
      question: "Can I fly a drone in my neighborhood?",
      answerText:
        "Often, if the airspace allows it and you follow the rules, but check a B4UFLY app for airspace and restrictions, keep the drone in sight, don't fly over people, and respect privacy and local rules about takeoff locations.",
      answer: (
        <p>
          Often, if the airspace allows it and you follow the rules, but check a <Ext href={FAA_B4UFLY}>B4UFLY app</Ext> for
          airspace and restrictions, keep the drone in sight, don&apos;t fly over people, and respect privacy and local rules
          about takeoff locations.
        </p>
      ),
    },
  ],
  related: ["part-107-study-guide", "how-to-start-drone-photography-business", "trust-certificate-drone-test"],
  cta: {
    title: "Ready to turn flights into paid jobs?",
    body: "Put an instant quote on your website, schedule shoots with drive time on the calendar, and deliver aerials in a branded gallery that can unlock downloads once the project is paid and delivered.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
