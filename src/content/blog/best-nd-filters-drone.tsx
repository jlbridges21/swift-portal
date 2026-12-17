import type { BlogArticle } from "@/lib/blog/types";
import {
  BlogLink,
  Callout,
  ComparisonTable,
  Ext,
  KeyTakeaways,
  PickGrid,
  SiteLink,
  Steps,
} from "@/components/blog/article-parts";
import { ProductCallout } from "@/components/blog/conversion-parts";

// DJI spec pages (aperture) and DJI store listings (filter sets), checked 2026-12-16.
const DJI_MINI4_SPECS = "https://www.dji.com/mini-4-pro/specs";
const DJI_AIR3S_SPECS = "https://www.dji.com/air-3s/specs";
const DJI_MAVIC3PRO_SPECS = "https://www.dji.com/mavic-3-pro/specs";
const DJI_MINI4_ND = "https://store.dji.com/product/dji-mini-4-pro-nd-filters-set-16-256";
const DJI_AIR3S_ND = "https://store.dji.com/product/dji-air-3s-nd-filters-set";
const DJI_MAVIC3PRO_ND = "https://store.dji.com/product/dji-mavic-3-pro-nd-filters-set";
// Third-party makers (official product pages).
const POLARPRO_AIR3S = "https://www.polarpro.com/products/dji-air-3s-filters";
const FREEWELL_AIR3S = "https://freewellgear.com/products/dji-air-3s-filters-split-nd-4pack";
// Shutter angle reference.
const RED_SHUTTER = "https://www.reddigitalcinema.com/red-101/shutter-angle-tutorial";

