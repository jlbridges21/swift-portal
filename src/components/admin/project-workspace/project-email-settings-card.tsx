"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { SidebarCard } from "@/components/admin/project-workspace/workspace-parts";
import { cn } from "@/lib/utils";

type EmailRow = {
  key: string;
  label: string;
  when: string;
  businessEnabled: boolean;
  enabled: boolean;
  custom: boolean;
};
type Group = { id: string; title: string; emails: EmailRow[] };
type Payload = { available: boolean; groups: Group[] };

/**
 * Automated emails for this project only. Each switch overrides the business-wide setting in
 * Settings → Automated Emails for this one project; groups start collapsed.
 */
export function ProjectEmailSettingsCard({ projectId }: { projectId: string }) {
  const [data, setData] = useState<Payload | null>(null);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/projects/${projectId}/email-settings`, { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<Payload>) : Promise.reject(new Error(String(r.status)))))
      .then((d) => !cancelled && setData(d))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [projectId]);

  async function toggle(row: EmailRow, enabled: boolean) {
    if (!data) return;
    const prev = data;
    setData({
      ...data,
      groups: data.groups.map((g) => ({
        ...g,
        emails: g.emails.map((e) => (e.key === row.key ? { ...e, enabled, custom: enabled !== e.businessEnabled } : e)),
      })),
    });
    setSaving(row.key);
    try {
      const res = await fetch(`/api/projects/${projectId}/email-settings`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ key: row.key, enabled }),
      });
      const body = (await res.json().catch(() => ({}))) as Payload & { error?: string };
      if (!res.ok) throw new Error(body.error || "Couldn't save.");
      setData(body);
      toast.success(`${row.label} ${enabled ? "on" : "off"} for this project`);
    } catch (err) {
      setData(prev);
      toast.error(err instanceof Error ? err.message : "Couldn't save.");
    } finally {
      setSaving(null);
    }
  }

  function toggleGroup(id: string) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <SidebarCard
      title="Automated Emails"
      icon={Mail}
      description="Choose which emails your client gets for this project."
    >
      {!data ? (
        <div className="flex h-16 items-center justify-center text-sm text-muted">
          {failed ? "Couldn't load email settings." : <Loader2 className="h-4 w-4 animate-spin" />}
        </div>
      ) : (
        <div className="space-y-1">
          {!data.available ? (
            <p className="mb-2 rounded-lg bg-amber-50 px-2.5 py-2 text-xs text-amber-800 surface-dark:bg-amber-500/10 surface-dark:text-amber-300">
              Per-project switches need a database update (migration v143). Until then this project follows Settings.
            </p>
          ) : null}
          {data.groups.map((g) => {
            const isOpen = open.has(g.id);
            const on = g.emails.filter((e) => e.enabled).length;
            const custom = g.emails.some((e) => e.custom);
            return (
              <div key={g.id} className="-mx-2">
                <button
                  type="button"
                  onClick={() => toggleGroup(g.id)}
                  aria-expanded={isOpen}
                  className="flex min-h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-sm hover:bg-accent-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronDown
                    className={cn("h-4 w-4 shrink-0 text-muted transition-transform", !isOpen && "-rotate-90")}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1 font-medium leading-snug text-foreground">{g.title}</span>
                  {custom ? <span className="h-1.5 w-1.5 rounded-full bg-accent" title="Changed for this project" /> : null}
                  <span className="shrink-0 text-xs text-muted">
                    {on} of {g.emails.length} on
                  </span>
                </button>
                {isOpen ? (
                  <ul className="mb-1 mt-0.5 space-y-1 pl-8 pr-2">
                    {g.emails.map((e) => (
                      <li key={e.key} className="flex min-h-8 items-center gap-2.5 py-0.5 text-sm" title={e.when}>
                        <span className="min-w-0 flex-1">
                          <span className="block leading-snug text-foreground">{e.label}</span>
                          {e.custom ? (
                            <span className="block text-[11px] text-accent">
                              Changed for this project (business: {e.businessEnabled ? "on" : "off"})
                            </span>
                          ) : null}
                        </span>
                        <Switch
                          checked={e.enabled}
                          disabled={!data.available || saving === e.key}
                          onCheckedChange={(v) => void toggle(e, v)}
                          aria-label={`${e.label} email ${e.enabled ? "on" : "off"} for this project`}
                          className={cn(saving === e.key && "opacity-60")}
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </SidebarCard>
  );
}
