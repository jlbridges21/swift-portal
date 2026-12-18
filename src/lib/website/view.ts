/**
 * Business Website view model (client-safe).
 *
 * One pure function turns settings + business info + services + the (already public-safe)
 * portfolio into everything the templates render. The public pages and the live preview in
 * Settings → Business Website both call it, so the preview is exactly what visitors see.
 */

import type { StreamSources } from "@/lib/video-stream/playable";
import { contrastRatio, sanitizeCssColor } from "@/lib/brand-color";
import { extractYouTubeId } from "@/lib/youtube";
import {
  DEFAULT_WEBSITE_CTA_LABEL,
  DEFAULT_PROJECT_BUTTON_LABEL,
  formatTestimonialDate,
  WEBSITE_LIMITS,
  WEBSITE_SOCIAL_KEYS,
  WEBSITE_SOCIAL_LABELS,
  type WebsiteSettings,
  type WebsiteSocialKey,
  type WebsiteTemplateId,
} from "@/lib/website/settings";
import { DEFAULT_FAQ_HEADLINE, featuredFaqItems, orderServiceAreaCities, publishedFaqItems, type ServiceAreaOrder } from "@/lib/website/local-settings";
import { areasIndexIntro, classifyServices } from "@/lib/website/local-content/classify";

export type SiteImage = {
  id: string;
  /** ~2400px — hero / lightbox. */
  url: string;
  /** ~1600px — cards and galleries. */
  mediumUrl: string;
  /** ~480px — thumbnails. */
  thumbUrl: string;
  width: number | null;
  height: number | null;
  alt: string;
};

export type SiteVideo = {
  id: string;
  title: string;
  kind: "file" | "youtube";
  /** file: playback route. youtube: embed URL. */
  src: string;
  posterUrl: string | null;
  /** Fast playback (1080p HLS via the same route, `?f=hls`) once the streaming copy is ready. */
  stream?: StreamSources | null;
};

/** `url` opens the tour; `embedUrl` is set only for hosts known to allow iframes. */
export type SiteTour = { id: string; title: string; url: string; embedUrl: string | null; thumbnailUrl?: string | null };

/** One approved portfolio project with public-safe media (built server-side). */
export type SitePortfolioProject = {
  projectId: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  featured: boolean;
  publishedAt: string;
  /**
   * City/state of the project's property. Public pages only receive it when it matches one of
   * the business's enabled service areas (used to show "Recent projects in {City}").
   */
  place?: {
    city: string;
    stateAbbr: string;
    /** Slug of the enabled service-area page this project was matched to (server-side, coordinates checked). */
    areaSlug?: string;
  } | null;
  cover: SiteImage | null;
  photos: SiteImage[];
  videos: SiteVideo[];
  tours: SiteTour[];
  /** Button label on project cards (the business can rename "View project"). Set by buildSiteView. */
  buttonLabel?: string;
};

export type SiteService = {
  id: string;
  name: string;
  description: string;
  priceLabel: string | null;
  includes: string[];
};

export type SiteServiceInput = {
  id: string;
  name: string;
  description: string | null;
  startingLabel: string | null;
  priceCents: number | null;
  hidePricing: boolean;
  includes: string[];
};

export type SiteBusinessInput = {
  name: string;
  tagline: string;
  logoUrl: string;
  primaryColor: string;
  accentColor: string;
  email: string;
  phone: string;
  websiteUrl: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  legalName: string;
  termsUrl: string;
  privacyUrl: string;
};

export type SiteLinks = {
  /** Client portal sign-in (absolute on a Business Website domain, else "/login"). */
  clientLogin: string;
  /** Project request workflow ("/request"). */
  request: string;
};

export type SiteHeroMedia =
  | { kind: "image"; url: string; alt: string }
  | { kind: "video"; youtubeId: string; posterUrl: string }
  | { kind: "file-video"; src: string; posterUrl: string | null; stream?: StreamSources | null }
  | { kind: "design" };

/** Where hero media picked from ShootPortal media is served from (public site vs. editor preview). */
export type SiteMediaUrls = {
  image: (mediaId: string) => string;
  play: (mediaId: string) => string;
};

export const PUBLIC_SITE_MEDIA_URLS: SiteMediaUrls = {
  image: (id) => `/api/public/website/hero/${id}?s=large`,
  play: (id) => `/api/public/website/hero/${id}?play=1`,
};

/**
 * Logos go through /api/public/website/logo, which keeps real transparency and turns a flat white
 * background (common in exported logo files) transparent, so templates can use a shape-following
 * shadow instead of showing a white box.
 */
