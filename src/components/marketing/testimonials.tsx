import Image from "next/image";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

/**
 * "What customers say": real, approved quotes from src/lib/testimonials.ts. Renders nothing while
 * the list is empty, so the page never shows a placeholder or an invented quote. `only` shows a
 * subset by customer name (quotes are never edited).
 */
export function Testimonials({ title = "What photographers say", only }: { title?: string; only?: readonly string[] }) {
  const items = only ? TESTIMONIALS.filter((t) => only.includes(t.name)) : TESTIMONIALS;
  if (!items.length) return null;
  return (
    <section className="border-b border-[#E2E8F0] bg-white" aria-labelledby="testimonials-title">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <h2 id="testimonials-title" className="text-center text-3xl font-semibold tracking-tight text-[#0F172A]">
          {title}
        </h2>
        <ul
          className={cn(
            "mt-10 grid gap-5",
            items.length === 1 ? "mx-auto max-w-2xl" : items.length === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {items.map((t) => (
            <li key={`${t.name}-${t.quote.slice(0, 24)}`}>
              <figure className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <Quote className="h-5 w-5 text-[#4F46E5]" aria-hidden />
                <blockquote className="mt-3 flex-1 text-base leading-relaxed text-[#0F172A]">{t.quote}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  {t.image ? <Image src={t.image} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" /> : null}
                  <span>
                    <span className="block text-sm font-semibold text-[#0F172A]">
                      {t.url ? (
                        <a href={t.url} target="_blank" rel="noopener" className="hover:underline">
                          {t.name}
                        </a>
                      ) : (
                        t.name
                      )}
                    </span>
                    <span className="block text-xs text-[#64748B]">
                      {t.role}
                      {t.context ? ` · ${t.context}` : ""}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
