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
};

export type PlatformNote = {
  id: string;
  body: string;
  pinned: boolean;
  source_message_id: string | null;
  created_at: string;
  updated_at: string;
};
