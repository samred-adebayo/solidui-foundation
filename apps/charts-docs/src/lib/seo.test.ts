import { resolve } from "node:path";

import { describe, expect, it } from "vite-plus/test";

import {
  allRoutes,
  outputPath,
  robotsTxt,
  sitemapXml,
} from "../../scripts/build-seo.mts";
import { buildDocsIndex } from "../plugins/docs-index.ts";
import { headFor } from "./head.ts";
import { CHART_LINKS } from "./nav.ts";
import { documentTitle, routeFor } from "./seo.ts";
import { SITE_URL } from "./site.ts";

/**
 * The failure these guard against is invisible from inside the app: a page
 * that renders perfectly and is worthless to every crawler. Nothing in the
 * build notices a missing description, a duplicated og:title, or a new docs
 * page that never reached the sitemap — the site just quietly stops being
 * shareable, one page at a time.
 */

const ROOT = resolve(import.meta.dirname, "../..");
const DOCS = buildDocsIndex(resolve(ROOT, "src/content/docs"));
const ROUTES = allRoutes();

/** How many tags in a head() result carry this key/value. */
const count = (tags: readonly object[], key: string, value?: string) =>
  tags.filter(
    (tag) => key in tag && (value === undefined || Reflect.get(tag, key) === value),
  ).length;

describe("the route table", () => {
  it("found the docs on disk (or every assertion below is vacuous)", () => {
    expect(DOCS.length).toBeGreaterThan(0);
    expect(ROUTES.length).toBeGreaterThan(DOCS.length);
  });

  it("has an entry for every docs page", () => {
    const paths = new Set(ROUTES.map((route) => route.path));
    const missing = DOCS.filter((page) => !paths.has(`/docs/${page.slug}`));
    expect(
      missing.map((page) => page.slug),
      "docs pages with no route entry",
    ).toEqual([]);
  });

  it("has an entry for every chart demo", () => {
    const paths = new Set(ROUTES.map((route) => route.path));
    const missing = CHART_LINKS.filter((chart) => !paths.has(chart.to));
    expect(
      missing.map((chart) => chart.to),
      "chart routes with no route entry",
    ).toEqual([]);
  });

  it("gives every route a unique, absolute, slash-free-ending path", () => {
    const paths = ROUTES.map((route) => route.path);
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) {
      expect(path.startsWith("/"), path).toBe(true);
      expect(path === "/" || !path.endsWith("/"), path).toBe(true);
    }
  });

  it("gives every route a real description, not the site tagline by accident", () => {
    // A docs page that forgets `description:` in its frontmatter falls back to
    // the tagline, which ships fifteen identical <meta name="description">.
    const undescribed = DOCS.filter((page) => !page.description);
    expect(
      undescribed.map((page) => page.slug),
      "docs pages missing frontmatter description",
    ).toEqual([]);
  });

  it("keeps the UI gallery out of the index", () => {
    const previews = ROUTES.find((route) => route.path === "/previews");
    expect(previews?.indexable).toBe(false);
  });
});

describe("titles", () => {
  it("suffixes every page but the home page", () => {
    const home = routeFor(ROUTES, "/");
    const docs = routeFor(ROUTES, "/docs/introduction");
    expect(documentTitle(home)).toBe("Solid EvilCharts — charts for SolidJS");
    expect(documentTitle(docs)).toBe(`${docs.title} — Solid EvilCharts`);
  });

  it("resolves a trailing slash, and falls back to home for anything unknown", () => {
    expect(routeFor(ROUTES, "/docs/introduction/").path).toBe("/docs/introduction");
    expect(routeFor(ROUTES, "/nope").path).toBe("/");
  });
});

describe("route heads", () => {
  const route = routeFor(ROUTES, "/docs/charts/line-chart");
  const head = headFor("/docs/charts/line-chart");

  it("carries exactly one of each tag", () => {
    expect(count(head.meta, "title")).toBe(1);
    expect(count(head.meta, "name", "description")).toBe(1);
    expect(count(head.meta, "property", "og:title")).toBe(1);
    expect(count(head.links, "rel", "canonical")).toBe(1);
  });

  it("uses this route's own title, description and canonical", () => {
    expect(head.meta).toContainEqual({ title: documentTitle(route) });
    expect(head.meta).toContainEqual({ name: "description", content: route.description });
    expect(head.links).toContainEqual({
      rel: "canonical",
      href: `${SITE_URL}/docs/charts/line-chart`,
    });
  });

  it("marks a non-indexable route noindex, and leaves indexable ones unmarked", () => {
    expect(headFor("/previews").meta).toContainEqual({
      name: "robots",
      content: "noindex, follow",
    });
    expect(count(headFor("/").meta, "name", "robots")).toBe(0);
  });
});

describe("sitemap and robots", () => {
  const sitemap = sitemapXml(ROUTES);

  it("lists every indexable route, absolutely", () => {
    for (const route of ROUTES.filter((r) => r.indexable)) {
      expect(sitemap).toContain(`<loc>${SITE_URL}${route.path}</loc>`);
    }
  });

  it("lists nothing that opted out", () => {
    expect(sitemap).not.toContain("/previews");
  });

  it("points robots.txt at the sitemap and disallows the opt-outs", () => {
    const robots = robotsTxt(ROUTES);
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(robots).toContain("Disallow: /previews");
  });
});

describe("output paths", () => {
  it("expects the home page at index.html, and others as flat .html files", () => {
    expect(outputPath("/dist", routeFor(ROUTES, "/"))).toBe("/dist/index.html");
    // Not `line-chart/index.html` — that form makes Cloudflare Pages 308 to a
    // trailing slash the canonical tag denies. See outputPath's comment.
    expect(outputPath("/dist", routeFor(ROUTES, "/docs/charts/line-chart"))).toBe(
      "/dist/docs/charts/line-chart.html",
    );
  });
});
