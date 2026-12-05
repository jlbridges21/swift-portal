import { Clock } from "lucide-react";
import { isLockInWindow, lockInLastDayLabel, priceChangeDayLabel, priceFigures } from "@/lib/pricing-schedule";
import { loadPriceSchedule } from "@/lib/pricing-schedule-store";
import { cn } from "@/lib/utils";

/**
 * "The price goes up on January 30" note, shown only while the lock-in campaign runs. The date is
 * the super admin setting (/platform/plans), so moving it moves this note; saving the date
 * revalidates every page. Server component: pages that show it need a revalidate window (or are
 * dynamic) so it disappears at the change, which also revalidates every page.
 */
export async function PriceLockInNote({ className }: { className?: string }) {
  const schedule = await loadPriceSchedule();
  if (!isLockInWindow(new Date(), schedule)) return null;
  const before = priceFigures(schedule.before);
  const after = priceFigures(schedule.after);
  return (
    <p
      className={cn(
        "flex gap-2.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-3 text-left text-sm leading-relaxed text-[#3730A3]",
        className,
      )}
    >
      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
      <span>
        On {priceChangeDayLabel(schedule)}, the price for new customers goes to {after.monthly}/month ({after.annual}/year). Subscribe by{" "}
        {lockInLastDayLabel(schedule)} and keep <strong className="font-semibold">{before.monthly}/month</strong> (or {before.annual}/year) for as
        long as you stay subscribed.
      </span>
    </p>
  );
}
