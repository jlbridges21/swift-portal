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

// Scheduled articles (December 2026 to January 2027): each goes live on its publishedAt day.
import { article as djiDroneBanExplained } from "@/content/blog/dji-drone-ban-explained";
import { article as airbnbVacationRentalPhotography } from "@/content/blog/airbnb-vacation-rental-photography";
import { article as dronePilotSalary } from "@/content/blog/drone-pilot-salary";
import { article as howToRegisterDroneFaa } from "@/content/blog/how-to-register-drone-faa";
import { article as videographyPricingGuide } from "@/content/blog/videography-pricing-guide";
import { article as lightroomPresetsRealEstate } from "@/content/blog/lightroom-presets-real-estate";
import { article as trustCertificateDroneTest } from "@/content/blog/trust-certificate-drone-test";
import { article as remoteIdDroneRequirements } from "@/content/blog/remote-id-drone-requirements";
import { article as howToMakeFloorPlansRealEstate } from "@/content/blog/how-to-make-floor-plans-real-estate";
import { article as howToMakeVirtualTour } from "@/content/blog/how-to-make-virtual-tour";
import { article as droneVideographyPricing } from "@/content/blog/drone-videography-pricing";
import { article as howToGetDronePhotographyClients } from "@/content/blog/how-to-get-drone-photography-clients";
import { article as doYouNeedLicenseToFlyDrone } from "@/content/blog/do-you-need-license-to-fly-drone";
import { article as flyDroneOverPrivateProperty } from "@/content/blog/fly-drone-over-private-property";
import { article as commercialRealEstatePhotography } from "@/content/blog/commercial-real-estate-photography";
import { article as howToStartVideographyBusiness } from "@/content/blog/how-to-start-videography-business";
import { article as howToMeasureSquareFootage } from "@/content/blog/how-to-measure-square-footage";
import { article as realEstatePhotoCopyright } from "@/content/blog/real-estate-photo-copyright";
import { article as aiToolsRealEstatePhotographers } from "@/content/blog/ai-tools-real-estate-photographers";
import { article as bestLaancApps } from "@/content/blog/best-laanc-apps";
import { article as zillowShowcaseForPhotographers } from "@/content/blog/zillow-showcase-for-photographers";
import { article as constructionDronePhotography } from "@/content/blog/construction-drone-photography";
import { article as luxuryRealEstatePhotography } from "@/content/blog/luxury-real-estate-photography";
import { article as startRealEstateMediaCompany } from "@/content/blog/start-real-estate-media-company";
import { article as dronePhotographyWebsite } from "@/content/blog/drone-photography-website";
import { article as partX107NightFlyingRules } from "@/content/blog/part-107-night-flying-rules";
import { article as droneLawsByState } from "@/content/blog/drone-laws-by-state";
import { article as howToFlyADroneBeginners } from "@/content/blog/how-to-fly-a-drone-beginners";
import { article as hireTrainRealEstatePhotographers } from "@/content/blog/hire-train-real-estate-photographers";
import { article as matterportAlternatives } from "@/content/blog/matterport-alternatives";
import { article as realEstatePhotographyEquipmentList } from "@/content/blog/real-estate-photography-equipment-list";
import { article as aiRealEstatePhotoEditing } from "@/content/blog/ai-real-estate-photo-editing";
import { article as howLongRealEstatePhotoShoot } from "@/content/blog/how-long-real-estate-photo-shoot";
import { article as commercialDronePhotographyPricing } from "@/content/blog/commercial-drone-photography-pricing";
import { article as apartmentMultifamilyPhotography } from "@/content/blog/apartment-multifamily-photography";
import { article as howToGetVideographyClients } from "@/content/blog/how-to-get-videography-clients";
import { article as realEstatePhotographyBusinessPlanTemplate } from "@/content/blog/real-estate-photography-business-plan-template";
import { article as droneFlightLogApps } from "@/content/blog/drone-flight-log-apps";
import { article as dayToDuskPhotoshop } from "@/content/blog/day-to-dusk-photoshop";
import { article as best360CameraRealEstate } from "@/content/blog/best-360-camera-real-estate";
import { article as partX107WaiverHowToApply } from "@/content/blog/part-107-waiver-how-to-apply";
import { article as droneBusinessNameIdeas } from "@/content/blog/drone-business-name-ideas";
import { article as honeybookPricing } from "@/content/blog/honeybook-pricing";
import { article as realEstatePhotographyIphone } from "@/content/blog/real-estate-photography-iphone";
import { article as aryeoPricing } from "@/content/blog/aryeo-pricing";
import { article as royaltyFreeMusicRealEstateVideo } from "@/content/blog/royalty-free-music-real-estate-video";
import { article as cinematicDroneShots } from "@/content/blog/cinematic-drone-shots";
import { article as matterportPricing } from "@/content/blog/matterport-pricing";
import { article as hdphotohubPricing } from "@/content/blog/hdphotohub-pricing";
import { article as tonomoReview } from "@/content/blog/tonomo-review";
import { article as spiroReview } from "@/content/blog/spiro-review";
import { article as bestDroneForRoofInspections } from "@/content/blog/best-drone-for-roof-inspections";
import { article as realEstatePhotographyMistakes } from "@/content/blog/real-estate-photography-mistakes";
import { article as photographerContractorAgreement } from "@/content/blog/photographer-contractor-agreement";
import { article as interiorDesignPhotography } from "@/content/blog/interior-design-photography";
import { article as dronePanoramaRealEstate } from "@/content/blog/drone-panorama-real-estate";
import { article as mlsPhotoRules } from "@/content/blog/mls-photo-rules";
import { article as photographerMarketingFlyerTemplates } from "@/content/blog/photographer-marketing-flyer-templates";
import { article as droneAltitudeLimit400Feet } from "@/content/blog/drone-altitude-limit-400-feet";
import { article as calendlyAlternativesForPhotographers } from "@/content/blog/calendly-alternatives-for-photographers";
import { article as droneMappingSoftware } from "@/content/blog/drone-mapping-software";
import { article as djiVideoSettings } from "@/content/blog/dji-video-settings";
import { article as architecturalPhotographyTips } from "@/content/blog/architectural-photography-tips";
import { article as golfCourseDroneFlyovers } from "@/content/blog/golf-course-drone-flyovers";
import { article as realEstatePhotographyFranchise } from "@/content/blog/real-estate-photography-franchise";
import { article as skyReplacementRealEstate } from "@/content/blog/sky-replacement-real-estate";
import { article as photographerReferralProgramIdeas } from "@/content/blog/photographer-referral-program-ideas";
import { article as newConstructionPhotography } from "@/content/blog/new-construction-photography";
import { article as droneOperationsOverPeople } from "@/content/blog/drone-operations-over-people";
import { article as b4uflyAppGuide } from "@/content/blog/b4ufly-app-guide";
import { article as droneWindLimits } from "@/content/blog/drone-wind-limits";
import { article as djiCareRefreshWorthIt } from "@/content/blog/dji-care-refresh-worth-it";
import { article as thermalDroneInspections } from "@/content/blog/thermal-drone-inspections";
import { article as realEstateVideoEditingSoftware } from "@/content/blog/real-estate-video-editing-software";
import { article as exteriorRealEstatePhotography } from "@/content/blog/exterior-real-estate-photography";
import { article as removeClutterRealEstatePhotos } from "@/content/blog/remove-clutter-real-estate-photos";
import { article as doProfessionalPhotosSellHomesFaster } from "@/content/blog/do-professional-photos-sell-homes-faster";
import { article as realEstatePhotographyContractorPlatforms } from "@/content/blog/real-estate-photography-contractor-platforms";
import { article as colorGradeDjiDLog } from "@/content/blog/color-grade-dji-d-log";
import { article as salesTaxPhotographyServices } from "@/content/blog/sales-tax-photography-services";
import { article as pixiesetPricing } from "@/content/blog/pixieset-pricing";
import { article as agentIntroVideoScripts } from "@/content/blog/agent-intro-video-scripts";
import { article as droneCrashFlyawayWhatToDo } from "@/content/blog/drone-crash-flyaway-what-to-do";
import { article as droneHyperlapse } from "@/content/blog/drone-hyperlapse";
import { article as realEstatePhotographyStatistics } from "@/content/blog/real-estate-photography-statistics";
import { article as hotelHospitalityPhotography } from "@/content/blog/hotel-hospitality-photography";
import { article as acuityVsCalendlyPhotographers } from "@/content/blog/acuity-vs-calendly-photographers";
import { article as flyDroneNationalParks } from "@/content/blog/fly-drone-national-parks";
import { article as realEstatePhotographyBadWeather } from "@/content/blog/real-estate-photography-bad-weather";
import { article as bestNdFiltersDrone } from "@/content/blog/best-nd-filters-drone";
import { article as facebookAdsRealEstatePhotographers } from "@/content/blog/facebook-ads-real-estate-photographers";
import { article as emailNewsletterRealEstatePhotographers } from "@/content/blog/email-newsletter-real-estate-photographers";
import { article as quickbooksForPhotographers } from "@/content/blog/quickbooks-for-photographers";
import { article as weddingDroneVideography } from "@/content/blog/wedding-drone-videography";
import { article as bestTripodRealEstatePhotography } from "@/content/blog/best-tripod-real-estate-photography";
import { article as bestFlashRealEstatePhotography } from "@/content/blog/best-flash-real-estate-photography";
import { article as photographPoolsOutdoorAmenities } from "@/content/blog/photograph-pools-outdoor-amenities";
import { article as agriculturalDroneBusiness } from "@/content/blog/agricultural-drone-business";
import { article as droneRainColdWeather } from "@/content/blog/drone-rain-cold-weather";
import { article as droneBatteryCare } from "@/content/blog/drone-battery-care";
// Scheduled one a day, January 6 to 31, 2027 (conversion batch).
import { article as freeCrmForPhotographers } from "@/content/blog/free-crm-for-photographers";
import { article as honeybookVsDubsado } from "@/content/blog/honeybook-vs-dubsado";
import { article as travelFeeBasedOnDriveTime } from "@/content/blog/travel-fee-based-on-drive-time";
import { article as docusignAlternativesForPhotographers } from "@/content/blog/docusign-alternatives-for-photographers";
import { article as howToGetClientFeedbackOnVideo } from "@/content/blog/how-to-get-client-feedback-on-video";
import { article as competeWithCheapRealEstatePhotographers } from "@/content/blog/compete-with-cheap-real-estate-photographers";
import { article as passCreditCardFeesToClients } from "@/content/blog/pass-credit-card-fees-to-clients";
import { article as photographyCrmFeatures } from "@/content/blog/photography-crm-features";
import { article as clientsBookOnlineWithoutAccount } from "@/content/blog/clients-book-online-without-account";
import { article as vimeoReviewVsFrameIoVsDropboxReplay } from "@/content/blog/vimeo-review-vs-frame-io-vs-dropbox-replay";
import { article as realtorWontPayPhotographer } from "@/content/blog/realtor-wont-pay-photographer";
import { article as paymentLinkWhenQuoteApproved } from "@/content/blog/payment-link-when-quote-approved";
import { article as howManyShootsPerDayRealEstatePhotographer } from "@/content/blog/how-many-shoots-per-day-real-estate-photographer";
import { article as whiteLabelPhotoDelivery } from "@/content/blog/white-label-photo-delivery";
import { article as propertyWebsiteForEveryListing } from "@/content/blog/property-website-for-every-listing";
import { article as videoApprovalWorkflow } from "@/content/blog/video-approval-workflow";
import { article as sendW9ToBrokerage } from "@/content/blog/send-w9-to-brokerage";
import { article as realEstatePhotographyTurnaroundTime } from "@/content/blog/real-estate-photography-turnaround-time";
import { article as narSettlementRealEstatePhotographers } from "@/content/blog/nar-settlement-real-estate-photographers";
import { article as bookingLinkWithAvailableTimes } from "@/content/blog/booking-link-with-available-times";
import { article as mergeHdrInBrowser } from "@/content/blog/merge-hdr-in-browser";
import { article as whatAgentsLookForInAPhotographer } from "@/content/blog/what-agents-look-for-in-a-photographer";
import { article as realEstatePhotoRevisionRequests } from "@/content/blog/real-estate-photo-revision-requests";
import { article as zeitviewPilotReview } from "@/content/blog/zeitview-pilot-review";
import { article as fpvRealEstateVideo } from "@/content/blog/fpv-real-estate-video";
import { article as howToDeliver4kVideoToClients } from "@/content/blog/how-to-deliver-4k-video-to-clients";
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
  djiDroneBanExplained,
  airbnbVacationRentalPhotography,
  dronePilotSalary,
  howToRegisterDroneFaa,
  videographyPricingGuide,
  lightroomPresetsRealEstate,
  trustCertificateDroneTest,
  remoteIdDroneRequirements,
  howToMakeFloorPlansRealEstate,
  howToMakeVirtualTour,
  droneVideographyPricing,
  howToGetDronePhotographyClients,
  doYouNeedLicenseToFlyDrone,
  flyDroneOverPrivateProperty,
  commercialRealEstatePhotography,
  howToStartVideographyBusiness,
  howToMeasureSquareFootage,
  realEstatePhotoCopyright,
  aiToolsRealEstatePhotographers,
  bestLaancApps,
  zillowShowcaseForPhotographers,
  constructionDronePhotography,
  luxuryRealEstatePhotography,
  startRealEstateMediaCompany,
  dronePhotographyWebsite,
  partX107NightFlyingRules,
  droneLawsByState,
  howToFlyADroneBeginners,
  hireTrainRealEstatePhotographers,
  matterportAlternatives,
  realEstatePhotographyEquipmentList,
  aiRealEstatePhotoEditing,
  howLongRealEstatePhotoShoot,
  commercialDronePhotographyPricing,
  apartmentMultifamilyPhotography,
  howToGetVideographyClients,
  realEstatePhotographyBusinessPlanTemplate,
  droneFlightLogApps,
  dayToDuskPhotoshop,
  best360CameraRealEstate,
  partX107WaiverHowToApply,
  droneBusinessNameIdeas,
  honeybookPricing,
  realEstatePhotographyIphone,
  aryeoPricing,
  royaltyFreeMusicRealEstateVideo,
  cinematicDroneShots,
  matterportPricing,
  hdphotohubPricing,
  tonomoReview,
  spiroReview,
  bestDroneForRoofInspections,
  realEstatePhotographyMistakes,
  photographerContractorAgreement,
  interiorDesignPhotography,
  dronePanoramaRealEstate,
  mlsPhotoRules,
  photographerMarketingFlyerTemplates,
  droneAltitudeLimit400Feet,
  calendlyAlternativesForPhotographers,
  droneMappingSoftware,
  djiVideoSettings,
  architecturalPhotographyTips,
  golfCourseDroneFlyovers,
  realEstatePhotographyFranchise,
  skyReplacementRealEstate,
  photographerReferralProgramIdeas,
  newConstructionPhotography,
  droneOperationsOverPeople,
  b4uflyAppGuide,
  droneWindLimits,
  djiCareRefreshWorthIt,
  thermalDroneInspections,
  realEstateVideoEditingSoftware,
  exteriorRealEstatePhotography,
  removeClutterRealEstatePhotos,
  doProfessionalPhotosSellHomesFaster,
  realEstatePhotographyContractorPlatforms,
  colorGradeDjiDLog,
  salesTaxPhotographyServices,
  pixiesetPricing,
  agentIntroVideoScripts,
  droneCrashFlyawayWhatToDo,
  droneHyperlapse,
  realEstatePhotographyStatistics,
  hotelHospitalityPhotography,
  acuityVsCalendlyPhotographers,
  flyDroneNationalParks,
  realEstatePhotographyBadWeather,
  bestNdFiltersDrone,
  facebookAdsRealEstatePhotographers,
  emailNewsletterRealEstatePhotographers,
  quickbooksForPhotographers,
  weddingDroneVideography,
  bestTripodRealEstatePhotography,
  bestFlashRealEstatePhotography,
  photographPoolsOutdoorAmenities,
  agriculturalDroneBusiness,
  droneRainColdWeather,
  droneBatteryCare,
  freeCrmForPhotographers,
  honeybookVsDubsado,
  travelFeeBasedOnDriveTime,
  docusignAlternativesForPhotographers,
  howToGetClientFeedbackOnVideo,
  competeWithCheapRealEstatePhotographers,
  passCreditCardFeesToClients,
  photographyCrmFeatures,
  clientsBookOnlineWithoutAccount,
  vimeoReviewVsFrameIoVsDropboxReplay,
  realtorWontPayPhotographer,
  paymentLinkWhenQuoteApproved,
  howManyShootsPerDayRealEstatePhotographer,
  whiteLabelPhotoDelivery,
  propertyWebsiteForEveryListing,
  videoApprovalWorkflow,
  sendW9ToBrokerage,
  realEstatePhotographyTurnaroundTime,
  narSettlementRealEstatePhotographers,
  bookingLinkWithAvailableTimes,
  mergeHdrInBrowser,
  whatAgentsLookForInAPhotographer,
  realEstatePhotoRevisionRequests,
  zeitviewPilotReview,
  fpvRealEstateVideo,
  howToDeliver4kVideoToClients,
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

