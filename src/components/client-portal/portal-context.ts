import type { ReactNode } from "react";
import type { VideoPlayback } from "@/lib/video-stream/client";
import type { ProjectPageClientProps } from "@/components/projects/project-page-client";
import type { ClientFavoritesController } from "@/components/projects/use-client-favorites";
import type { VideoGridEntry } from "@/components/projects/video-grid";
import type { MediaAsset, Payment, ProjectQuote, Revision } from "@/lib/types";
import type { VideoReviewListItem } from "@/lib/video-reviews";
import type { PortalFinancialState } from "@/components/client-portal/portal-financial-state";
import type { DeliverableReviewController } from "@/components/projects/media-viewer/use-deliverable-review";
import type { ReviewAssetType } from "@/lib/asset-review-shared";

export type PortalTab = "gallery" | "photos" | "videos" | "tours" | "models" | "marketing" | "files" | "pay";

export const PORTAL_TABS: PortalTab[] = ["gallery", "photos", "videos", "tours", "models", "marketing", "files", "pay"];

export function parsePortalTab(raw: string | null | undefined): PortalTab {
  return PORTAL_TABS.includes(raw as PortalTab) ? (raw as PortalTab) : "gallery";
}

/** A ZIP download started from a custom button; `panel` renders the quality picker + progress. */
export type ZipController = { start: () => void; active: boolean; ready: boolean; panel: ReactNode };

/**
 * Everything the new client portal tabs share. Built once in ClientPortalProject from the same
 * server-scoped props the classic page receives, so both interfaces show the same data.
 */
export type PortalCtx = Required<
  Pick<
    ProjectPageClientProps,
    | "project"
    | "hero"
    | "photos"
    | "videos"
    | "documents"
    | "tours"
    | "models"
    | "payments"
    | "shootProposals"
    | "activities"
    | "quotes"
    | "assetReviews"
    | "mediaFolders"
    | "depositMode"
    | "depositPercent"
    | "depositAmountCents"
    | "allowClientPayInFull"
    | "allowClientProposalChanges"
  >
> & {
  marketingKit: ProjectPageClientProps["marketingKit"];
  /** The business makes payment available as soon as a proposal is approved. */
  payOnApproval: boolean;
  /** Show a proposal / payment the client just changed before the refreshed page data lands. */
  upsertQuote: (quote: ProjectQuote) => void;
  upsertPayment: (payment: Payment) => void;
  revisions: Revision[];
  setRevisions: (updater: (prev: Revision[]) => Revision[]) => void;
  isPreview: boolean;
  isSharedViewer: boolean;
  canViewFinancials: boolean;
  canViewProjectProgress: boolean;
  canAccessVideoReviews: boolean;
  videoSharing?: { canShare: boolean; publicVideoIds: string[] };
  show: { photos: boolean; videos: boolean; tours: boolean; models: boolean; documents: boolean; estimates: boolean; payments: boolean };
  /** What the client gets under the current download rules (status + business setting + project override). */
  clientDownloadsUnlocked: boolean;
  /** Effective for this viewer (business previews may always download). */
  downloadsUnlocked: boolean;
  downloadLockMessage: string | null;
  hasAnyMedia: boolean;
  downloadableFileCount: number;
  favorites?: ClientFavoritesController;
  financial: PortalFinancialState;
  videoEntries: VideoGridEntry[];
  reviewByAssetId: Map<string, VideoReviewListItem>;
  getDownloadUrl: (asset: MediaAsset, thumb?: boolean) => Promise<string | null>;
  /** Video player source with the optional fast-playback stream. */
  getVideoPlayback?: (asset: MediaAsset) => Promise<VideoPlayback | null>;
  handleDownload: (asset: MediaAsset) => Promise<void>;
  handleView: (asset: MediaAsset) => Promise<void>;
  /** Switch tab (pushes history). `params` sets/clears extra query params (e.g. album). */
  goTo: (tab: PortalTab, params?: Record<string, string | null>, hash?: string) => void;
  openMessages: (() => void) | null;
  zipAll: ZipController;
  zipFavorites: ZipController;
  favoriteDownloadCount: number;
  availableTabs: Set<PortalTab>;
  /** tour id → iframe URL resolved on the server (null = provider blocks embedding). */
  tourEmbedUrls?: Record<string, string | null>;
  /** Marketing add-ons the client can see on this project. */
  marketingProducts: ("website" | "social")[];
  /** Anonymous link viewer: token API routes + sign-in link. Null for signed-in viewers. */
  publicLink: PortalPublicLink | null;
  /**
   * Deliverable review (project in review or awaiting payment, for the project's own client):
   * thumbnails open the review viewer and show approved / comment badges. Undefined otherwise.
   */
  review?: PortalReview;
};

export type PortalReview = {
  controller: DeliverableReviewController;
  /** Open the review viewer at this item. */
  open: (type: ReviewAssetType, id: string) => void;
  /** Open the review viewer at the first item that isn't approved yet. */
  openFirstPending: () => void;
};

export type PortalPublicLink = {
  token: string;
  viewCount: number;
  /** `/api/public/link/{token}/media/download` (append `/{assetId}`). */
  downloadApiBase: string;
  thumbnailsEndpoint: string;
  zipApiBase: string;
  /** Sign in and come back to this link (video comments need an account). */
  signInHref: string;
};

export function buildPortalPublicLink(link: { token: string; viewCount: number }): PortalPublicLink {
  const apiBase = `/api/public/link/${encodeURIComponent(link.token)}`;
  return {
    token: link.token,
    viewCount: link.viewCount,
    downloadApiBase: `${apiBase}/media/download`,
    thumbnailsEndpoint: `${apiBase}/media/thumbnails`,
    zipApiBase: `${apiBase}/projects/download-zip`,
    signInHref: `/login?redirect=${encodeURIComponent(`/view/${link.token}?tab=videos`)}`,
  };
}
