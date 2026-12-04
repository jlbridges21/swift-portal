"use client";

import { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

/** Billing page: the business's customer referral link and how it's doing. */
export function ReferralCard({
  url,
  signups,
  paid,
  monthsEarned,
}: {
  url: string;
  signups: number;
  paid: number;
  monthsEarned: number;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const stats = [
    { label: "Signups", value: signups },
    { label: "Paid referrals", value: paid },
    { label: monthsEarned === 1 ? "Month earned" : "Months earned", value: monthsEarned },
  ];

  return (
    <Card id="referral" className="mb-8 scroll-mt-24">
      <CardContent className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent" aria-hidden>
            <Gift className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-heading">Give $25, get a free month</h2>
            <p className="mt-0.5 text-sm text-muted">
              Share your link with another photographer. They get $25 off their first payment, and you get a free
              month when they subscribe.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            readOnly
            value={url}
            aria-label="Your referral link"
            onFocus={(e) => e.currentTarget.select()}
            className="min-h-11 w-full min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-sm text-heading"
          />
          <Button type="button" variant="accent" className="min-h-11 shrink-0 px-4" onClick={copy}>
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? "Copied" : "Copy link"}
          </Button>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {copied ? "Link copied" : ""}
        </p>

        <dl className="grid grid-cols-3 gap-2 rounded-lg bg-background px-3 py-3 text-center">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-xs text-muted">{s.label}</dt>
              <dd className="text-xl font-bold text-heading">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-xs text-muted">
          Free months are added as account credit and used on your next invoices.
        </p>
      </CardContent>
    </Card>
  );
}