export function websiteLogoSrc(url: string): string {
  const u = url.trim();
  if (!u) return "";
  if (u.startsWith("data:") || u.endsWith(".svg") || /\.svg(\?|$)/i.test(u)) return u;
  return `/api/public/website/logo?u=${encodeURIComponent(u)}`;
}

export type SiteView = {
  template: WebsiteTemplateId;
  colors: { primary: string; accent: string; onAccent: string };
  business: {
    name: string;
    tagline: string;
    logoUrl: string;
    email: string;
    phone: string;
    phoneHref: string;
    websiteUrl: string;
    websiteLabel: string;
    addressLines: string[];
    legalName: string;
    termsUrl: string;
    privacyUrl: string;
    social: { key: WebsiteSocialKey; label: string; url: string }[];
  };
  hero: { eyebrow: string; headline: string; intro: string; media: SiteHeroMedia };
  services: SiteService[];
  allServices: SiteService[];
  portfolio: SitePortfolioProject[];
  featured: SitePortfolioProject[];
  cta: { label: string; heading: string; text: string };
  /** Label on portfolio project buttons ("View project" unless the business renamed it). */
  projectButtonLabel: string;
  contactIntro: string;
  /** Footer platform credit. */
  poweredBy: boolean;
  /** Present only when the About Us page is enabled. */
  about: SiteAbout | null;
  /** Visible testimonials when the section is enabled; empty otherwise (never placeholders). */
  testimonials: SiteTestimonial[];
  /** "Read our reviews on Google" link (testimonials section on + link enabled), else null. */
  googleReviewsUrl: string | null;
  links: SiteLinks & { showClientLogin: boolean };
  nav: { key: SitePageKey; label: string; href: string }[];
  /** Present only when the FAQ page is on and has at least one complete question. */
  faq: SiteFaq | null;
  /** Present only when Service Areas is on and at least one city page is enabled. */
  serviceAreas: SiteServiceAreas | null;
};

export type SitePageKey = "home" | "portfolio" | "services" | "about" | "faq" | "service-areas" | "contact";

export type SiteFaqItem = { id: string; question: string; answer: string };
export type SiteFaq = {
  headline: string;
  intro: string;
  items: SiteFaqItem[];
  /** Starred questions (or the first six if none are starred): homepage + service area pages. */
  featured: SiteFaqItem[];
  showOnHome: boolean;
  showOnServiceAreas: boolean;
};

export type SiteAreaSummary = {
  slug: string;
  href: string;
  city: string;
  stateAbbr: string;
  stateName: string;
  lat: number | null;
  lng: number | null;
  /** City hero (only when the business added one for that city). */
  image: { url: string; alt: string } | null;
};

export type SiteServiceAreas = {
  headline: string;
  intro: string;
  showMap: boolean;
  showOnHome: boolean;
  /** "custom": `areas` is in the business's own order (keep it, and group states by first appearance). */
  order: ServiceAreaOrder;
  /** Display order: A→Z by state then city, or the business's own order when `order` is "custom". */
  areas: SiteAreaSummary[];
};

export type SiteAbout = {
  headline: string;
  intro: string;
  paragraphs: string[];
  image: { url: string; alt: string } | null;
};

export type SiteTestimonial = {
  id: string;
  quote: string;
  name: string;
  title: string;
  /** "March 2026" when review dates are turned on and this review has one; otherwise "". */
  dateLabel: string;
};

/** About Us copy from known facts only (name, services, tagline) — no invented history or claims. */
export function defaultAboutCopy(businessName: string, serviceNames: string[], tagline = "") {
  const name = businessName.trim() || "We";
  const svc = serviceNames.slice(0, 4).map((x) => x.trim()).filter(Boolean);
  const offer = svc.length
    ? `${name} offers ${listJoin(svc).toLowerCase()}.`
    : `${name} creates professional photography and video.`;
  return {
    headline: `About ${businessName.trim() || "us"}`,
    intro: tagline.trim() || `A little about ${businessName.trim() || "us"} and how we work.`,
    paragraphs: [
      offer,
      "Every shoot starts with a quick conversation about what you need, so we can plan around the property, event or brand you want to show.",
      "When the work is done, your photos and video are delivered online, ready to download, share and use wherever you need them.",
      "Have a project in mind? We’d love to hear about it.",
    ].filter(Boolean),
  };
}

type Niche = "realestate" | "aerial" | "wedding" | "portrait" | "commercial" | "video" | "general";

