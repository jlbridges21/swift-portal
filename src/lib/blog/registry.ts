import type { BlogCardData } from "@/components/blog/blog-card";
import { BLOG_CATEGORIES, type BlogArticle } from "@/lib/blog/types";
import { BLOG_SLUGS } from "@/lib/blog/slugs";
import { formatBlogDate } from "@/lib/blog/format";
import { article as bestRealEstatePhotographySoftware } from "@/content/blog/best-real-estate-photography-software";
import { article as bestDroneBusinessManagementSoftware } from "@/content/blog/best-drone-business-management-software";
import { article as bestAryeoAlternatives } from "@/content/blog/best-aryeo-alternatives";
import { article as bestRealEstatePhotographyDeliverySoftware } from "@/content/blog/best-real-estate-photography-delivery-software";
import { article as bestPhotographyCrmSoftware } from "@/content/blog/best-photography-crm-software";
import { article as bestHdphotohubAlternatives } from "@/content/blog/best-hdphotohub-alternatives";
import { article as bestPhotographyClientPortals } from "@/content/blog/best-photography-client-portals";
import { article as bestPhotoVideoDeliveryPlatforms } from "@/content/blog/best-photo-video-delivery-platforms";
import { article as bestRealEstatePhotographyBookingSoftware } from "@/content/blog/best-real-estate-photography-booking-software";
import { article as shootportalVsAryeoVsHdphotohub } from "@/content/blog/shootportal-vs-aryeo-vs-hdphotohub";
import { article as howToDeliverRealEstatePhotos } from "@/content/blog/how-to-deliver-real-estate-photos";
import { article as realEstatePhotographyAutomation } from "@/content/blog/real-estate-photography-automation";
import { article as howToSendLargeVideoFilesToClients } from "@/content/blog/how-to-send-large-video-files-to-clients";
import { article as howToCreatePhotographyClientPortal } from "@/content/blog/how-to-create-photography-client-portal";
import { article as googleDriveVsDropboxPhotoDelivery } from "@/content/blog/google-drive-vs-dropbox-photo-delivery";
import { article as getPaidBeforeDeliveringRealEstatePhotos } from "@/content/blog/get-paid-before-delivering-real-estate-photos";
import { article as bestPhotographyInvoicingSoftware } from "@/content/blog/best-photography-invoicing-software";
import { article as realEstatePhotographyClientManagement } from "@/content/blog/real-estate-photography-client-management";
import { article as bestVideoReviewApprovalSoftware } from "@/content/blog/best-video-review-approval-software";
import { article as photographyWorkflowAutomation } from "@/content/blog/photography-workflow-automation";
import { article as dronePhotographyPricingGuide } from "@/content/blog/drone-photography-pricing-guide";
import { article as realEstatePhotographyPricingGuide } from "@/content/blog/real-estate-photography-pricing-guide";
import { article as howToStartDronePhotographyBusiness } from "@/content/blog/how-to-start-drone-photography-business";
import { article as howToGetRealEstatePhotographyClients } from "@/content/blog/how-to-get-real-estate-photography-clients";
import { article as howToStartRealEstatePhotographyBusiness } from "@/content/blog/how-to-start-real-estate-photography-business";
import { article as howToSellPropertyWebsitesToAgents } from "@/content/blog/how-to-sell-property-websites-to-agents";
import { article as localSeoForRealEstatePhotographers } from "@/content/blog/local-seo-for-real-estate-photographers";
import { article as bestWebsiteBuilderForRealEstatePhotographers } from "@/content/blog/best-website-builder-for-real-estate-photographers";
import { article as howToPrepareHomeForRealEstatePhotos } from "@/content/blog/how-to-prepare-home-for-real-estate-photos";
import { article as realEstateDronePhotographyPricing } from "@/content/blog/real-estate-drone-photography-pricing";
import { article as howMuchDoesDronePhotographyCost } from "@/content/blog/how-much-does-drone-photography-cost";
import { article as howToShareVideosWithClients } from "@/content/blog/how-to-share-videos-with-clients";
import { article as dropboxVsGooglePhotosForPhotographers } from "@/content/blog/dropbox-vs-google-photos-for-photographers";
import { article as dropboxVsPicdropVsPicTime } from "@/content/blog/dropbox-vs-picdrop-vs-pic-time";
import { article as matterportVsZillow3dHomeVsIguide } from "@/content/blog/matterport-vs-zillow-3d-home-vs-iguide";
import { article as aiCrmForPhotographers } from "@/content/blog/ai-crm-for-photographers";
import { article as photographyEstimateSoftware } from "@/content/blog/photography-estimate-software";
import { article as photographyAccountingSoftware } from "@/content/blog/photography-accounting-software";
import { article as schedulingAppDriveTimeRealEstatePhotographers } from "@/content/blog/scheduling-app-drive-time-real-estate-photographers";
import { article as fastestWayToDeliverRealEstatePhotos } from "@/content/blog/fastest-way-to-deliver-real-estate-photos";
import { article as partX107StudyGuide } from "@/content/blog/part-107-study-guide";
import { article as howToGetPartX107License } from "@/content/blog/how-to-get-part-107-license";
import { article as laancExplained } from "@/content/blog/laanc-explained";
import { article as droneAirspaceClasses } from "@/content/blog/drone-airspace-classes";
import { article as bestDroneForRealEstatePhotography } from "@/content/blog/best-drone-for-real-estate-photography";
import { article as realEstateDronePhotographyTips } from "@/content/blog/real-estate-drone-photography-tips";
import { article as oneAppForBookingAndPhotoDelivery } from "@/content/blog/one-app-for-booking-and-photo-delivery";
import { article as manageMultiplePhotographersOneAccount } from "@/content/blog/manage-multiple-photographers-one-account";
import { article as scheduleBackToBackRealEstateShoots } from "@/content/blog/schedule-back-to-back-real-estate-shoots";
import { article as clientPortalWithContractsAndInvoices } from "@/content/blog/client-portal-with-contracts-and-invoices";
import { article as setUpBookingSystemRealEstatePhotography } from "@/content/blog/set-up-booking-system-real-estate-photography";
import { article as collectDepositsOnlinePhotographers } from "@/content/blog/collect-deposits-online-photographers";
import { article as howToPhotographRealEstate } from "@/content/blog/how-to-photograph-real-estate";
import { article as bestCameraForRealEstatePhotography } from "@/content/blog/best-camera-for-real-estate-photography";
import { article as bestLensForRealEstatePhotography } from "@/content/blog/best-lens-for-real-estate-photography";
import { article as realEstatePhotographyCameraSettings } from "@/content/blog/real-estate-photography-camera-settings";
import { article as hdrRealEstatePhotography } from "@/content/blog/hdr-real-estate-photography";
import { article as flambientPhotography } from "@/content/blog/flambient-photography";
import { article as twilightRealEstatePhotography } from "@/content/blog/twilight-real-estate-photography";
import { article as howToPhotographSmallRooms } from "@/content/blog/how-to-photograph-small-rooms";
import { article as howManyPhotosForRealEstateListing } from "@/content/blog/how-many-photos-for-real-estate-listing";
import { article as googleDriveAlternativeForPhotographers } from "@/content/blog/google-drive-alternative-for-photographers";
import { article as droneRoofInspectionPricing } from "@/content/blog/drone-roof-inspection-pricing";
import { article as droneBusinessIdeas } from "@/content/blog/drone-business-ideas";
import { article as realEstateVideoShotList } from "@/content/blog/real-estate-video-shot-list";
import { article as realEstateReelsVerticalVideo } from "@/content/blog/real-estate-reels-vertical-video";
import { article as howToEditRealEstatePhotosLightroom } from "@/content/blog/how-to-edit-real-estate-photos-lightroom";
import { article as windowPullPhotoshop } from "@/content/blog/window-pull-photoshop";
import { article as bestRealEstatePhotoEditingSoftware } from "@/content/blog/best-real-estate-photo-editing-software";
import { article as outsourcingRealEstatePhotoEditing } from "@/content/blog/outsourcing-real-estate-photo-editing";
import { article as mlsPhotoSizeRequirements } from "@/content/blog/mls-photo-size-requirements";
import { article as virtualStagingForRealEstatePhotographers } from "@/content/blog/virtual-staging-for-real-estate-photographers";
import { article as partX107RecurrentTraining } from "@/content/blog/part-107-recurrent-training";
import { article as droneInsuranceForBusiness } from "@/content/blog/drone-insurance-for-business";
import { article as howMuchDoRealEstatePhotographersMake } from "@/content/blog/how-much-do-real-estate-photographers-make";
import { article as photographyPackages } from "@/content/blog/photography-packages";
import { article as howMuchToChargeForRealEstateVideo } from "@/content/blog/how-much-to-charge-for-real-estate-video";
import { article as howMuchToPaySecondShooter } from "@/content/blog/how-much-to-pay-second-shooter";
import { article as photographyContractTemplate } from "@/content/blog/photography-contract-template";
import { article as photographyDepositAndCancellationPolicy } from "@/content/blog/photography-deposit-and-cancellation-policy";
import { article as latePaymentEmailTemplatesPhotographers } from "@/content/blog/late-payment-email-templates-photographers";
import { article as photographyBusinessTaxDeductions } from "@/content/blog/photography-business-tax-deductions";
import { article as llcForPhotographers } from "@/content/blog/llc-for-photographers";
import { article as photographyBusinessInsurance } from "@/content/blog/photography-business-insurance";
import { article as stripeVsSquareVsPaypalForPhotographers } from "@/content/blog/stripe-vs-square-vs-paypal-for-photographers";
import { article as coldEmailTemplatesRealEstateAgents } from "@/content/blog/cold-email-templates-real-estate-agents";
import { article as instagramForRealEstatePhotographers } from "@/content/blog/instagram-for-real-estate-photographers";
import { article as googleBusinessProfileForPhotographers } from "@/content/blog/google-business-profile-for-photographers";
import { article as howToGetReviewsFromRealEstateAgents } from "@/content/blog/how-to-get-reviews-from-real-estate-agents";
import { article as photographyBusinessNameIdeas } from "@/content/blog/photography-business-name-ideas";
import { article as howToUpsellRealEstateAgents } from "@/content/blog/how-to-upsell-real-estate-agents";
import { article as realEstatePhotographyPortfolio } from "@/content/blog/real-estate-photography-portfolio";
import { article as howToPitchRealEstateBrokerages } from "@/content/blog/how-to-pitch-real-estate-brokerages";
import { article as wetransferAlternativesForPhotographers } from "@/content/blog/wetransfer-alternatives-for-photographers";
import { article as howToWatermarkPhotosForClients } from "@/content/blog/how-to-watermark-photos-for-clients";
import { article as photographySalesSoftware } from "@/content/blog/photography-sales-software";
import { article as frameIoAlternatives } from "@/content/blog/frame-io-alternatives";
import { article as honeybookAlternatives } from "@/content/blog/honeybook-alternatives";
import { article as dubsadoAlternatives } from "@/content/blog/dubsado-alternatives";
import { article as pixiesetAlternatives } from "@/content/blog/pixieset-alternatives";

