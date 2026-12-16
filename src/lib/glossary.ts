/**
 * Glossary of real estate photography, drone and business terms (/glossary). One hub page with an
 * anchor per term (no per-term pages until a term has 300+ useful words of its own).
 *
 * Rules: definitions are plain and checkable. Regulatory terms (Part 107, LAANC, Remote ID, waivers)
 * follow FAA wording and link to the FAA. ShootPortal is mentioned only where product-facts.ts backs it.
 * `link` points at the deepest existing page on the topic; repoint it when a dedicated post ships.
 */

export type GlossaryGroup = "shooting" | "editing" | "listing-media" | "drone" | "business";

export const GLOSSARY_GROUPS: readonly { key: GlossaryGroup; label: string }[] = [
  { key: "shooting", label: "Shooting" },
  { key: "editing", label: "Editing" },
  { key: "listing-media", label: "Listing media" },
  { key: "drone", label: "Drones and the FAA" },
  { key: "business", label: "Business and billing" },
];

export type GlossaryTerm = {
  /** Anchor id on /glossary. */
  slug: string;
  term: string;
  group: GlossaryGroup;
  /** 2 to 4 sentences. */
  definition: string;
  link?: { href: string; label: string };
  /** Official source for regulatory terms. */
  source?: { href: string; label: string };
};

const FAA_107 = { href: "https://www.faa.gov/uas/commercial_operators", label: "FAA: Part 107 for commercial operators" };

