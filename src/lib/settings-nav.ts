export const SETTINGS_SECTION_IDS = [
  "identity",
  "branding",
  "landing",
  "contact",
  "email",
  "custom_domain",
  "marketing_kit",
  "automated_emails",
  "new_project_setup",
  "payments",
  "services",
  "booking",
  "team",
  "team_pay",
  "workflow",
  "notifications",
  "integrations",
  "tax",
  "staff",
] as const;

export type SettingsSectionId = (typeof SETTINGS_SECTION_IDS)[number];

export type SettingsSection = {
  id: SettingsSectionId;
  label: string;
  description: string;
  hashes: string[];
};

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: "identity",
    label: "Business Identity",
    description: "Name, portal title, legal copy, and public links.",
    hashes: ["settings-business-name", "settings-business"],
  },
  {
    id: "branding",
    label: "Branding & Colors",
    description: "Logo, favicon, and brand colors used across the portal.",
    hashes: ["settings-logo", "settings-colors", "settings-favicon", "settings-email-logo", "settings-document-logo"],
  },
  {
    id: "landing",
    label: "Business Website",
    description: "Your public website: template, homepage, portfolio, contact and booking.",
    hashes: ["settings-website", "settings-landing"],
  },
  {
    id: "contact",
    label: "Contact Information",
    description: "Email, phone, website, and mailing address.",
    hashes: ["settings-contact", "settings-timezone", "settings-document-address"],
  },
  {
    id: "email",
    label: "Email Sender",
    description: "Sender identity, Resend domain, and diagnostics.",
    hashes: ["settings-email", "settings-reply-to", "settings-from-name"],
  },
  {
    id: "custom_domain",
    label: "Use your own web address",
    description:
      "Your business website (www.yourstudio.com), client portal (portal.yourstudio.com) and property website (listings.yourstudio.com) addresses.",
    hashes: ["settings-custom-domain", "settings-website-domain", "settings-listing-domain"],
  },
  {
    id: "marketing_kit",
    label: "Marketing Kit",
    description: "Property websites and social media kits: included or paid, prices, client permissions.",
    hashes: ["settings-marketing-kit"],
  },
  {
    id: "automated_emails",
    label: "Automated Emails",
    description: "Subject and body for client-facing workflow emails.",
    hashes: ["settings-automated-emails"],
  },
  {
    id: "new_project_setup",
    label: "New project setup",
    description: "Defaults applied when a new project is created.",
    hashes: ["settings-media-section-defaults", "settings-new-project-setup"],
  },
  {
    id: "payments",
    label: "Payments",
    description: "Connect Stripe so clients pay you directly.",
    hashes: ["settings-payments", "settings-bank-payments", "settings-card-fee", "settings-download-gate", "settings-payment-history"],
  },
  {
    id: "services",
    label: "Services",
    description: "Catalog, prices, durations, booking rules and travel fees.",
    hashes: [
      "settings-services",
      "settings-instant-preliminary",
      "settings-service-catalog",
      "settings-service-scheduling",
      "settings-travel-fees",
    ],
  },
  {
    id: "booking",
    label: "Instant Booking",
    description: "Let clients book shoots: availability, calendars, travel and booking rules.",
    hashes: [
      "settings-booking",
      "settings-booking-mode",
      "settings-booking-calendars",
      "settings-booking-destination",
      "settings-booking-hours",
      "settings-booking-travel-behavior",
      "settings-booking-event",
    ],
  },
  {
    id: "team",
    label: "Team & Availability",
    description: "Photographers, photos, working hours, service areas and how they appear to clients.",
    hashes: ["settings-team"],
  },
  {
    id: "team_pay",
    label: "Team pay",
    description: "Pay plans, pay periods and what you owe each team member for their shoots.",
    hashes: ["settings-team-pay"],
  },
  {
    id: "workflow",
    label: "Workflow Automation",
    description: "Stage actions, reminders, and proposal defaults.",
    hashes: ["settings-workflow"],
  },
  {
    id: "notifications",
    label: "Notifications",
    description: "In-app, email, and push channels per event.",
    hashes: ["settings-notifications"],
  },
  {
    id: "integrations",
    label: "Integrations",
    description: "GoHighLevel.",
    hashes: ["settings-integrations"],
  },
  {
    id: "tax",
    label: "Tax information",
    description: "Form W-9 identity fields. The taxpayer identification number is not saved.",
    hashes: ["settings-tax"],
  },
  {
    id: "staff",
    label: "Staff & Permissions",
    description: "Invite teammates and set what each staff member can do.",
    hashes: ["settings-staff", "settings-staff-permissions"],
  },
];

export function visibleSettingsSections(includeTax: boolean): SettingsSection[] {
  return includeTax ? SETTINGS_SECTIONS : SETTINGS_SECTIONS.filter((section) => section.id !== "tax");
}

export function sectionForHash(hash: string): SettingsSectionId | null {
  const normalized = hash.replace(/^#/, "").trim();
  if (!normalized) return null;
  // Exact matches win over prefix matches: "settings-website-domain" belongs to the domain
  // section, even though the Business Website section claims "settings-website-*" deep links.
  const exact = SETTINGS_SECTIONS.find((section) => section.hashes.includes(normalized));
  if (exact) return exact.id;
  for (const section of SETTINGS_SECTIONS) {
    if (section.hashes.some((h) => normalized.startsWith(`${h}-`))) {
      return section.id;
    }
  }
  return null;
}
