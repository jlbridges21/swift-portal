/**
 * Setup checklist + deterministic recommendations for SEO & Visibility. Pure (unit-tested):
 * every item is derived from real platform data, Google's actual responses, or the owner's own
 * confirmations — no scores, no predictions, no generated claims.
 */
import type { CityRow, GscView, PageView, Recommendation, ReportsPayload, SetupItem } from "@/lib/google-seo/types";
import { CHECKLIST_ITEMS } from "@/lib/google-business-profile/wizard";
import { EDITOR_ANCHOR_HREFS } from "@/lib/google-seo/editor-links";
import { fmtInt, fmtPct, fmtPos } from "@/lib/google-seo/metrics";

export type AdviceInput = {
  website: { origin: string | null; published: boolean; customDomainConnected: boolean; verificationSupported: boolean; verificationBlockedReason: string | null };
  gsc: GscView;
  gbp: { profileUrl: string | null; reviewUrl: string | null; checklist: Partial<Record<string, boolean>>; setupConfirmed: boolean };
  serviceAreasEnabled: boolean;
  cityCount: number;
  publicProjects: number;
  pages: PageView[];
  reports: ReportsPayload | null;
};

const GSC_READY = new Set(["connected", "limited"]);

export function buildSetupChecklist(i: AdviceInput): SetupItem[] {
  const gscReady = GSC_READY.has(i.gsc.status);
  const cities = i.pages.filter((p) => p.type === "city" && p.city);
  const firstCities = cities.slice(0, 5);
  const gbpAll = CHECKLIST_ITEMS.every((c) => i.gbp.checklist[c.key]);
  return [
    {
      key: "published",
      label: "Business website published",
      done: i.website.published,
      source: "system",
      hint: "Publish your Business Website so search engines can find it.",
      action: i.website.published ? null : { label: "Open website editor", href: EDITOR_ANCHOR_HREFS.appearance },
    },
    {
      key: "domain",
      label: "Custom domain connected",
      done: i.website.customDomainConnected,
      source: "system",
      optional: true,
      hint: "Recommended, not required — your ShootPortal address can be found on Google too.",
      action: i.website.customDomainConnected ? null : { label: "Connect a domain", href: "/admin/settings#settings-custom-domain" },
    },
    {
      key: "sitemap",
      label: "XML sitemap available",
      done: i.website.published && Boolean(i.website.origin),
      source: "system",
      hint: "ShootPortal builds and updates your sitemap automatically once the website is published.",
      action: null,
    },
    {
      key: "crawlers",
      label: "Website open to search engine crawlers",
      done: i.website.published && Boolean(i.website.origin),
      source: "system",
      hint: "Your robots.txt lets Google, Bing and other search crawlers read your public pages.",
      action: null,
    },
    {
      key: "gsc",
      label: "Google Search Console connected",
      done: gscReady,
      source: "system",
      hint: "See real Google search data for your website.",
      action: gscReady ? null : { label: "Connect", target: "gsc" },
    },
    {
      key: "verified",
      label: "Website ownership verified with Google",
      done: gscReady && (i.gsc.verification.status === "verified" || i.gsc.verification.status === "not_needed"),
      source: "system",
      hint: "Google confirms you own the website before showing its data.",
      action: gscReady ? null : { label: "Set up", target: "gsc" },
    },
    {
      key: "sitemap_submitted",
      label: "Sitemap submitted to Google",
      done: i.gsc.sitemap.status === "submitted",
      source: "system",
      hint: "Tells Google where all your public pages are.",
      action: i.gsc.sitemap.status === "submitted" ? null : { label: "View", target: "gsc" },
    },
    {
      key: "gbp_linked",
      label: "Google Business Profile linked",
      done: Boolean(i.gbp.profileUrl),
      source: "saved",
      hint: "Save your Business Profile link here so it’s one click away.",
      action: i.gbp.profileUrl ? null : { label: i.gbp.setupConfirmed ? "Save link" : "Set up", target: "gbp-wizard" },
    },
    {
      key: "gbp_checklist",
      label: "Business Profile checklist completed",
      done: gbpAll,
      source: "user",
      hint: "Items you confirm you’ve completed on Google.",
      action: gbpAll ? null : { label: "Review checklist", target: "gbp-checklist" },
    },
    {
      key: "areas",
      label: "Service Area pages set up",
      done: i.serviceAreasEnabled && i.cityCount > 0,
      source: "system",
      hint: "Add the cities you genuinely serve — each gets its own page.",
      action: i.serviceAreasEnabled && i.cityCount > 0 ? null : { label: "Add cities", href: EDITOR_ANCHOR_HREFS.serviceAreas },
    },
    {
      key: "portfolio",
      label: "Public portfolio projects available",
      done: i.publicProjects > 0,
      source: "system",
      hint: "Published projects give visitors and search engines real examples of your work.",
      action: i.publicProjects > 0 ? null : { label: "Add projects", href: EDITOR_ANCHOR_HREFS.portfolio },
    },
    {
      key: "local_projects",
      label: "Main Service Areas show local projects",
      done: firstCities.length > 0 && firstCities.every((c) => (c.city?.localProjects ?? 0) > 0),
      source: "system",
      hint: "Each of your first five city pages shows at least one public project from that city.",
      action: firstCities.length > 0 && firstCities.every((c) => (c.city?.localProjects ?? 0) > 0) ? null : { label: "Review portfolio", href: EDITOR_ANCHOR_HREFS.portfolio },
    },
  ];
}