function detectNiche(serviceNames: string[], tagline: string): Niche {
  const hay = `${serviceNames.join(" ")} ${tagline}`.toLowerCase();
  if (/real\s*estate|listing|property|floor\s*plan|mls|matterport|twilight/.test(hay)) return "realestate";
  if (/wedding|elopement|bridal|engagement/.test(hay)) return "wedding";
  if (/drone|aerial|fpv|uav/.test(hay)) return "aerial";
  if (/portrait|headshot|family|senior|newborn|maternity/.test(hay)) return "portrait";
  if (/commercial|product|brand|corporate|architect|interior|construction/.test(hay)) return "commercial";
  if (/video|film|cinema|reel/.test(hay)) return "video";
  return "general";
}

const NICHE_COPY: Record<Niche, { headline: string; ctaHeading: string }> = {
  realestate: {
    headline: "Real estate photography & video that make every listing stand out",
    ctaHeading: "Ready to showcase your next property?",
  },
  // Drone work is usually one service among interior photo/video, so keep this
  // broad enough for a photographer whose aerial shots are an add-on.
  aerial: {
    headline: "Photography, video & aerial media that make every property stand out",
    ctaHeading: "Let’s plan your next shoot.",
  },
  wedding: { headline: "Your day, beautifully told", ctaHeading: "Let’s talk about your day." },
  portrait: { headline: "Portraits with personality", ctaHeading: "Book your session." },
  commercial: {
    headline: "Commercial photography for brands that care how they look",
    ctaHeading: "Let’s create something great.",
  },
  video: { headline: "Video that moves people", ctaHeading: "Let’s make your next video." },
  general: { headline: "", ctaHeading: "Let’s create something great." },
};

