import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vite-plus/test";

import { CHART_LINKS, OTHER_LINKS } from "./site-nav";

/**
 * The chart list drives the home page, the install commands and the pages that
 * forward the old demo addresses. This guards both directions of it against
 * the docs on disk: a chart page nobody listed would be missing from the home
 * page, and a listed chart with no page is a dead link.
 *
 * Deliberately filesystem-driven rather than a hardcoded list — a hardcoded one
 * would need the same manual update it is meant to catch.
 */
const DOCS_DIR = join(import.meta.dirname, "../content/docs");

const chartPages = readdirSync(join(DOCS_DIR, "charts"))
  .filter((name) => name.endsWith(".mdx"))
  .map((name) => name.replace(/\.mdx$/, ""));

/** Does a docs path have a page on disk? */
const hasPage = (path: string) =>
  existsSync(join(DOCS_DIR, `${path.replace(/^\/docs\//, "")}.mdx`));

describe("site nav", () => {
  it("finds the chart pages on disk (guards against the scan matching nothing)", () => {
    expect(chartPages.length).toBeGreaterThan(0);
  });

  it("lists every chart that has a page", () => {
    const listed = new Set(CHART_LINKS.map((item) => item.name));
    const missing = chartPages.filter((name) => !listed.has(name));
    expect(missing, "chart pages missing from CHART_LINKS").toEqual([]);
  });

  it("links to nothing that does not exist", () => {
    const broken = [...CHART_LINKS, ...OTHER_LINKS]
      .map((item) => item.to)
      .filter((path) => !hasPage(path));
    expect(broken, "links with no docs page").toEqual([]);
  });

  it("gives every entry a label and an absolute path", () => {
    for (const item of [...CHART_LINKS, ...OTHER_LINKS]) {
      expect(item.label.length, item.to).toBeGreaterThan(0);
      expect(item.to.startsWith("/"), item.to).toBe(true);
    }
  });

  it("describes every chart", () => {
    expect(CHART_LINKS.length).toBe(8);
    expect(CHART_LINKS.filter((item) => item.blurb.length < 20)).toEqual([]);
  });
});
