import type { MediaAsset, Tour } from "@/lib/types";
import type { ReviewAssetType } from "@/lib/asset-review-shared";
import type { ReviewRef } from "@/components/projects/media-viewer/use-deliverable-review";

/** One slide in the shared viewer: photos and videos play inline; tours and documents show a card. */
export type MediaViewerItem =
  | { kind: "photo"; asset: MediaAsset }
  | { kind: "video"; asset: MediaAsset }
  | { kind: "document"; asset: MediaAsset }
  | { kind: "tour"; tour: Tour };

export function viewerItemId(item: MediaViewerItem): string {
  return item.kind === "tour" ? item.tour.id : item.asset.id;
}

export function viewerItemType(item: MediaViewerItem): ReviewAssetType {
  return item.kind;
}

export function viewerItemRef(item: MediaViewerItem): ReviewRef {
  return { type: item.kind, id: viewerItemId(item) };
}

/** "Photo", "Video", "360 tour", "Document" (the review UI never shows file names). */
export function viewerItemNoun(item: MediaViewerItem): string {
  return item.kind === "photo" ? "Photo" : item.kind === "video" ? "Video" : item.kind === "tour" ? "360 tour" : "Document";
}

function byDisplayOrder<T extends { display_order?: number | null; created_at?: string | null }>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    const order = (a.display_order ?? 0) - (b.display_order ?? 0);
    if (order !== 0) return order;
    return new Date(a.created_at ?? 0).getTime() - new Date(b.created_at ?? 0).getTime();
  });
}

/**
 * Everything the client reviews, in the order the portal shows it (and the order the server
 * labels "photo 3"): photos, videos, 360 tours, documents. Hidden sections are left out.
 */
export function buildReviewItems(input: {
  photos: MediaAsset[];
  videos: MediaAsset[];
  tours: Tour[];
  documents: MediaAsset[];
  show: { photos: boolean; videos: boolean; tours: boolean; documents: boolean };
}): MediaViewerItem[] {
  return [
    ...(input.show.photos ? byDisplayOrder(input.photos).map((asset) => ({ kind: "photo" as const, asset })) : []),
    ...(input.show.videos ? byDisplayOrder(input.videos).map((asset) => ({ kind: "video" as const, asset })) : []),
    ...(input.show.tours ? byDisplayOrder(input.tours).map((tour) => ({ kind: "tour" as const, tour })) : []),
    ...(input.show.documents ? byDisplayOrder(input.documents).map((asset) => ({ kind: "document" as const, asset })) : []),
  ];
}