const REASON_TEXT: Record<string, string> = {
  website_not_published: "Publish your Business Website first — Google needs a live site to verify.",
  shared_platform_host: "This address can’t be verified automatically because it’s shared with other ShootPortal businesses.",
  not_this_business: "This address can’t be verified for your business.",
  invalid_origin: "Your website address couldn’t be determined.",
  missing_verify_permission: "Google didn’t grant permission to verify your website. Reconnect and allow website verification, or verify it manually.",
  tag_not_found: "Google couldn’t find the verification tag on your homepage yet. Wait a minute and retry.",
  google_could_not_confirm: "Google couldn’t confirm the verification tag. Retry in a few minutes.",
  rate_limited: "Google asked us to slow down. Try again in a few minutes.",
  google_unavailable: "Google didn’t respond. Try again shortly.",
  permission_denied: "Your Google account doesn’t have access for this.",
  reconnect_required: "Google access expired or was removed.",
  google_rejected: "Google rejected the request.",
  token_rejected: "Google returned an unexpected verification token.",
};

export function reasonText(reason: string | null | undefined): string {
  if (!reason) return "";
  return REASON_TEXT[reason] ?? REASON_TEXT[reason.replace(/^property_/, "")] ?? "Something went wrong talking to Google.";
}

function cityFact(c: { city: string; localProjects: number }): string {
  return `${c.city}: ${c.localProjects} public local project${c.localProjects === 1 ? "" : "s"}`;
}

/** Thresholds so recommendations never react to tiny samples. */
export const PERF_THRESHOLDS = { lowCtrImpressions: 200, lowCtrMax: 0.01, lowCtrMaxPosition: 20, risingMinImpressions: 50, risingMinGrowth: 0.5, declineMinPrevImpressions: 200, declineMinDrop: 0.4, declineMinDays: 28, queryImpressions: 300 };

