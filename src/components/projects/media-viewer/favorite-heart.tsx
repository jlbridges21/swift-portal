"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/** Outline heart → filled heart. Saves immediately; a short pop confirms the change. */
export function FavoriteHeart({
  liked,
  onToggle,
  label,
  className,
  size = "sm",
}: {
  liked: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
  size?: "sm" | "lg";
}) {
  const [pop, setPop] = useState(0);
  return (
    <button
      type="button"
      aria-pressed={liked}
      aria-label={liked ? `Remove ${label} from favorites` : `Add ${label} to favorites`}
      title={liked ? "Remove from favorites" : "Add to favorites"}
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setPop((n) => n + 1);
        onToggle();
      }}
      className={cn(
        "z-10 flex items-center justify-center rounded-full shadow-sm backdrop-blur transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-accent",
        size === "lg" ? "h-11 w-11" : "h-9 w-9",
        liked ? "bg-accent text-white hover:bg-accent-hover" : "bg-black/35 text-white hover:bg-black/55",
        className
      )}
    >
      <Heart
        key={pop}
        className={cn(size === "lg" ? "h-5 w-5" : "h-4 w-4", liked && "fill-current", pop > 0 && "sp-heart-pop")}
        aria-hidden
      />
    </button>
  );
}
