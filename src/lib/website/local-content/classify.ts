/**
 * Deterministic service classification for Service Area copy (client-safe, no AI).
 *
 * ShootPortal services are free-form (name, description, "includes" bullets) with no structured
 * category, so each active service is read for well-known terms. The result is a set of
 * capabilities the business actually offers; copy templates may only mention capabilities in
 * that set, so generated pages never advertise a service the business doesn't sell.
 */

export type Cap =
  | "rePhoto"
  | "reVideo"
  | "dronePhoto"
  | "droneVideo"
  | "tour"
  | "floorPlan"
  | "twilight"
  | "architectural"
  | "commercialPhoto"
  | "commercialVideo"
  | "construction"
  | "land"
  | "vacationRental"
  | "photo"
  | "video";

export type Focus = "realestate" | "aerial" | "commercial" | "architectural" | "construction" | "general";

export type ServiceProfile = {
  caps: ReadonlySet<Cap>;
  focus: Focus;
  /** Natural list of what's offered: "real estate photography, drone photography and video, and virtual tours". */
  services: string;
  /** Two-item version for tighter sentences: "real estate photography and drone media". */
  servicesShort: string;
  /** Title-case headline label: "Real Estate & Drone Photography". */
  label: string;
  /** Second, differently worded label: "Property Photography & Aerial Media". */
  labelAlt: string;
  /** Who the copy speaks to. */
  audience: string;
  hasPhoto: boolean;
  hasVideo: boolean;
  hasDrone: boolean;
  hasRealEstate: boolean;
  /** Stable signature used to detect when stored template picks need re-checking. */
  key: string;
};

export type ClassifiableService = { name: string; description?: string | null; includes?: string[] | null };

