/**
 * Client-side settings search index for the admin command palette.
 * Synonyms + individual field anchors — not just section labels.
 * Message bodies are intentionally NOT searchable (see admin-search.ts).
 */

import { SETTINGS_SECTIONS, type SettingsSectionId } from "@/lib/settings-nav";

export type SettingsSearchEntry = {
  id: string;
  sectionId: SettingsSectionId;
  label: string;
  description: string;
  href: string;
  keywords: string[];
};

/** Explicit synonym / field map layered on SETTINGS_SECTIONS. */
const FIELD_ENTRIES: Omit<SettingsSearchEntry, "href">[] = [
  {
    id: "website_domain",
    sectionId: "custom_domain",
    label: "Business Website Address",
    description: "Use www.yourstudio.com for the website ShootPortal builds for you.",
    keywords: ["website domain", "www", "main website", "squarespace", "wix", "wordpress", "replace website", "apex", "root domain", "dns"],
  },
  {
    id: "portfolio",
    sectionId: "landing",
    label: "Portfolio",
    description: "Publish delivered projects to your public website portfolio.",
    keywords: ["portfolio", "gallery", "showcase", "featured work", "delivered projects", "public projects"],
  },
  {
    id: "listing_domain",
    sectionId: "custom_domain",
    label: "Property Website Address",
    description: "Connect listings.yourstudio.com for public property websites.",
    keywords: ["listing domain", "listings", "property website", "listing website", "homes", "subdomain", "dns", "cname"],
  },
  {
    id: "marketing_kit",
    sectionId: "marketing_kit",
    label: "Marketing Kit",
    description: "Property websites and social media kits — included or paid add-ons, prices, client permissions.",
    keywords: ["marketing", "property website", "social media", "flyer", "instagram", "upsell", "add-on", "price", "listing"],
  },
  {
    id: "custom_domain",
    sectionId: "custom_domain",
    label: "Use your own web address",
    description: "Connect portal.yourstudio.com for your client portal.",
    keywords: [
      "domain",
      "url",
      "website",
      "subdomain",
      "custom domain",
      "cname",
      "dns",
      "hostname",
      "web address",
      "own domain",
      "portal domain",
      "verify domain",
      "domain setup",
    ],
  },
  {
    id: "payments",
    sectionId: "payments",
    label: "Payments",
    description: "Connect Stripe so clients pay you directly.",
    keywords: ["stripe", "payment", "payout", "invoice", "checkout", "connect", "billing"],
  },
  {
    id: "email",
    sectionId: "email",
    label: "Email Sender",
    description: "Sender identity, Resend domain, and diagnostics.",
    keywords: ["email", "sender", "from", "smtp", "reply", "resend", "mail"],
  },
  {
    id: "reply-to",
    sectionId: "email",
    label: "Reply-to email",
    description: "Where client replies to portal emails go.",
    keywords: ["reply-to", "reply to", "replyto", "reply"],
  },
  {
    id: "from-name",
    sectionId: "email",
    label: "Default from name",
    description: "Display name on outbound client emails.",
    keywords: ["from name", "from", "sender name"],
  },
  {
    id: "branding",
    sectionId: "branding",
    label: "Branding & Colors",
    description: "Logo, favicon, and brand colors.",
    keywords: ["logo", "colors", "brand", "favicon", "branding", "accent", "portal background"],
  },
  {
    id: "logo",
    sectionId: "branding",
    label: "Logo",
    description: "Upload your studio logo.",
    keywords: ["logo", "mark", "wordmark"],
  },
  {
    id: "portal-background",
    sectionId: "branding",
    label: "Portal background",
    description: "Light or dark background for your portal and your clients' portal.",
    keywords: ["portal background", "dark background", "light background", "logo visibility"],
  },
  {
    id: "colors",
    sectionId: "branding",
    label: "Brand colors",
    description: "Primary and accent colors for the portal.",
    keywords: ["colors", "colour", "primary", "accent", "palette"],
  },
  {
    id: "notifications",
    sectionId: "notifications",
    label: "Notifications",
    description: "In-app, email, and push channels per event.",
    keywords: ["notification", "alerts", "reminders", "push", "email alerts"],
  },
  {
    id: "landing",
    sectionId: "landing",
    label: "Business Website",
    description: "Template, homepage, portfolio, contact and booking for your public website.",
    keywords: [
      "website",
      "business website",
      "template",
      "landing",
      "landing page",
      "homepage",
      "public page",
      "hero",
      "home page",
      "marketing",
      "client landing",
    ],
  },
  {
    id: "services",
    sectionId: "services",
    label: "Services",
    description: "Catalog, request-form estimate toggle, and preliminary estimate prices.",
    keywords: [
      "services",
      "pricing",
      "rates",
      "packages",
      "catalog",
      "estimate",
      "instant preliminary",
      "preliminary estimate",
      "inquiry",
      "request form",
    ],
  },
  {
    id: "workflow",
    sectionId: "workflow",
    label: "Workflow Automation",
    description: "Stage actions, reminders, and proposal defaults.",
    keywords: ["automation", "workflow", "follow-up", "follow up", "reminders", "stages"],
  },
  {
    id: "identity",
    sectionId: "identity",
    label: "Business Identity",
    description: "Name, portal title, legal copy, and public links.",
    keywords: ["business name", "portal name", "identity", "legal", "tagline"],
  },
  {
    id: "admin-display",
    sectionId: "identity",
    label: "Admin display name",
    description: "How your name appears to clients.",
    keywords: ["team", "users", "admins", "admin", "display name", "staff"],
  },
  {
    id: "contact",
    sectionId: "contact",
    label: "Contact Information",
    description: "Email, phone, website, mailing address and time zone.",
    keywords: ["contact", "phone", "address", "support email", "website", "time zone", "timezone"],
  },
  {
    id: "payment-history",
    sectionId: "payments",
    label: "Import past payments",
    description: "Upload a Stripe Payments export or spreadsheet so dashboard revenue includes payments from before ShootPortal.",
    keywords: ["import", "csv", "stripe", "history", "past", "revenue", "export", "spreadsheet", "migrate"],
  },
  {
    id: "download-gate",
    sectionId: "payments",
    label: "Require Delivered before download",
    description:
      "When on, clients download only after the project reaches Delivered. When off, they can download anytime.",
    keywords: [
      "download",
      "delivered",
      "payment",
      "gate",
      "media",
      "zip",
      "pay before download",
      "require delivered",
    ],
  },
  {
    id: "new_project_setup",
    sectionId: "new_project_setup",
    label: "New project setup",
    description: "Defaults applied when a new project is created.",
    keywords: [
      "new project",
      "setup",
      "defaults",
      "sections",
      "media sections",
      "photos",
      "videos",
      "tours",
      "3d",
      "models",
      "polycam",
      "sketchfab",
      "documents",
      "visibility",
      "client visibility",
      "gallery defaults",
    ],
  },
  {
    id: "media-section-defaults",
    sectionId: "new_project_setup",
    label: "Client media sections",
    description: "Defaults for which media sections new projects show to clients.",
    keywords: [
      "sections",
      "defaults",
      "photos",
      "videos",
      "tours",
      "3d",
      "models",
      "polycam",
      "sketchfab",
      "matterport",
      "documents",
      "visibility",
      "photo gallery",
      "media defaults",
      "new project",
    ],
  },
  {
    id: "integrations",
    sectionId: "integrations",
    label: "Integrations",
    description: "GoHighLevel.",
    keywords: ["integrations", "ghl", "gohighlevel", "google calendar", "outlook", "outlook calendar", "microsoft 365", "office 365", "calendar"],
  },
  {
    id: "automated_emails",
    sectionId: "automated_emails",
    label: "Automated Emails",
    description: "Subject and body for client-facing workflow emails.",
    keywords: ["templates", "automated emails", "email copy", "subjects"],
  },
  {
    id: "staff",
    sectionId: "staff",
    label: "Staff & Permissions",
    description: "Invite teammates and permission matrix.",
    keywords: [
      "staff",
      "permissions",
      "team",
      "invite",
      "teammate",
      "editor",
      "coordinator",
      "access",
      "roles",
      "staff management",
      "team members",
      "seat",
      "seats",
    ],
  },
  {
    id: "travel-fees",
    sectionId: "services",
    label: "Travel fees",
    description: "Per-mile, distance tiers or no fee — priced from Google Routes driving distance.",
    keywords: [
      "travel",
      "mileage",
      "miles",
      "drive",
      "driving",
      "distance",
      "gas",
      "fuel",
      "service area",
      "radius",
      "zone",
      "zones",
      "tier",
      "tiers",
      "trip charge",
      "travel fee",
      "out of area",
    ],
  },
  {
    id: "instant-booking",
    sectionId: "booking",
    label: "Instant Booking",
    description: "Let clients book shoots: mode, calendars, hours, buffers, travel rules, self-service, reminders.",
    keywords: [
      "instant booking",
      "booking",
      "book online",
      "scheduling",
      "schedule",
      "availability",
      "working hours",
      "business hours",
      "buffer",
      "minimum notice",
      "booking window",
      "google calendar",
      "double booking",
      "reschedule",
      "cancel",
      "service radius",
      "calendar event",
      "reminder",
      "shoot reminder",
      "24 hour reminder",
    ],
  },
  {
    id: "team-availability",
    sectionId: "team",
    label: "Team & Availability",
    description: "Photographer photos, hours, base address, service area and client-facing profile.",
    keywords: ["team", "photographer", "staff schedule", "headshot", "photo", "bio", "base address", "assignment", "recommend"],
  },
  {
    id: "service-durations",
    sectionId: "services",
    label: "Service durations & booking rules",
    description: "On-site time, buffers and instant booking per service.",
    keywords: ["duration", "how long", "on-site time", "service buffer", "custom quote", "combined duration"],
  },
  {
    id: "instant-preliminary",
    sectionId: "services",
    label: "Instant preliminary estimate",
    description: "Show a ballpark estimate on the public request form.",
    keywords: [
      "instant preliminary",
      "preliminary estimate",
      "instant estimate",
      "ballpark",
      "request form estimate",
      "auto estimate",
      "inquiry pricing",
    ],
  },
  {
    id: "hero-media",
    sectionId: "landing",
    label: "Website hero image or video",
    description: "The large image or video at the top of your Business Website.",
    keywords: [
      "hero media",
      "hero",
      "showreel",
      "hero image",
      "overlay",
      "media overlay",
      "youtube",
      "landing video",
      "landing hero",
    ],
  },
  {
    id: "logo-size",
    sectionId: "branding",
    label: "Logo size",
    description: "Portal nav logo height.",
    keywords: [
      "logo size",
      "logo height",
      "nav logo",
      "portal logo size",
      "brand logo size",
      "resize logo",
    ],
  },
  {
    id: "landing-logo-size",
    sectionId: "landing",
    label: "Landing logo size",
    description: "Public landing header logo height.",
    keywords: [
      "landing logo size",
      "landing logo",
      "header logo",
      "landing logo height",
    ],
  },
  {
    id: "landing-colors",
    sectionId: "landing",
    label: "Landing colors",
    description: "Landing header and hero background colors.",
    keywords: [
      "landing colors",
      "landing colour",
      "header color",
      "hero background",
      "landing chrome",
      "landing theme",
    ],
  },
  {
    id: "section-visibility",
    sectionId: "new_project_setup",
    label: "Section visibility",
    description: "Which media sections clients see on new projects (defaults).",
    keywords: [
      "section visibility",
      "client sections",
      "hide section",
      "show section",
      "gallery visibility",
      "photos section",
      "videos section",
      "tours section",
      "models section",
      "documents section",
    ],
  },
  {
    id: "3d-models-defaults",
    sectionId: "new_project_setup",
    label: "3D models",
    description: "Default visibility for 3D / Polycam / Sketchfab model sections.",
    keywords: [
      "3d models",
      "3d",
      "models",
      "polycam",
      "sketchfab",
      "matterport",
      "embed",
      "external model",
    ],
  },
  {
    id: "download-quality",
    sectionId: "payments",
    label: "Download quality",
    description: "Clients choose original or compressed when downloading media.",
    keywords: [
      "download quality",
      "compressed download",
      "original download",
      "jpeg quality",
      "media download",
      "zip quality",
      "download size",
    ],
  },
  {
    id: "tax",
    sectionId: "tax",
    label: "Tax information",
    description: "Form W-9 identity fields. The taxpayer identification number is not saved.",
    keywords: [
      "tax",
      "w-9",
      "w9",
      "irs",
      "tax classification",
      "exempt payee",
      "fatca",
      "taxpayer",
    ],
  },
];

