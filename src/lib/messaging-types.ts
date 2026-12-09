/** Shared messaging types safe for client components (no server imports). */

export interface ConversationListItem {
  client_id: string;
  client_name: string;
  client_email: string;
  company: string | null;
  last_message: string;
  last_message_at: string;
  last_sender_role: "admin" | "client";
  unread_count: number;
}

/** Read state for admin-sent messages only (did the client open it). */
export interface MessageReadReceipt {
  /** Portal users who can read this client thread (excludes the admin sender). */
  recipient_count: number;
  /** How many of those recipients have a read row. */
  read_count: number;
  /** Earliest recipient read_at, if any. */
  first_read_at: string | null;
  /** Latest recipient read_at, if any. */
  last_read_at: string | null;
}

/** Aggregated tapbacks on one message, in tapback-bar order. */
export interface MessageReaction {
  emoji: string;
  count: number;
  /** The viewer's own reaction (one per person). */
  mine: boolean;
}

/**
 * Unsend option for the viewer's own message (absent on other people's messages, and whenever the
 * v156 migration isn't applied). seconds_left is relative to when the response was built.
 */
export type MessageUnsendInfo =
  | { status: "available"; seconds_left: number }
  | { status: "emailed" | "read" };

/** Fields the chat bubbles share between client and studio views. */
export interface MessageExtras {
  /** Undefined when reactions aren't available (table missing); [] when there are none. */
  reactions?: MessageReaction[];
  unsend?: MessageUnsendInfo | null;
  /** Viewer unsent this message: render "You unsent a message" (body is empty). */
  unsent?: boolean;
}

export interface CrmTimelineItem extends MessageExtras {
  id: string;
  kind: "message" | "activity";
  created_at: string;
  title: string;
  body: string | null;
  /** Small icon/emoji for compact activity rows */
  icon?: string | null;
  meta?: string | null;
  sender_role?: "admin" | "client";
  /** Display name of the person who sent the message (owner or staff member's profile name). */
  sender_name?: string | null;
  is_unread?: boolean;
  project_id?: string | null;
  project_name?: string | null;
  /** Present on admin-sent messages when loaded for an admin viewer. */
  read_receipt?: MessageReadReceipt | null;
  message_id?: string;
  /** Activity rows: the client email sent with this event (Resend id), for "Preview email". */
  email_id?: string | null;
}
