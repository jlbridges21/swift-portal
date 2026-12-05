import type { Metadata } from "next";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { loadEmailPreferences } from "@/lib/lifecycle/actions-db";
import { EmailPageShell } from "@/app/email-preferences/shell";
import { PreferencesManager } from "@/app/email-preferences/preferences-manager";
import { RequestLink } from "@/app/email-preferences/request-link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Email preferences",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type SearchParams = { t?: string; confirm?: string; unsubscribe?: string };

function maskEmail(email: string): string {
  const [user, domain] = email.split("@");
  if (!user || !domain) return email;
  const visible = user.length <= 2 ? user.slice(0, 1) : user.slice(0, 2);
  return `${visible}${"•".repeat(Math.max(1, Math.min(6, user.length - visible.length)))}@${domain}`;
}

/**
 * Email preferences for ShootPortal's own emails, linked from the footer of every lifecycle email
 * ("Email preferences" and "Unsubscribe"). A signed link opens the switches for that address; no
 * link (or an expired one) offers to email a fresh secure link.
 */
export default async function EmailPreferencesPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const token = verifyLifecycleToken(sp.t);

  if (!token) {
    return (
      <EmailPageShell>
        <RequestLink expired={Boolean(sp.t)} />
      </EmailPageShell>
    );
  }

  const prefs = await loadEmailPreferences(token.e);
  return (
    <EmailPageShell wide>
      <PreferencesManager
        token={sp.t as string}
        maskedEmail={maskEmail(prefs.email)}
        initial={{ tips: prefs.tips, offers: prefs.offers, unsubscribed: Boolean(prefs.unsubscribedAt) }}
        confirmUnsubscribe={sp.confirm === "unsubscribe" || sp.unsubscribe === "1"}
        available={prefs.available}
      />
    </EmailPageShell>
  );
}
