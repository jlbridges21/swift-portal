import { Clock } from "lucide-react";
import {
  PRICE_CHANGE,
  PRICE_CHANGE_DAY_LABEL,
  isLockInWindow,
  priceFigures,
} from "@/lib/pricing-schedule";
import { cn } from "@/lib/utils";

/**
 * "Price goes up on January 30" note for the plan card, shown only during the lock-in campaign
 * (pricing-schedule.ts). Server component: `now` is read per render, so a page that shows it needs
 * a revalidate window for the note to disappear at the change.
 */
export function PriceLockInNote({ now = new Date(), className }: { now?: Date; className?: string }) {
  if (!isLockInWindow(now)) return null;
  const before = priceFigures(PRICE_CHANGE.before);
  const after = priceFigures(PRICE_CHANGE.after);
  return (
    <p
      className={cn(
        "flex gap-2.5 rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-4 py-3 text-left text-sm leading-relaxed text-[#3730A3]",
        className,
      )}
    >
      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden />
      <span>
        The price for new customers goes to {after.monthly}/month on {PRICE_CHANGE_DAY_LABEL}. Subscribe before then and keep{" "}
        <strong className="font-semibold">{before.monthly}/month</strong> (or {before.annual}/year) for as long as you stay
        subscribed.
      </span>
    </p>
  );
}
