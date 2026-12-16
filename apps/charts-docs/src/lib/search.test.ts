/**
 * The search box in the header lists this site's pages from an index the site
 * package builds by reading the docs off disk (packages/site/src/vite/search.ts).
 * That reader has its own idea of a page's address and an example's anchor, so
 * check it against the docs index the pages themselves are served from: a
 * result must never lead nowhere.
 */
import { DOCS_INDEX } from "virtual:docs-index";
import { ENTRIES } from "virtual:site-search";
import { expect, test } from "vite-plus/test";

const charts = ENTRIES.filter((entry) => entry.section === "charts");
const pages = new Map(DOCS_INDEX.map((page) => [`/docs/${page.slug}`, page]));

test("lists every docs page, once", () => {
  const listed = charts.filter((entry) => !entry.path.includes("#"));
  expect(listed.map((entry) => entry.path).sort()).toEqual([...pages.keys()].sort());
  for (const entry of listed) {
    expect(entry.title, entry.path).toBe(pages.get(entry.path)?.title);
  }
});

test("every result leads to a page, and to a heading on it", () => {
  for (const entry of charts) {
    const [path = "", anchor] = entry.path.split("#");
    const page = pages.get(path);
    expect(page, entry.path).toBeDefined();
    if (anchor === undefined) continue;
    expect(
      page?.headings.map((heading) => heading.id),
      entry.path,
    ).toContain(anchor);
  }
});

test("lists every example of every chart", () => {
  const examples = charts.filter((entry) => entry.kind === "Example");
  const headings = DOCS_INDEX.flatMap((page) =>
    page.headings.filter((heading) => heading.id.startsWith("example-")),
  );
  expect(examples.length).toBe(headings.length);
  expect(examples.length).toBeGreaterThan(60);
});

test("covers the other two sites too", () => {
  for (const section of ["components", "blocks"] as const) {
    expect(
      ENTRIES.filter((entry) => entry.section === section).length,
      section,
    ).toBeGreaterThan(20);
  }
  // No two entries share an address: the palette keys its rows by it.
  const keys = ENTRIES.map((entry) => `${entry.section}:${entry.path}`);
  expect(new Set(keys).size).toBe(keys.length);
});
