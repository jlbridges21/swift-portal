export type UserRole = "admin" | "client" | "super_admin" | "staff";

export type NotificationType =
  | "proposal_submitted"
  | "proposal_approved"
  | "proposal_changes"
  | "schedule_change_requested"
  | "payment_received"
  | "revision_requested"
  | "shoot_proposed"
  | "quote_sent"
  | "status_changed"
  | "deliverables_uploaded"
  | "invoice_available"
  | "payment_confirmed"
  | "project_message"
  | "client_added_to_project"
  | "video_review_activity"
  | "project_assigned"
  | "shoot_reminder"
  | "team_pay_statement"
  | "team_pay_time_request"
  | "document_signed";

export type ProjectStatus =
  | "new_request"
  | "quote_sent"
  | "proposal_approved"
  | "scheduled"
  | "shoot_complete_editing"
  | "ready_for_review"
  | "awaiting_payment"
  | "delivered";

export type PaymentStatus =
  | "draft"
  | "sent"
  | "pending"
  /** Bank (ACH) payment authorized; Stripe is collecting it. Counts toward the balance. */
  | "processing"
  | "paid"
  | "failed"
  | "expired"
  | "cancelled";
export type PaymentMethodType = "card" | "us_bank_account" | "manual" | "other";
export type MediaType = "photo" | "video" | "document";
export type MediaSource = "upload" | "youtube" | "kuula" | "external";
export type MediaVisibility = "client" | "admin" | "both";
export type ActivityVisibility = "admin" | "client" | "both";

export type PropertyType =
  | "Residential"
  | "Waterfront"
  | "Land"
  | "Commercial"
  | "Construction Site"
  | "Golf Course"
  | "Resort"
  | "Marina"
  | "HOA / Community"
  | "Roof / Inspection"
  | "Other";
export type RevisionStatus = "pending" | "in_progress" | "completed";

export type ActivityType =
  | "lead_created"
  | "proposal_submitted"
  | "account_created"
  | "project_created"
  | "status_updated"
  | "shoot_proposed"
  | "shoot_confirmed"
  | "shoot_rescheduled"
  | "shoot_completed"
  | "media_uploaded"
  | "photos_uploaded"
  | "videos_uploaded"
  | "tour_added"
  | "model_added"
  | "documents_uploaded"
  | "payment_requested"
  | "invoice_sent"
  | "payment_completed"
  | "payment_received"
  | "revision_requested"
  | "revision_completed"
  | "deliverables_approved"
  | "quote_sent"
  | "quote_approved"
  | "quote_changes_requested"
  | "asset_reviewed"
  | "client_added_to_project"
  | "sent_for_review"
  | "email_sent"
  | "email_delivered"
  | "email_opened"
  | "email_clicked"
  | "email_bounced"
  | "email_complained"
  | "preliminary_estimate_created"
  | "official_proposal_sent"
  | "video_review_comment_resolved"
  | "video_review_comment_reopened";

export interface Profile {
  id: string;
  business_id?: string | null;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  role: UserRole;
  client_id: string | null;
  /** Staff permission flags (phase 2+). Always present for staff; defaults deny. */
  staff_permissions?: import("@/lib/staff-permissions").StaffPermissions | Record<string, unknown>;
  /** Soft-disable — releases seat; blocks staff sign-in. */
  disabled_at?: string | null;
  push_notifications_enabled?: boolean;
  onesignal_subscription_id?: string | null;
  email_notifications_enabled?: boolean;
  in_app_notifications_enabled?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  business_id?: string | null;
  name: string;
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  email: string;
  phone: string | null;
  company: string | null;
  notes: string | null;
  user_id: string | null;
  referral_source?: string | null;
  last_login_at?: string | null;
  last_activity_at?: string | null;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  deleted_by?: string | null;
}

