"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Archive,
  ArrowLeft,
  Bug,
  Check,
  CheckCheck,
  CircleHelp,
  Inbox as InboxIcon,
  Lightbulb,
  Loader2,
  MailOpen,
  MapPin,
  NotebookPen,
  Paperclip,
  Plus,
  Reply,
  Search,
  Send,
  Undo2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsolePageHeader } from "@/components/platform/console/page-header";
import { cn } from "@/lib/utils";
import { consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { INBOX_UNREAD_EVENT } from "@/lib/platform-console-nav";
import { SUPPORT_KIND_COPY, formatAttachmentSize, type SupportMessage, type SupportMessageKind } from "@/lib/support-inbox.shared";
import { InboxAttachments } from "@/components/platform/inbox/inbox-attachments";

const KIND_META: Record<SupportMessageKind, { icon: typeof Lightbulb; plural: string; pill: string }> = {
  feature: { icon: Lightbulb, plural: "Ideas", pill: "bg-amber-50 text-amber-800 ring-amber-200" },
  problem: { icon: Bug, plural: "Problems", pill: "bg-red-50 text-red-700 ring-red-200" },
  question: { icon: CircleHelp, plural: "Questions", pill: "bg-sky-50 text-sky-800 ring-sky-200" },
};

type Box = "inbox" | "archived";
type KindFilter = "all" | SupportMessageKind;

function initials(m: SupportMessage): string {
  const src = (m.sender_name || m.sender_email || "?").trim();
  const parts = src.split(/[\s@._-]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "?") + (parts[1]?.[0] ?? "")).toUpperCase();
}

function senderName(m: SupportMessage): string {
  return m.sender_name?.trim() || m.sender_email || "Unknown user";
}