const RX = {
  drone: /\b(drone|aerial|aerials|uav|fpv|bird'?s?[- ]eye|sky ?view)\b/,
  video: /\b(video|videos|videography|videographer|film|films|filming|cinematic|reel|reels|walk-?through|footage|motion)\b/,
  photo: /\b(photo|photos|photography|photographer|photographs|images|imagery|pictures|stills|hdr|shots|headshots?)\b/,
  tour: /\b(3d|three[- ]d|virtual tours?|virtual walk-?through|matterport|360|iguide|immersive tour|interactive tour|zillow 3d)\b/,
  floor: /\b(floor ?plans?|floorplans?|schematic|measurements?|square footage)\b/,
  re: /\b(real ?estate|listing|listings|mls|propert(y|ies)|homes?|house|houses|residential|realtors?|agents?|condos?|for sale|brokerage)\b/,
  twilight: /\b(twilight|dusk|sunset photos?)\b/,
  architectural: /\b(architect|architects|architecture|architectural|design-?build|interior design(er)?s?|builders?|custom homes?)\b/,
  commercial: /\b(commercial|business|businesses|brand|branding|corporate|retail|restaurants?|hotels?|hospitality|office|offices|marketing|products?|events?|industrial|headshots?)\b/,
  construction: /\b(construction|progress|job ?sites?|site documentation|site progress|build progress|development)\b/,
  // Explicit land wording only — "the lot" in a drone description isn't a land-listing service.
  land: /\b(land|acre|acres|acreage|ranch|ranches|farms?|farmland|parcels?|timberland|hunting land|vacant lots?|raw land)\b/,
  vacation: /\b(vacation rentals?|short[- ]term rentals?|airbnb|vrbo|str|rental propert(y|ies)|holiday rentals?)\b/,
};

function textOf(s: ClassifiableService): string {
  return [s.name, s.description ?? "", ...(s.includes ?? [])].join(" \n ").toLowerCase();
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  // "real estate photography and video, plus drone photography" — never "… and video and drone …".
  if (items.length === 2) return / and /.test(items[0]!) ? `${items[0]}, plus ${items[1]}` : `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

/** Capabilities across all active services (businessContext = tagline / description, used only to read generic services). */
export function classifyServices(services: ClassifiableService[], businessContext = ""): ServiceProfile {
  const caps = new Set<Cap>();
  const ctx = businessContext.toLowerCase();
  const allText = services.map(textOf).join(" ");
  const reBusiness = RX.re.test(allText) || RX.re.test(ctx);

  for (const s of services) {
    const name = s.name.toLowerCase();
    const t = textOf(s);
    const drone = RX.drone.test(t);
    // The name decides the medium when it says so ("Drone Photos"); otherwise the full text.
    const nameVideo = RX.video.test(name);
    const namePhoto = RX.photo.test(name);
    const video = nameVideo || (!namePhoto && RX.video.test(t)) || (namePhoto && RX.video.test(t) && /\band\b|&|\+|package|bundle/.test(t));
    const photo = namePhoto || (!nameVideo && (RX.photo.test(t) || (!RX.video.test(t) && !RX.tour.test(t) && !RX.floor.test(t))));
    const re = RX.re.test(t) || (reBusiness && !RX.commercial.test(t) && !RX.architectural.test(t));

    if (RX.tour.test(t)) caps.add("tour");
    if (RX.floor.test(t)) caps.add("floorPlan");
    if (RX.twilight.test(t)) caps.add("twilight");
    if (RX.vacation.test(t)) caps.add("vacationRental");
    if (RX.land.test(t)) caps.add("land");
    // "New construction" homes are real estate listings, not construction documentation.
    const constructionText = t.replace(/\bnew[- ]construction\b/g, "");
    if (RX.construction.test(constructionText)) caps.add("construction");

    if (drone) {
      if (photo || !video) caps.add("dronePhoto");
      if (video) caps.add("droneVideo");
    }
    const onlyDrone = drone && !/\b(interior|exterior|ground|hdr|listing photos?|photos and drone|walk-?through)\b/.test(t);
    if (RX.architectural.test(t) && photo) caps.add("architectural");
    if (RX.commercial.test(t) && !re) {
      if (photo) caps.add("commercialPhoto");
      if (video) caps.add("commercialVideo");
    }
    if (!onlyDrone) {
      if (re) {
        if (photo) caps.add("rePhoto");
        if (video) caps.add("reVideo");
      } else if (!RX.commercial.test(t) && !RX.architectural.test(t) && !RX.construction.test(t)) {
        if (photo) caps.add("photo");
        if (video) caps.add("video");
      }
    }
  }
  if (!services.length) {
    caps.add("photo");
    caps.add("video");
  }
  // Generic photo/video add nothing once a specific photo/video capability exists.
  if (caps.has("photo") && (caps.has("rePhoto") || caps.has("commercialPhoto") || caps.has("architectural"))) caps.delete("photo");
  if (caps.has("video") && (caps.has("reVideo") || caps.has("commercialVideo") || caps.has("droneVideo"))) caps.delete("video");
  if (caps.has("photo") && caps.has("dronePhoto") && !reBusiness && services.every((s) => RX.drone.test(textOf(s)))) caps.delete("photo");

  return buildProfile(caps, reBusiness);
}

export function buildProfile(caps: Set<Cap>, reBusiness: boolean): ServiceProfile {
  const has = (c: Cap) => caps.has(c);
  const hasDrone = has("dronePhoto") || has("droneVideo");
  const hasRealEstate = has("rePhoto") || has("reVideo") || has("tour") || has("floorPlan") || (reBusiness && hasDrone);
  const hasPhoto = has("rePhoto") || has("dronePhoto") || has("commercialPhoto") || has("architectural") || has("photo");
  const hasVideo = has("reVideo") || has("droneVideo") || has("commercialVideo") || has("video");

  const reCount = Number(has("rePhoto")) + Number(has("reVideo")) + Number(has("tour")) + Number(has("floorPlan"));
  let focus: Focus = "general";
  if (has("construction") && !has("rePhoto") && !has("commercialPhoto")) focus = "construction";
  else if (has("architectural") && !has("rePhoto")) focus = "architectural";
  else if (hasDrone && !has("rePhoto") && !has("commercialPhoto") && !has("photo")) focus = "aerial";
  else if (reCount > 0) focus = "realestate";
  else if (has("commercialPhoto") || has("commercialVideo")) focus = "commercial";
  else if (hasDrone) focus = "aerial";

  // --- Natural service list -------------------------------------------------
  const parts: string[] = [];
  if (has("rePhoto") && has("reVideo")) parts.push("real estate photography and video");
  else if (has("rePhoto")) parts.push("real estate photography");
  if (has("architectural")) parts.push("architectural photography");
  if (has("commercialPhoto") && has("commercialVideo")) parts.push("commercial photography and video");
  else if (has("commercialPhoto")) parts.push("commercial photography");
  if (has("dronePhoto") && has("droneVideo")) parts.push("drone photography and video");
  else if (has("dronePhoto")) parts.push(focus === "aerial" ? "aerial photography" : "drone photography");
  else if (has("droneVideo")) parts.push("drone videography");
  if (has("reVideo") && !has("rePhoto")) parts.push("real estate video");
  if (has("commercialVideo") && !has("commercialPhoto")) parts.push("commercial video");
  if (has("tour")) parts.push("virtual tours");
  if (has("floorPlan")) parts.push("floor plans");
  if (has("construction")) parts.push("construction progress documentation");
  if (has("vacationRental") && !has("rePhoto")) parts.push("vacation rental photography");
  if (has("photo") && has("video")) parts.push("photography and video");
  else if (has("photo")) parts.push("photography");
  else if (has("video")) parts.push("video production");
  if (!parts.length) parts.push("photography and video");
  const services = listJoin(parts.slice(0, 4));

  let servicesShort: string;
  if (has("rePhoto") && hasDrone) servicesShort = "real estate photography and drone media";
  else if (has("rePhoto") && has("reVideo")) servicesShort = "real estate photography and video";
  else if (has("dronePhoto") && has("droneVideo")) servicesShort = "drone photography and video";
  else servicesShort = parts.length > 1 ? `${parts[0]} and ${parts[1]}`.replace(/ and (\w+) and /, ", $1 and ") : parts[0]!;

  // --- Headline labels --------------------------------------------------------
  let label = "Photography & Video Services";
  let labelAlt = "Professional Media Services";
  if (has("rePhoto") && hasDrone) {
    label = "Real Estate & Drone Photography";
    labelAlt = has("reVideo") || has("droneVideo") ? "Real Estate Photo, Video & Drone Media" : "Property & Aerial Photography";
  } else if (has("rePhoto") && has("reVideo")) {
    label = "Real Estate Photography & Video";
    labelAlt = "Real Estate Media";
  } else if (has("rePhoto")) {
    label = "Real Estate Photography";
    labelAlt = "Property Photography";
  } else if (has("reVideo")) {
    label = "Real Estate Video";
    labelAlt = "Property Video Tours";
  } else if (has("architectural")) {
    label = "Architectural Photography";
    labelAlt = hasDrone ? "Architectural & Aerial Photography" : "Architecture & Interior Photography";
  } else if (has("construction") && hasDrone) {
    label = "Construction Drone Photography";
    labelAlt = "Construction Progress Photography";
  } else if (has("commercialPhoto") && has("commercialVideo")) {
    label = "Commercial Photography & Video";
    labelAlt = "Commercial Media Production";
  } else if (has("commercialPhoto")) {
    label = "Commercial Photography";
    labelAlt = "Business Photography";
  } else if (has("commercialVideo")) {
    label = "Commercial Video Production";
    labelAlt = "Business Video Production";
  } else if (has("dronePhoto") && has("droneVideo")) {
    label = "Drone Photography & Videography";
    labelAlt = "Aerial Photography & Video";
  } else if (has("dronePhoto")) {
    label = "Drone Photography";
    labelAlt = "Aerial Photography";
  } else if (has("droneVideo")) {
    label = "Drone Videography";
    labelAlt = "Aerial Video";
  } else if (has("tour")) {
    label = "Virtual Tours";
    labelAlt = "3D Virtual Tours";
  } else if (has("photo") && !has("video")) {
    label = "Photography Services";
    labelAlt = "Professional Photography";
  } else if (has("video") && !has("photo")) {
    label = "Video Production";
    labelAlt = "Professional Video";
  }

  const audience =
    focus === "realestate"
      ? "real estate agents, homeowners and property managers"
      : focus === "aerial"
        ? "real estate professionals, builders, landowners and businesses"
        : focus === "commercial"
          ? "businesses, brands and property owners"
          : focus === "architectural"
            ? "architects, builders, designers and property owners"
            : focus === "construction"
              ? "builders, developers and project teams"
              : "real estate professionals, property owners and businesses";

  return {
    caps,
    focus,
    services,
    servicesShort,
    label,
    labelAlt,
    audience,
    hasPhoto,
    hasVideo,
    hasDrone,
    hasRealEstate,
    key: [...caps].sort().join("+") || "none",
  };
}

/** Default Service Areas index introduction, adapted to what the business offers. */
export function areasIndexIntro(p: ServiceProfile): string {
  if (p.focus === "general" && p.services === "photography and video") {
    return "Explore the locations where we provide professional photography, video, and media services. Select your city to learn more about our services in your area.";
  }
  const lead = p.focus === "aerial" ? "aerial media" : "our services";
  return `Explore the locations where we provide ${p.services}. Select your city to learn more about ${lead} in your area.`;
}
