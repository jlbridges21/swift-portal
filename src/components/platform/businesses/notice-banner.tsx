import { cn } from "@/lib/utils";

/** Result banner after a business action redirects here with ?notice=…&name=…. */
export function BusinessNoticeBanner({ notice, name }: { notice?: string; name?: string }) {
  if (!notice) return null;
  const named = name?.trim() || "The business";
  const text: Record<string, { body: string; tone: "info" | "warn" }> = {
    impersonate: { body: "You don't have a business of your own. Open a business and choose View as this business first.", tone: "warn" },
    deleted: { body: `${named} was permanently deleted.`, tone: "info" },
    soft_deleted: { body: `${named} was deleted. Nobody can sign in; its data is kept and can be restored.`, tone: "warn" },
    suspended: { body: `${named} was suspended. Admins and clients can't sign in until you reactivate it.`, tone: "warn" },
    restored: { body: `${named} was restored. Sign-in works again.`, tone: "info" },
  };
  const item = text[notice];
  if (!item) return null;
  return (
    <div
      role="status"
      className={cn(
        "rounded-lg border px-4 py-3 text-sm",
        item.tone === "warn" ? "border-amber-300 bg-amber-50 text-amber-950" : "border-teal-300 bg-teal-50 text-teal-950"
      )}
    >
      {item.body}
    </div>
  );
}
