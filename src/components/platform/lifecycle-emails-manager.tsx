"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Loader2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import { ConsoleSection, EmptyLine } from "@/components/platform/console/page-header";
import { ConsoleBadge } from "@/components/platform/console/status-badge";
import { ConfirmAction } from "@/components/platform/console/confirm-action";
import { DataTable, type TableColumn, type TableRow } from "@/components/platform/console/data-table";
import { consoleDate, consoleDateTime } from "@/lib/platform-time";
import { cn } from "@/lib/utils";

export type LifecycleTemplateView = {
  id: string;
  key: string;
  name: string;
  description: string | null;
  subject: string;
  body: string;
  is_active: boolean;
  send_offset_days: number;
  send_count: number;
  last_sent_at: string | null;
  updated_at: string;
};

export type LifecycleSendView = {
  id: string;
  kind: "business" | "partner";
  /** Business id (kind business) or partner id (kind partner; null for an applicant). */
  target_id: string | null;
  target_name: string;
  template_key: string;
  event_date: string | null;
  is_test: boolean;
  recipient: string;
  subject: string;
  /** The email provider accepted it (a message id was stored). */
  delivered: boolean;
  created_at: string;
};

export type LifecycleBusinessOption = { id: string; name: string };

type Group = "Trial" | "Billing" | "Partner" | "Other";
const GROUPS: Group[] = ["Trial", "Billing", "Partner", "Other"];

function groupOf(key: string): Group {
  if (key.startsWith("trial_")) return "Trial";
  if (key.startsWith("payment_") || key.startsWith("subscription_")) return "Billing";
  if (key.startsWith("partner_")) return "Partner";
  return "Other";
}

/** The event a daily-cron template counts days from, or null for event-triggered templates. */
function eventNoun(key: string): string | null {
  if (key.startsWith("trial_ending") || key.startsWith("trial_ended")) return "the trial ends";
  if (key.startsWith("payment_failed")) return "a renewal payment fails";
  if (key.startsWith("subscription_canceled")) return "the subscription ends";
  return null;
}

const PARTNER_TRIGGERS: Record<string, string> = {
  partner_approved_existing: "Sends right away when you approve an applicant who already has a ShootPortal login.",
  partner_approved_invite: "Sends right away when you approve an applicant, with their invite link.",
  partner_application_declined: "Sends right away when you decline an application.",
  partner_payout_sent: "Sends when a Stripe payout goes out to a partner.",
  partner_payout_skipped: "Sends when a payout run skips a partner who is owed money.",
};

const days = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;

function timingSentence(key: string, offset: number, sendTime: string): string {
  const noun = eventNoun(key);
  if (!noun) return PARTNER_TRIGGERS[key] ?? "Sends when its event happens.";
  const when = offset < 0 ? `${days(-offset)} before ${noun}` : offset === 0 ? `on the day ${noun}` : `${days(offset)} after ${noun}`;
  return `Sends ${when}, around ${sendTime}.`;
}

const BUSINESS_VARIABLES = ["businessName", "ownerName", "daysRemaining", "trialEndDate", "planName", "planPrice", "billingUrl", "subscribeSaveOffer"];
const PARTNER_VARIABLES = ["partnerName", "commissionRatePct", "referralLink", "landingPageUrl", "partnerDashboardUrl", "inviteUrl"];
const PAYOUT_VARIABLES = ["partnerName", "payoutAmount", "periodLabel", "skipReason", "partnerPayoutsUrl", "partnerPayoutDetailsUrl"];

function variablesFor(key: string): string[] {
  if (key.startsWith("partner_payout")) return PAYOUT_VARIABLES;
  if (key.startsWith("partner_")) return PARTNER_VARIABLES;
  return BUSINESS_VARIABLES;
}

type Draft = { name: string; description: string; subject: string; body: string; is_active: boolean; send_offset_days: number };
const draftOf = (t: LifecycleTemplateView): Draft => ({
  name: t.name,
  description: t.description ?? "",
  subject: t.subject,
  body: t.body,
  is_active: t.is_active,
  send_offset_days: t.send_offset_days,
});
const sameDraft = (a: Draft, b: Draft) =>
  a.name === b.name && a.description === b.description && a.subject === b.subject && a.body === b.body && a.is_active === b.is_active && a.send_offset_days === b.send_offset_days;

