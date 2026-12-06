"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Loader2, MessageSquareText, NotebookPen, Pencil, Pin, PinOff, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConsolePageHeader } from "@/components/platform/console/page-header";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { cn } from "@/lib/utils";
import { consoleDateTime, consoleRelative } from "@/lib/platform-time";
import { PLATFORM_NOTE_MAX, type PlatformNote } from "@/lib/support-inbox.shared";

async function api<T>(url: string, method: string, body?: unknown): Promise<T | null> {
  const res = await fetch(url, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    credentials: "include",
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) return null;
  return (await res.json()) as T;
}

function sortNotes(list: PlatformNote[]): PlatformNote[] {
  return [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updated_at.localeCompare(a.updated_at));
}

/** Inbox → Notes: quick add at the top, pinned first, edit in place, search. */
export function InboxNotes({ initialNotes, startComposing, now }: { initialNotes: PlatformNote[]; startComposing: boolean; now: number }) {
  const [notes, setNotes] = useState(() => sortNotes(initialNotes));
  const [composing, setComposing] = useState(startComposing || initialNotes.length === 0);
  const [query, setQuery] = useState("");
  const [deleting, setDeleting] = useState<PlatformNote | null>(null);
  const [busyDelete, setBusyDelete] = useState(false);

  useEffect(() => {
    if (startComposing) window.history.replaceState(window.history.state, "", "/platform/inbox/notes");
  }, [startComposing]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? notes.filter((n) => n.body.toLowerCase().includes(q)) : notes;
  }, [notes, query]);
  const pinned = visible.filter((n) => n.pinned);
  const rest = visible.filter((n) => !n.pinned);

  function upsert(n: PlatformNote) {
    setNotes((list) => sortNotes([n, ...list.filter((x) => x.id !== n.id)]));
  }

  async function togglePin(n: PlatformNote) {
    upsert({ ...n, pinned: !n.pinned });
    const res = await api<{ note: PlatformNote }>(`/api/platform/inbox/notes/${n.id}`, "PATCH", { pinned: !n.pinned });
    if (res?.note) upsert(res.note);
  }

  async function confirmDelete() {
    if (!deleting) return;
    setBusyDelete(true);
    const ok = await api(`/api/platform/inbox/notes/${deleting.id}`, "DELETE");
    setBusyDelete(false);
    if (ok) setNotes((list) => list.filter((x) => x.id !== deleting.id));
    setDeleting(null);
  }

  return (
    <div className="space-y-5">
      <ConsolePageHeader
        title="Notes"
        description="Your own notes and anything you saved from a message. Only super admins can see these."
        actions={
          !composing ? (
            <Button variant="accent" size="sm" onClick={() => setComposing(true)} className="h-9 gap-1.5 px-3">
              <Plus className="h-4 w-4" aria-hidden /> New note
            </Button>
          ) : null
        }
      />

      {composing ? (
        <NoteEditor
          autoFocus
          onCancel={notes.length ? () => setComposing(false) : undefined}
          onSave={async (body, pin) => {
            const res = await api<{ note: PlatformNote }>("/api/platform/inbox/notes", "POST", { body, pinned: pin });
            if (!res?.note) return false;
            upsert(res.note);
            setComposing(false);
            return true;
          }}
        />
      ) : null}

      {notes.length > 3 ? (
        <label className="relative block">
          <span className="sr-only">Search notes</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes"
            className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </label>
      ) : null}

      {notes.length === 0 && !composing ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <NotebookPen className="mx-auto h-8 w-8 text-muted/60" aria-hidden />
          <p className="mt-3 text-sm font-semibold text-heading">No notes yet</p>
          <p className="mt-1 text-xs text-muted">Jot down ideas, to-dos and anything worth remembering.</p>
        </div>
      ) : null}

      {query && visible.length === 0 ? <p className="text-center text-sm text-muted">No notes match “{query}”.</p> : null}

      {pinned.length ? (
        <NoteGroup label="Pinned" notes={pinned} now={now} onPin={togglePin} onDelete={setDeleting} onSaved={upsert} />
      ) : null}
      {rest.length ? (
        <NoteGroup label={pinned.length ? "Everything else" : null} notes={rest} now={now} onPin={togglePin} onDelete={setDeleting} onSaved={upsert} />
      ) : null}

      <ConfirmAction
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={() => void confirmDelete()}
        title="Delete this note?"
        description="It's removed for good. This can't be undone."
        confirmLabel="Delete note"
        destructive
        busy={busyDelete}
      />
    </div>
  );
}

function NoteGroup({
  label,
  notes,
  now,
  onPin,
  onDelete,
  onSaved,
}: {
  label: string | null;
  notes: PlatformNote[];
  now: number;
  onPin: (n: PlatformNote) => void;
  onDelete: (n: PlatformNote) => void;
  onSaved: (n: PlatformNote) => void;
}) {
  return (
    <section>
      {label ? <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{label}</p> : null}
      <ul className="space-y-2.5">
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} now={now} onPin={() => onPin(n)} onDelete={() => onDelete(n)} onSaved={onSaved} />
        ))}
      </ul>
    </section>
  );
}