/**
 * To publish an article: add its module under src/content/blog/, add the slug
 * to BLOG_SLUGS, and list it here. Routes, sitemap, and the index pick it up.
 */
const ARTICLES: readonly BlogArticle[] = [
  bestRealEstatePhotographySoftware,
  bestDroneBusinessManagementSoftware,
  bestAryeoAlternatives,
  bestRealEstatePhotographyDeliverySoftware,
  bestPhotographyCrmSoftware,
  bestHdphotohubAlternatives,
  bestPhotographyClientPortals,
  bestPhotoVideoDeliveryPlatforms,
  bestRealEstatePhotographyBookingSoftware,
  shootportalVsAryeoVsHdphotohub,
  howToDeliverRealEstatePhotos,
  realEstatePhotographyAutomation,
  howToSendLargeVideoFilesToClients,
  howToCreatePhotographyClientPortal,
  googleDriveVsDropboxPhotoDelivery,
  getPaidBeforeDeliveringRealEstatePhotos,
  bestPhotographyInvoicingSoftware,
  realEstatePhotographyClientManagement,
  bestVideoReviewApprovalSoftware,
  photographyWorkflowAutomation,
  dronePhotographyPricingGuide,
  realEstatePhotographyPricingGuide,
  howToStartDronePhotographyBusiness,
  howToGetRealEstatePhotographyClients,
  howToStartRealEstatePhotographyBusiness,
  howToSellPropertyWebsitesToAgents,
  localSeoForRealEstatePhotographers,
  bestWebsiteBuilderForRealEstatePhotographers,
  howToPrepareHomeForRealEstatePhotos,
  realEstateDronePhotographyPricing,
  howMuchDoesDronePhotographyCost,
  howToShareVideosWithClients,
  dropboxVsGooglePhotosForPhotographers,
  dropboxVsPicdropVsPicTime,
  matterportVsZillow3dHomeVsIguide,
  aiCrmForPhotographers,
  photographyEstimateSoftware,
  photographyAccountingSoftware,
  schedulingAppDriveTimeRealEstatePhotographers,
  fastestWayToDeliverRealEstatePhotos,
  partX107StudyGuide,
  howToGetPartX107License,
  laancExplained,
  droneAirspaceClasses,
  bestDroneForRealEstatePhotography,
  realEstateDronePhotographyTips,
  oneAppForBookingAndPhotoDelivery,
  manageMultiplePhotographersOneAccount,
  scheduleBackToBackRealEstateShoots,
  clientPortalWithContractsAndInvoices,
  setUpBookingSystemRealEstatePhotography,
  collectDepositsOnlinePhotographers,
  howToPhotographRealEstate,
  bestCameraForRealEstatePhotography,
  bestLensForRealEstatePhotography,
  realEstatePhotographyCameraSettings,
  hdrRealEstatePhotography,
  flambientPhotography,
  twilightRealEstatePhotography,
  howToPhotographSmallRooms,
  howManyPhotosForRealEstateListing,
  googleDriveAlternativeForPhotographers,
  droneRoofInspectionPricing,
  droneBusinessIdeas,
  realEstateVideoShotList,
  realEstateReelsVerticalVideo,
  howToEditRealEstatePhotosLightroom,
  windowPullPhotoshop,
  bestRealEstatePhotoEditingSoftware,
  outsourcingRealEstatePhotoEditing,
  mlsPhotoSizeRequirements,
  virtualStagingForRealEstatePhotographers,
  partX107RecurrentTraining,
  droneInsuranceForBusiness,
  howMuchDoRealEstatePhotographersMake,
  photographyPackages,
  howMuchToChargeForRealEstateVideo,
  howMuchToPaySecondShooter,
  photographyContractTemplate,
  photographyDepositAndCancellationPolicy,
  latePaymentEmailTemplatesPhotographers,
  photographyBusinessTaxDeductions,
  llcForPhotographers,
  photographyBusinessInsurance,
  stripeVsSquareVsPaypalForPhotographers,
  coldEmailTemplatesRealEstateAgents,
  instagramForRealEstatePhotographers,
  googleBusinessProfileForPhotographers,
  howToGetReviewsFromRealEstateAgents,
  photographyBusinessNameIdeas,
  howToUpsellRealEstateAgents,
  realEstatePhotographyPortfolio,
  howToPitchRealEstateBrokerages,
  wetransferAlternativesForPhotographers,
  howToWatermarkPhotosForClients,
  photographySalesSoftware,
  frameIoAlternatives,
  honeybookAlternatives,
  dubsadoAlternatives,
  pixiesetAlternatives,
];