export const article: BlogArticle = {
  slug: "best-nd-filters-drone",
  title: "Best ND filters for drone video: which strengths to buy and when to use them",
  seoTitle: "Best ND filters for drone video: strengths and brands",
  description:
    "The best ND filters for drone video are a set made for your camera, ND8 to ND64 or stronger for fixed-aperture drones. Use the strength chart and setup steps.",
  excerpt:
    "Which ND filters to buy for a drone and how to use them: why fixed-aperture drones need them for smooth motion, a strength chart from ND8 to ND256 with conditions, DJI's own sets for the Mini 4 Pro, Air 3S and Mavic 3 Pro compared with PolarPro and Freewell options, variable ND versus fixed, and a five-step setup on location.",
  category: "drone-flying",
  authorId: "jackson-bridges",
  publishedAt: "2027-01-03",
  factsVerifiedAt: "2026-12-16",
  primaryKeyword: "best nd filters for drone",
  secondaryKeywords: [
    "nd filters for drone video",
    "what nd filter for drone",
    "nd filter chart drone",
    "dji nd filters",
    "air 3s nd filters",
    "mini 4 pro nd filters",
    "variable nd filter drone",
    "180 degree shutter rule drone",
  ],
  readingMinutes: 8,
  cover: {
    variant: "layers",
    tint: "indigo",
    label: "Gear Guide",
    alt: "Illustration of stacked layers on an indigo background",
  },
  quickAnswer: {
    heading: "What are the best ND filters for a drone?",
    points: [
      <>
        <strong>Buy the set made for your drone&apos;s camera.</strong> Filters are model-specific; a set for one
        drone usually won&apos;t fit another, even in the same family.
      </>,
      <>
        <strong>Strengths:</strong> ND8 and ND16 for cloudy days and golden hour, ND32 and ND64 for normal sun, ND128 and
        ND256 for bright sand, water and snow.
      </>,
      <>
        <strong>Why:</strong> drones like the Mini 4 Pro (f/1.7) and Air 3S (f/1.8) have a fixed aperture, so ND is the
        only way to keep the shutter near 1/50 or 1/60 s in daylight.
      </>,
      <>
        <strong>DJI&apos;s own sets</strong> are light and made for the gimbal; PolarPro and Freewell add polarized,
        mist and variable options.
      </>,
    ],
  },
  intro: () => (
    <>
      <p>
        <strong>
          The best ND filters for drone video are a set made for your exact drone that spans about ND8 to ND64, plus ND128
          or ND256 if you fly over bright water, sand or snow.
        </strong>{" "}
        Most compact drones have a fixed aperture (f/1.7 on the Mini 4 Pro and f/1.8 on the Air 3S wide camera, per
        DJI&apos;s spec pages), so a neutral density filter is the only way to slow the shutter enough for natural motion
        blur in daylight.
      </p>
      <p>
        This guide covers which strengths to buy, how DJI&apos;s own sets compare with PolarPro and Freewell, whether a
        variable ND is worth it, and a five-step routine for picking the right filter on location. Pair it with the{" "}
        <BlogLink slug="dji-video-settings">DJI camera settings for video</BlogLink> guide, since the filter only works
        if the settings behind it are right.
      </p>
    </>
  ),
  sections: [
    {
      id: "why-nd",
      title: "Why do drones need ND filters for video?",
      tocLabel: "Why ND filters",
      body: () => (
        <>
          <p>
            Video looks natural when each frame carries a little motion blur. The common starting point is the
            180-degree shutter: a shutter speed of about one over twice the frame rate. RED describes a shutter angle near
            180 degrees as equal to about 1/48 s at 24 fps (<Ext href={RED_SHUTTER}>RED, Shutter Angles</Ext>), so in
            practice you use 1/50 s at 24 or 25 fps and 1/60 s at 30 fps.
          </p>
          <p>
            On a sunny day, a drone camera at f/1.7 and its lowest ISO needs a far faster shutter than that to avoid
            overexposure. Without a filter, the camera picks something like 1/2000 s, and the footage gets a choppy,
            stuttery look, most visible in trees, water and fast pans. On a camera with a fixed aperture you can&apos;t
            close the lens to compensate. An ND filter cuts light evenly so you can keep the slow shutter.
          </p>
          <p>
            Variable-aperture cameras, such as the Mavic 3 Pro&apos;s Hasselblad camera at f/2.8 to f/11 (
            <Ext href={DJI_MAVIC3PRO_SPECS}>DJI specs</Ext>), can stop down part of the way. They still need ND on bright
            days, because small apertures lose sharpness and even f/11 doesn&apos;t cut enough light for 1/50 s in full
            sun.
          </p>
        </>
      ),
    },
    {
      id: "strength-chart",
      title: "Which ND strength should you use? A chart",
      tocLabel: "Strength chart",
      body: () => (
        <>
          <p>
            Each ND number is a light-reduction factor, and every doubling is one stop: ND8 is 3 stops, ND16 is 4, ND32
            is 5, ND64 is 6, ND128 is 7 and ND256 is 8. Use the chart as a starting point, then trust the exposure on
            screen.
          </p>
          <ComparisonTable
            caption="ND filter strengths and typical conditions for drone video"
            columns={["Filter", "Stops", "Typical conditions"]}
            rows={[
              ["ND8", "3", "Overcast days, golden hour, shade"],
              ["ND16", "4", "Bright overcast, partial cloud, late afternoon"],
              ["ND32", "5", "Normal sunny day over land"],
              ["ND64", "6", "Midday sun, light rooftops and concrete"],
              ["ND128", "7", "Very bright sun, beaches and water at midday"],
              ["ND256", "8", "White sand, snow, bright water at midday on fast lenses"],
            ]}
            note={
              <>
                Stops follow from the ND factor (each doubling is one stop). Conditions are typical, not rules: a fast
                f/1.7 lens needs a stronger filter than an f/2.8 lens in the same light.
              </>
            }
          />
          <p>
            That&apos;s why DJI pairs stronger sets with faster lenses: the f/1.7 Mini 4 Pro set runs ND16, ND64 and
            ND256, while the f/2.8 Mavic 3 Pro set runs ND8 to ND64.
          </p>
        </>
      ),
    },
    {
      id: "comparison",
      title: "Which ND filter sets are best for DJI drones?",
      tocLabel: "Sets compared",
      body: () => (
        <>
          <p>
            Here are DJI&apos;s own sets for three models pilots still fly for paid work, with details from DJI&apos;s
            store listings. DJI listed all three as out of stock in its US store when we checked, so you may need a
            retailer.
          </p>
          <ComparisonTable
            caption="DJI ND filter sets (DJI store listings, checked December 16, 2026)"
            columns={["Set", "Filters", "Weight per filter", "DJI list price", "Fits"]}
            rows={[
              [
                <Ext key="m4" href={DJI_MINI4_ND}>Mini 4 Pro ND Filter Set</Ext>,
                "ND16, ND64, ND256",
                "0.75 g",
                "$55",
                "Mini 4 Pro (f/1.7)",
              ],
              [
                <Ext key="a3s" href={DJI_AIR3S_ND}>Air 3S ND Filter Set</Ext>,
                "ND8, ND32, ND128",
                "2.84 g",
                "$99",
                "Air 3S, both cameras (f/1.8 wide, f/2.8 tele)",
              ],
              [
                <Ext key="m3p" href={DJI_MAVIC3PRO_ND}>Mavic 3 Pro ND Filter Set</Ext>,
                "ND8, ND16, ND32, ND64",
                "5.1 g",
                "$179",
                "Mavic 3 Pro and 3 Pro Cine",
              ],
            ]}
            note={
              <>
                Apertures from DJI spec pages: <Ext href={DJI_MINI4_SPECS}>Mini 4 Pro</Ext>,{" "}
                <Ext href={DJI_AIR3S_SPECS}>Air 3S</Ext>, <Ext href={DJI_MAVIC3PRO_SPECS}>Mavic 3 Pro</Ext>. Prices are
                DJI&apos;s list prices and change; check the listing.
              </>
            }
          />
          <p>
            <strong>DJI&apos;s own sets</strong> are the safe default. They&apos;re made for the gimbal&apos;s weight
            budget, which matters most on the Mini 4 Pro, where the whole aircraft is under 249 g (
            <Ext href={DJI_MINI4_SPECS}>DJI</Ext>). The gaps: no polarizer and few steps, so you&apos;ll sometimes be a
            stop off.
          </p>
          <p>
            <strong>PolarPro</strong> sells several <Ext href={POLARPRO_AIR3S}>Air 3S filter collections</Ext>, including
            ND/PL (ND with a polarizer), variable ND and mist versions. A polarizer cuts glare on water and glass and
            deepens blue skies, which helps over pools and coastlines, but its effect changes as the drone turns, which
            can show in orbits.
          </p>
          <p>
            <strong>Freewell</strong> sells filter kits for most current DJI models, including{" "}
            <Ext href={FREEWELL_AIR3S}>Air 3S sets</Ext> and larger kits with more strengths. More steps means fewer
            compromises on exposure, at the cost of more swapping in the field.
          </p>
          <p>
            Third-party prices and kit contents change often, so check the maker&apos;s current page before you buy, and
            confirm the listing names your exact model.
          </p>
        </>
      ),
    },
    {
      id: "variable-vs-fixed",
      title: "Should you buy a variable ND or fixed filters?",
      tocLabel: "Variable vs fixed",
      body: () => (
        <>
          <p>
            A variable ND (VND) is two polarizing layers you rotate to dial in a range of strengths, such as 3 to 7
            stops. On a drone, that sounds ideal: one filter for the whole day. The catches are practical:
          </p>
          <ul>
            <li>You have to land to adjust it, so it saves swaps between flights, not during one.</li>
            <li>At the strong end, variable filters can show uneven darkening across wide frames.</li>
            <li>They usually weigh more than a single fixed filter, which the gimbal has to carry.</li>
          </ul>
          <p>
            Fixed filters give the cleanest image and the lightest load. A VND suits pilots who fly many short flights in
            changing light, such as a real estate shoot that runs from midday into late afternoon. For a single
            sunset or a <BlogLink slug="drone-mapping-software">mapping flight</BlogLink>, fixed filters win.
          </p>
        </>
      ),
    },
    {
      id: "how-to-choose",
      title: "How do you pick the right ND filter on location?",
      tocLabel: "On-location steps",
      body: () => (
        <>
          <Steps
            items={[
              {
                title: "Set the frame rate first",
                body: <>Choose 24, 25 or 30 fps for normal-speed footage. Slow motion changes the target shutter.</>,
              },
              {
                title: "Set the target shutter",
                body: <>About double the frame rate: 1/50 s for 24 or 25 fps, 1/60 s for 30 fps.</>,
              },
              {
                title: "Set ISO to the lowest value",
                body: <>Use the base ISO for your color mode. <BlogLink slug="color-grade-dji-d-log">Log profiles</BlogLink> often have a higher base ISO.</>,
              },
              {
                title: "Hover and check exposure",
                body: (
                  <>
                    Take off without a filter, frame the brightest part of the scene, and read the shutter speed the camera
                    wants. Count the stops from there to your target: 1/1600 s to 1/50 s is 5 stops, so ND32.
                  </>
                ),
              },
              {
                title: "Land, fit, confirm",
                body: (
                  <>
                    Fit the filter, power on, let the gimbal finish its self-check, and confirm the histogram. If you&apos;re
                    a stop off, adjust ISO or accept a slightly faster shutter rather than overexposing.
                  </>
                ),
              },
            ]}
          />
          <Callout tone="tip" title="Take the ND off for stills">
            <p>
              For listing photos and exposure brackets, most pilots remove the ND. Faster shutter speeds keep hovering
              shots sharp, and bracketed HDR needs the darkest frame to stay short. <BlogLink slug="twilight-real-estate-photography">Twilight</BlogLink> and blue-hour flights need no
              ND at all.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "who-should-buy",
      title: "Which ND filters should you buy for your work?",
      tocLabel: "Picks by job",
      body: () => (
        <>
          <PickGrid
            items={[
              {
                who: "Real estate video",
                pick: "Your drone's DJI set",
                why: <>Light, made for the gimbal, and covers the range of a normal shoot day.</>,
              },
              {
                who: "Coastal and waterfront work",
                pick: "ND/PL set plus a strong ND",
                why: <>A polarizer cuts glare on water and glass; bright sand needs ND128 or ND256 on fast lenses.</>,
              },
              {
                who: "Many short flights in changing light",
                pick: "A variable ND",
                why: <>One filter for the day, adjusted between flights.</>,
              },
              {
                who: "Cinematic brand or event films",
                pick: "A larger fixed kit",
                why: <>More steps keep the shutter exact; a mist filter softens highlights if your clients like that look.</>,
              },
            ]}
          />
          <p>
            Good footage is half the job. The other half is getting it to the client and getting paid for it. If you&apos;re
            pricing drone video, the guide to{" "}
            <BlogLink slug="drone-videography-pricing">drone videography pricing</BlogLink> breaks down rates, and{" "}
            <BlogLink slug="cinematic-drone-shots">cinematic drone shots</BlogLink> covers the moves that make the slow
            shutter worth it.
          </p>
          <ProductCallout title="Send the drone cut for timestamped review">
            <p>
              In ShootPortal, upload the edit (up to 5 GB per file) and the client leaves comments at the exact second
              they want changed, then marks it done with feedback. The final files can stay locked until the invoice is
              paid.
            </p>
          </ProductCallout>
          <p>
            See how the review step works on the{" "}
            <SiteLink href="/video-review-approval-software">video review and approval software</SiteLink> page, and check
            your rates with the{" "}
            <SiteLink href="/tools/drone-photography-pricing-calculator">drone photography pricing calculator</SiteLink>.
          </p>
          <KeyTakeaways
            items={[
              <>Buy filters made for your exact model; they aren&apos;t interchangeable between drones.</>,
              <>Fixed-aperture drones need ND to hold a 1/50 or 1/60 s shutter in daylight.</>,
              <>ND8 to ND64 covers most days; add ND128 or ND256 for bright water, sand and snow.</>,
              <>Remove the filter for stills, brackets and twilight.</>,
            ]}
          />
        </>
      ),
    },
  ],
  faqs: [
    {
      question: "What ND filter should I use for drone video on a sunny day?",
      answerText:
        "Usually ND32 or ND64 for a normal sunny day at 24 to 30 fps, and ND128 or ND256 over bright water, sand or snow with a fast f/1.7 or f/1.8 lens. Confirm by hovering without a filter and counting the stops from the camera's chosen shutter to your target of 1/50 or 1/60 s.",
      answer: (
        <p>
          Usually ND32 or ND64 for a normal sunny day at 24 to 30 fps, and ND128 or ND256 over bright water, sand or snow
          with a fast f/1.7 or f/1.8 lens. Confirm by hovering without a filter and counting the stops from the
          camera&apos;s chosen shutter to your target of 1/50 or 1/60 s.
        </p>
      ),
    },
    {
      question: "Do ND filters affect the drone's gimbal?",
      answerText:
        "They add weight to the gimbal, which is why DJI lists per-filter weights (0.75 g for the Mini 4 Pro set, 2.84 g for Air 3S, 5.1 g for Mavic 3 Pro). Use filters made for your model and fit them before powering on so the gimbal self-check runs with the filter attached.",
      answer: (
        <p>
          They add weight to the gimbal, which is why DJI lists per-filter weights (0.75 g for the{" "}
          <Ext href={DJI_MINI4_ND}>Mini 4 Pro set</Ext>, 2.84 g for <Ext href={DJI_AIR3S_ND}>Air 3S</Ext>, 5.1 g for{" "}
          <Ext href={DJI_MAVIC3PRO_ND}>Mavic 3 Pro</Ext>). Use filters made for your model and fit them before powering on
          so the gimbal self-check runs with the filter attached.
        </p>
      ),
    },
    {
      question: "Do I need ND filters for drone photos?",
      answerText:
        "Generally no. For stills you want fast shutter speeds so hovering shots stay sharp, and bracketed HDR works best without a filter. ND is mainly for video, or for deliberate long exposures such as smoothing water.",
      answer: (
        <p>
          Generally no. For stills you want fast shutter speeds so hovering shots stay sharp, and <BlogLink slug="hdr-real-estate-photography">bracketed HDR</BlogLink> works best
          without a filter. ND is mainly for video, or for deliberate long exposures such as smoothing water.
        </p>
      ),
    },
    {
      question: "Are DJI ND filters better than PolarPro or Freewell?",
      answerText:
        "Not better, different. DJI's sets are light and made for the gimbal but offer three or four strengths and no polarizer. PolarPro and Freewell add polarized, mist and variable options and more strengths. Check that any third-party set names your exact drone model.",
      answer: (
        <p>
          Not better, different. DJI&apos;s sets are light and made for the gimbal but offer three or four strengths and
          no polarizer. <Ext href={POLARPRO_AIR3S}>PolarPro</Ext> and <Ext href={FREEWELL_AIR3S}>Freewell</Ext> add
          polarized, mist and variable options and more strengths. Check that any third-party set names your exact drone
          model.
        </p>
      ),
    },
    {
      question: "What shutter speed should I use with an ND filter?",
      answerText:
        "About double your frame rate: 1/50 s for 24 or 25 fps and 1/60 s for 30 fps. That follows the 180-degree shutter convention, which RED describes as roughly 1/48 s at 24 fps.",
      answer: (
        <p>
          About double your frame rate: 1/50 s for 24 or 25 fps and 1/60 s for 30 fps. That follows the 180-degree
          shutter convention, which RED describes as roughly 1/48 s at 24 fps (<Ext href={RED_SHUTTER}>RED</Ext>).
        </p>
      ),
    },
  ],
  related: ["dji-video-settings", "color-grade-dji-d-log", "cinematic-drone-shots"],
  cta: {
    title: "Shot it well? Deliver it the same way.",
    body: "Clients review your drone cut with timestamped comments, approve the deliverables, and download the finals once the invoice is paid, all from one branded portal.",
    secondaryHref: "/how-it-works",
    secondaryLabel: "See how it works",
  },
};
