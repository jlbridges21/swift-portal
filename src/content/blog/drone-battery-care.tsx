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

const MINI4_MANUAL =
  "https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/mini-4-pro/UM/DJI_Mini_4_Pro_User_Manual_en.pdf";
const AIR3S_MANUAL = "https://dl.djicdn.com/downloads/DJI_Air_3S/UM/20260423/DJI_Air_3S_um_en1.pdf";
const MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const AIR3S_SPECS = "https://www.dji.com/air-3s/specs";
const FAA_LITHIUM = "https://www.faa.gov/hazmat/packsafe/lithium-batteries";
const FAA_DRONES = "https://www.faa.gov/hazmat/packsafe/drones";
const FAA_CHART = "https://www.faa.gov/hazmat/packsafe/printable-chart";

export const article: BlogArticle = {
  slug: "drone-battery-care",
  title: "How long do drone batteries last? Battery care, storage and travel rules",
  seoTitle: "How Long Do Drone Batteries Last? Care, Storage, Travel",
  description:
    "DJI rates Mini 4 Pro and Air 3S batteries for 200 charge cycles and 34 to 45 minutes per flight. See how to store, charge and fly with them so they last.",
  excerpt:
    "How long drone batteries last, both per flight and over their life: DJI's flight-time and 200-cycle ratings, what the auto-discharge feature does, storage and charging temperatures, cold-weather flying, signs a pack is worn out, and the FAA rules for carrying drone batteries on a plane.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-05",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "how long do drone batteries last",
  secondaryKeywords: [
    "drone battery life",
    "drone battery lifespan",
    "dji battery storage",
    "drone battery charge cycles",
    "how to store drone batteries",
    "flying with drone batteries",
    "drone batteries on a plane",
    "dji battery self discharge",
  ],
  readingMinutes: 7,
  cover: {
    variant: "checklist",
    tint: "emerald",
    label: "Gear Guide",
    alt: "Illustration of a care checklist card on an emerald background",
  },
  quickAnswer: {
    heading: "How long do drone batteries last?",
    points: [
      <>
        <strong>Per flight:</strong> DJI rates the Mini 4 Pro at 34 minutes (45 with the Plus battery) and the Air 3S at
        45 minutes. Plan on less in wind and cold.
      </>,
      <>
        <strong>Over their life:</strong> DJI rates both batteries for 200 cycles and doesn&apos;t recommend use after that.
      </>,
      <>
        <strong>Store</strong> them partly charged, at 22 to 28 °C (71 to 82 °F) for long storage, and charge at least every
        three months.
      </>,
      <>
        <strong>Fly with spares in carry-on only,</strong> terminals protected. Up to 100 Wh needs no airline approval.
      </>,
      <>
        <strong>Retire any pack</strong> that swells, won&apos;t balance or loses noticeable flight time.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>How long do drone batteries last?</strong> Per flight, about 30 to 45 minutes on current DJI camera drones in
        ideal conditions; over their life, DJI rates its Mini 4 Pro and Air 3S batteries for 200 charge cycles. With good
        storage and charging habits, most pilots get close to that rating; with bad ones, packs swell or lose capacity well
        before it.
      </p>
      <p>
        Batteries are also the part of a drone kit you replace most often, so they&apos;re a real cost per job. This guide
        covers what the official ratings mean, how DJI&apos;s auto-discharge works, the storage, charging and cold-weather
        rules from the manuals, how to tell a pack is done, and the FAA rules for taking batteries on a plane. Choosing a
        drone in the first place? See the <BlogLink slug="best-drone-for-real-estate-photography">best drone for real estate
        photography</BlogLink>.
      </p>
    </>
  ),
  sections: [
    {
      id: "flight-time",
      title: "How long does a drone battery last per flight?",
      tocLabel: "Per-flight time",
      body: () => (
        <>
          <ComparisonTable
            caption="DJI flight-time ratings and battery energy (DJI spec pages, December 16, 2026)"
            columns={["Drone and battery", "Rated max flight time", "Battery energy"]}
            rows={[
              ["DJI Mini 4 Pro, standard battery", "34 minutes", "18.96 Wh"],
              ["DJI Mini 4 Pro, Battery Plus", "45 minutes", "28.4 Wh"],
              ["DJI Air 3S", "45 minutes (41 minutes hovering)", "62.5 Wh"],
            ]}
            note={
              <>
                Sources: <Ext href={MINI4_SPECS}>Mini 4 Pro specs</Ext>, <Ext href={AIR3S_SPECS}>Air 3S specs</Ext>. The
                Mini 4 Pro Battery Plus pushes takeoff weight over 249 g and isn&apos;t sold in Europe.
              </>
            }
          />
          <p>
            Those figures are measured in ideal, windless conditions. Real jobs use less of each pack: you land with a reserve,
            <BlogLink slug="drone-wind-limits">fight wind</BlogLink>, climb, and hover while framing, so plan each flight around noticeably less than the rated
            time. A <BlogLink slug="real-estate-drone-photography-tips">typical real estate shoot</BlogLink> with stills, a few video passes and maybe a{" "}
            <BlogLink slug="drone-hyperlapse">drone hyperlapse</BlogLink> often runs through two or three batteries.
          </p>
        </>
      ),
    },
    {
      id: "lifespan",
      title: "How many charge cycles does a drone battery last?",
      tocLabel: "Lifespan in cycles",
      body: () => (
        <>
          <p>
            DJI&apos;s manuals for the <Ext href={MINI4_MANUAL}>Mini 4 Pro</Ext> and <Ext href={AIR3S_MANUAL}>Air 3S</Ext>{" "}
            both say the battery is rated for 200 cycles and that continued use after that isn&apos;t recommended. One cycle
            is roughly one full discharge and recharge, so two half-empty flights add up to about one cycle.
          </p>
          <p>
            What 200 cycles means in calendar time depends on how much you fly. A worked example: a pilot shooting 20 jobs a
            month and using three batteries per job puts about 60 cycles a month on the set. Rotated evenly across three
            packs, that&apos;s about 20 cycles each, so the set reaches 200 cycles in roughly ten months. Six packs in rotation
            last about twice as long in calendar time.
          </p>
          <p>
            That makes batteries a cost per flight, not a one-time purchase. Build it into your rates alongside <BlogLink slug="drone-insurance-for-business">insurance</BlogLink> and
            repairs; the <BlogLink slug="drone-photography-pricing-guide">drone photography pricing guide</BlogLink> shows
            how.
          </p>
        </>
      ),
    },
    {
      id: "storage",
      title: "How should you store drone batteries?",
      tocLabel: "Storage",
      body: () => (
        <>
          <p>
            Lithium batteries age fastest when they sit full and warm. DJI&apos;s intelligent batteries protect themselves
            partly: the <Ext href={MINI4_MANUAL}>Mini 4 Pro manual</Ext> says a battery idle for three days discharges itself
            to 96%, and to 60% after nine days, to prevent swelling. It&apos;s normal for the battery to feel warm while it
            does this.
          </p>
          <ComparisonTable
            caption="DJI battery storage and charging rules (Mini 4 Pro and Air 3S user manuals)"
            columns={["Rule", "DJI guidance"]}
            rows={[
              ["Long storage (over 3 months)", "22 to 28 °C (71 to 82 °F)"],
              ["Never store outside", "-10 to 45 °C (14 to 113 °F)"],
              ["Charging temperature", "5 to 40 °C (41 to 104 °F); charging stops if cells pass 55 °C"],
              ["Charge at least", "Once every three months (Air 3S manual)"],
              ["Unused 3+ months", "No longer covered by warranty (Air 3S manual)"],
              ["Below 10% while idle", "Battery hibernates; charge it to wake it"],
              ["For transport", "Discharge to 30% or lower (Air 3S manual)"],
            ]}
            note={
              <>
                Sources: <Ext href={MINI4_MANUAL}>Mini 4 Pro manual</Ext>, <Ext href={AIR3S_MANUAL}>Air 3S manual</Ext>.
                Check your own model&apos;s manual; values differ between batteries.
              </>
            }
          />
          <p>
            In practice: don&apos;t charge everything the night before unless you&apos;re flying tomorrow, keep the bag out of
            a hot car, and store a fireproof battery bag or box somewhere cool and dry. If you won&apos;t fly for a few weeks,
            leave packs around half to two-thirds charged rather than full or empty.
          </p>
        </>
      ),
    },
    {
      id: "daily-habits",
      title: "What charging and flying habits make batteries last longer?",
      tocLabel: "Daily habits",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Let packs cool before charging",
                body: <>A battery straight out of the drone is warm. DJI batteries only charge between 5 and 40 °C, so a hot pack waits anyway.</>,
              },
              {
                title: "Warm them before flying in the cold",
                body: (
                  <>
                    The Air 3S manual says capacity drops sharply from -10 to 5 °C (14 to 41 °F) and recommends warming
                    batteries to at least 10 °C (50 °F), ideally above 20 °C (68 °F), before takeoff. More in{" "}
                    <BlogLink slug="drone-rain-cold-weather">flying drones in rain and cold</BlogLink>.
                  </>
                ),
              },
              {
                title: "Land with a reserve",
                body: <>Running packs to near zero adds stress and leaves no margin. Land well before the low-battery warning, and earlier in wind.</>,
              },
              {
                title: "Rotate the set evenly",
                body: <>Number your packs and use them in order so one doesn&apos;t age faster than the rest.</>,
              },
              {
                title: "Follow maintenance prompts",
                body: (
                  <>
                    When DJI Fly asks for battery maintenance, the Mini 4 Pro manual says to fully charge the pack and let it
                    rest for 48 hours. If it still fails after two rounds, contact DJI.
                  </>
                ),
              },
            ]}
          />
          <Callout tone="warning" title="Set return-to-home with the battery in mind">
            <p>
              Low-battery return-to-home flies the drone home on its own. Set the RTH altitude above the tallest trees and
              buildings around you. I once lost a drone when return-to-home climbed into a tree canopy after an antenna fault,
              and the lesson stuck: check RTH height at every new site. The glossary entry on{" "}
              <SiteLink href="/glossary#return-to-home">return-to-home</SiteLink> covers how it works, and{" "}
              <BlogLink slug="drone-crash-flyaway-what-to-do">what to do after a crash or flyaway</BlogLink> covers the
              aftermath.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "worn-out",
      title: "How do you know when a drone battery is worn out?",
      tocLabel: "Signs of a worn battery",
      body: () => (
        <>
          <ul>
            <li>
              <strong>Swelling or a damaged case.</strong> Stop using it right away. A puffed pack won&apos;t seat properly
              and can fail in the air.
            </li>
            <li>
              <strong>Cell imbalance warnings.</strong> DJI batteries check the voltage between cells and prompt for
              maintenance when they drift. Repeated prompts mean the pack is near the end.
            </li>
            <li>
              <strong>Noticeably shorter flights</strong> on the same kind of job, or the percentage dropping fast after
              takeoff.
            </li>
            <li>
              <strong>A high cycle count.</strong> Past DJI&apos;s 200-cycle rating, move the pack to practice flights or
              retire it.
            </li>
          </ul>
          <p>
            To dispose of a pack, the <Ext href={AIR3S_MANUAL}>Air 3S manual</Ext> says to fully discharge it and use a
            battery recycling container; check your local rules. Never put a lithium battery in household trash.
          </p>
        </>
      ),
    },
    {
      id: "travel",
      title: "Can you bring drone batteries on a plane?",
      tocLabel: "Travel rules",
      body: () => (
        <>
          <p>
            Yes, in your carry-on. The FAA&apos;s <Ext href={FAA_LITHIUM}>PackSafe lithium battery page</Ext> sets the rules
            for U.S. flights:
          </p>
          <ComparisonTable
            caption="FAA rules for spare lithium-ion batteries (FAA PackSafe, checked December 16, 2026)"
            columns={["Battery size", "Carry-on", "Checked bag"]}
            rows={[
              ["Up to 100 Wh (all DJI Mini and Air batteries above)", "Allowed, no quantity limit for personal use", "Not allowed as spares"],
              ["101 to 160 Wh", "Up to two spares, with airline approval", "Not allowed as spares"],
              ["Over 160 Wh", "Forbidden", "Forbidden"],
            ]}
            note={
              <>
                Sources: <Ext href={FAA_LITHIUM}>FAA lithium batteries</Ext>, <Ext href={FAA_CHART}>FAA PackSafe chart</Ext>.
                Airlines may set stricter limits.
              </>
            }
          />
          <p>
            Protect the terminals from short circuits: keep each spare in its case, a battery bag or tape over the contacts.
            If your carry-on gets checked at the gate, the FAA says spare lithium batteries must come out and stay with you in
            the cabin. Damaged or recalled batteries can&apos;t fly at all. The FAA&apos;s{" "}
            <Ext href={FAA_DRONES}>drone PackSafe page</Ext> adds that a drone and its batteries can count as dangerous goods,
            so check the airline before you travel. Rules change and airlines differ; this isn&apos;t legal advice.
          </p>
        </>
      ),
    },
    {
      id: "business",
      title: "How do you account for batteries in a drone business?",
      tocLabel: "Batteries as a business cost",
      body: () => (
        <>
          <p>
            Treat batteries like film: a consumable with a known life. Track cycles per pack, budget replacements every
            season you fly heavily, and price them into each job. The{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>{" "}
            includes overhead so gear wear doesn&apos;t come out of your margin.
          </p>
          <ProductCallout title="Price every flight, battery wear included" href="/how-it-works">
            <p>
              ShootPortal turns your service prices into an instant estimate when an agent requests a shoot from your
              website, adds travel by real driving distance, and collects the deposit when the estimate is approved.
            </p>
          </ProductCallout>
          <p>
            The rest of the business side is on the{" "}
            <SiteLink href="/drone-business-management-software">drone business management software</SiteLink> page.
          </p>
          <KeyTakeaways
            items={[
              <>Per flight: 34 to 45 minutes rated on the Mini 4 Pro and Air 3S; plan on less.</>,
              <>Over their life: DJI rates these batteries for 200 cycles.</>,
              <>Store partly charged and cool; charge at least every three months.</>,
              <>Spares fly in carry-on only, terminals protected; up to 100 Wh needs no approval.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "How many years do drone batteries last?",
      answerText:
        "It depends on use more than age. DJI rates its Mini 4 Pro and Air 3S batteries for 200 cycles. A busy pilot can reach that in under a year; an occasional flyer may take several years, as long as the packs are stored and charged correctly.",
      answer: (
        <p>
          It depends on use more than age. DJI rates its Mini 4 Pro and Air 3S batteries for 200 cycles (
          <Ext href={MINI4_MANUAL}>manual</Ext>). A busy pilot can reach that in under a year; an occasional flyer may take
          several years, as long as the packs are stored and charged correctly.
        </p>
      ),
    },
    {
      question: "Should I store drone batteries fully charged?",
      answerText:
        "No. Full, warm storage ages lithium batteries fastest. DJI batteries discharge themselves to 96% after three idle days and 60% after nine on the Mini 4 Pro. For longer storage, keep them partly charged at 22 to 28 °C.",
      answer: (
        <p>
          No. Full, warm storage ages lithium batteries fastest. DJI batteries discharge themselves to 96% after three idle
          days and 60% after nine on the <Ext href={MINI4_MANUAL}>Mini 4 Pro</Ext>. For longer storage, keep them partly
          charged at 22 to 28 °C.
        </p>
      ),
    },
    {
      question: "Can I put drone batteries in checked luggage?",
      answerText:
        "Not as spares. The FAA requires spare lithium-ion batteries to travel in carry-on baggage with the terminals protected. If a carry-on is checked at the gate, spare batteries must be removed and kept in the cabin.",
      answer: (
        <p>
          Not as spares. The <Ext href={FAA_LITHIUM}>FAA</Ext> requires spare lithium-ion batteries to travel in carry-on
          baggage with the terminals protected. If a carry-on is checked at the gate, spare batteries must be removed and
          kept in the cabin.
        </p>
      ),
    },
    {
      question: "Why does my drone battery drain on its own?",
      answerText:
        "That's DJI's auto-discharge feature protecting the cells. On the Mini 4 Pro, a full battery left idle drops to 96% after three days and 60% after nine days, and it may feel warm while it does.",
      answer: (
        <p>
          That&apos;s DJI&apos;s auto-discharge feature protecting the cells. On the Mini 4 Pro, a full battery left idle
          drops to 96% after three days and 60% after nine days, and it may feel warm while it does (
          <Ext href={MINI4_MANUAL}>manual</Ext>).
        </p>
      ),
    },
    {
      question: "Is it safe to fly a swollen drone battery?",
      answerText:
        "No. Stop using a swollen or damaged battery right away, discharge it and recycle it according to the manual and local rules. The FAA also bars damaged batteries from passenger flights.",
      answer: (
        <p>
          No. Stop using a swollen or damaged battery right away, discharge it and recycle it according to the manual and
          local rules. The <Ext href={FAA_LITHIUM}>FAA</Ext> also bars damaged batteries from passenger flights.
        </p>
      ),
    },
  ],
  related: ["best-drone-for-real-estate-photography", "drone-rain-cold-weather", "dji-care-refresh-worth-it"],
  cta: {
    title: "Keep the gear flying and the jobs priced right.",
    body: "Agents request the shoot from your website and see an instant estimate with travel by driving distance, the deposit is collected on approval, and the aerials go out in a branded gallery.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