function validate(list: readonly BlogArticle[]) {
  const seen = new Set<string>();
  const known = new Set<string>(BLOG_SLUGS);
  for (const a of list) {
    if (seen.has(a.slug)) throw new Error(`[blog] duplicate slug: ${a.slug}`);
    if (!known.has(a.slug)) throw new Error(`[blog] slug missing from BLOG_SLUGS: ${a.slug}`);
    seen.add(a.slug);
    const ids = new Set<string>();
    for (const s of a.sections) {
      if (ids.has(s.id) || s.id === "faq") throw new Error(`[blog] duplicate section id "${s.id}" in ${a.slug}`);
      ids.add(s.id);
    }
  }
  for (const a of list) {
    for (const r of a.related) {
      if (!seen.has(r)) throw new Error(`[blog] ${a.slug} lists unknown related article: ${r}`);
    }
  }
  if (list.filter((a) => a.featured).length > 1) throw new Error("[blog] more than one featured article");
}
validate(ARTICLES);

/** Newest first; ties keep registry (priority) order. */
const SORTED = [...ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export function getAllArticles(): readonly BlogArticle[] {
  return SORTED;
}

export function getArticle(slug: string): BlogArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): BlogArticle {
  return ARTICLES.find((a) => a.featured) ?? SORTED[0];
}

