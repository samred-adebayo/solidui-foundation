/**
 * Writes sitemap.xml and robots.txt after the build, and checks that every
 * page in the route table was actually prerendered.
 *
 * The pages themselves, <head> included, are prerendered by TanStack Start
 * (see vite.config.ts and each route's head()). This script covers what Start
 * does not: a sitemap and robots.txt built from the same route table as the
 * heads, and a check that no route in that table was missed, which would leave
 * a live, linked page with no HTML for crawlers to read.
 *
 * Run by `pnpm build` after `vite build`. `src/lib/seo.test.ts` covers the
 * pure parts.
 */
import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

import { type SiteRoute, siteRoutes } from "../src/lib/seo.ts";
import { SITE_URL } from "../src/lib/site.ts";
import { buildDocsIndex } from "../src/plugins/docs-index.ts";

const ROOT = resolve(import.meta.dirname, "..");
/** Start writes the static site, prerendered pages included, here. */
const DIST = resolve(ROOT, "dist/client");
const DOCS_DIR = resolve(ROOT, "src/content/docs");

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function sitemapXml(routes: SiteRoute[]): string {
  const urls = routes
    .filter((route) => route.indexable)
    .map((route) => `  <url><loc>${escape(SITE_URL + route.path)}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function robotsTxt(routes: SiteRoute[]): string {
  const disallowed = routes
    .filter((route) => !route.indexable)
    .map((route) => `Disallow: ${route.path}`)
    .join("\n");
  return `User-agent: *
Allow: /
${disallowed}

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

/** The route table, with the docs read off disk the same way the sidebar reads them. */
export function allRoutes(): SiteRoute[] {
  return siteRoutes(buildDocsIndex(DOCS_DIR));
}

/**
 * Where Start writes a route's prerendered page: `/` → `index.html`,
 * `/docs/x` → `docs/x.html` (vite.config.ts sets `autoSubfolderIndex: false`).
 *
 * Flat files, NOT `docs/x/index.html`, and the difference is not cosmetic:
 * Cloudflare Pages canonicalises a directory index to a trailing slash and
 * 308s `/docs/x` → `/docs/x/`. Every link already shared points at the
 * slash-free form, and that is what the canonical tags and the sitemap say, so
 * a directory layout would have every page redirect to a URL its own metadata
 * disclaims. With `x.html`, Pages serves `/docs/x` directly and redirects the
 * trailing-slash form instead. Verified against `wrangler pages dev`.
 */
export function outputPath(dist: string, route: SiteRoute): string {
  return route.path === "/"
    ? resolve(dist, "index.html")
    : resolve(dist, `.${route.path}.html`);
}

if (process.argv[1] === import.meta.filename) {
  const routes = allRoutes();

  const missing = routes
    .map((route) => outputPath(DIST, route))
    .filter((file) => !existsSync(file));
  if (missing.length) {
    throw new Error(
      `Not prerendered, so crawlers get nothing:\n  ${missing.join("\n  ")}`,
    );
  }

  writeFileSync(resolve(DIST, "sitemap.xml"), sitemapXml(routes));
  writeFileSync(resolve(DIST, "robots.txt"), robotsTxt(routes));

  const indexable = routes.filter((route) => route.indexable).length;
  console.log(
    `seo: ${routes.length} pages prerendered (${indexable} indexable), sitemap.xml, robots.txt`,
  );
}