export interface Property {
  id: string;
  business_id?: string | null;
  client_id: string | null;
  address: string;
  normalized_address: string;
  city: string | null;
  state: string | null;
  zip: string | null;
  property_type: PropertyType;
  nickname: string | null;
  notes: string | null;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id: string;
  business_id?: string | null;
  name: string;
  first_name?: string | null;
  last_name?: string | null;
  email: string;
  phone: string | null;
  company: string | null;
  property_address: string;
  service_requested: string;
  preferred_date: string | null;
  notes: string | null;
  is_read: boolean;
  project_id: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  business_id?: string | null;
  client_id: string | null;
  property_id?: string | null;
  property_address: string;
  project_name: string;
  service_type: string;
  service_id?: string | null;
  shoot_date: string | null;
  delivery_date: string | null;
  status: ProjectStatus;
  notes: string | null;
  cover_image_url: string | null;
  cover_image_id: string | null;
  deliverables_approved_at: string | null;
  deliverables_approved_by: string | null;
  ghl_sync_status?: "pending" | "success" | "failed" | null;
  ghl_last_sync_attempt_at?: string | null;
  ghl_webhook_status_code?: number | null;
  ghl_webhook_response_body?: string | null;
  deleted_at?: string | null;
  deleted_by?: string | null;
  link_access_mode?: "restricted" | "anyone_with_link";
  link_access_token?: string | null;
  link_access_enabled_at?: string | null;
  link_access_enabled_by?: string | null;
  link_access_view_count?: number;
  /** Client-facing media sections — false hides the section and its downloads for non-admins. */
  client_section_photos?: boolean;
  client_section_videos?: boolean;
  client_section_tours?: boolean;
  client_section_models?: boolean;
  client_section_documents?: boolean;
  /** Client-facing Estimates & Proposals / Payments sections (v113). Admins always see both. */
  client_section_estimates?: boolean;
  client_section_payments?: boolean;
  /** v124 client download override: null = business default. */
  client_download_access?: "allow" | "restrict" | null;
  created_at: string;
  updated_at: string;
  clients?: Client | null;
  properties?: Property;
}