export const GLOSSARY: readonly GlossaryTerm[] = [
  // Shooting
  {
    slug: "bracketing",
    term: "Bracketing",
    group: "shooting",
    definition:
      "Taking several photos of the same frame at different exposures, usually from darker to brighter, without moving the camera. Real estate photographers bracket interiors so both the bright windows and the dark corners have a usable exposure, then blend the frames in editing.",
    link: { href: "/real-estate-photo-editor", label: "Merge brackets in the photo editor" },
  },
  {
    slug: "hdr",
    term: "HDR (high dynamic range)",
    group: "shooting",
    definition:
      "A technique that blends bracketed exposures into one image that shows more detail in highlights and shadows than a single shot can. It is the most common way to photograph interiors with bright windows. Overdone HDR looks flat and gray, so most listing editors aim for a natural result.",
    link: { href: "/real-estate-photo-editor", label: "Real estate photo editing software" },
  },
  {
    slug: "flambient",
    term: "Flambient",
    group: "shooting",
    definition:
      "A blend of a flash exposure and an ambient (natural light) exposure of the same frame. The flash frame gives clean, accurate color and the ambient frame keeps the room's natural light and mood. It takes more editing time than HDR but usually produces truer whites and less color cast.",
  },
  {
    slug: "ambient-light",
    term: "Ambient light",
    group: "shooting",
    definition:
      "The light already in a room or scene, from windows and fixtures, without any flash. Ambient exposures look natural but often mix color temperatures, such as cool daylight and warm bulbs.",
  },
  {
    slug: "white-balance",
    term: "White balance",
    group: "shooting",
    definition:
      "The camera or editing setting that makes white surfaces look white under a given light source. Shooting in RAW lets you set white balance precisely in editing, which matters in rooms lit by both daylight and warm bulbs.",
  },
  {
    slug: "twilight-photography",
    term: "Twilight photo",
    group: "shooting",
    definition:
      "An exterior photo taken shortly after sunset, with the interior lights on and the sky still showing color. Twilight shots are a common premium add-on because they stand out in listing search results.",
  },
  {
    slug: "blue-hour",
    term: "Blue hour",
    group: "shooting",
    definition:
      "The period of twilight when the sun is below the horizon and the sky takes on a deep blue tone. For twilight exteriors, the best balance between sky and interior lights usually falls in this window.",
  },
  {
    slug: "golden-hour",
    term: "Golden hour",
    group: "shooting",
    definition:
      "The period shortly after sunrise or before sunset when the sun is low and the light is warm and soft. Many photographers schedule exteriors and aerials for golden hour.",
  },
  {
    slug: "ultra-wide-lens",
    term: "Ultra-wide lens",
    group: "shooting",
    definition:
      "A lens with a very short focal length that captures a wide field of view, which helps show a whole room. Very wide settings stretch the edges of the frame, so most real estate photographers avoid the extreme end to keep rooms looking true to size.",
  },
  {
    slug: "tilt-shift-lens",
    term: "Tilt-shift lens",
    group: "shooting",
    definition:
      "A lens that can shift its optics relative to the sensor, letting you keep vertical lines straight without tilting the camera. Architectural photographers use them for perspective control; most listing photographers correct verticals in editing instead.",
  },
  {
    slug: "vertical-correction",
    term: "Vertical correction",
    group: "editing",
    definition:
      "Straightening walls, door frames and other vertical lines so they are parallel to the edges of the photo. Converging verticals make rooms look like they are leaning, so straight verticals are a basic quality standard for listing photos.",
  },
  // Editing
  {
    slug: "raw-file",
    term: "RAW file",
    group: "editing",
    definition:
      "An unprocessed image file straight from the camera sensor, such as CR3, NEF or ARW. RAW files hold more highlight and shadow detail than JPEGs and allow more editing latitude, at the cost of larger files.",
    link: { href: "/real-estate-photo-editor", label: "Edit RAW files and merge HDR brackets" },
  },
  {
    slug: "window-pull",
    term: "Window pull",
    group: "editing",
    definition:
      "An editing technique that brings back the outside view through a window, which is usually blown out to white in an interior exposure. It is done by masking in a darker exposure of the window, either from a bracket or a flash frame.",
  },
  {
    slug: "color-cast",
    term: "Color cast",
    group: "editing",
    definition:
      "An unwanted tint across an image, often green, yellow or blue, caused by mixed lighting or light reflecting off walls, floors and grass. Removing casts so walls look their true color is a standard step in listing photo editing.",
  },
  {
    slug: "sky-replacement",
    term: "Sky replacement",
    group: "editing",
    definition:
      "Swapping a dull or blown-out sky for a clearer one in editing. Many MLS and brokerage rules allow it as long as the property itself is not misrepresented; check the rules in your market.",
  },
  {
    slug: "virtual-staging",
    term: "Virtual staging",
    group: "editing",
    definition:
      "Adding digital furniture and decor to photos of empty rooms. It is cheaper than physical staging and is often sold as an add-on. Most MLS rules require virtually staged photos to be labeled as such.",
  },
  {
    slug: "day-to-dusk",
    term: "Day-to-dusk (virtual twilight)",
    group: "editing",
    definition:
      "Editing a daytime exterior so it looks like a twilight photo, with a sunset sky and glowing windows. It is a lower-cost alternative to a real twilight shoot.",
  },
  // Listing media
  {
    slug: "mls-compliant",
    term: "MLS-compliant photos",
    group: "listing-media",
    definition:
      "Photos that meet a multiple listing service's rules on size, file type, count and content, such as no watermarks or contact details. Requirements vary by MLS, so delivery tools often offer an MLS-size download alongside full-size files.",
    link: { href: "/photo-video-delivery-software", label: "MLS and full-size downloads" },
  },
  {
    slug: "branded-unbranded",
    term: "Branded and unbranded media",
    group: "listing-media",
    definition:
      "Branded versions of a property website or video show the agent's name, photo and contact details. Unbranded versions remove them so they can be posted on an MLS that prohibits agent branding.",
    link: { href: "/property-websites", label: "Property websites with an unbranded version" },
  },
  {
    slug: "property-website",
    term: "Single property website",
    group: "listing-media",
    definition:
      "A website dedicated to one listing, with its photos, video, tour, floor plan and details at its own link. Photographers often sell them to agents as an add-on to the shoot.",
    link: { href: "/property-websites", label: "Single property websites" },
  },
  {
    slug: "3d-tour",
    term: "3D tour (virtual tour)",
    group: "listing-media",
    definition:
      "An interactive walkthrough of a property, made from 360-degree captures, that buyers can move through online. Matterport, Zillow 3D Home and iGUIDE are common platforms.",
  },
  {
    slug: "floor-plan",
    term: "Floor plan",
    group: "listing-media",
    definition:
      "A scaled drawing of a property's layout, often produced from a laser or 3D scan during the shoot. Listings with floor plans give buyers a sense of layout that photos alone can't.",
  },
  {
    slug: "listing-video",
    term: "Listing video",
    group: "listing-media",
    definition:
      "A short video tour of a property for listing sites and social media. Agents increasingly ask for vertical versions for Instagram Reels and TikTok as well as a horizontal version for YouTube and the MLS.",
    link: { href: "/video-review-approval-software", label: "Video review and approval software" },
  },
  // Drone
  {
    slug: "part-107",
    term: "Part 107",
    group: "drone",
    definition:
      "The FAA rule (14 CFR Part 107) for flying small drones under 55 pounds for business in the United States. To fly under it you need a Remote Pilot Certificate, a registered drone, and you must follow its operating rules, such as staying at or below 400 feet above ground level in most cases.",
    source: FAA_107,
    link: { href: "/blog/how-to-start-drone-photography-business", label: "How to start a drone photography business" },
  },
  {
    slug: "remote-pilot-certificate",
    term: "Remote Pilot Certificate",
    group: "drone",
    definition:
      "The FAA certificate that lets you fly drones commercially under Part 107. You earn it by passing the FAA's aeronautical knowledge test at an approved testing center and completing the application process; you must be at least 16.",
    source: { href: "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot", label: "FAA: Become a drone pilot" },
  },
  {
    slug: "recurrent-training",
    term: "Recurrent training",
    group: "drone",
    definition:
      "The free online course Part 107 pilots must complete to keep their knowledge current, due every 24 calendar months. It is taken through the FAA Safety Team website.",
    source: { href: "https://www.faa.gov/uas/commercial_operators/become_a_drone_pilot", label: "FAA: Become a drone pilot" },
  },
  {
    slug: "laanc",
    term: "LAANC",
    group: "drone",
    definition:
      "Low Altitude Authorization and Notification Capability: an FAA system that gives drone pilots near-real-time authorization to fly in controlled airspace near airports, up to the altitudes shown on FAA facility maps. Pilots request it through FAA-approved apps.",
    source: { href: "https://www.faa.gov/uas/getting_started/laanc", label: "FAA: LAANC" },
  },
  {
    slug: "controlled-airspace",
    term: "Controlled airspace",
    group: "drone",
    definition:
      "Airspace around many airports (Class B, C, D and some Class E) where air traffic control services are provided. Part 107 pilots need FAA authorization, such as through LAANC, before flying in it.",
    source: { href: "https://www.faa.gov/uas/getting_started/laanc", label: "FAA: LAANC" },
  },
  {
    slug: "class-g-airspace",
    term: "Class G airspace",
    group: "drone",
    definition:
      "Uncontrolled airspace, where Part 107 pilots do not need airspace authorization to fly, though all other Part 107 rules still apply. Much of the low-altitude airspace away from airports is Class G.",
  },
  {
    slug: "remote-id",
    term: "Remote ID",
    group: "drone",
    definition:
      "The FAA requirement that most drones broadcast identification and location information while flying, either built into the drone or through an add-on broadcast module. It works like a digital license plate for drones.",
    source: { href: "https://www.faa.gov/uas/getting_started/remote_id", label: "FAA: Remote ID" },
  },
  {
    slug: "part-107-waiver",
    term: "Part 107 waiver",
    group: "drone",
    definition:
      "FAA permission to fly outside certain Part 107 rules, such as beyond visual line of sight, when you show the operation can still be done safely. Waivers are requested through the FAA's DroneZone.",
    source: { href: "https://www.faa.gov/uas/commercial_operators/part_107_waivers", label: "FAA: Part 107 waivers" },
  },
  {
    slug: "tfr",
    term: "TFR (temporary flight restriction)",
    group: "drone",
    definition:
      "A short-term restriction on flying in a defined area, for example around a VIP visit, a stadium event or a wildfire. Pilots check for TFRs before every flight.",
  },
  {
    slug: "vlos",
    term: "VLOS (visual line of sight)",
    group: "drone",
    definition:
      "Keeping the drone close enough that you, or a visual observer, can see it with your own eyes, without binoculars. Part 107 requires visual line of sight unless you hold a waiver.",
    source: FAA_107,
  },
  {
    slug: "return-to-home",
    term: "Return to home (RTH)",
    group: "drone",
    definition:
      "A drone feature that flies the aircraft back to its takeoff point, usually triggered by a low battery or a lost signal. Setting the RTH altitude above nearby trees and buildings before each flight helps avoid collisions on the way back.",
  },
  // Business
  {
    slug: "deposit",
    term: "Deposit",
    group: "business",
    definition:
      "A partial payment collected before the shoot to hold the date. Deposits cut no-shows and late cancellations; the balance is usually due before or at delivery.",
    link: { href: "/photography-invoicing-software", label: "Photography invoicing software" },
  },
  {
    slug: "retainer",
    term: "Retainer",
    group: "business",
    definition:
      "Often used to mean a non-refundable booking fee. In other contexts it means an upfront payment held against future work, so spell out in your terms whether it is refundable and how it is applied.",
  },
  {
    slug: "net-30",
    term: "Net 30",
    group: "business",
    definition:
      "Payment terms that give the client 30 days from the invoice date to pay. Some brokerages and commercial clients expect net terms, while most solo agents pay at delivery.",
  },
  {
    slug: "travel-fee",
    term: "Travel fee",
    group: "business",
    definition:
      "An extra charge for driving to shoots outside your base area, usually set as distance tiers or a free radius plus a per-mile rate. Publishing the rule upfront avoids surprises on the invoice.",
    link: { href: "/tools/photography-travel-fee-calculator", label: "Photography travel fee calculator" },
  },
  {
    slug: "turnaround-time",
    term: "Turnaround time",
    group: "business",
    definition:
      "How long after the shoot the client receives the finished photos or video. Next-day delivery is a common standard for listing photos, and video and twilight edits often take longer.",
    link: { href: "/blog/how-to-deliver-real-estate-photos", label: "How to deliver real estate photos" },
  },
  {
    slug: "pay-to-download",
    term: "Pay-to-download delivery",
    group: "business",
    definition:
      "A delivery setup where clients can preview the finished work but full downloads unlock only after the invoice is paid. It removes the need to chase payment after files are delivered.",
    link: { href: "/photo-video-delivery-software", label: "Photo and video delivery software" },
  },
  {
    slug: "usage-license",
    term: "Usage license",
    group: "business",
    definition:
      "The permission a photographer gives a client to use the images, such as for marketing one listing. Many listing photographers keep copyright and license the images to the agent, so reuse by others needs permission.",
  },
  {
    slug: "crm",
    term: "CRM",
    group: "business",
    definition:
      "Customer relationship management software: one place for client contacts, past jobs, messages and payments. For real estate photographers, a useful CRM also shows past shoots by property address.",
    link: { href: "/real-estate-photography-crm", label: "CRM for real estate photographers" },
  },
  {
    slug: "client-portal",
    term: "Client portal",
    group: "business",
    definition:
      "A private page where a client can see their project, approve estimates, pay and download files. Portals replace scattered emails and file-sharing links.",
    link: { href: "/photography-client-portal", label: "Client portal for photographers" },
  },
  {
    slug: "w-9",
    term: "W-9 and 1099",
    group: "business",
    definition:
      "In the US, a business collects a Form W-9 from contractors it pays, such as second shooters and editors, and may need to file a Form 1099 for them at year end. Check IRS guidance or an accountant for the thresholds that apply to you.",
    source: { href: "https://www.irs.gov/forms-pubs/about-form-w-9", label: "IRS: About Form W-9" },
  },
];

export function glossaryByGroup(group: GlossaryGroup): readonly GlossaryTerm[] {
  return GLOSSARY.filter((t) => t.group === group).sort((a, b) => a.term.localeCompare(b.term));
}
