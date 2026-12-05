"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConsoleBadge } from "@/components/platform/console/status-badge";

/**
 * The scheduled price change on /platform/plans: when new subscribers start paying the new price,
 * and a date picker to move it. Moving it moves the switch, the lock-in campaign and every date in
 * its emails and on the site (src/lib/pricing-schedule-store.ts).
 */
export function PriceChangeCard(props: {
  /** "January 30, 2027" */
  changeLabel: string;
  /** "2027-01-30" (date input value) */
  changeValue: string;
  /** "January 29" */
  lastDayLabel: string;
  /** "December 5, 2026" */
  campaignStartLabel: string;
  before: { monthly: string; annual: string };
  after: { monthly: string; annual: string };
  campaign: "not_started" | "running" | "ended";
  /** When the switch ran (null until it has). */
  appliedAt: string | null;
  /** Tomorrow in Central time, the earliest date allowed. */
  minDate: string;
}) {
  const router = useRouter();
  const [date, setDate] = useState(props.changeValue);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "good" | "bad"; text: string } | null>(null);

  const save = async () => {
    if (date === props.changeValue) return;
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/platform/plans/price-schedule", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; label?: string };
      if (!res.ok) {
        setMessage({ tone: "bad", text: data.error ?? "Couldn't save the date." });
      } else {
        setMessage({ tone: "good", text: `Saved. The new price now starts ${data.label ?? "on the new date"}, and the campaign, emails and site follow.` });
        router.refresh();
      }
    } catch {
      setMessage({ tone: "bad", text: "Couldn't save the date. Check your connection and try again." });
    } finally {
      setBusy(false);
    }
  };

  const applied = Boolean(props.appliedAt);

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2 text-base">
          <CalendarClock className="h-4 w-4 text-accent" aria-hidden />
          Scheduled price change
          {applied ? (
            <ConsoleBadge tone="good">In effect</ConsoleBadge>
          ) : props.campaign === "running" ? (
            <ConsoleBadge tone="accent">Lock-in campaign running</ConsoleBadge>
          ) : (
            <ConsoleBadge tone="neutral">Scheduled</ConsoleBadge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <p className="text-foreground">
          {applied ? "Since" : "From"} <strong>{props.changeLabel}</strong> at 12:00 AM Central, new subscribers pay{" "}
          <strong>
            {props.after.monthly}/month or {props.after.annual}/year
          </strong>{" "}
          instead of {props.before.monthly} or {props.before.annual}. Everyone who subscribes before then keeps their price for as long as they stay
          subscribed. Current subscribers are never affected.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-muted">
          <li>The plan catalog, Stripe prices and every marketing page switch over by themselves at that moment.</li>
          <li>
            The lock-in campaign (sequence L) emails trials and past accounts from {props.campaignStartLabel} until then. The last day to lock in is{" "}
            {props.lastDayLabel}.
          </li>
          <li>Moving the date moves all of it: the switch, the campaign&apos;s send dates, and every date in its emails and on the site.</li>
        </ul>
        {applied ? (
          <p className="text-muted">The new price already took effect, so the date can no longer change.</p>
        ) : (
          <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="price-change-date">Price change date</Label>
              <Input
                id="price-change-date"
                type="date"
                min={props.minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-48"
              />
            </div>
            <Button type="button" onClick={save} disabled={busy || !date || date === props.changeValue}>
              {busy ? "Saving…" : "Save date"}
            </Button>
          </div>
        )}
        {message ? (
          <p role="status" className={message.tone === "good" ? "text-emerald-700" : "text-red-700"}>
            {message.text}
          </p>
        ) : null}
        {!applied ? (
          <p className="text-xs text-muted">
            Tip: move it before the campaign&apos;s reminders start (3 weeks before the date) so nobody gets a reminder for a date that changes.
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