function NoteCard({
  note: n,
  now,
  onPin,
  onDelete,
  onSaved,
}: {
  note: PlatformNote;
  now: number;
  onPin: () => void;
  onDelete: () => void;
  onSaved: (n: PlatformNote) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const long = n.body.length > 500 || n.body.split("\n").length > 8;
  const edited = n.updated_at.slice(0, 19) !== n.created_at.slice(0, 19);
  // Notes saved after the page loaded are newer than `now`; never show "in 5 minutes".
  const ref = Math.max(now, Date.parse(n.updated_at));

  if (editing) {
    return (
      <li>
        <NoteEditor
          autoFocus
          initial={n.body}
          showPin={false}
          onCancel={() => setEditing(false)}
          onSave={async (body) => {
            const res = await api<{ note: PlatformNote }>(`/api/platform/inbox/notes/${n.id}`, "PATCH", { body });
            if (!res?.note) return false;
            onSaved(res.note);
            setEditing(false);
            return true;
          }}
        />
      </li>
    );
  }

  const iconBtn = "inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-subtle hover:text-heading";
  return (
    <li
      className={cn(
        "group rounded-2xl border bg-card p-4 transition-shadow hover:shadow-sm",
        n.pinned ? "border-amber-200 bg-amber-50/40" : "border-border"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn("min-w-0 flex-1 cursor-text whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground", long && !expanded && "line-clamp-[8]")}
          onDoubleClick={() => setEditing(true)}
        >
          {n.body}
        </div>
        <div className="-mr-1 -mt-1 flex shrink-0 items-center opacity-100 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
          <button type="button" onClick={onPin} className={iconBtn} title={n.pinned ? "Unpin" : "Pin to top"} aria-label={n.pinned ? "Unpin note" : "Pin note"}>
            {n.pinned ? <PinOff className="h-4 w-4" aria-hidden /> : <Pin className="h-4 w-4" aria-hidden />}
          </button>
          <button type="button" onClick={() => setEditing(true)} className={iconBtn} title="Edit" aria-label="Edit note">
            <Pencil className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" onClick={onDelete} className={cn(iconBtn, "hover:text-red-600")} title="Delete" aria-label="Delete note">
            <Trash2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      {long ? (
        <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-1 text-xs font-medium text-accent hover:underline">
          {expanded ? "Show less" : "Show more"}
        </button>
      ) : null}
      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
        {n.pinned ? (
          <span className="inline-flex items-center gap-1 font-medium text-amber-700">
            <Pin className="h-3 w-3" aria-hidden /> Pinned
          </span>
        ) : null}
        <span title={consoleDateTime(n.updated_at)}>{edited ? `Edited ${consoleRelative(n.updated_at, ref)}` : consoleRelative(n.created_at, ref)}</span>
        {n.source_message_id ? (
          <Link href={`/platform/inbox?m=${n.source_message_id}`} className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
            <MessageSquareText className="h-3 w-3" aria-hidden /> Open message
          </Link>
        ) : null}
      </div>
    </li>
  );
}

function NoteEditor({
  initial = "",
  autoFocus,
  showPin = true,
  onSave,
  onCancel,
}: {
  initial?: string;
  autoFocus?: boolean;
  showPin?: boolean;
  onSave: (body: string, pinned: boolean) => Promise<boolean>;
  onCancel?: () => void;
}) {
  const [body, setBody] = useState(initial);
  const [pin, setPin] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!autoFocus) return;
    const el = ref.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [autoFocus]);

  async function save() {
    if (!body.trim() || saving) return;
    setSaving(true);
    setError(null);
    const ok = await onSave(body.trim(), pin);
    setSaving(false);
    if (!ok) setError("Couldn't save. Try again.");
  }

  return (
    <form
      className="rounded-2xl border border-accent/40 bg-card p-3 shadow-sm ring-4 ring-accent/10"
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      <label className="sr-only" htmlFor={`note-${initial ? "edit" : "new"}`}>
        Note
      </label>
      <textarea
        id={`note-${initial ? "edit" : "new"}`}
        ref={ref}
        value={body}
        maxLength={PLATFORM_NOTE_MAX}
        onChange={(e) => setBody(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            void save();
          }
          if (e.key === "Escape" && onCancel && body === initial) onCancel();
        }}
        rows={Math.min(14, Math.max(4, body.split("\n").length + 1))}
        placeholder="Write a note…"
        className="block w-full resize-y border-0 bg-transparent px-1 py-1 text-sm leading-relaxed text-foreground placeholder:text-muted/80 focus:outline-none"
      />
      {error ? (
        <p role="alert" className="px-1 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
      <div className="mt-2 flex items-center gap-2 border-t border-border pt-2.5">
        {showPin ? (
          <button
            type="button"
            aria-pressed={pin}
            onClick={() => setPin((v) => !v)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors",
              pin ? "bg-amber-50 text-amber-800" : "text-muted hover:bg-subtle hover:text-heading"
            )}
          >
            <Pin className="h-3.5 w-3.5" aria-hidden /> {pin ? "Pinned" : "Pin"}
          </button>
        ) : null}
        <span className="hidden text-[11px] text-muted sm:inline">⌘↵ to save</span>
        <div className="ml-auto flex items-center gap-2">
          {onCancel ? (
            <Button type="button" variant="ghost" size="sm" className="h-8" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
          <Button type="submit" variant="accent" size="sm" className="h-8 gap-1.5 px-3" disabled={!body.trim() || saving}>
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null}
            Save note
          </Button>
        </div>
      </div>
    </form>
  );
}