export function buildRecommendations(i: AdviceInput): Recommendation[] {
  const recs: Recommendation[] = [];
  const g = i.gsc;

  // ── Setup / technical ──
  if (!i.website.published) {
    recs.push({ id: "site:unpublished", severity: "critical", category: "setup", title: "Publish your Business Website", body: "Search engines can only show your website once it’s published.", action: { label: "Open website editor", href: EDITOR_ANCHOR_HREFS.appearance }, dismissible: false });
  }
  if (g.status === "needs_reconnect") {
    recs.push({ id: "gsc:reconnect", severity: "critical", category: "technical", title: "Reconnect Google Search Console", body: "Google access expired or was removed, so search data has stopped updating.", action: { label: "Reconnect", target: "gsc-connect" }, dismissible: false });
  } else if (g.status === "verification_failed") {
    recs.push({ id: "gsc:verify", severity: "critical", category: "technical", title: "Finish verifying your website", body: reasonText(g.verification.error) || "Google couldn’t verify your website yet.", action: { label: "Retry verification", target: "gsc-verify" }, dismissible: false });
  } else if (g.status === "review_required") {
    recs.push({
      id: "gsc:review",
      severity: "critical",
      category: "technical",
      title: g.statusReason === "property_access_lost" ? "Google property access changed" : "Your website address changed",
      body: g.statusReason === "property_access_lost" ? "Your Google account no longer has access to the connected Search Console property." : "Connect Search Console for your new address so search data matches your current website.",
      action: { label: "Review connection", target: "gsc-review" },
      dismissible: false,
    });
  } else if (g.status === "property_required" && i.website.published) {
    recs.push({ id: "gsc:property", severity: "important", category: "technical", title: "Finish Search Console setup", body: reasonText(g.statusReason) || "Choose or verify the Search Console property for your website.", action: { label: "Continue setup", target: "gsc-review" }, dismissible: false });
  } else if (g.configured && (g.status === "disconnected" || g.status === "unavailable") && i.website.published) {
    recs.push({ id: "gsc:connect", severity: "important", category: "setup", title: "Connect Google Search Console", body: "See which searches bring people to your website and whether Google has indexed your pages.", action: { label: "Connect", target: "gsc-connect" }, dismissible: true });
  }
  if (g.status === "limited" && g.statusReason === "restricted_permission") {
    recs.push({ id: "gsc:limited", severity: "important", category: "technical", title: "Limited Search Console permission", body: "Your Google account can view this property but can’t submit sitemaps. Ask the property owner for Full access, or reconnect with an owner account.", action: { label: "Open Search Console", href: g.searchConsoleUrl, external: true }, dismissible: true });
  }
  if (GSC_READY.has(g.status) && (g.sitemap.status === "failed" || g.sitemap.status === "invalid" || g.sitemap.status === "unavailable")) {
    recs.push({ id: "gsc:sitemap", severity: "critical", category: "technical", title: "Sitemap wasn’t accepted", body: g.sitemap.error && g.sitemap.error.length > 30 ? g.sitemap.error : "Your sitemap couldn’t be submitted to Google. ShootPortal retries automatically.", action: { label: "Retry now", target: "gsc-sitemap" }, dismissible: false });
  }
  const sitemapErrors = Number((g.sitemap.info as { errors?: number } | null)?.errors ?? 0);
  if (sitemapErrors > 0) {
    recs.push({ id: "gsc:sitemap-errors", severity: "important", category: "technical", title: "Google reported sitemap errors", body: `Google reported ${sitemapErrors} error${sitemapErrors === 1 ? "" : "s"} reading your sitemap. Details are in Search Console.`, action: { label: "Open Search Console", href: g.searchConsoleUrl, external: true }, dismissible: false });
  }
  if (i.website.published && !i.website.customDomainConnected) {
    recs.push({ id: "site:domain", severity: "opportunity", category: "setup", title: "Consider your own domain", body: "Your ShootPortal address can be found on Google, but your own domain is easier for customers to remember and share.", action: { label: "Connect a domain", href: "/admin/settings#settings-custom-domain" }, dismissible: true });
  }

  // ── Indexing (Google-reported only) ──
  for (const p of i.pages) {
    const k = p.inspection.key;
    const page = { name: p.name, url: p.url };
    if (k === "blocked_robots" || k === "noindex" || k === "fetch_error") {
      recs.push({
        id: `idx:${k}:${p.url}`,
        severity: "critical",
        category: "indexing",
        title: k === "noindex" ? `Google saw “noindex” on ${p.name}` : k === "blocked_robots" ? `Google is blocked from ${p.name}` : `Google couldn’t fetch ${p.name}`,
        body: `${p.inspection.explanation} If you’ve changed this page since, check it again.`,
        page,
        facts: p.inspection.lastCrawlTime ? [`Last crawled ${p.inspection.lastCrawlTime.slice(0, 10)}`] : undefined,
        action: { label: "Check index status", target: "inspect" },
        dismissible: false,
      });
    } else if (k === "alternate_canonical") {
      recs.push({
        id: `idx:canonical:${p.url}`,
        severity: "important",
        category: "indexing",
        title: `Google chose a different main address for ${p.name}`,
        body: "This often happens when two pages are very similar. Making this page’s content more distinct can help.",
        page,
        facts: p.inspection.googleCanonical ? [`Google’s choice: ${p.inspection.googleCanonical}`] : undefined,
        action: { label: "Edit page", href: p.editHref },
        dismissible: true,
      });
    } else if ((k === "crawled_not_indexed" || k === "discovered_not_indexed") && p.type === "city") {
      recs.push({
        id: `idx:${k}:${p.url}`,
        severity: "opportunity",
        category: "indexing",
        title: `${p.name} isn’t indexed yet`,
        body: `${p.inspection.explanation} Genuine local details and local projects make a city page more useful — nothing guarantees indexing.`,
        page,
        action: { label: "Edit city page", href: p.editHref },
        dismissible: true,
      });
    }
  }

  // ── Local portfolio (real project data) ──
  const cities = i.pages.filter((p) => p.type === "city" && p.city).map((p) => ({ ...p.city!, name: p.name, url: p.url, editHref: p.editHref }));
  if (cities.length) {
    const best = [...cities].sort((a, b) => b.localProjects - a.localProjects)[0]!;
    const empty = cities.filter((c) => c.localProjects === 0);
    if (best.localProjects > 0 && empty.length) {
      const sample = empty.slice(0, 3);
      recs.push({
        id: `local:empty:${sample.map((c) => c.slug).join(",")}`,
        severity: "opportunity",
        category: "local",
        title: `${best.city} has ${best.localProjects} local project${best.localProjects === 1 ? "" : "s"}, but ${sample.length === 1 ? sample[0]!.city : `${sample.length} other city pages`} ${sample.length === 1 ? "has" : "have"} none`,
        body: "When you deliver a project in these cities, publishing it to your portfolio (with your client’s permission) adds it to that city page automatically.",
        facts: [cityFact(best), ...sample.map(cityFact)],
        action: { label: "Review portfolio", href: EDITOR_ANCHOR_HREFS.portfolio },
        dismissible: true,
      });
    }
    const noHero = cities.filter((c) => !c.hasHero).slice(0, 3);
    if (noHero.length && cities.length <= 40) {
      recs.push({
        id: `local:hero:${noHero.map((c) => c.slug).join(",")}`,
        severity: "opportunity",
        category: "local",
        title: noHero.length === 1 ? `Add a city photo for ${noHero[0]!.city}` : `Add city photos for ${noHero.map((c) => c.city).join(", ")}`,
        body: "A photo you took in that city makes the page more distinctive than a shared image.",
        action: { label: "Edit service areas", href: EDITOR_ANCHOR_HREFS.serviceAreas },
        dismissible: true,
      });
    }
    const noLocal = cities.filter((c) => !c.hasLocalInfo).slice(0, 3);
    if (noLocal.length) {
      recs.push({
        id: `local:info:${noLocal.map((c) => c.slug).join(",")}`,
        severity: "opportunity",
        category: "local",
        title: noLocal.length === 1 ? `Share your experience in ${noLocal[0]!.city}` : `Share your local experience in ${noLocal.map((c) => c.city).join(", ")}`,
        body: "A few genuine sentences — neighborhoods you shoot in, the kinds of properties you see — make city pages more helpful.",
        action: { label: "Edit service areas", href: EDITOR_ANCHOR_HREFS.serviceAreas },
        dismissible: true,
      });
    }
  }

  // ── Performance (real Search Console data, thresholded) ──
  const r = i.reports;
  if (r && r.pages.state === "ok") {
    const t = PERF_THRESHOLDS;
    for (const row of r.pages.rows) {
      if (!row.live) continue;
      const c = row.cur;
      if (c.impressions >= t.lowCtrImpressions && c.ctr != null && c.ctr < t.lowCtrMax && c.position != null && c.position <= t.lowCtrMaxPosition) {
        recs.push({
          id: `perf:lowctr:${row.url}`,
          severity: "opportunity",
          category: "performance",
          title: `${row.name} is seen often but rarely clicked`,
          body: "Review whether this page’s title and description clearly say what you offer and where. A lower click rate isn’t always a problem — it depends on what people searched for.",
          page: { name: row.name, url: row.url },
          facts: [`${fmtInt(c.impressions)} impressions`, `${fmtPct(c.ctr)} click rate`, `average position ${fmtPos(c.position)}`],
          action: { label: "Edit SEO title & description", href: EDITOR_ANCHOR_HREFS.advanced },
          dismissible: true,
        });
      }
      const p = row.prev;
      if (p && r.range.current.days >= t.declineMinDays && p.impressions >= t.declineMinPrevImpressions && c.impressions <= p.impressions * (1 - t.declineMinDrop)) {
        recs.push({
          id: `perf:decline:${row.url}`,
          severity: "important",
          category: "performance",
          title: `${row.name} is getting less visibility`,
          body: "Impressions fell substantially compared with the previous period. Check that the page is still indexed and its content is current.",
          page: { name: row.name, url: row.url },
          facts: [`${fmtInt(c.impressions)} impressions vs ${fmtInt(p.impressions)} before`],
          action: { label: "Check index status", target: "inspect" },
          dismissible: true,
        });
      }
    }
  }
  if (r && r.cities.state === "ok") {
    for (const c of r.cities.rows as CityRow[]) {
      if (!c.cur || !c.prev) continue;
      if (c.cur.impressions >= PERF_THRESHOLDS.risingMinImpressions && c.prev.impressions > 0 && c.cur.impressions >= c.prev.impressions * (1 + PERF_THRESHOLDS.risingMinGrowth)) {
        recs.push({
          id: `perf:rising:${c.url}`,
          severity: "opportunity",
          category: "performance",
          title: `${c.city} is getting more visibility`,
          body: "Your city page is appearing in more Google searches than in the previous period. Adding recent local projects keeps it current.",
          page: { name: `${c.city}, ${c.stateAbbr}`, url: c.url },
          facts: [`${fmtInt(c.cur.impressions)} impressions vs ${fmtInt(c.prev.impressions)} before`],
          action: { label: "Edit city page", href: c.editHref },
          dismissible: true,
        });
      }
    }
  }
  if (r && r.queries.state === "ok") {
    const q = r.queries.rows.find((row) => row.cur.impressions >= PERF_THRESHOLDS.queryImpressions && row.cur.ctr != null && row.cur.ctr < PERF_THRESHOLDS.lowCtrMax && row.cur.position != null && row.cur.position <= 15);
    if (q) {
      recs.push({
        id: `perf:query:${q.query}`.slice(0, 160),
        severity: "opportunity",
        category: "performance",
        title: `“${q.query.slice(0, 60)}” shows your site often, with few clicks`,
        body: "If this search matches a service you offer, make sure the most relevant page clearly answers it in its title and description.",
        facts: [`${fmtInt(q.cur.impressions)} impressions`, `${fmtPct(q.cur.ctr)} click rate`, `average position ${fmtPos(q.cur.position)}`],
        action: null,
        dismissible: true,
      });
    }
  }

  // Deduplicate, then order by urgency.
  const seen = new Set<string>();
  const order = { critical: 0, important: 1, opportunity: 2 } as const;
  return recs
    .filter((x) => (seen.has(x.id) ? false : (seen.add(x.id), true)))
    .sort((a, b) => order[a.severity] - order[b.severity]);
}

/** Dismissal hides only optional suggestions; critical items always show. */
export function visibleRecommendations(recs: Recommendation[], dismissed: Record<string, string>): Recommendation[] {
  return recs.filter((r) => !r.dismissible || !dismissed[r.id]);
}