function listJoin(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function defaultWebsiteHeadline(businessName: string, serviceNames: string[], tagline = ""): string {
  const niche = detectNiche(serviceNames, tagline);
  const copy = NICHE_COPY[niche].headline;
  if (copy) return copy;
  const name = businessName.trim();
  return name ? `Photography & video by ${name}` : "Professional photography & video";
}

export function defaultWebsiteIntro(businessName: string, serviceNames: string[]): string {
  const name = businessName.trim() || "We";
  const svc = serviceNames.slice(0, 3).map((s) => s.trim()).filter(Boolean);
  const offer = svc.length ? `${name} offers ${listJoin(svc).toLowerCase()}.` : `${name} creates professional photography and video.`;
  return `${offer} Tell us about your project and we’ll take it from there.`.slice(0, WEBSITE_LIMITS.intro);
}

export function defaultCtaHeading(serviceNames: string[], tagline = ""): string {
  return NICHE_COPY[detectNiche(serviceNames, tagline)].ctaHeading;
}

function formatPrice(cents: number): string {
  const dollars = cents / 100;
  return dollars % 1 === 0 ? `$${dollars.toLocaleString("en-US")}` : `$${dollars.toFixed(2)}`;
}

/** Cards show the first few "What's included" items unless the owner opts into the full list (modern template). */
const SERVICE_INCLUDES_PREVIEW = 4;
const SERVICE_INCLUDES_MAX = 40;

function serviceView(s: SiteServiceInput, showPricing: boolean, maxIncludes = SERVICE_INCLUDES_PREVIEW): SiteService {
  let priceLabel: string | null = null;
  if (showPricing && !s.hidePricing) {
    const label = (s.startingLabel ?? "").trim();
    if (label) priceLabel = label;
    else if (s.priceCents && s.priceCents > 0) priceLabel = `Starting at ${formatPrice(s.priceCents)}`;
  }
  return {
    id: s.id,
    name: s.name.trim(),
    description: (s.description ?? "").trim(),
    priceLabel,
    includes: (s.includes ?? []).map((i) => i.trim()).filter(Boolean).slice(0, maxIncludes),
  };
}

function hexToRgb(color: string): [number, number, number] | null {
  const m = color.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let h = m[1]!;
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function readableOn(bg: string): string {
  const rgb = hexToRgb(bg);
  if (!rgb) return "#ffffff";
  return contrastRatio(rgb, [255, 255, 255]) >= contrastRatio(rgb, [17, 17, 17]) ? "#ffffff" : "#111111";
}

function phoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  return digits.length >= 7 ? `tel:${digits}` : "";
}

function websiteLabel(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function buildSiteView(input: {
  website: WebsiteSettings;
  business: SiteBusinessInput;
  services: SiteServiceInput[];
  portfolio: SitePortfolioProject[];
  links: SiteLinks;
  mediaUrls?: SiteMediaUrls;
}): SiteView {
  const mediaUrls = input.mediaUrls ?? PUBLIC_SITE_MEDIA_URLS;
  const { website, business } = input;
  const name = business.name.trim() || "Studio";
  const serviceNames = input.services.map((s) => s.name);

  const maxIncludes = website.template === "modern" && website.showAllServiceIncludes ? SERVICE_INCLUDES_MAX : SERVICE_INCLUDES_PREVIEW;
  const allServices = input.services.filter((s) => s.name.trim()).map((s) => serviceView(s, website.showServicePricing, maxIncludes));
  let services = allServices;
  if (website.featuredServiceIds) {
    const byId = new Map(allServices.map((s) => [s.id, s]));
    services = website.featuredServiceIds.map((id) => byId.get(id)).filter((s): s is SiteService => Boolean(s));
  }
  services = services.slice(0, WEBSITE_LIMITS.featuredServicesMax);

  const projectButtonLabel = website.projectButtonLabel || DEFAULT_PROJECT_BUTTON_LABEL;
  const portfolio = [...input.portfolio]
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug);
    })
    .map((p) => ({ ...p, buttonLabel: projectButtonLabel }));
  const featuredOnly = portfolio.filter((p) => p.featured);
  const featured = (featuredOnly.length ? featuredOnly : portfolio).slice(0, 6);

  let media: SiteHeroMedia = { kind: "design" };
  const autoCover = featured.find((p) => p.cover)?.cover ?? null;
  const videoId = website.heroVideoUrl ? extractYouTubeId(website.heroVideoUrl) : null;
  const pickedImage = website.heroImageMedia;
  const pickedVideo = website.heroVideoMedia;
  if (website.heroSource === "image" && pickedImage) {
    media = { kind: "image", url: mediaUrls.image(pickedImage.id), alt: `${name} photography` };
  } else if (website.heroSource === "image" && website.heroImageUrl) {
    media = { kind: "image", url: website.heroImageUrl, alt: `${name} photography` };
  } else if (website.heroSource === "video" && pickedVideo?.source === "youtube" && pickedVideo.youtubeId) {
    media = { kind: "video", youtubeId: pickedVideo.youtubeId, posterUrl: `https://img.youtube.com/vi/${pickedVideo.youtubeId}/maxresdefault.jpg` };
  } else if (website.heroSource === "video" && pickedVideo) {
    media = { kind: "file-video", src: mediaUrls.play(pickedVideo.id), posterUrl: mediaUrls.image(pickedVideo.id) };
  } else if (website.heroSource === "video" && videoId) {
    media = { kind: "video", youtubeId: videoId, posterUrl: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` };
  } else if ((website.heroSource === "auto" || website.heroSource === "image") && autoCover) {
    media = { kind: "image", url: autoCover.url, alt: autoCover.alt || `${name} portfolio` };
  }

  const accent = sanitizeCssColor(website.accentColor || business.accentColor, "#C8A15A");
  const primary = sanitizeCssColor(business.primaryColor, "#111827");

  const social = WEBSITE_SOCIAL_KEYS.filter((k) => website.social[k]).map((k) => ({
    key: k,
    label: WEBSITE_SOCIAL_LABELS[k],
    url: website.social[k],
  }));

  const city = [business.city.trim(), [business.state.trim(), business.postalCode.trim()].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", ");
  const addressLines = website.showAddress
    ? [business.addressLine1.trim(), business.addressLine2.trim(), city].filter(Boolean)
    : [];

  const nav: SiteView["nav"] = [{ key: "home", label: "Home", href: "/" }];
  if (portfolio.length) nav.push({ key: "portfolio", label: "Portfolio", href: "/portfolio" });
  if (allServices.length) nav.push({ key: "services", label: "Services", href: "/services" });
  if (website.about.enabled) nav.push({ key: "about", label: "About", href: "/about" });
  const faqItems = website.faq.enabled ? publishedFaqItems(website.faq) : [];
  if (faqItems.length) nav.push({ key: "faq", label: "FAQ", href: "/faq" });
  const areaCities = website.serviceAreas.enabled ? website.serviceAreas.cities.filter((c) => c.enabled) : [];
  if (areaCities.length) nav.push({ key: "service-areas", label: "Service Areas", href: "/service-areas" });
  nav.push({ key: "contact", label: "Contact", href: "/contact" });

  const site = (business.websiteUrl || "").trim();

  function buildAbout(): SiteAbout {
    const auto = defaultAboutCopy(name, serviceNames, business.tagline);
    const a = website.about;
    const body = a.body.trim();
    const paragraphs = body ? body.split(/\n\s*\n|\n/).map((x) => x.trim()).filter(Boolean) : auto.paragraphs;
    const image = a.imageMedia
      ? { url: mediaUrls.image(a.imageMedia.id), alt: `${name}` }
      : a.imageUrl
        ? { url: a.imageUrl, alt: `${name}` }
        : null;
    return { headline: a.headline || auto.headline, intro: a.intro || auto.intro, paragraphs, image };
  }

  return {
    template: website.template,
    colors: { primary, accent, onAccent: readableOn(accent) },
    business: {
      name,
      tagline: business.tagline.trim(),
      logoUrl: websiteLogoSrc(business.logoUrl),
      email: business.email.trim(),
      phone: business.phone.trim(),
      phoneHref: phoneHref(business.phone),
      websiteUrl: /^https:\/\//.test(site) ? site : "",
      websiteLabel: /^https:\/\//.test(site) ? websiteLabel(site) : "",
      addressLines,
      legalName: business.legalName.trim() || name,
      termsUrl: business.termsUrl.trim(),
      privacyUrl: business.privacyUrl.trim(),
      social,
    },
    hero: {
      eyebrow: business.tagline.trim() || name,
      headline: website.headline || defaultWebsiteHeadline(name, serviceNames, business.tagline),
      intro: website.intro || defaultWebsiteIntro(name, serviceNames),
      media,
    },
    services,
    allServices,
    portfolio,
    featured,
    cta: {
      label: website.ctaLabel || DEFAULT_WEBSITE_CTA_LABEL,
      heading: website.ctaHeading || defaultCtaHeading(serviceNames, business.tagline),
      text: website.ctaText || "Tell us a little about your project. It only takes a minute.",
    },
    projectButtonLabel,
    contactIntro:
      website.contactIntro ||
      `Have a project in mind? Send us the details below and ${name} will get back to you shortly.`,
    links: { ...input.links, showClientLogin: website.showClientLogin },
    nav,
    poweredBy: website.showPoweredBy,
    about: website.about.enabled ? buildAbout() : null,
    faq: faqItems.length
      ? {
          headline: website.faq.headline || DEFAULT_FAQ_HEADLINE,
          intro: website.faq.intro.trim(),
          items: faqItems.map((i) => ({ id: i.id, question: i.question.trim(), answer: i.answer.trim() })),
          featured: featuredFaqItems(faqItems).map((i) => ({ id: i.id, question: i.question.trim(), answer: i.answer.trim() })),
          showOnHome: website.faq.showOnHome,
          showOnServiceAreas: website.faq.showOnServiceAreas,
        }
      : null,
    serviceAreas: areaCities.length
      ? {
          headline: website.serviceAreas.headline || "Areas We Serve",
          intro: website.serviceAreas.intro || areasIndexIntro(classifyServices(input.services, business.tagline)),
          showMap: website.serviceAreas.showMap,
          showOnHome: website.serviceAreas.showOnHome,
          order: website.serviceAreas.order,
          areas: orderServiceAreaCities(areaCities, website.serviceAreas.order).map((c) => ({
            slug: c.slug,
            href: `/service-areas/${c.slug}`,
            city: c.city,
            stateAbbr: c.stateAbbr,
            stateName: c.stateName,
            lat: c.lat,
            lng: c.lng,
            image: c.heroImageMedia
              ? { url: mediaUrls.image(c.heroImageMedia.id), alt: c.heroAlt || `${name} — ${c.city}, ${c.stateAbbr}` }
              : c.heroImageUrl
                ? { url: c.heroImageUrl, alt: c.heroAlt || `${name} — ${c.city}, ${c.stateAbbr}` }
                : null,
          })),
        }
      : null,
    testimonials: website.testimonials.enabled
      ? website.testimonials.items
          .filter((t) => t.visible && t.quote.trim())
          .map((t) => ({
            id: t.id,
            quote: t.quote.trim(),
            name: t.name.trim(),
            title: t.title.trim(),
            dateLabel: website.testimonials.showDates && t.date ? formatTestimonialDate(t.date) : "",
          }))
      : [],
    googleReviewsUrl: website.testimonials.enabled && website.testimonials.googleReviews?.enabled && website.testimonials.googleReviews.url ? website.testimonials.googleReviews.url : null,
  };
}
