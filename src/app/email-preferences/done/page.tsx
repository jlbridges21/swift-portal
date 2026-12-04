import type { Metadata } from "next";
import Link from "next/link";
import { verifyLifecycleToken } from "@/lib/lifecycle/tokens";
import { EmailPageShell, PRIMARY_BUTTON } from "@/app/email-preferences/shell";
import { DONE_BUTTON_PATHS, DONE_MESSAGES, isDoneMessageKey } from "@/app/email-preferences/done/messages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ShootPortal",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

type SearchParams = { m?: string; d?: string; t?: string };

function formatDate(iso: string | undefined): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });
}

/** Where a one-click lifecycle email action lands: one sentence, one button. */
export default async function EmailActionDonePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const key = isDoneMessageKey(sp.m) ? sp.m : "invalid";
  const message = DONE_MESSAGES[key];
  const date = formatDate(sp.d);
  const sentence = message.sentence.replace("{date}", date ?? "the date shown in your account");

  let href: string = DONE_BUTTON_PATHS.dashboard;
  if (message.button.target === "preferences") {
    // Only link back to preferences with a token that still verifies.
    href = sp.t && verifyLifecycleToken(sp.t) ? `/email-preferences?t=${encodeURIComponent(sp.t)}` : DONE_BUTTON_PATHS.dashboard;
  } else {
    href = DONE_BUTTON_PATHS[message.button.target];
  }

  return (
    <EmailPageShell>
      <h1 className="text-xl font-bold tracking-tight">{message.title}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">{sentence}</p>
      <Link href={href} className={`${PRIMARY_BUTTON} mt-6`} prefetch={false}>
        {message.button.label}
      </Link>
    </EmailPageShell>
  );
}
