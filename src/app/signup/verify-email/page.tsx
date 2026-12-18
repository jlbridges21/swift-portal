import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Confirm your email | ShootPortal" },
  robots: { index: false, follow: false },
};

/**
 * GET only renders the page; confirming needs the button (POST /api/signup/verify-email).
 * Deliberately no auto-submit: mail scanners that open links (some run JS) must not be able to
 * confirm a bot's third-party address on its behalf.
 */
export default async function SignupVerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const token = typeof sp.t === "string" ? sp.t : "";
  const status = typeof sp.status === "string" ? sp.status : "";

  let title = "Confirm your email";
  let body = "Click the button to confirm this is your email address. Then we’ll send your account updates and setup tips here.";
  let showButton = Boolean(token);
  if (status === "ok") {
    title = "Email confirmed";
    body = "Thanks! Your email is confirmed. You can close this tab or open your portal.";
    showButton = false;
  } else if (status === "expired") {
    title = "That link has expired";
    body = "Sign in to your portal and use “Resend email” on the banner at the top to get a new link.";
    showButton = false;
  } else if (status === "invalid" || (!token && !status)) {
    title = "That link didn’t work";
    body = "The link is incomplete or was changed. Sign in and use “Resend email” on the banner at the top to get a new one.";
    showButton = false;
  } else if (status === "unavailable") {
    title = "Something went wrong";
    body = "We couldn’t confirm your email just now. Please try the link again in a few minutes.";
    showButton = false;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">ShootPortal</p>
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
        <p className="text-sm text-slate-600">{body}</p>
        {showButton ? (
          <form method="POST" action="/api/signup/verify-email">
            <input type="hidden" name="t" value={token} />
            <Button type="submit" variant="accent" className="w-full min-h-11">
              Confirm my email
            </Button>
          </form>
        ) : (
          <Link href="/login" className="inline-block text-sm text-slate-700 underline underline-offset-2">
            Go to sign in
          </Link>
        )}
      </div>
    </div>
  );
}
