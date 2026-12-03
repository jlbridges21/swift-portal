/** Client-safe constants (no imports). */
/**
 * Google's documented defaults for an approved project (reference only; see docs/GOOGLE-BUSINESS-PROFILE.md):
 * 300 queries per minute per project for the Business Profile APIs, and 10 edits per minute per
 * location. ShootPortal's own budgets below stay well under them.
 */
export const GBP_DOCUMENTED_LIMITS = {
  queriesPerMinutePerProject: 300,
  editsPerMinutePerLocation: 10,
  descriptionMaxChars: 750,
  serviceAreaPlacesMax: 20,
  reviewReplyMaxBytes: 4096,
  postSummaryMaxChars: 1500,
  reviewsPageSizeMax: 50,
  photoMinBytes: 10 * 1024,
  photoMaxBytes: 5 * 1024 * 1024,
  photoMinPx: 250,
  performanceHistoryMonths: 18,
} as const;