const HASH_BY_ENTRY: Record<string, string> = {
  custom_domain: "settings-custom-domain",
  listing_domain: "settings-listing-domain",
  website_domain: "settings-website-domain",
  portfolio: "settings-website-portfolio",
  marketing_kit: "settings-marketing-kit",
  payments: "settings-payments",
  "download-gate": "settings-download-gate",
  "payment-history": "settings-payment-history",
  new_project_setup: "settings-new-project-setup",
  "media-section-defaults": "settings-media-section-defaults",
  "section-visibility": "settings-media-section-defaults",
  "3d-models-defaults": "settings-media-section-defaults",
  "download-quality": "settings-download-gate",
  "instant-preliminary": "settings-instant-preliminary",
  "travel-fees": "settings-travel-fees",
  "instant-booking": "settings-booking",
  "team-availability": "settings-team",
  "service-durations": "settings-service-scheduling",
  "hero-media": "settings-website-appearance",
  "logo-size": "settings-logo-size",
  "landing-logo-size": "settings-landing-logo-size",
  "landing-colors": "settings-landing-colors",
  email: "settings-email",
  "reply-to": "settings-reply-to",
  "from-name": "settings-from-name",
  branding: "settings-colors",
  logo: "settings-logo",
  "portal-background": "settings-portal-background",
  colors: "settings-colors",
  notifications: "settings-notifications",
  landing: "settings-landing",
  services: "settings-service-catalog",
  workflow: "settings-workflow",
  identity: "settings-business",
  "admin-display": "settings-business-name",
  contact: "settings-contact",
  integrations: "settings-integrations",
  automated_emails: "settings-automated-emails",
  staff: "settings-staff",
  tax: "settings-tax",
};