export interface MediaAsset {
  id: string;
  business_id?: string | null;
  project_id: string | null;
  property_id?: string | null;
  client_id?: string | null;
  folder_id?: string | null;
  file_name: string;
  file_path: string;
  file_url?: string | null;
  storage_path?: string | null;
  file_size: number | null;
  mime_type: string;
  media_type: MediaType;
  display_order: number;
  media_source: MediaSource;
  title?: string | null;
  description?: string | null;
  alt_text?: string | null;
  notes?: string | null;
  thumbnail_url?: string | null;
  /** v154: large video poster storage key (up to 1920px). Absent before the migration. */
  poster_path?: string | null;
  downloadable?: boolean;
  visibility?: MediaVisibility;
  youtube_url: string | null;
  embed_url: string | null;
  captured_at?: string | null;
  camera_model?: string | null;
  orientation?: string | null;
  width?: number | null;
  height?: number | null;
  duration_seconds?: number | null;
  is_favorite?: boolean;
  download_count?: number;
  last_downloaded_at?: string | null;
  version?: number;
  /** Photo Editor (v117): "edited" when the delivered file is an edited version (original kept privately). */
  edit_status?: "unedited" | "edited" | null;
  current_version_id?: string | null;
  edited_at?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface MediaFolder {
  id: string;
  business_id?: string | null;
  project_id: string;
  name: string;
  display_order: number;
  created_at: string;
  /** Populated by API when listing */
  photo_count?: number;
  cover_media_id?: string | null;
}

export interface Tour {
  id: string;
  business_id?: string | null;
  /** NULL once its project was deleted with "keep media" (v120). */
  project_id: string | null;
  client_id?: string | null;
  tour_name: string;
  thumbnail_url: string | null;
  /** Tour link from any provider (Kuula, Matterport, CloudPano, …); legacy column name. */
  kuula_url: string;
  embed_code: string | null;
  display_order: number;
  notes: string | null;
  description?: string | null;
  is_favorite?: boolean;
  download_count?: number;
  client_visible?: boolean;
  created_at: string;
  updated_at?: string;
}

/** External 3D viewer embed (third-party URL — not stored media). */
export interface Project3dModel {
  id: string;
  business_id: string;
  /** NULL once its project was deleted with "keep media" (v120). */
  project_id: string | null;
  client_id?: string | null;
  title: string;
  embed_url: string;
  provider: string;
  description: string | null;
  display_order: number;
  client_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  business_id?: string | null;
  project_id: string;
  client_id: string | null;
  quote_id?: string | null;
  amount: number;
  description: string;
  due_date: string | null;
  status: PaymentStatus;
  stripe_payment_link_id: string | null;
  stripe_payment_link_url: string | null;
  payment_link_url?: string | null;
  stripe_checkout_session_id: string | null;
  stripe_payment_intent_id?: string | null;
  stripe_invoice_id?: string | null;
  stripe_receipt_url: string | null;
  card_last4?: string | null;
  stripe_account_id?: string | null;
  /** card | us_bank_account | manual | other (v106). Null on rows paid before v106. */
  payment_method_type?: PaymentMethodType | null;
  processing_started_at?: string | null;
  /** Card fee the client paid on top of amount (v106). */
  client_fee_cents?: number | null;
  /** Itemized invoice (v158): its lines, whole-invoice discount and note to the client. */
  line_items?: QuoteLineItem[] | null;
  discount?: QuoteDiscount | null;
  notes?: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
  projects?: Pick<Project, "project_name">;
}

/** An invoice the business saved but hasn't sent (v158). Never visible to clients. */
export interface InvoiceDraft {
  id: string;
  business_id?: string | null;
  project_id: string;
  quote_id: string | null;
  title: string;
  product_description: string | null;
  line_items: QuoteLineItem[];
  discount: QuoteDiscount | null;
  due_date: string | null;
  notes: string | null;
  created_by?: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProjectClient {
  id: string;
  business_id?: string | null;
  project_id: string;
  client_id: string;
  is_primary: boolean;
  created_at: string;
  clients?: Client;
}

export type ShootProposalStatus = "pending" | "accepted" | "countered" | "confirmed" | "declined" | "superseded";

export interface ShootProposal {
  id: string;
  business_id?: string | null;
  project_id: string;
  proposed_by: "admin" | "client";
  proposed_at: string;
  message: string | null;
  status: ShootProposalStatus;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface Revision {
  id: string;
  business_id?: string | null;
  project_id: string;
  client_id: string | null;
  description: string;
  status: RevisionStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface VideoReview {
  id: string;
  business_id: string;
  project_id: string;
  title: string;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface VideoReviewVersion {
  id: string;
  business_id: string;
  review_id: string;
  media_asset_id: string;
  version_number: number;
  uploaded_by: string | null;
  notes: string | null;
  created_at: string;
}

export type VideoReviewCommentStatus = "unresolved" | "resolved";
export type VideoReviewAuthorKind = "client" | "admin";

export interface VideoReviewComment {
  id: string;
  business_id: string;
  review_id: string;
  version_id: string;
  project_id: string;
  parent_comment_id: string | null;
  author_user_id: string;
  author_kind: VideoReviewAuthorKind;
  timestamp_seconds: number | null;
  point_x: number | null;
  point_y: number | null;
  body: string;
  status: VideoReviewCommentStatus;
  resolved_by: string | null;
  resolved_at: string | null;
  reopened_by: string | null;
  reopened_at: string | null;
  created_at: string;
  updated_at: string;
}

/** Percent (0–100) or fixed (integer cents) off. See src/lib/quote-discounts.ts. */
export interface QuoteDiscount {
  type: "percent" | "fixed";
  /** Percent off (0–100, up to 2 decimals) for "percent"; integer cents for "fixed". */
  value: number;
}

export interface QuoteLineItem {
  description: string;
  /** Price before this line's discount. */
  amount_cents: number;
  /** Optional per-line discount (stored inside the line_items JSON). */
  discount?: QuoteDiscount | null;
}

export interface BusinessServiceRow {
  id: string;
  business_id: string;
  name: string;
  slug: string;
  description: string | null;
  preliminary_estimate_cents: number | null;
  starting_label: string | null;
  includes: string[];
  line_items: QuoteLineItem[];
  notes: string | null;
  hide_pricing: boolean;
  is_recommended: boolean;
  display_order: number;
  is_active: boolean;
  aliases: string[];
  /** On-site minutes (v132 Instant Booking). Missing before v132. */
  duration_minutes?: number | null;
}

export type QuoteStatus = "draft" | "sent" | "approved" | "changes_requested";
export type QuoteKind = "preliminary" | "official";

export interface ProjectQuote {
  id: string;
  business_id?: string | null;
  project_id: string;
  title: string;
  description: string | null;
  line_items: QuoteLineItem[];
  total_cents: number;
  notes: string | null;
  expires_at: string | null;
  status: QuoteStatus;
  quote_kind?: QuoteKind;
  sent_at: string | null;
  approved_at: string | null;
  changes_feedback: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  /** NULL = terms were never captured. 'none' = this proposal charges the full total. */
  deposit_mode?: "none" | "percent" | "amount" | null;
  deposit_percent?: number | null;
  deposit_amount_cents?: number | null;
  /** One-way straight-line miles. Business trace only. Omitted from client views. */
  travel_one_way_miles?: number | null;
  /**
   * Whole-estimate discount (v142). total_cents is already after it. Missing before
   * v142 is applied, and null when there is none.
   */
  discount?: QuoteDiscount | null;
}

export type AssetReviewStatus = "pending" | "approved" | "rejected";

export interface AssetReview {
  id: string;
  business_id?: string | null;
  project_id: string;
  asset_type: "photo" | "video" | "tour" | "document";
  asset_id: string;
  status: AssetReviewStatus;
  feedback: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  business_id?: string | null;
  user_id: string;
  type: string;
  title: string;
  body: string | null;
  link: string | null;
  project_id: string | null;
  payment_id?: string | null;
  read_at: string | null;
  created_at: string;
}

export interface ProjectMessage {
  id: string;
  business_id?: string | null;
  client_id: string;
  project_id?: string | null;
  sender_user_id: string;
  sender_role: "admin" | "client";
  body: string;
  created_at: string;
  sender_name?: string | null;
  is_unread?: boolean;
  read_receipt?: import("@/lib/messaging-types").MessageReadReceipt | null;
  reactions?: import("@/lib/messaging-types").MessageReaction[];
  unsend?: import("@/lib/messaging-types").MessageUnsendInfo | null;
  unsent?: boolean;
}

export type ClientMessage = ProjectMessage;

export interface ActivityLog {
  id: string;
  business_id?: string | null;
  activity_type: ActivityType;
  description: string;
  title?: string | null;
  user_id: string | null;
  project_id: string | null;
  client_id?: string | null;
  property_id?: string | null;
  lead_id: string | null;
  visibility?: ActivityVisibility;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

export interface Communication {
  id: string;
  business_id?: string | null;
  project_id: string | null;
  client_id: string | null;
  user_id: string | null;
  comm_type: string;
  direction: string;
  title: string | null;
  message: string | null;
  status: string;
  provider: string;
  provider_event_id: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

type TableDef<T> = {
  Row: T;
  Insert: Partial<T>;
  Update: Partial<T>;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: TableDef<Profile>;
      clients: TableDef<Client>;
      leads: TableDef<Lead>;
      projects: TableDef<Project>;
      media_assets: TableDef<MediaAsset>;
      media_folders: TableDef<MediaFolder>;
      tours: TableDef<Tour>;
      project_3d_models: TableDef<Project3dModel>;
      payments: TableDef<Payment>;
      revisions: TableDef<Revision>;
      activity_logs: TableDef<ActivityLog>;
      project_messages: TableDef<ProjectMessage>;
      client_messages: TableDef<ClientMessage>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      project_status: ProjectStatus;
      payment_status: PaymentStatus;
      media_type: MediaType;
      activity_type: ActivityType;
      revision_status: RevisionStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