export function getCategoryLabel(slug: string): string {
  return BLOG_CATEGORIES.find((c) => c.slug === slug)?.label ?? "Articles";
}

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export function categoryPath(slug: string): `/blog/category/${string}` {
  return `/blog/category/${slug}`;
}

export function getCategory(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}

/** Newest first. */
export function getArticlesInCategory(slug: string): readonly BlogArticle[] {
  return SORTED.filter((a) => a.category === slug);
}

/** Categories with at least one article: the only hubs that render, and the only ones in the sitemap. */
export function getPublishedCategories(): readonly BlogCategory[] {
  return BLOG_CATEGORIES.filter((c) => ARTICLES.some((a) => a.category === c.slug));
}

export function getCategoryCounts() {
  return BLOG_CATEGORIES.map((c) => ({
    slug: c.slug,
    label: c.label,
    count: ARTICLES.filter((a) => a.category === c.slug).length,
  })).filter((c) => c.count > 0);
}

export function toCardData(a: BlogArticle): BlogCardData {
  return {
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    categorySlug: a.category,
    categoryLabel: getCategoryLabel(a.category),
    readingMinutes: a.readingMinutes,
    publishedAt: a.publishedAt,
    publishedLabel: formatBlogDate(a.publishedAt),
    updatedAt: a.updatedAt,
    updatedLabel: a.updatedAt ? formatBlogDate(a.updatedAt) : undefined,
    cover: { variant: a.cover.variant, label: a.cover.label, tint: a.cover.tint },
  };
}

/** Explicit `related` first, then same-category articles, capped at `limit`. */
export function getRelatedArticles(a: BlogArticle, limit = 3): BlogArticle[] {
  const out: BlogArticle[] = [];
  for (const slug of a.related) {
    const r = getArticle(slug);
    if (r && r.slug !== a.slug) out.push(r);
  }
  for (const r of SORTED) {
    if (out.length >= limit) break;
    if (r.slug !== a.slug && r.category === a.category && !out.includes(r)) out.push(r);
  }
  return out.slice(0, limit);
}
