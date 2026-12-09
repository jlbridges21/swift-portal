import { Check, Heart, MessageSquare, RotateCcw } from "lucide-react";
import type { ReviewStatus } from "@/components/projects/media-viewer/use-deliverable-review";
import { cn } from "@/lib/utils";

/**
 * Small state pills for a thumbnail: ✓ approved (or "changes" requested), ♥ favorite and the
 * comment count. Purely visual; the tile itself opens the viewer.
 */
export function ReviewBadges({
  status,
  favorite = false,
  comments = 0,
  className,
}: {
  status?: ReviewStatus;
  favorite?: boolean;
  comments?: number;
  className?: string;
}) {
  const approved = status === "approved";
  const rejected = status === "rejected";
  if (!approved && !rejected && !favorite && comments <= 0) return null;
  const labels = [
    approved ? "Approved" : rejected ? "Changes requested" : null,
    favorite ? "Favorite" : null,
    comments > 0 ? `${comments} comment${comments === 1 ? "" : "s"}` : null,
  ].filter(Boolean);
  return (
    <span
      className={cn("pointer-events-none z-10 flex items-center gap-1", className)}
      role="img"
      aria-label={labels.join(", ")}
      title={labels.join(" · ")}
    >
      {approved ? (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-sm ring-1 ring-black/10">
          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
        </span>
      ) : rejected ? (
        <span className="flex h-6 items-center gap-1 rounded-full bg-amber-500 px-2 text-[11px] font-semibold text-white shadow-sm ring-1 ring-black/10">
          <RotateCcw className="h-3 w-3" aria-hidden /> Changes
        </span>
      ) : null}
      {favorite ? (
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white shadow-sm ring-1 ring-black/10">
          <Heart className="h-3 w-3 fill-current" aria-hidden />
        </span>
      ) : null}
      {comments > 0 ? (
        <span className="flex h-6 items-center gap-1 rounded-full bg-black/60 px-2 text-[11px] font-semibold text-white shadow-sm backdrop-blur">
          <MessageSquare className="h-3 w-3" aria-hidden /> {comments}
        </span>
      ) : null}
    </span>
  );
}
