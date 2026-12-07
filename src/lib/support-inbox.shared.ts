/**
 * Support inbox: types and copy shared by the ? menu composer (client) and /platform/inbox.
 * No server imports here.
 */

export const SUPPORT_MESSAGE_KINDS = ["feature", "problem", "question"] as const;
export type SupportMessageKind = (typeof SUPPORT_MESSAGE_KINDS)[number];

export const SUPPORT_MESSAGE_MAX = 5000;
export const PLATFORM_NOTE_MAX = 20000;

export const SUPPORT_KIND_COPY: Record<
  SupportMessageKind,
  { chip: string; label: string; placeholder: string; doneTitle: string; doneBody: string }
> = {
  feature: {
    chip: "Feature idea",
    label: "Feature idea",
    placeholder: "What would make ShootPortal work better for you?",
    doneTitle: "Thanks for the idea",
    doneBody: "We've received your feature request and passed it to the right person on our team. Every idea is read and helps shape what we work on.",
  },
  problem: {
    chip: "Problem",
    label: "Problem",
    placeholder: "What happened, and what did you expect to happen?",
    doneTitle: "We're on it",
    doneBody: "We've received your message. Our support team will look into it and get back to you by email.",
  },
  question: {
    chip: "Question",
    label: "Question",
    placeholder: "What can we help you with?",
    doneTitle: "Message received",
    doneBody: "Thanks for reaching out. Our support team will get back to you by email.",
  },
};

export function isSupportMessageKind(v: unknown): v is SupportMessageKind {
  return typeof v === "string" && (SUPPORT_MESSAGE_KINDS as readonly string[]).includes(v);
}

export type SupportMessage = {
  id: string;
  kind: SupportMessageKind;
  body: string;
  profile_id: string | null;
  business_id: string | null;
  sender_name: string | null;
  sender_email: string | null;
  sender_role: string | null;
  business_name: string | null;
  page_path: string | null;
  read_at: string | null;
  archived_at: string | null;
  replied_at: string | null;
  created_at: string;
  /** v152. Missing (or []) before the migration and on messages without files. */
  attachments?: SupportAttachment[];
};

export type PlatformNote = {
  id: string;
  body: string;
  pinned: boolean;
  source_message_id: string | null;
  created_at: string;
  updated_at: string;
};

// ─── Attachments (v152) ──────────────────────────────────────────────────────────────────────

export const SUPPORT_ATTACHMENTS_BUCKET = "support-attachments";
export const SUPPORT_ATTACHMENT_MAX_FILES = 5;
/** Non-image files (PDFs, screen recordings…). Images are re-encoded well under this. */
export const SUPPORT_ATTACHMENT_MAX_BYTES = 25 * 1024 * 1024;
/** Screenshots keep full resolution up to 4K on the long edge. */
export const SUPPORT_IMAGE_MAX_EDGE = 3840;

/** What the database stores per file. */
export type SupportAttachment = {
  path: string;
  name: string;
  type: string;
  size: number;
  width?: number | null;
  height?: number | null;
  /** Filled in by the server for /platform/inbox: short-lived signed URLs. */
  url?: string | null;
  downloadUrl?: string | null;
};

/** Types that could run script if opened directly from storage. */
const BLOCKED_TYPES = /^(text\/html|application\/xhtml\+xml|image\/svg\+xml|text\/javascript|application\/(x-)?javascript|application\/x-msdownload|application\/x-sh)$/i;
const BLOCKED_EXT = /\.(html?|xhtml|svg|js|mjs|exe|bat|cmd|sh|msi|dmg|app|scr|jar)$/i;

export function supportAttachmentBlocked(name: string, type: string): boolean {
  return BLOCKED_TYPES.test(type) || BLOCKED_EXT.test(name);
}

/** Images the inbox can show inline. */
export function isPreviewableImage(type: string): boolean {
  return /^image\/(png|jpe?g|webp|gif|avif)$/i.test(type);
}

export function formatAttachmentSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(bytes < 10 * 1024 * 1024 ? 1 : 0)} MB`;
}

/** {profileId}/{uuid}.{ext}; validated on the server before a message may reference it. */
export const SUPPORT_ATTACHMENT_PATH =
  /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(\.[a-z0-9]{1,8})?$/i;
