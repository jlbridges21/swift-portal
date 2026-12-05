import Image from "next/image";
import Link from "next/link";
import { SITE_ICONS } from "@/lib/site-metadata";
import { cn } from "@/lib/utils";

/**
 * ShootPortal-branded frame for the email preference and one-click confirmation pages. Fixed
 * platform colors (never a tenant's theme): these pages are reached from ShootPortal's own emails.
 * Same look as the marketing site: slate text, indigo accent, a soft indigo glow behind the card.
 */
export function EmailPageShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div
      className="relative flex min-h-screen flex-col items-center bg-[#F8FAFC] px-4 pb-10 pt-8 text-[#0F172A] sm:pt-14"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 70% 45% at 50% -5%, rgba(79,70,229,0.14), transparent 65%), radial-gradient(ellipse 40% 30% at 90% 10%, rgba(99,102,241,0.08), transparent 70%)",
      }}
    >
      <Link href="/" className="mb-7 inline-flex min-h-11 items-center" aria-label="ShootPortal home">
        <Image src={SITE_ICONS.logoMark} alt="ShootPortal" width={168} height={40} className="h-8 w-auto" priority />
      </Link>
      <main
        className={cn(
          "w-full rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_-36px_rgba(15,23,42,0.35)] sm:p-9",
          wide ? "max-w-xl" : "max-w-md"
        )}
      >
        {children}
      </main>
      <footer className="mt-8 flex flex-col items-center gap-2 text-center text-xs text-[#64748B]">
        <p>ShootPortal · software for real estate and drone photographers</p>
        <p className="flex gap-4">
          <Link href="/privacy" className="hover:text-[#334155] hover:underline">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-[#334155] hover:underline">
            Terms
          </Link>
          <Link href="/" className="hover:text-[#334155] hover:underline">
            shootportal.app
          </Link>
        </p>
      </footer>
    </div>
  );
}

export const PRIMARY_BUTTON =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#4F46E5] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]";

export const SECONDARY_BUTTON =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]";
