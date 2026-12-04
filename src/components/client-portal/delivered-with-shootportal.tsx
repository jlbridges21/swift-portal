import { getAppSettings, type AppSettings } from "@/lib/app-settings";
import { deliveredWithUrlForBusiness } from "@/lib/customer-referral-server";

/**
 * Small "Delivered with ShootPortal" footer for client galleries and delivery pages. Links to the
 * business's referral link (/r/<code>?src=gallery). Renders nothing when the business turned it
 * off (Settings → Payments → Checkout & delivery) or before migration v150. Server component.
 */
export async function DeliveredWithShootPortal({
  businessId,
  settings,
  className,
}: {
  businessId: string;
  settings?: AppSettings | null;
  /** Match the page background above it (e.g. the client portal's slate surface). */
  className?: string;
}) {
  let url: string | null = null;
  try {
    const resolved = settings ?? (await getAppSettings(businessId));
    url = await deliveredWithUrlForBusiness(businessId, resolved);
  } catch {
    url = null;
  }
  if (!url) return null;
  return (
    <footer className={`px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 text-center ${className ?? ""}`}>
      <a
        href={url}
        target="_blank"
        rel="noopener"
        className="inline-flex min-h-11 items-center text-xs text-muted transition-colors hover:text-heading"
      >
        Delivered with ShootPortal
      </a>
    </footer>
  );
}
