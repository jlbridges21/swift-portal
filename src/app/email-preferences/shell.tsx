import Image from "next/image";
import Link from "next/link";
import { SITE_ICONS } from "@/lib/site-metadata";

/**
 * ShootPortal-branded frame for the email preference and one-click confirmation pages. Fixed
 * platform colors (never a tenant's theme): these pages are reached from ShootPortal's own emails.
 */
export function EmailPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-[#F8FAFC] px-4 py-10 text-[#0F172A] sm:py-16">
      <Link href="/" className="mb-8 inline-flex min-h-11 items-center" aria-label="ShootPortal home">
        <Image src={SITE_ICONS.logoMark} alt="ShootPortal" width={168} height={40} className="h-8 w-auto" priority />
      </Link>
      <main className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8">{children}</main>
      <p className="mt-6 text-center text-xs text-[#64748B]">ShootPortal · software for real estate and drone photographers</p>
    </div>
  );
}

export const PRIMARY_BUTTON =
  "inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#4F46E5] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]";