function buildIndex(): SettingsSearchEntry[] {
  const byId = new Map<string, SettingsSearchEntry>();

  for (const section of SETTINGS_SECTIONS) {
    const hash = section.hashes[0] ?? `settings-${section.id}`;
    byId.set(section.id, {
      id: section.id,
      sectionId: section.id,
      label: section.label,
      description: section.description,
      href: `/admin/settings#${hash}`,
      keywords: [section.label, section.description, section.id.replace(/_/g, " ")],
    });
  }

  for (const field of FIELD_ENTRIES) {
    const hash = HASH_BY_ENTRY[field.id] ?? `settings-${field.sectionId}`;
    const existing = byId.get(field.id);
    if (existing) {
      existing.keywords = [...new Set([...existing.keywords, ...field.keywords])];
      existing.label = field.label || existing.label;
      existing.description = field.description || existing.description;
      existing.href = `/admin/settings#${hash}`;
    } else {
      byId.set(field.id, {
        ...field,
        href: `/admin/settings#${hash}`,
      });
    }
  }

  return [...byId.values()];
}

export const SETTINGS_SEARCH_INDEX: SettingsSearchEntry[] = buildIndex();

function scoreSettingsHit(query: string, entry: SettingsSearchEntry): number {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return 0;
  const label = entry.label.toLowerCase();
  const desc = entry.description.toLowerCase();
  const keys = entry.keywords.map((k) => k.toLowerCase());

  if (label === q || keys.some((k) => k === q)) return 300;
  if (label.startsWith(q) || keys.some((k) => k.startsWith(q))) return 200;
  if (label.includes(q) || desc.includes(q) || keys.some((k) => k.includes(q))) return 100;
  // multi-word: every token hits somewhere
  const tokens = q.split(/\s+/).filter(Boolean);
  if (tokens.length > 1 && tokens.every((t) => label.includes(t) || keys.some((k) => k.includes(t)))) {
    return 80;
  }
  return 0;
}

export function searchSettingsIndex(
  query: string,
  limit = 10,
  options?: { includeTax?: boolean }
): SettingsSearchEntry[] {
  const scored = SETTINGS_SEARCH_INDEX.filter(
    (entry) => options?.includeTax || entry.sectionId !== "tax"
  ).map((entry) => ({
    entry,
    score: scoreSettingsHit(query, entry),
  }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.label.localeCompare(b.entry.label));
  return scored.slice(0, limit).map((r) => r.entry);
}
