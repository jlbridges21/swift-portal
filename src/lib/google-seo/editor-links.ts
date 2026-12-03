/** Business Website editor deep links (client-safe). Section ids come from the editor's SettingsCollapsible ids. */
const BASE = "/admin/sites/business";

export const EDITOR_ANCHOR_HREFS = {
  appearance: `${BASE}#settings-website-appearance`,
  homepage: `${BASE}#settings-website-homepage`,
  portfolio: `${BASE}#settings-website-portfolio`,
  about: `${BASE}#settings-website-about`,
  faq: `${BASE}#settings-website-faq`,
  serviceAreas: `${BASE}#settings-website-service-areas`,
  contact: `${BASE}#settings-website-contact`,
  advanced: `${BASE}#settings-website-advanced`,
} as const;
