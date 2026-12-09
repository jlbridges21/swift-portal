/**
 * Deliverable review (client approvals + comment threads), shared by the browser and the server.
 * Server-only reads/writes live in asset-review-comments.ts; the API is /api/asset-reviews.
 */
import { normalizeStatus } from "@/lib/constants";

export type ReviewAssetType = "photo" | "video" | "tour" | "document";
export const REVIEW_ASSET_TYPES: ReviewAssetType[] = ["photo", "video", "tour", "document"];

/** What a client can set. "pending" = not approved (un-approve). */
export type ReviewStatusInput = "approved" | "rejected" | "pending";

export type AssetReviewComment = {
  id: string;
  project_id: string;
  asset_type: ReviewAssetType;
  asset_id: string;
  author_role: "client" | "admin";
  author_name: string;
  body: string;
  created_at: string;
  /** Written by the person viewing the thread. */
  mine: boolean;
};

/** Longest comment we accept (the table allows 4000; leave room for trimming). */
export const ASSET_REVIEW_COMMENT_MAX = 2000;

export const REVIEW_LOCKED_MESSAGE =
  "This project is already paid, so approvals are locked. Contact your photographer to reopen.";

export function reviewAssetKey(type: string, id: string): string {
  return `${type}:${id}`;
}

export function isReviewAssetType(value: unknown): value is ReviewAssetType {
  return typeof value === "string" && (REVIEW_ASSET_TYPES as string[]).includes(value);
}

type LockPayment = {
  status: string;
  paid_at?: string | null;
  processing_started_at?: string | null;
  updated_at?: string | null;
};

/**
 * Approvals are locked once the project is delivered, or once a payment was made (or started, for
 * bank payments) after the client approved everything. Until then a client can take an approval
 * back and the project returns to review.
 */
export function isDeliverableReviewLocked(input: {
  status: string;
  deliverablesApprovedAt: string | null | undefined;
  payments: LockPayment[];
}): boolean {
  if (normalizeStatus(input.status) === "delivered") return true;
  if (!input.deliverablesApprovedAt) return false;
  const approvedAt = Date.parse(input.deliverablesApprovedAt);
  if (!Number.isFinite(approvedAt)) return false;
  return input.payments.some((p) => {
    if (p.status !== "paid" && p.status !== "processing") return false;
    const when = Date.parse(p.paid_at ?? p.processing_started_at ?? p.updated_at ?? "");
    return Number.isFinite(when) && when >= approvedAt;
  });
}

/** Statuses where the client portal opens the viewer in review mode. */
export function isReviewStage(status: string): boolean {
  const s = normalizeStatus(status);
  return s === "ready_for_review" || s === "awaiting_payment";
}
