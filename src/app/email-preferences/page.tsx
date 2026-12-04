import type { Metadata } from "next";
import Link from "next/link";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { loadEmailPreferences } from "@/lib/lifecycle/actions-db";
import { EmailPageShell, PRIMARY_BUTTON } from "@/app/email-preferences/shell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Email preferences",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type SearchParams = { t?: string; saved?: string; error?: string };

function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return email;
  const visible = user.length <= 2 ? user.slice(0, 1) : user.slice(0, 2);
  return `${visible}${"•".repeat(Math.max(1, Math.min(6, user.length - visible.length)))}@${domain}`;
}

function CheckboxRow({
  name,
  title,
  description,
  defaultChecked,
}: {
  name: string;
  title: string;
  description: string;
  defaultChecked: boolean;
}) {
  return (
    <label htmlFor={`pref-${name}`} className="flex cursor-pointer items-start gap-3 py-4">
      <input
        id={`pref-${name}`}
        type="checkbox"
        name={name}
        value="1"
        defaultChecked={defaultChecked}
        className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#CBD5E1] accent-[#4F46E5]"
      />
      <span>
        <span className="block text-sm font-semibold">{title}</span>
        <span className="mt-0.5 block text-[13px] leading-relaxed text-[#64748B]">{description}</span>
      </span>
    </label>
  );
}

/** Marketing email preferences for one address, reached from a signed link in a lifecycle email. */
export default async function EmailPreferencesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const token = verifyLifecycleToken(sp.t);

  if (!token) {
    return (
      <EmailPageShell>
        <h1 className="text-xl font-bold tracking-tight">This link has expired</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
          Open the preferences link from a recent ShootPortal email, or reply to any email and we&apos;ll update it for you.
        </p>
        <Link href="/" className={`${PRIMARY_BUTTON} mt-6`}>
          Open ShootPortal
        </Link>
      </EmailPageShell>
    );
  }

  const prefs = await loadEmailPreferences(token.e);
  const unsubscribed = Boolean(prefs.unsubscribedAt);

  return (
    <EmailPageShell>
      <h1 className="text-xl font-bold tracking-tight">Email preferences</h1>
      <p className="mt-1 text-sm text-[#64748B]">For {maskEmail(prefs.email)}</p>

      {sp.saved === "1" ? (
        <p role="status" className="mt-4 rounded-xl bg-[#ECFDF5] px-4 py-3 text-sm font-medium text-[#065F46]">
          Saved. Your preferences are up to date.
        </p>
      ) : sp.error ? (
        <p role="alert" className="mt-4 rounded-xl bg-[#FEF2F2] px-4 py-3 text-sm font-medium text-[#991B1B]">
          We couldn&apos;t save that just now. Please try again in a few minutes.
        </p>
      ) : null}

      <form method="post" action="/api/lifecycle/preferences" className="mt-4">
        <input type="hidden" name="t" value={sp.t} />
        <div className="divide-y divide-[#E2E8F0]">
          <CheckboxRow
            name="tips"
            title="Tips and product news"
            description="How to get more out of ShootPortal, new features and the occasional story from the road."
            defaultChecked={prefs.tips && !unsubscribed}
          />
          <CheckboxRow
            name="offers"
            title="Offers"
            description="Discounts and price news, like a deal on your first month or annual plan."
            defaultChecked={prefs.offers && !unsubscribed}
          />
          <CheckboxRow
            name="unsubscribe_all"
            title="Unsubscribe from all marketing"
            description="Overrides the two choices above."
            defaultChecked={unsubscribed}
          />
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-[#64748B]">
          Billing and account emails, like receipts and payment problems, always send.
        </p>
        <button type="submit" className={`${PRIMARY_BUTTON} mt-6`} disabled={!prefs.available}>
          Save preferences
        </button>
        {!prefs.available ? (
          <p className="mt-3 text-center text-[13px] text-[#64748B]">Preferences can&apos;t be changed right now. Please check back soon.</p>
        ) : null}
      </form>
    </EmailPageShell>
  );
}
