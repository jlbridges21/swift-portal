import { createHash } from "node:crypto";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement, Fragment, type ReactNode } from "react";
import { getEveryArticle } from "@/lib/blog/registry";
import type { BlogRenderContext } from "@/lib/blog/types";
import type { BlogSearchIndex } from "@/lib/blog/search";

const CTX: BlogRenderContext = { trialDays: 14, studioMonthly: "", studioAnnual: "" };

const toText = (node: ReactNode) =>
  renderToStaticMarkup(createElement(Fragment, null, node))
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<\/(p|li|h\d|td|th|tr|div)>/g, ". ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&apos;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/(\.\s*){2,}/g, ". ")
    .replace(/\s+/g, " ")
    .trim();

/** Every article's searchable text, without volatile fields, so the hash only moves with content. */
export function buildBlogSearchIndex(): BlogSearchIndex {
  const articles = [...getEveryArticle()]
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((a) => ({
      slug: a.slug,
      keywords: [a.primaryKeyword, ...(a.secondaryKeywords ?? [])],
      sections: [
        { h: "Summary", t: [a.description, a.excerpt, ...a.quickAnswer.points.map(toText)].join(" ") },
        { h: "Introduction", t: toText(a.intro(CTX)) },
        ...a.sections.map((s) => ({ h: s.title, t: toText(s.body(CTX)) })),
        { h: "FAQ", t: a.faqs.map((f) => `${f.question} ${f.answerText}`).join(" ") },
      ],
    }));
  const hash = createHash("sha256").update(JSON.stringify(articles)).digest("hex").slice(0, 16);
  return { hash, articles };
}
