/**
 * Builds src/lib/blog/search-index.generated.json: the plain text of every blog article
 * (published and scheduled), split by section, for the /blog full-text search. Scheduled
 * articles are filtered out at request time, so the index only needs rebuilding when article
 * content changes. `npm run check:blog` fails if the index is stale.
 *
 *   npx tsx scripts/build-blog-search-index.tsx
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildBlogSearchIndex } from "./blog-search-index-lib";

const out = join(process.cwd(), "src/lib/blog/search-index.generated.json");
const index = buildBlogSearchIndex();
writeFileSync(out, `${JSON.stringify(index)}\n`);
console.log(`Wrote ${index.articles.length} articles (${Math.round(JSON.stringify(index).length / 1024)} KB) to ${out}`);
