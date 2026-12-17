import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  Figure,
  KeyTakeaways,
  SiteLink,
} from "@/components/blog/article-parts";
import { ChecklistCard, DocumentCard } from "@/components/blog/business-diagrams";
import { ProductCallout } from "@/components/blog/conversion-parts";
import { FreeResourceCallout } from "@/components/blog/free-resource-callout";

const NAR_STAGING_RELEASE =
  "https://www.nar.realtor/press-releases/nar-report-reveals-home-staging-boosts-sale-prices-and-reduces-time-on-market";
const NAR_STAGING_REPORT = "https://www.nar.realtor/research-and-statistics/research-reports/profile-of-home-staging";
const STELLAR_PHOTO_RULES = "https://stellarmls.com/photorules";
const RECOLORADO_PHOTOS = "https://recolorado.com/faqs-photos/";
const FAA_OVER_PEOPLE = "https://www.faa.gov/uas/commercial_operators/operations_over_people";
const FAA_LAANC = "https://www.faa.gov/uas/getting_started/laanc";

export const article: BlogArticle = {
  slug: "how-to-prepare-home-for-real-estate-photos",
  title: "How to Prepare a Home for Real Estate Photos: The Pre-Shoot Checklist to Send Agents",
  seoTitle: "How to Prepare a Home for Real Estate Photos: Checklist",
  description:
    "NAR found 73% of buyers' agents rate listing photos as important to their clients. Send sellers this room-by-room prep checklist and copy-paste email.",
  excerpt:
    "The prep checklist photographers send to agents and sellers the day before a listing shoot: whole-house basics, room by room from the kitchen to the pool, what to hide, vacant versus occupied homes, twilight and drone notes, and an email and text you can copy.",
  category: "shooting-editing",
  authorId: "jackson-bridges",
  publishedAt: "2026-12-16",
  primaryKeyword: "how to prepare a home for real estate photos",
  secondaryKeywords: [
    "real estate photography prep list",
    "real estate photography pre shoot checklist",
    "how to prepare for real estate photos",
    "real estate photo checklist for sellers",
    "listing photo prep checklist",
    "preparing house for listing photos",
    "real estate photography checklist",
  ],
  readingMinutes: 9,
  cover: {
    variant: "checklist",
    tint: "emerald",
    label: "Prep Checklist",
    alt: "Illustration of a checklist next to a house on an emerald background",
  },
  quickAnswer: {
    heading: "How do you prepare a home for real estate photos?",
    points: [
      <>
        <strong>Clear every surface</strong> and put away personal items, photos, mail, toiletries and pet gear.
      </>,
      <>
        <strong>Turn on every light, replace dead bulbs and open the blinds</strong>, with fans and TVs off.
      </>,
      <>
        <strong>Move cars, trash bins, hoses and pets</strong> away from the house, and keep people out of the shots.
      </>,
      <>
        <strong>Go room by room:</strong> bare kitchen counters, toilet lids down, beds made with plain bedding, yard
        mowed and the pool clean.
      </>,
      <>
        <strong>Send the checklist a day or two ahead</strong> so the agent and seller have time to do it.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How to prepare a home for real estate photos</strong> comes down to four jobs: clear every surface, put
        away anything personal, turn on every light with the blinds open, and get cars, pets and people out of the way
        before the photographer arrives. Then go room by room so the kitchen, bathrooms, bedrooms, living spaces and yard
        each look clean, open and empty of clutter.
      </p>
      <p>
        Photographers can&apos;t edit their way out of an unprepared house. Moving a seller&apos;s belongings on site eats
        the appointment, and removing them in post costs editing time. This guide is the checklist to send agents and
        sellers the day before the shoot, written so you can copy it, plus an email and a text template at the end.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-prep-matters",
      title: "Why does home prep matter for listing photos?",
      tocLabel: "Why prep matters",
      body: () => (
        <>
          <p>
            Listing photos are usually a buyer&apos;s first look at a home. In the National Association of
            Realtors&apos;{" "}
            <Ext href={NAR_STAGING_RELEASE}>2025 Profile of Home Staging</Ext>, 73% of buyers&apos; agents said photos
            were important to their clients, more than physical staging, video or virtual tours, and 88% of sellers&apos;
            agents said the same. The{" "}
            <Ext href={NAR_STAGING_REPORT}>same report</Ext> found 83% of buyers&apos; agents said staging made it easier
            for buyers to picture the property as their future home. Prep is the free version of staging.
          </p>
          <p>Prep also keeps the photos legal for the listing. <BlogLink slug="mls-photo-rules">MLS rules vary</BlogLink>, but common ones include:</p>
          <ul>
            <li>
              <strong>No people.</strong> <Ext href={STELLAR_PHOTO_RULES}>Stellar MLS</Ext> doesn&apos;t allow photos or
              virtual tours featuring people, and requires photos to be a true and accurate picture of the property.
            </li>
            <li>
              <strong>No advertising.</strong> <Ext href={RECOLORADO_PHOTOS}>REcolorado</Ext> allows a yard sign if it
              isn&apos;t the main focus, but no other personal or brokerage advertising in listing photos.
            </li>
          </ul>
          <p>
            Check your own MLS before the shoot. If the rules say no people, family photos and a seller in the hallway
            mirror become a reshoot or an edit.
          </p>
        </>
      ),
    },
    {
      id: "whole-house",
      title: "What should the whole house look like before the photographer arrives?",
      tocLabel: "Whole-house checklist",
      body: () => (
        <>
          <p>
            Start with the jobs that apply to every room. These take the seller an hour or two and save the most time on
            site.
          </p>
          <ChecklistCard
            groups={[
              {
                title: "Lights and windows",
                items: [
                  "Turn on every light, lamp and under-cabinet light",
                  "Replace dead bulbs, ideally all the same color temperature",
                  "Open blinds and curtains evenly; raise shades to the same height",
                  "Clean the inside of windows and sliding doors",
                  "Ceiling fans off, TVs and screens off",
                ],
              },
              {
                title: "Surfaces and floors",
                items: [
                  "Clear counters, tables and dressers to two or three items at most",
                  "Vacuum, sweep and remove rugs that bunch or curl",
                  "Close closet doors, cabinet doors and drawers",
                  "Hide cords, chargers and remotes",
                  "Empty every trash can and put it out of sight",
                ],
              },
              {
                title: "Pets, people and cars",
                items: [
                  "Plan for pets to be out of the house or crated in the garage",
                  "Put away food bowls, beds, litter boxes and toys",
                  "Move cars off the driveway and away from the front of the house",
                  "Ask everyone to stay out of the shots, or step out for the hour",
                ],
              },
            ]}
          />
          <p>
            Bulb color matters more than sellers expect. A mix of warm and cool bulbs gives one room two color casts,
            which is slow to fix in editing.
          </p>
        </>
      ),
    },
    {
      id: "room-by-room",
      title: "How do you prepare each room for real estate photos?",
      tocLabel: "Room by room",
      body: () => (
        <>
          <p>
            After the whole-house pass, each room has a few specific jobs. Follow the order the photographer will shoot
            in, which is usually the exterior first if the light is right, then the main living spaces.
          </p>
          <h3>Kitchen</h3>
          <ul>
            <li>Clear the counters completely, including the toaster, knife block, dish rack and paper towels.</li>
            <li>Take everything off the fridge door: magnets, photos, calendars and kids&apos; art.</li>
            <li>Empty the sink, hide sponges and soap, and wipe down stainless steel.</li>
            <li>Leave one simple item, such as a bowl of fruit or a plant, if the seller wants.</li>
          </ul>
          <h3>Bathrooms</h3>
          <ul>
            <li>Toilet lids down. Remove the bath mat, toilet brush, plunger and scale.</li>
            <li>Clear the vanity and shower: no razors, bottles, toothbrushes or medication.</li>
            <li>Hang fresh towels in one neutral color, folded the same way.</li>
            <li>Open the shower curtain or clean the glass door.</li>
          </ul>
          <h3>Bedrooms</h3>
          <ul>
            <li>Make the beds with plain, wrinkle-free bedding and a few pillows.</li>
            <li>Clear nightstands to a lamp and one item.</li>
            <li>Put away clothes, laundry baskets, shoes and anything under the bed that shows.</li>
            <li>In kids&apos; rooms, put away names on the wall and personal photos.</li>
          </ul>
          <h3>Living and dining rooms</h3>
          <ul>
            <li>Straighten cushions and throws; remove blankets piled on sofas.</li>
            <li>Clear coffee tables and side tables. Put away games, remotes and magazines.</li>
            <li>Set the dining table simply, or leave it clear.</li>
            <li>Turn on the fireplace if it&apos;s gas and the seller is comfortable with it.</li>
          </ul>
          <h3>Exterior and yard</h3>
          <ul>
            <li>Mow, edge and blow off walkways, patios and the driveway a day or two before.</li>
            <li>Hide trash and recycling bins, hoses, tools, toys and the grill cover.</li>
            <li>Open the garage door only if the garage is clean; otherwise close it.</li>
            <li>Arrange outdoor furniture and remove covers and cushions that look worn.</li>
          </ul>
          <h3>Pool, patio and balcony</h3>
          <ul>
            <li>Clean the pool and skim it the morning of the shoot. Remove floats, toys and the cleaner.</li>
            <li>Run the waterfall or fountain if there is one.</li>
            <li>
              Clear balconies of towels, drying racks and storage. In beach and condo markets like the Gulf Coast of
              Alabama, where I shoot, the balcony view is often the photo that sells the unit, so it deserves the same
              care as the kitchen.
            </li>
          </ul>
          <p>
            The free <SiteLink href="/resources/real-estate-photography-shot-list">real estate photography shot list</SiteLink>{" "}
            follows the same room order, so your prep list and your shot list line up.
          </p>
          <p>
            Small bathrooms are tricky to shoot; here is <BlogLink slug="how-to-photograph-small-rooms">how to photograph small rooms</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "what-to-hide",
      title: "What should sellers hide before listing photos?",
      tocLabel: "What to hide",
      body: () => (
        <>
          <p>
            Some items aren&apos;t clutter, they&apos;re private or a security risk. Listing photos stay online long after
            the sale, so ask sellers to put these away even in a home that is otherwise tidy.
          </p>
          <ComparisonTable
            caption="What to hide before listing photos, and why"
            columns={["Item", "Why hide it"]}
            rows={[
              ["Family photos, names, kids' artwork", "Privacy; many MLSs also bar identifiable people"],
              ["Mail, bills, calendars, whiteboards", "Names, addresses and schedules readable in a full-size photo"],
              ["Medication, toiletries, personal care items", "Privacy, and they read as clutter"],
              ["Jewelry, cash, keys, electronics", "Security: shows what is in the house"],
              ["Alarm panels and keypads with codes", "Security"],
              ["Diplomas, awards, collections", "Personal and distracting"],
              ["Pet bowls, crates, litter boxes", "Buyers notice them; some are allergic"],
              ["Brokerage signs other than the yard sign", "Many MLSs bar advertising in photos"],
            ]}
            note="MLS rules vary. Check yours for people, pets, signs and text."
          />
          <Callout tone="tip" title="Ask before you move anything">
            <p>
              Ask the agent whether you may move small items on site. Many photographers will clear a counter or close a
              door, but not move furniture or handle valuables. Saying so in the prep email sets expectations.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "vacant-vs-occupied",
      title: "How is prep different for vacant and occupied homes?",
      tocLabel: "Vacant vs occupied",
      body: () => (
        <>
          <p>
            An occupied home needs decluttering. A vacant home needs lights, cleaning and access. Send the version that
            fits the listing.
          </p>
          <ComparisonTable
            caption="Prep for vacant and occupied homes compared"
            columns={["Task", "Occupied home", "Vacant home"]}
            rows={[
              ["Main job", "Declutter and hide personal items", "Clean, and make sure every light works"],
              ["Power and bulbs", "Replace dead bulbs", "Confirm power is on; many vacant homes have missing bulbs"],
              ["Access", "Seller home or lockbox", "Lockbox or agent meets you; gate and pool codes"],
              ["People and pets", "Plan for everyone and every pet to be out of the shots", "Usually none"],
              ["Staging", "Use the seller's furniture, edited down", "Physical or virtual staging, decided before the shoot"],
              ["Common miss", "Fridge door and bathroom counters", "Dead bulbs, dusty floors, dirty windows"],
            ]}
          />
          <p>
            For vacant homes, decide on <BlogLink slug="virtual-staging-for-real-estate-photographers">virtual staging</BlogLink> before the shoot, not after. If the agent wants it, shoot the
            empty rooms from the angles the stager needs. Stellar MLS, for example, says virtual staging can&apos;t cover
            up material flaws. Follow your MLS rules, and label virtually staged photos where they require it.
          </p>
        </>
      ),
    },
    {
      id: "twilight-and-drone",
      title: "How should a home be prepared for twilight and drone photos?",
      tocLabel: "Twilight and drone prep",
      body: () => (
        <>
          <h3>Twilight</h3>
          <p>
            <BlogLink slug="twilight-real-estate-photography">Twilight shots</BlogLink> are booked around sunset, so the home has to be ready before dusk and stay that way.
          </p>
          <ul>
            <li>Every interior light on, including closets visible through windows, with blinds open.</li>
            <li>Exterior, landscape and pool lights on and working. Test them the night before.</li>
            <li>Gas fireplace and fire pit on if available.</li>
            <li>Cars off the driveway and the garage closed.</li>
          </ul>
          <h3>Drone</h3>
          <p>
            Aerials show the roof, yard, neighbors and street, so exterior prep matters more. Ask the seller to clear
            the roof and gutters of visible debris, move cars and trash bins from the driveway, cover or tidy anything
            stored at the side of the house, and keep the pool clean.
          </p>
          <p>
            Ask that people stay indoors or away from the yard during the flight. The FAA limits{" "}
            <Ext href={FAA_OVER_PEOPLE}>drone operations over people</Ext> under Part 107, so the pilot may pause if
            someone walks under the flight path. Near airports the pilot may also need <BlogLink slug="laanc-explained">an airspace authorization</BlogLink> through{" "}
            <Ext href={FAA_LAANC}>LAANC</Ext> before flying, so mention it if the property is close to one. These are
            the pilot&apos;s responsibilities; the prep list only needs to tell sellers why the yard should be empty.
            For how aerials are priced on listings, see{" "}
            <BlogLink slug="real-estate-drone-photography-pricing">real estate drone photography pricing</BlogLink>.
          </p>
        </>
      ),
    },
    {
      id: "prep-email-template",
      title: "What should you send the agent before the shoot?",
      tocLabel: "Email and text template",
      body: () => (
        <>
          <p>
            Send the checklist when the shoot is confirmed, then a short text the day before. Write to the agent, who
            forwards it to the seller, and keep it short enough to read on a phone.
          </p>
          <Figure caption="A prep email to copy. Replace the bracketed fields and cut anything that doesn't apply to the listing.">
            <DocumentCard eyebrow="Email template" title="Getting [Property address] ready for photos on [Day]">
              <p>Hi [Agent first name],</p>
              <p>
                Your shoot at <strong>[Property address]</strong> is confirmed for [Day] at [Time]. Here&apos;s a short
                list to share with the seller so the home photographs well:
              </p>
              <ul>
                <li>Turn on every light and lamp, replace dead bulbs, and open all blinds</li>
                <li>Clear kitchen and bathroom counters, and take everything off the fridge</li>
                <li>Put away personal photos, mail, medication, valuables and pet items</li>
                <li>Make beds, close toilet lids, and hang matching towels</li>
                <li>Move cars off the driveway and hide trash bins and hoses</li>
                <li>Pets out or crated, and nobody in the shots during the visit</li>
                <li>[Twilight: exterior and pool lights on by [time]] [Drone: please keep the yard clear]</li>
              </ul>
              <p>
                I&apos;ll be there about [length]. I can close doors and clear small items, but I won&apos;t move
                furniture or valuables. If the home won&apos;t be ready, let me know by [time] and we&apos;ll reschedule.
              </p>
              <p>Thanks, [Your name]</p>
            </DocumentCard>
          </Figure>
          <p>And the text for the day before:</p>
          <Figure caption="A day-before text to copy.">
            <DocumentCard eyebrow="Text template" title="Day-before reminder">
              <p>
                Hi [Name], reminder: photos at [address] tomorrow at [time]. Lights on, blinds open, counters clear, cars
                off the driveway, pets out. Reply here if anything changes. [Your name]
              </p>
            </DocumentCard>
          </Figure>
          <ProductCallout title="Send the prep list with every confirmed shoot">
            <p>
              In ShootPortal, the shoot-confirmed email is one of the client emails you can edit, so you can paste this
              prep list into it once and every agent gets it when a shoot is confirmed. A shoot reminder goes to the
              client and the assigned photographer before the shoot, and messages to the agent can be tagged to the
              project. See how it works
              for <SiteLink href="/real-estate-photography-software">real estate photography software</SiteLink>.
            </p>
          </ProductCallout>
        </>
      ),
    },
    {
      id: "not-ready",
      title: "What if the home isn't ready when the photographer arrives?",
      tocLabel: "When the home isn't ready",
      body: () => (
        <>
          <p>
            It happens, and it&apos;s easier to handle with a policy you&apos;ve already shared. Decide in advance how much
            tidying you&apos;ll do on site, how long you&apos;ll wait, and whether you charge a fee for a return trip or a
            late cancellation. Put it in your booking terms and the prep email, then apply it the same way every time.
          </p>
          <p>
            On site, photograph the rooms that are ready first and come back to the rest. Tell the agent right away which
            rooms need another pass, by message, so the record is on the project. If you deliver through a portal, the{" "}
            <BlogLink slug="how-to-deliver-real-estate-photos">guide to delivering real estate photos</BlogLink> covers
            what to send once the shoot is done.
          </p>
          <p>
            A prepared home is also a selling point when you pitch agents. Offering a prep checklist with every booking
            is a small service that sets you apart; see{" "}
            <BlogLink slug="how-to-get-real-estate-photography-clients">how to get real estate photography clients</BlogLink>{" "}
            for more ways to win and keep agents.
          </p>
          <FreeResourceCallout
            resource="real-estate-photography-shot-list"
            note="The printable room-by-room shot list includes a short prep list to send the agent, in PDF and Word."
          />
          <KeyTakeaways
            items={[
              <>Lights on, blinds open, surfaces clear, personal items away, cars and pets out.</>,
              <>Go room by room: kitchen counters, bathroom vanities, beds, living areas, yard and pool.</>,
              <>Hide private and security-sensitive items, not just clutter.</>,
              <>Vacant homes need working bulbs and cleaning; occupied homes need decluttering.</>,
              <>Twilight needs exterior lights tested; drone shoots need a clear roof, driveway and yard.</>,
              <>Send the checklist when the shoot is confirmed and a short text the day before.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How far ahead should sellers prepare for listing photos?",
      answerText:
        "Send the checklist when the shoot is confirmed, ideally two or more days ahead. Yard work such as mowing is best done a day or two before, and the final pass (lights, counters, cars, pets) on the morning of the shoot.",
      answer: (
        <p>
          Send the checklist when the shoot is confirmed, ideally two or more days ahead. Yard work such as mowing is
          best done a day or two before, and the final pass (lights, counters, cars, pets) on the morning of the shoot.
        </p>
      ),
    },
    {
      question: "Should the seller be home during real estate photos?",
      answerText:
        "It's usually easier if they aren't. Many MLSs don't allow people in listing photos, and photographers work faster in an empty house. If the seller stays, ask them to move ahead of the photographer and stay out of every shot.",
      answer: (
        <p>
          It&apos;s usually easier if they aren&apos;t. Many MLSs don&apos;t allow people in listing photos, and
          photographers work faster in an empty house. If the seller stays, ask them to move ahead of the photographer and
          stay out of every shot.
        </p>
      ),
    },
    {
      question: "Should all the lights be on for real estate photos?",
      answerText:
        "Yes. Turn on every light and lamp, replace dead bulbs, and use bulbs of the same color temperature where possible so a room doesn't show two color casts. Turn ceiling fans and TVs off.",
      answer: (
        <p>
          Yes. Turn on every light and lamp, replace dead bulbs, and use bulbs of the same color temperature where
          possible so a room doesn&apos;t show two color casts. Turn ceiling fans and TVs off.
        </p>
      ),
    },
    {
      question: "Will the photographer move furniture or declutter?",
      answerText:
        "Most photographers will close doors, straighten pillows and clear a few small items, but won't move furniture or handle valuables. Ask the agent what your photographer's policy is, and have the home ready before they arrive.",
      answer: (
        <p>
          Most photographers will close doors, straighten pillows and clear a few small items, but won&apos;t move
          furniture or handle valuables. Ask the agent what your photographer&apos;s policy is, and have the home ready
          before they arrive.
        </p>
      ),
    },
    {
      question: "Can pets be in real estate listing photos?",
      answerText:
        "Usually not. Rules vary by MLS, and many photographers and agents keep pets and pet items out of listing photos. Plan for pets to be out of the house or crated during the shoot, and put away bowls, beds and litter boxes.",
      answer: (
        <p>
          Usually not. Rules vary by MLS, and many photographers and agents keep pets and pet items out of listing photos.
          Plan for pets to be out of the house or crated during the shoot, and put away bowls, beds and litter boxes.
        </p>
      ),
    },
  ],
  related: [
    "how-to-deliver-real-estate-photos",
    "how-to-get-real-estate-photography-clients",
    "real-estate-drone-photography-pricing",
  ],
  cta: {
    title: "Send the prep list with every shoot, automatically.",
    body: "Put your prep checklist in the shoot-confirmed email once, keep messages tagged to the project, and deliver MLS-ready photos from the same place. ShootPortal takes 0% of your payments.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