/** Newest first; ties keep registry (priority) order. Includes scheduled (future-dated) articles. */
const SORTED = [...ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

/**
 * Scheduled publishing. An article goes live at 12:00 UTC (6 a.m. Central) on its `publishedAt`
 * day and is invisible everywhere public until then: index, hubs, related lists, sitemap, RSS,
 * llms.txt. Its URL shows a "coming soon" page (noindex) so early internal links never 404.
 * Marketing pages render per request or revalidate every few minutes, so nothing has to be
 * deployed on publish day.
 */
export function publishMoment(day: string): number {
  return Date.parse(`${day}T12:00:00Z`);
}

export function isPublished(a: Pick<BlogArticle, "publishedAt">, now: number = Date.now()): boolean {
  return publishMoment(a.publishedAt) <= now;
}

const live = (now = Date.now()) => SORTED.filter((a) => isPublished(a, now));

/** Published articles, newest first. */
export function getAllArticles(): readonly BlogArticle[] {
  return live();
}

/** Every article including scheduled ones (quality gate, platform analytics). */
export function getEveryArticle(): readonly BlogArticle[] {
  return SORTED;
}

/** A published article. Scheduled articles return undefined (see getScheduledArticle). */
export function getArticle(slug: string): BlogArticle | undefined {
  const a = ARTICLES.find((x) => x.slug === slug);
  return a && isPublished(a) ? a : undefined;
}

/** Any article by slug, published or not (platform analytics, OG images). */
export function getArticleAnyStatus(slug: string): BlogArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** An article that exists but whose publish moment hasn't arrived yet. */
export function getScheduledArticle(slug: string): BlogArticle | undefined {
  const a = ARTICLES.find((x) => x.slug === slug);
  return a && !isPublished(a) ? a : undefined;
}

/** Published articles that went live on the given UTC calendar day (for the daily IndexNow ping). */
export function getArticlesPublishedOn(day: string): readonly BlogArticle[] {
  return live().filter((a) => a.publishedAt === day);
}

export function getFeaturedArticle(): BlogArticle {
  const all = live();
  return all.find((a) => a.featured) ?? all[0];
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
  return live().filter((a) => a.category === slug);
}

/** Categories with at least one article: the only hubs that render, and the only ones in the sitemap. */
export function getPublishedCategories(): readonly BlogCategory[] {
  const all = live();
  return BLOG_CATEGORIES.filter((c) => all.some((a) => a.category === c.slug));
}

export function getCategoryCounts() {
  const all = live();
  return BLOG_CATEGORIES.map((c) => ({
    slug: c.slug,
    label: c.label,
    count: all.filter((a) => a.category === c.slug).length,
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
  for (const r of live()) {
    if (out.length >= limit) break;
    if (r.slug !== a.slug && r.category === a.category && !out.includes(r)) out.push(r);
  }
  return out.slice(0, limit);
}
