/**
 * Business Profile tab data for page render — cache only (never calls Google while the page loads;
 * the client refreshes stale sections through the API).
 */
import { loadGbpConnection, recentChanges, readGbpCache, GbpSetupRequiredError, type ChangeLogEntry } from "@/lib/google-business-profile/connection-store";
import { connectionView } from "@/lib/google-business-profile/service";
import { photoCandidates, suggestPhotoUpdate } from "@/lib/google-business-profile/content";
import { buildSyncRows, evaluateChecklist, gbpRecommendations, type ShootPortalSide } from "@/lib/google-business-profile/model";
import type { AutoChecklistItem, GbpConnectionView, GbpProfileView, GbpRecommendation, MediaView, ReviewsView, SuggestedPhotoUpdate, SyncRow } from "@/lib/google-business-profile/types";
import type { WizardState } from "@/lib/google-business-profile/wizard";
import type { PreparedBusinessInfo } from "@/lib/google-seo/types";

export type GbpManagementData = {
  connection: GbpConnectionView;
  sp: ShootPortalSide;
  profile: GbpProfileView | null;
  profileStale: boolean;
  sync: SyncRow[];
  checklist: AutoChecklistItem[];
  recommendations: GbpRecommendation[];
  reviewsSummary: { averageRating: number | null; total: number | null; unanswered: number; fetchedAt: string } | null;
  photoSuggestion: SuggestedPhotoUpdate | null;
  changes: ChangeLogEntry[];
};

export function shootPortalSide(prepared: PreparedBusinessInfo, wizard: WizardState): ShootPortalSide {
  const slugs = wizard.areaSlugs ?? prepared.suggestedAreaSlugs;
  return {
    name: prepared.name,
    phone: prepared.phone,
    website: prepared.website,
    description: wizard.description ?? prepared.generatedDescription,
    descriptionIsDraft: wizard.description !== null,
    primaryCategory: wizard.primaryCategory || prepared.categories.primary?.name || "",
    secondaryCategories: wizard.secondaryCategories.length || wizard.primaryCategory ? wizard.secondaryCategories : prepared.categories.secondary.map((c) => c.name),
    areaNames: slugs
      .map((s) => prepared.areas.find((a) => a.slug === s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a))
      .slice(0, 20)
      .map((a) => `${a.city}, ${a.stateAbbr}`),
    services: prepared.services,
  };
}

export async function loadGbpManagement(businessId: string, prepared: PreparedBusinessInfo, wizard: WizardState): Promise<GbpManagementData> {
  const sp = shootPortalSide(prepared, wizard);
  let row = null;
  let setupRequired = false;
  try {
    row = await loadGbpConnection(businessId);
  } catch (e) {
    if (e instanceof GbpSetupRequiredError) setupRequired = true;
    else throw e;
  }
  const connection = connectionView(row, setupRequired, businessId);
  const empty: GbpManagementData = {
    connection,
    sp,
    profile: null,
    profileStale: false,
    sync: [],
    checklist: evaluateChecklist({ profile: null, sp, media: null, manual: wizard.checklist }),
    recommendations: [],
    reviewsSummary: null,
    photoSuggestion: null,
    changes: [],
  };
  if (!row || row.status !== "connected" || !row.location_name) return empty;

  const loc = row.location_name;
  const [profileHit, mediaHit, reviewsHit, cands, changes] = await Promise.all([
    readGbpCache<GbpProfileView>(businessId, loc, "profile", { allowStale: true }),
    readGbpCache<MediaView>(businessId, loc, "media", { allowStale: true }),
    readGbpCache<ReviewsView>(businessId, loc, "reviews", { allowStale: true }),
    photoCandidates(businessId, loc).catch(() => []),
    recentChanges(businessId, 15).catch(() => []),
  ]);
  const profile = profileHit?.payload ?? null;
  const reviews = reviewsHit?.payload ?? null;
  const unanswered = reviews ? reviews.reviews.filter((r) => !r.reply).length : 0;
  const photoSuggestion = suggestPhotoUpdate(cands);
  const sync = profile ? buildSyncRows(sp, profile) : [];
  return {
    ...empty,
    profile,
    profileStale: Boolean(profileHit && Date.parse(profileHit.expiresAt) < Date.now()),
    sync,
    checklist: evaluateChecklist({ profile, sp, media: mediaHit ? { business: mediaHit.payload.business } : null, manual: wizard.checklist }),
    recommendations: profile
      ? gbpRecommendations({
          profile,
          sync,
          unansweredReviews: reviews ? unanswered : null,
          photoSuggestion,
          businessPhotoCount: mediaHit ? mediaHit.payload.business.filter((m) => m.category !== "PROFILE" && m.category !== "LOGO").length : null,
        })
      : [],
    reviewsSummary: reviews ? { averageRating: reviews.averageRating, total: reviews.totalReviewCount, unanswered, fetchedAt: reviews.fetchedAt } : null,
    photoSuggestion,
    changes,
  };
}
