import type { Metadata } from "next";
import Link from "next/link";
import { BrandProvider } from "@/components/brand/brand-provider";
import { Logo } from "@/components/brand/logo";
import { platformPortalBrand } from "@/lib/public-host-chrome";
import { lookupPartnerInvite } from "@/lib/partner-invite";
import { partnerReferralLink } from "@/lib/partner-urls";
import { PartnerInviteAcceptForm } from "./accept-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Join the ShootPortal Partner Program",
  robots: { index: false, follow: false },
  // The token is in the path — never leak it to other sites via Referer.
  referrer: "no-referrer",
};

export default async function PartnerInvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const lookup = await lookupPartnerInvite(decodeURIComponent(token));

  return (
    <BrandProvider brand={platformPortalBrand()}>
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white">
        <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Logo size="md" href="/" />
          <Link
            href="/login?redirect=/partner/dashboard"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Sign in
          </Link>
        </header>

        <main className="mx-auto grid max-w-5xl gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.1fr_1fr] md:pt-12">
          {lookup.ok ? (
            <>
              <section className="order-2 md:order-1">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
                  ShootPortal Partner Program
                </p>
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Welcome, {lookup.partner.name.split(" ")[0] || lookup.partner.name}.
                </h1>
                <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                  You&apos;ve been invited to partner with ShootPortal as{" "}
                  <strong className="text-slate-900">{lookup.partner.brand_name}</strong>. Share
                  your link, and earn a commission every month your referrals stay subscribed.
                </p>

                <dl className="mt-8 grid max-w-md grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm">
                    <dt className="text-xs font-medium text-slate-500">Your commission</dt>
                    <dd className="mt-1 text-2xl font-bold text-slate-900">
                      {Number(lookup.partner.commission_rate_pct)}%
                    </dd>
                    <dd className="text-xs text-slate-500">recurring, of what referrals pay</dd>
                  </div>
                  <div className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm">
                    <dt className="text-xs font-medium text-slate-500">Your code</dt>
                    <dd className="mt-1 truncate font-mono text-lg font-semibold text-slate-900">
                      {lookup.partner.referral_code}
                    </dd>
                    <dd className="truncate text-xs text-slate-500">
                      {partnerReferralLink(lookup.partner.referral_code).replace(/^https?:\/\//, "")}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-8 max-w-md space-y-3 text-sm text-slate-600">
                  {[
                    "Your own dashboard with link clicks, signups and earnings",
                    "A ready-made landing page you can customize",
                    "Payouts straight to your bank through Stripe",
                  ].map((line) => (
                    <li key={line} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white"
                      >
                        ✓
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="order-1 md:order-2">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-indigo-100/60 sm:p-8">
                  <PartnerInviteAcceptForm
                    token={decodeURIComponent(token)}
                    email={lookup.partner.email}
                    hasExistingLogin={lookup.account.kind === "shootportal_user"}
                  />
                </div>
              </section>
            </>
          ) : (
            <section className="md:col-span-2">
              <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl shadow-indigo-100/60">
                <h1 className="text-2xl font-bold text-slate-900">
                  {lookup.reason === "expired"
                    ? "This invite has expired"
                    : lookup.reason === "suspended"
                      ? "This partner account isn't active"
                      : "This invite link isn't valid"}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {lookup.reason === "expired"
                    ? "Invite links work for 30 days. Reply to your invite email and we'll send you a fresh one."
                    : lookup.reason === "suspended"
                      ? "Reach out to the ShootPortal team if you think this is a mistake."
                      : "It may have already been used, or a newer invite replaced it. If you already set your password, just sign in."}
                </p>
                <Link
                  href="/login?redirect=/partner/dashboard"
                  className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  Sign in to your partner dashboard
                </Link>
              </div>
            </section>
          )}
        </main>
      </div>
    </BrandProvider>
  );
}