export function LifecycleEmailsManager({
  initialTemplates,
  recent,
  businesses,
  adminEmail,
  sendTimeLabel,
}: {
  initialTemplates: LifecycleTemplateView[];
  recent: LifecycleSendView[];
  businesses: LifecycleBusinessOption[];
  adminEmail: string;
  sendTimeLabel: string;
}) {
  const [templates, setTemplates] = useState(initialTemplates);
  const [selectedId, setSelectedId] = useState<string | null>(initialTemplates[0]?.id ?? null);
  const [pendingSelect, setPendingSelect] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(initialTemplates[0] ? draftOf(initialTemplates[0]) : null);
  const editorRef = useRef<HTMLDivElement>(null);

  const selected = templates.find((t) => t.id === selectedId) ?? null;
  const dirty = Boolean(selected && draft && !sameDraft(draftOf(selected), draft));

  // ?template=key opens that template (shareable link); read after mount so server/client agree.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("template");
    const t = key ? initialTemplates.find((x) => x.key === key) : null;
    if (t) {
      setSelectedId(t.id);
      setDraft(draftOf(t));
    }
  }, [initialTemplates]);

  const open = useCallback(
    (id: string) => {
      const t = templates.find((x) => x.id === id);
      if (!t) return;
      setSelectedId(id);
      setDraft(draftOf(t));
      const url = new URL(window.location.href);
      url.searchParams.set("template", t.key);
      window.history.replaceState(window.history.state, "", url);
      if (window.matchMedia("(max-width: 1023px)").matches) {
        requestAnimationFrame(() => editorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    },
    [templates]
  );

  const select = (id: string) => {
    if (id === selectedId) return;
    if (dirty) setPendingSelect(id);
    else open(id);
  };

  const grouped = useMemo(() => {
    const map = new Map<Group, LifecycleTemplateView[]>();
    for (const t of templates) {
      const g = groupOf(t.key);
      map.set(g, [...(map.get(g) ?? []), t]);
    }
    return GROUPS.filter((g) => map.has(g)).map((g) => ({ group: g, items: map.get(g)! }));
  }, [templates]);

  const nameByKey = useMemo(() => new Map(templates.map((t) => [t.key, t.name])), [templates]);

  return (
    <div className="space-y-6">
      <div className="grid min-w-0 gap-4 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start">
        {/* Left: templates */}
        <nav aria-label="Email templates" className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-3 lg:sticky lg:top-[calc(var(--platform-sticky-top,0px)+1rem)]">
          {grouped.map(({ group, items }) => (
            <div key={group}>
              <h2 className="px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-muted">{group}</h2>
              <ul className="space-y-1">
                {items.map((t) => {
                  const active = t.id === selectedId;
                  return (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => select(t.id)}
                        aria-current={active ? "true" : undefined}
                        className={cn(
                          "w-full rounded-lg px-2 py-2 text-left transition-colors",
                          active ? "bg-accent-subtle ring-1 ring-inset ring-accent/30" : "hover:bg-subtle"
                        )}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="min-w-0 truncate text-sm font-medium text-heading">{t.name}</span>
                          <ConsoleBadge tone={t.is_active ? "good" : "neutral"}>{t.is_active ? "On" : "Off"}</ConsoleBadge>
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{timingSentence(t.key, t.send_offset_days, sendTimeLabel)}</span>
                        <span className="mt-0.5 block text-xs text-muted">
                          {t.last_sent_at ? `Last sent ${consoleDate(t.last_sent_at)}` : "Never sent"}
                          {t.send_count ? ` · ${t.send_count.toLocaleString("en-US")} sent` : ""}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Right: editor */}
        <div ref={editorRef} className="min-w-0 scroll-mt-24">
          {selected && draft ? (
            <TemplateEditor
              key={selected.id}
              template={selected}
              draft={draft}
              setDraft={setDraft}
              dirty={dirty}
              businesses={businesses}
              adminEmail={adminEmail}
              sendTimeLabel={sendTimeLabel}
              onSaved={(t) => {
                setTemplates((prev) => prev.map((x) => (x.id === t.id ? { ...x, ...t } : x)));
                setDraft(draftOf({ ...selected, ...t }));
              }}
            />
          ) : (
            <EmptyLine>Pick a template on the left to edit it.</EmptyLine>
          )}
        </div>
      </div>

      <RecentSends recent={recent} nameByKey={nameByKey} templates={templates} businesses={businesses} />

      <ConfirmAction
        open={pendingSelect !== null}
        onClose={() => setPendingSelect(null)}
        onConfirm={() => {
          if (pendingSelect) open(pendingSelect);
          setPendingSelect(null);
        }}
        title="Discard unsaved changes?"
        description={`Your edits to “${selected?.name ?? "this template"}” haven't been saved.`}
        confirmLabel="Discard changes"
        destructive
      />
    </div>
  );
}

function TemplateEditor({
  template,
  draft,
  setDraft,
  dirty,
  businesses,
  adminEmail,
  sendTimeLabel,
  onSaved,
}: {
  template: LifecycleTemplateView;
  draft: Draft;
  setDraft: (d: Draft) => void;
  dirty: boolean;
  businesses: LifecycleBusinessOption[];
  adminEmail: string;
  sendTimeLabel: string;
  onSaved: (t: Partial<LifecycleTemplateView> & { id: string }) => void;
}) {
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [businessId, setBusinessId] = useState(businesses[0]?.id ?? "");
  const [testTo, setTestTo] = useState(adminEmail);
  const [preview, setPreview] = useState<{ subject: string; body: string } | null>(null);
  const [previewing, setPreviewing] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const lastField = useRef<"subject" | "body">("body");

  const noun = eventNoun(template.key);
  const relation = draft.send_offset_days < 0 ? "before" : draft.send_offset_days > 0 ? "after" : "on";
  const dayCount = Math.abs(draft.send_offset_days);
  const isPartner = groupOf(template.key) === "Partner";

  // Live preview: re-render a moment after typing stops.
  useEffect(() => {
    if (!businessId) return;
    const ctrl = new AbortController();
    const timer = window.setTimeout(async () => {
      setPreviewing(true);
      setPreviewError(null);
      try {
        const res = await fetch(`/api/platform/lifecycle-emails/${template.id}`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "preview", businessId, subject: draft.subject, body: draft.body }),
          signal: ctrl.signal,
        });
        const data = (await res.json()) as { rendered?: { subject: string; body: string }; error?: string };
        if (!res.ok) throw new Error(data.error || "Preview failed");
        setPreview(data.rendered ?? null);
      } catch (e) {
        if ((e as Error).name !== "AbortError") setPreviewError(e instanceof Error ? e.message : "Preview failed");
      } finally {
        if (!ctrl.signal.aborted) setPreviewing(false);
      }
    }, 500);
    return () => {
      ctrl.abort();
      window.clearTimeout(timer);
    };
  }, [template.id, businessId, draft.subject, draft.body]);

  function insertVariable(name: string) {
    const token = `{{${name}}}`;
    const field = lastField.current;
    const el = field === "subject" ? subjectRef.current : bodyRef.current;
    const value = field === "subject" ? draft.subject : draft.body;
    const start = el?.selectionStart ?? value.length;
    const end = el?.selectionEnd ?? value.length;
    const next = value.slice(0, start) + token + value.slice(end);
    setDraft({ ...draft, [field]: next });
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(start + token.length, start + token.length);
    });
  }

  function setTiming(rel: "before" | "on" | "after", n: number) {
    const count = Math.max(0, Math.min(365, Math.trunc(Number.isFinite(n) ? n : 0)));
    setDraft({ ...draft, send_offset_days: rel === "on" ? 0 : rel === "before" ? -Math.max(1, count) : Math.max(1, count) });
  }

  async function save() {
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/platform/lifecycle-emails", {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: template.id,
          name: draft.name,
          description: draft.description,
          subject: draft.subject,
          body: draft.body,
          send_offset_days: draft.send_offset_days,
          is_active: draft.is_active,
        }),
      });
      const data = (await res.json()) as { error?: string; template?: Partial<LifecycleTemplateView> };
      if (!res.ok) throw new Error(data.error || "Save failed");
      onSaved({ ...(data.template ?? {}), ...draft, description: draft.description || null, id: template.id });
      setNotice("Saved. The next send uses these changes.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function sendTest() {
    setSending(true);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/platform/lifecycle-emails/${template.id}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "test_send", businessId, to: testTo.trim(), subject: draft.subject, body: draft.body }),
      });
      const data = (await res.json()) as { error?: string; subject?: string };
      if (!res.ok) throw new Error(data.error || "Test send failed");
      setNotice(`Test sent to ${testTo.trim()}. It's marked as a test and doesn't count as a real send.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Test send failed");
    } finally {
      setSending(false);
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-heading focus:outline-none focus:ring-2 focus:ring-accent/40";

  return (
    <div className="space-y-4">
      <ConsoleSection
        title={template.name}
        description={timingSentence(template.key, draft.send_offset_days, sendTimeLabel)}
        actions={
          <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-medium text-heading">
            <input type="checkbox" checked={draft.is_active} onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })} className="h-4 w-4 accent-[#4F46E5]" />
            {draft.is_active ? "On" : "Off"}
          </label>
        }
      >
        <div className="space-y-4">
          {noun ? (
            <fieldset className="space-y-1.5">
              <legend className="text-sm font-medium text-heading">When it sends</legend>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                {relation !== "on" ? (
                  <Input
                    type="number"
                    min={1}
                    max={365}
                    aria-label="Number of days"
                    value={dayCount}
                    onChange={(e) => setTiming(relation, Number(e.target.value))}
                    className="h-10 w-20"
                  />
                ) : null}
                <select
                  aria-label="Before or after"
                  value={relation}
                  onChange={(e) => setTiming(e.target.value as "before" | "on" | "after", dayCount || 1)}
                  className="h-10 rounded-lg border border-border bg-card px-2 text-sm"
                >
                  <option value="before">{dayCount === 1 ? "day" : "days"} before</option>
                  <option value="on">on the day</option>
                  <option value="after">{dayCount === 1 ? "day" : "days"} after</option>
                </select>
                <span className="text-heading">{noun}</span>
              </div>
              <p className="text-xs text-muted">Emails go out once a day, around {sendTimeLabel}.</p>
            </fieldset>
          ) : null}

          <div className="space-y-1.5">
            <Label htmlFor="lc-subject">Subject</Label>
            <input
              id="lc-subject"
              ref={subjectRef}
              value={draft.subject}
              onFocus={() => (lastField.current = "subject")}
              onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
              className={cn(fieldClass, "h-10")}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="lc-body">Message</Label>
            <textarea
              id="lc-body"
              ref={bodyRef}
              value={draft.body}
              onFocus={() => (lastField.current = "body")}
              onChange={(e) => setDraft({ ...draft, body: e.target.value })}
              rows={12}
              className={cn(fieldClass, "font-sans leading-relaxed")}
            />
            <p className="text-xs text-muted">Plain text. Click a field to add it where your cursor is:</p>
            <div className="flex flex-wrap gap-1.5">
              {variablesFor(template.key).map((v) => (
                <button
                  key={v}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => insertVariable(v)}
                  className="inline-flex h-8 items-center rounded-full border border-border bg-subtle px-2.5 font-mono text-xs text-heading hover:border-accent hover:text-accent"
                >
                  {`{{${v}}}`}
                </button>
              ))}
            </div>
          </div>

          <details className="rounded-lg border border-border">
            <summary className="cursor-pointer px-3 py-2 text-sm font-medium text-heading">Name and internal note</summary>
            <div className="grid gap-3 border-t border-border p-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="lc-name">Name</Label>
                <Input id="lc-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lc-desc">Internal note</Label>
                <Input id="lc-desc" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
              </div>
            </div>
          </details>

          {notice ? <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">{notice}</p> : null}
          {error ? <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p> : null}

          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" onClick={() => void save()} disabled={saving || !dirty} className="min-h-11">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              Save changes
            </Button>
            <Button type="button" variant="ghost" onClick={() => setDraft(draftOf(template))} disabled={!dirty || saving} className="min-h-11">
              Discard
            </Button>
            {dirty ? <span className="text-xs text-amber-700">Unsaved changes</span> : null}
          </div>
        </div>
      </ConsoleSection>

      <ConsoleSection
        title="Preview"
        description={isPartner ? "Uses a business's details; partner fields show as sample text." : "Filled in with a real business's details. Updates as you type."}
        actions={previewing ? <Loader2 className="h-4 w-4 animate-spin text-muted" aria-label="Updating preview" /> : null}
      >
        <div className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="lc-business">Preview as</Label>
            <select id="lc-business" value={businessId} onChange={(e) => setBusinessId(e.target.value)} className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm">
              {businesses.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
          {previewError ? <p className="text-sm text-red-700">{previewError}</p> : null}
          <div className="overflow-hidden rounded-lg border border-border bg-background">
            <div className="flex items-start gap-2 border-b border-border bg-subtle/60 px-4 py-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
              <div className="min-w-0">
                <p className="text-xs text-muted">From ShootPortal</p>
                <p className="break-words text-sm font-semibold text-heading">{preview?.subject ?? draft.subject}</p>
              </div>
            </div>
            <pre className="max-h-[28rem] overflow-y-auto whitespace-pre-wrap break-words px-4 py-4 font-sans text-sm leading-relaxed text-foreground">
              {preview?.body ?? (businessId ? "Rendering…" : "Add a business to preview.")}
            </pre>
          </div>
          <div className="flex flex-wrap items-end gap-2">
            <div className="min-w-[12rem] flex-1 space-y-1.5">
              <Label htmlFor="lc-test-to">Send a test to</Label>
              <Input id="lc-test-to" type="email" value={testTo} onChange={(e) => setTestTo(e.target.value)} className="min-h-11" />
            </div>
            <Button type="button" variant="outline" onClick={() => void sendTest()} disabled={sending || !businessId || !testTo.includes("@")} className="min-h-11">
              {sending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
              {testTo.trim().toLowerCase() === adminEmail.toLowerCase() ? "Send test to me" : "Send test"}
            </Button>
          </div>
          <p className="text-xs text-muted">Tests use what&apos;s in the editor now, even if it isn&apos;t saved.</p>
        </div>
      </ConsoleSection>
    </div>
  );
}

function RecentSends({
  recent,
  nameByKey,
  templates,
  businesses,
}: {
  recent: LifecycleSendView[];
  nameByKey: Map<string, string>;
  templates: LifecycleTemplateView[];
  businesses: LifecycleBusinessOption[];
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const row = recent.find((r) => r.id === openId) ?? null;

  const columns: TableColumn[] = [
    { key: "template", header: "Email", className: "min-w-[10rem]" },
    { key: "to", header: "Sent to", type: "link", className: "min-w-[12rem]" },
    { key: "sentAt", header: "Sent", type: "datetime" },
    { key: "status", header: "Status", type: "badge" },
    { key: "subject", header: "Subject", defaultHidden: true },
    {
      key: "open",
      header: "",
      sortable: false,
      render: (r) => (
        <button type="button" onClick={() => setOpenId(String(r._id))} className="text-sm font-medium text-accent hover:underline">
          View
        </button>
      ),
    },
  ];

  const rows: TableRow[] = recent.map((r) => ({
    _id: r.id,
    template: nameByKey.get(r.template_key) ?? r.template_key,
    group: groupOf(r.template_key),
    to: {
      label: r.target_name,
      href: r.kind === "business" && r.target_id ? `/platform/businesses/${r.target_id}` : r.target_id ? `/platform/partners/${r.target_id}` : "/platform/partners#partners-applications",
      sub: r.recipient,
    },
    sentAt: r.created_at,
    status: r.is_test
      ? { label: "Test", tone: "info" }
      : r.delivered
        ? { label: "Sent", tone: "good" }
        : { label: "Not confirmed", tone: "warn", title: "Logged, but the email provider didn't confirm it was accepted" },
    subject: r.subject,
  }));

  return (
    <ConsoleSection title="Recent sends" description="The newest sends, real and test. Open one to see what it said.">
      {rows.length ? (
        <DataTable
          id="lifecycle-recent-sends"
          columns={columns}
          rows={rows}
          pageSize={20}
          searchPlaceholder="Search email, business or address"
          exportName="lifecycle-sends"
          filters={[
            { id: "trial", label: "Trial", field: "group", values: ["Trial"] },
            { id: "billing", label: "Billing", field: "group", values: ["Billing"] },
            { id: "partner", label: "Partner", field: "group", values: ["Partner"] },
            { id: "test", label: "Tests", field: "status", values: ["Test"] },
            { id: "unconfirmed", label: "Not confirmed", field: "status", values: ["Not confirmed"] },
          ]}
        />
      ) : (
        <EmptyLine>No emails sent yet.</EmptyLine>
      )}
      <SendDetail row={row} onClose={() => setOpenId(null)} templateName={row ? nameByKey.get(row.template_key) ?? row.template_key : ""} templates={templates} businesses={businesses} />
    </ConsoleSection>
  );
}

function SendDetail({
  row,
  onClose,
  templateName,
  templates,
  businesses,
}: {
  row: LifecycleSendView | null;
  onClose: () => void;
  templateName: string;
  templates: LifecycleTemplateView[];
  businesses: LifecycleBusinessOption[];
}) {
  const [body, setBody] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const template = row ? templates.find((t) => t.key === row.template_key) : null;
  const canRender = Boolean(row && template && row.kind === "business" && row.target_id && businesses.some((b) => b.id === row.target_id));

  useEffect(() => {
    setBody(null);
  }, [row?.id]);

  async function render() {
    if (!row || !template || !row.target_id) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/platform/lifecycle-emails/${template.id}`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "preview", businessId: row.target_id }),
      });
      const data = (await res.json()) as { rendered?: { body: string }; error?: string };
      setBody(res.ok ? data.rendered?.body ?? "" : data.error || "Couldn't render it.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal open={row !== null} onClose={onClose} title={templateName || "Email"}>
      {row ? (
        <div className="space-y-3 text-sm">
          <dl className="grid gap-2 sm:grid-cols-2">
            <div className="min-w-0">
              <dt className="text-muted">Sent to</dt>
              <dd className="break-words text-heading">
                {row.target_name}
                <span className="block text-xs text-muted">{row.recipient}</span>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Sent</dt>
              <dd className="text-heading">{consoleDateTime(row.created_at)}</dd>
            </div>
            {row.event_date ? (
              <div>
                <dt className="text-muted">For the event on</dt>
                <dd className="text-heading">{consoleDate(`${row.event_date}T12:00:00Z`)}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-muted">Status</dt>
              <dd className="text-heading">{row.is_test ? "Test send" : row.delivered ? "Accepted by the email provider" : "Not confirmed by the email provider"}</dd>
            </div>
          </dl>
          <div>
            <p className="text-muted">Subject</p>
            <p className="break-words font-medium text-heading">{row.subject}</p>
          </div>
          <div className="space-y-2">
            <p className="text-muted">Message</p>
            <p className="text-xs text-muted">The exact text sent isn&apos;t stored. You can see it as the current template would write it today.</p>
            {body != null ? (
              <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-subtle/50 p-3 font-sans text-sm">{body}</pre>
            ) : canRender ? (
              <Button type="button" variant="outline" onClick={() => void render()} disabled={loading} className="min-h-10">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
                Show message
              </Button>
            ) : null}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