async function patchMessage(id: string, action: "read" | "unread" | "archive" | "unarchive"): Promise<SupportMessage | null> {
  const res = await fetch(`/api/platform/inbox/messages/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ action }),
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { message?: SupportMessage };
  return json.message ?? null;
}

/**
 * Messages-app layout: list on the left (unread dot, sender, kind, preview), the open message on
 * the right with Reply (by email), Save as note, Archive and Mark unread. Opening marks it read.
 * On phones the list and the message are separate screens.
 */
export function InboxMessages({
  initialMessages,
  initialArchived,
  initialSelectedId,
  now,
  attachmentBytes = 0,
}: {
  initialMessages: SupportMessage[];
  initialArchived: SupportMessage[];
  initialSelectedId: string | null;
  now: number;
  /** Total stored attachment size, shown under the inbox. */
  attachmentBytes?: number;
}) {
  const router = useRouter();
  const [messages, setMessages] = useState(initialMessages);
  const [archived, setArchived] = useState(initialArchived);
  const [box, setBox] = useState<Box>(() =>
    initialSelectedId && initialArchived.some((m) => m.id === initialSelectedId) ? "archived" : "inbox"
  );
  const [kind, setKind] = useState<KindFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId);
  const [flash, setFlash] = useState<{ text: string; href?: string } | null>(null);

  const unread = messages.filter((m) => !m.read_at).length;

  // Keep the sidebar badge in step with what's on screen.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.dispatchEvent(new CustomEvent(INBOX_UNREAD_EVENT, { detail: unread }));
  }, [unread]);

  useEffect(() => {
    if (!flash) return;
    const t = window.setTimeout(() => setFlash(null), 4000);
    return () => window.clearTimeout(t);
  }, [flash]);

  const source = box === "inbox" ? messages : archived;
  const counts = useMemo(() => {
    const c: Record<KindFilter, number> = { all: source.length, feature: 0, problem: 0, question: 0 };
    for (const m of source) c[m.kind] += 1;
    return c;
  }, [source]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return source.filter((m) => {
      if (kind !== "all" && m.kind !== kind) return false;
      if (!q) return true;
      return [m.body, m.sender_name, m.sender_email, m.business_name].some((v) => v?.toLowerCase().includes(q));
    });
  }, [source, kind, query]);

  const selected = [...messages, ...archived].find((m) => m.id === selectedId) ?? null;

  const replaceMessage = useCallback((next: SupportMessage) => {
    const swap = (list: SupportMessage[]) => list.map((m) => (m.id === next.id ? next : m));
    setMessages(swap);
    setArchived(swap);
  }, []);

  const syncUrl = useCallback((id: string | null) => {
    const url = id ? `/platform/inbox?m=${id}` : "/platform/inbox";
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const open = useCallback(
    (m: SupportMessage) => {
      setSelectedId(m.id);
      syncUrl(m.id);
      if (!m.read_at) {
        replaceMessage({ ...m, read_at: new Date().toISOString() });
        void patchMessage(m.id, "read");
      }
    },
    [replaceMessage, syncUrl]
  );

  // Deep link (?m=…) from the alert email: mark it read on arrival.
  useEffect(() => {
    if (!initialSelectedId) return;
    const m = initialMessages.find((x) => x.id === initialSelectedId);
    if (m && !m.read_at) open(m);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectAfterRemoving(id: string) {
    const idx = visible.findIndex((m) => m.id === id);
    const next = visible[idx + 1] ?? visible[idx - 1] ?? null;
    if (next && typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches) open(next);
    else {
      setSelectedId(null);
      syncUrl(null);
    }
  }

  async function archive(m: SupportMessage) {
    const stamped = { ...m, archived_at: new Date().toISOString(), read_at: m.read_at ?? new Date().toISOString() };
    selectAfterRemoving(m.id);
    setMessages((l) => l.filter((x) => x.id !== m.id));
    setArchived((l) => [stamped, ...l]);
    setFlash({ text: "Archived." });
    const saved = await patchMessage(m.id, "archive");
    if (saved) replaceMessage(saved);
  }

  async function unarchive(m: SupportMessage) {
    selectAfterRemoving(m.id);
    setArchived((l) => l.filter((x) => x.id !== m.id));
    setMessages((l) => [{ ...m, archived_at: null }, ...l].sort((a, b) => b.created_at.localeCompare(a.created_at)));
    setFlash({ text: "Moved back to the inbox." });
    const saved = await patchMessage(m.id, "unarchive");
    if (saved) replaceMessage(saved);
  }

  async function markUnread(m: SupportMessage) {
    replaceMessage({ ...m, read_at: null });
    setSelectedId(null);
    syncUrl(null);
    await patchMessage(m.id, "unread");
  }

  async function markAllRead() {
    const stamp = new Date().toISOString();
    setMessages((l) => l.map((m) => (m.read_at ? m : { ...m, read_at: stamp })));
    await fetch("/api/platform/inbox/messages/read-all", { method: "POST", credentials: "include" });
  }

  return (
    <div className="space-y-5">
      <ConsolePageHeader
        title="Inbox"
        description="Ideas, problems and questions people send from the ? menu in ShootPortal. Reply by email, save the good ones as notes, archive the rest."
        actions={
          <>
            {unread > 0 && box === "inbox" ? (
              <Button variant="outline" size="sm" onClick={() => void markAllRead()} className="h-9 gap-1.5">
                <CheckCheck className="h-4 w-4" aria-hidden /> Mark all read
              </Button>
            ) : null}
            <Link
              href="/platform/inbox/notes?new=1"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
            >
              <Plus className="h-4 w-4" aria-hidden /> New note
            </Link>
          </>
        }
      />

      <div
        className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-[minmax(320px,400px)_1fr]"
        style={{ height: "calc(100dvh - var(--platform-sticky-top, 56px) - 170px)", minHeight: 520 }}
      >
        {/* List */}
        <section aria-label="Messages" className={cn("flex min-h-0 flex-col border-border lg:border-r", selected && "hidden lg:flex")}>
          <div className="space-y-2.5 border-b border-border p-3">
            <div className="flex items-center gap-2">
              <div role="tablist" aria-label="Folder" className="inline-flex rounded-lg bg-subtle p-0.5 text-sm">
                {(["inbox", "archived"] as Box[]).map((b) => (
                  <button
                    key={b}
                    role="tab"
                    aria-selected={box === b}
                    type="button"
                    onClick={() => {
                      setBox(b);
                      setKind("all");
                    }}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-md px-3 font-medium transition-colors",
                      box === b ? "bg-card text-heading shadow-sm" : "text-muted hover:text-heading"
                    )}
                  >
                    {b === "inbox" ? "Inbox" : "Archived"}
                    {b === "inbox" && unread ? (
                      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-bold text-accent-foreground">
                        {unread}
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
              <label className="relative ml-auto min-w-0 flex-1">
                <span className="sr-only">Search messages</span>
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  className="h-8 w-full rounded-lg border border-border bg-card pl-8 pr-2 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
              {(["all", "feature", "problem", "question"] as KindFilter[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  onClick={() => setKind(k)}
                  className={cn(
                    "inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-xs font-medium ring-1 ring-inset transition-colors",
                    kind === k ? "bg-heading text-card ring-heading" : "bg-card text-muted ring-border hover:text-heading"
                  )}
                >
                  {k === "all" ? "All" : KIND_META[k].plural}
                  <span className={cn("tabular-nums", kind === k ? "text-card/70" : "text-muted/70")}>{counts[k]}</span>
                </button>
              ))}
            </div>
          </div>

          <ul className="min-h-0 flex-1 divide-y divide-border overflow-y-auto overscroll-contain">
            {visible.length === 0 ? (
              <li className="flex h-full flex-col items-center justify-center px-6 py-16 text-center">
                <InboxIcon className="h-8 w-8 text-muted/60" aria-hidden />
                <p className="mt-3 text-sm font-semibold text-heading">
                  {query || kind !== "all" ? "Nothing matches" : box === "inbox" ? "You're all caught up" : "Nothing archived yet"}
                </p>
                <p className="mt-1 max-w-[260px] text-xs text-muted">
                  {box === "inbox" && !query && kind === "all"
                    ? "When someone uses “Send us a message” in the ? menu, it shows up here."
                    : null}
                </p>
              </li>
            ) : (
              visible.map((m) => {
                const Meta = KIND_META[m.kind];
                const isUnread = !m.read_at && !m.archived_at;
                const active = m.id === selectedId;
                return (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => open(m)}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "relative flex w-full gap-3 px-3 py-3 text-left transition-colors",
                        active ? "bg-accent-subtle" : "hover:bg-subtle"
                      )}
                    >
                      {active ? <span className="absolute inset-y-0 left-0 w-0.5 bg-accent" aria-hidden /> : null}
                      <span className="relative mt-0.5 shrink-0">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600">{initials(m)}</span>
                        {isUnread ? (
                          <span className="absolute -left-1 -top-0.5 h-3 w-3 rounded-full bg-accent ring-2 ring-card" aria-label="Unread" />
                        ) : null}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className={cn("truncate text-sm", isUnread ? "font-bold text-heading" : "font-medium text-foreground")}>{senderName(m)}</span>
                          <span className="ml-auto shrink-0 text-[11px] tabular-nums text-muted" title={consoleDateTime(m.created_at)}>
                            {consoleRelative(m.created_at, now)}
                          </span>
                        </span>
                        {m.business_name ? <span className="block truncate text-xs text-muted">{m.business_name}</span> : null}
                        <span className="mt-1 flex items-start gap-1.5">
                          <span className={cn("mt-px inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-px text-[10px] font-semibold ring-1 ring-inset", Meta.pill)}>
                            <Meta.icon className="h-3 w-3" aria-hidden />
                            {SUPPORT_KIND_COPY[m.kind].label}
                          </span>
                          {m.attachments?.length ? (
                            <span
                              className="mt-px inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-muted"
                              title={`${m.attachments.length} attachment${m.attachments.length === 1 ? "" : "s"}`}
                            >
                              <Paperclip className="h-3 w-3" aria-hidden /> {m.attachments.length}
                            </span>
                          ) : null}
                          {m.replied_at ? (
                            <span className="mt-px inline-flex shrink-0 items-center gap-0.5 text-[10px] font-semibold text-emerald-700">
                              <Reply className="h-3 w-3" aria-hidden /> Replied
                            </span>
                          ) : null}
                        </span>
                        <span className={cn("mt-1 line-clamp-2 text-[13px] leading-snug", isUnread ? "text-foreground" : "text-muted")}>{m.body}</span>
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </section>

        {/* Reading pane */}
        <section aria-label="Message" className={cn("min-h-0 flex-col", selected ? "flex" : "hidden lg:flex")}>
          {selected ? (
            <MessageDetail
              key={selected.id}
              message={selected}
              now={now}
              onBack={() => {
                setSelectedId(null);
                syncUrl(null);
              }}
              onArchive={() => void archive(selected)}
              onUnarchive={() => void unarchive(selected)}
              onMarkUnread={() => void markUnread(selected)}
              onAttachmentsChange={(attachments) => replaceMessage({ ...selected, attachments })}
              onReplied={(m) => {
                replaceMessage(m);
                setFlash({ text: `Reply sent to ${m.sender_email}.` });
              }}
              onSavedNote={() => {
                setFlash({ text: "Saved to Notes.", href: "/platform/inbox/notes" });
                router.prefetch("/platform/inbox/notes");
              }}
            />
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center p-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-subtle">
                <MailOpen className="h-6 w-6 text-muted" aria-hidden />
              </span>
              <p className="mt-3 text-sm font-semibold text-heading">Pick a message to read it</p>
              <p className="mt-1 text-xs text-muted">{unread ? `${unread} unread` : "No unread messages"}</p>
            </div>
          )}
        </section>
      </div>

      {attachmentBytes > 0 ? (
        <p className="text-right text-xs text-muted">
          Attachments use {formatAttachmentSize(attachmentBytes)} of storage. Screenshots are shrunk before upload and kept until you delete them.
        </p>
      ) : null}

      {flash ? (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-slate-900 px-4 py-2.5 text-sm text-white shadow-xl">
          <Check className="h-4 w-4 text-emerald-400" aria-hidden />
          {flash.text}
          {flash.href ? (
            <Link href={flash.href} className="font-semibold text-accent hover:underline">
              Open
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function MessageDetail({
  message: m,
  now,
  onBack,
  onArchive,
  onUnarchive,
  onMarkUnread,
  onReplied,
  onSavedNote,
  onAttachmentsChange,
}: {
  message: SupportMessage;
  now: number;
  onBack: () => void;
  onArchive: () => void;
  onUnarchive: () => void;
  onMarkUnread: () => void;
  onReplied: (m: SupportMessage) => void;
  onSavedNote: () => void;
  onAttachmentsChange: (next: NonNullable<SupportMessage["attachments"]>) => void;
}) {
  const Meta = KIND_META[m.kind];
  const [replying, setReplying] = useState(false);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);
  const replyRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (replying) replyRef.current?.focus();
  }, [replying]);

  async function sendReply() {
    if (!reply.trim() || sending) return;
    setSending(true);
    setError(null);
    try {
      const res = await fetch(`/api/platform/inbox/messages/${m.id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ body: reply.trim() }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string; message?: SupportMessage };
      if (!res.ok || !json.message) {
        setError(json.error ?? "The reply didn't send.");
        return;
      }
      setReply("");
      setReplying(false);
      onReplied(json.message);
    } finally {
      setSending(false);
    }
  }

  async function saveAsNote() {
    if (savingNote || noteSaved) return;
    setSavingNote(true);
    const from = `${senderName(m)}${m.business_name ? ` (${m.business_name})` : ""}`;
    try {
      const res = await fetch("/api/platform/inbox/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          body: `${SUPPORT_KIND_COPY[m.kind].label} from ${from}:\n\n${m.body}${
            m.attachments?.length ? `\n\n(${m.attachments.length} attachment${m.attachments.length === 1 ? "" : "s"} on the original message)` : ""
          }`,
          sourceMessageId: m.id,
        }),
      });
      if (res.ok) {
        setNoteSaved(true);
        onSavedNote();
      }
    } finally {
      setSavingNote(false);
    }
  }

  const action =
    "inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-muted transition-colors hover:bg-subtle hover:text-heading disabled:opacity-50";

  return (
    <>
      <div className="flex items-center gap-1 border-b border-border px-2 py-2 sm:px-3">
        <button type="button" onClick={onBack} className={cn(action, "lg:hidden")} aria-label="Back to messages">
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </button>
        <Button variant="accent" size="sm" onClick={() => setReplying(true)} disabled={!m.sender_email} className="h-9 gap-1.5 px-3">
          <Reply className="h-4 w-4" aria-hidden /> Reply
        </Button>
        <button type="button" onClick={() => void saveAsNote()} disabled={savingNote || noteSaved} className={action}>
          {noteSaved ? <Check className="h-4 w-4 text-emerald-600" aria-hidden /> : <NotebookPen className="h-4 w-4" aria-hidden />}
          <span className="hidden sm:inline">{noteSaved ? "Saved" : "Save as note"}</span>
        </button>
        <div className="ml-auto flex items-center">
          {m.archived_at ? (
            <button type="button" onClick={onUnarchive} className={action} title="Move back to inbox">
              <Undo2 className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Move to inbox</span>
            </button>
          ) : (
            <>
              <button type="button" onClick={onMarkUnread} className={action} title="Mark unread">
                <MailOpen className="h-4 w-4" aria-hidden /> <span className="hidden xl:inline">Mark unread</span>
              </button>
              <button type="button" onClick={onArchive} className={action} title="Archive">
                <Archive className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Archive</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">{initials(m)}</span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <p className="text-base font-semibold text-heading">{senderName(m)}</p>
              {m.sender_email && m.sender_name ? <p className="truncate text-sm text-muted">{m.sender_email}</p> : null}
            </div>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
              {m.business_id && m.business_name ? (
                <Link href={`/platform/businesses/${m.business_id}`} className="font-medium text-accent hover:underline">
                  {m.business_name}
                </Link>
              ) : m.business_name ? (
                <span>{m.business_name}</span>
              ) : null}
              {m.sender_role ? <span>· {m.sender_role === "admin" ? "Owner" : m.sender_role === "staff" ? "Team member" : "Super admin"}</span> : null}
            </p>
          </div>
          <p className="shrink-0 text-right text-xs text-muted" title={consoleDateTime(m.created_at)}>
            {consoleDateTime(m.created_at)}
            <span className="block">{consoleRelative(m.created_at, now)}</span>
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset", Meta.pill)}>
            <Meta.icon className="h-3.5 w-3.5" aria-hidden />
            {SUPPORT_KIND_COPY[m.kind].label}
          </span>
          {m.page_path ? (
            <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-subtle px-2 py-0.5 text-xs text-muted" title="The page they were on">
              <MapPin className="h-3 w-3 shrink-0" aria-hidden />
              <span className="truncate font-mono">{m.page_path}</span>
            </span>
          ) : null}
          {m.replied_at ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-200">
              <Reply className="h-3 w-3" aria-hidden /> Replied {consoleRelative(m.replied_at, Math.max(now, Date.parse(m.replied_at)))}
            </span>
          ) : null}
        </div>

        <div className="mt-5 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-foreground">{m.body}</div>

        <InboxAttachments messageId={m.id} attachments={m.attachments ?? []} onChange={onAttachmentsChange} />

        {replying ? (
          <form
            className="mt-8 rounded-2xl border border-border bg-subtle/60 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              void sendReply();
            }}
          >
            <p className="px-1 pb-2 text-xs text-muted">
              Emails <span className="font-medium text-heading">{m.sender_email}</span> from ShootPortal. Their reply goes to support@shootportal.app.
            </p>
            <textarea
              ref={replyRef}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                  e.preventDefault();
                  void sendReply();
                }
                if (e.key === "Escape" && !reply) setReplying(false);
              }}
              rows={6}
              placeholder={`Write to ${m.sender_name?.split(/\s+/)[0] || "them"}…`}
              className="block w-full resize-y rounded-xl border border-border bg-card px-3 py-2.5 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
            {error ? (
              <p role="alert" className="mt-2 text-xs font-medium text-red-600">
                {error}
              </p>
            ) : null}
            <div className="mt-2 flex items-center justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" className="h-9" onClick={() => setReplying(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="accent" size="sm" className="h-9 gap-1.5 px-3.5" disabled={!reply.trim() || sending}>
                {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                Send reply
              </Button>
            </div>
          </form>
        ) : null}
      </div>
    </>
  );
}
