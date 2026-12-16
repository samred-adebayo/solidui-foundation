/**
 * The search index, for the three sites' Vite configs.
 *
 * Search in the header covers all three sites, but each is its own app on its
 * own address, so none can ask another what it holds. This reads all three
 * from the repository at build time instead, and each site ships the same
 * list as `virtual:site-search`, loaded when the search box is first opened:
 *
 *   Components  the registry's components, the guides and their sections
 *   Charts      the docs pages (charts, shared parts, guides) and every example
 *   Blocks      the blocks, the full pages and the effects, from their catalogs
 *
 * An entry holds an address on its own site. `search.tsx` turns it into a link
 * across sites with the addresses in `config.ts`.
 *
 * The lists are built from what the pages are built from (registry, catalogs,
 * MDX front matter), so a new component or block is searchable without being
 * listed here. What is hand-written is how a file becomes an address; the
 * charts site tests its part against its own page index.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import type { Plugin } from "vite";

const ID = "virtual:site-search";
const RESOLVED = `\0${ID}`;

type Entry = {
  section: "components" | "charts" | "blocks";
  kind: string;
  title: string;
  summary: string;
  path: string;
  /** Words to match that are not in the title or summary. */
  keywords?: string;
  /** Offered before anything is typed. */
  top?: boolean;
};

const read = (path: string) => readFileSync(path, "utf8");

/** "Fill variants" → `fill-variants`, as the charts' example anchors are made. */
const slug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

function files(directory: string, extension: string): string[] {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory())
        return entry.name.startsWith("_") ? [] : files(path, extension);
      return entry.name.endsWith(extension) ? [path] : [];
    })
    .sort();
}

function components(root: string, watch: (file: string) => void): Entry[] {
  const registryFile = join(root, "packages/ui/registry.json");
  watch(registryFile);
  const registry = JSON.parse(read(registryFile)) as {
    items: {
      name: string;
      type: string;
      title?: string;
      description?: string;
      categories?: string[];
    }[];
  };
  const entries: Entry[] = [
    {
      section: "components",
      kind: "Index",
      title: "All components",
      summary: "Every component, by category, with a filter.",
      path: "/components",
      top: true,
    },
  ];

  // The guides are written as route files: <DocPage path title lead>, then an
  // <H2 id> per section.
  const guides = join(root, "apps/arc-docs/src/routes/docs");
  for (const file of files(guides, ".tsx")) {
    const source = read(file);
    const page = /<DocPage\s+path="([^"]+)"\s+title="([^"]+)"\s+lead="([^"]+)"/.exec(
      source,
    );
    if (!page) continue;
    watch(file);
    const [, path = "", title = "", lead = ""] = page;
    entries.push({
      section: "components",
      kind: "Guide",
      title,
      summary: lead,
      path,
      top: path !== "/docs/composition",
    });
    for (const [, id = "", heading = ""] of source.matchAll(
      /<H2 id="([^"]+)">([^<{]+)<\/H2>/g,
    )) {
      entries.push({
        section: "components",
        kind: "Guide",
        // "2. Add the @/ alias" → "Add the @/ alias"
        title: heading.trim().replace(/^\d+\.\s*/, ""),
        summary: `In ${title}`,
        path: `${path}#${id}`,
      });
    }
  }

  for (const item of registry.items) {
    if (item.type !== "registry:ui") continue;
    entries.push({
      section: "components",
      kind: "Component",
      title: item.title ?? item.name,
      summary: item.description ?? "",
      path: `/components/${item.name}`,
      keywords: [item.name, ...(item.categories ?? [])].join(" "),
    });
  }
  entries.push({
    section: "components",
    kind: "Examples",
    title: "Forms",
    summary: "Whole forms built from the components: validation, arrays, async checks.",
    path: "/components/forms",
  });
  return entries;
}

function charts(root: string, watch: (file: string) => void): Entry[] {
  const docs = join(root, "apps/charts-docs/src/content/docs");
  const entries: Entry[] = [];
  const examples: Entry[] = [];
  const pages = files(docs, ".mdx").map((file) => {
    watch(file);
    const frontMatter = /^---\n([\s\S]*?)\n---/.exec(read(file))?.[1] ?? "";
    const field = (name: string) =>
      new RegExp(`^${name}:\\s*(.+)$`, "m").exec(frontMatter)?.[1]?.trim() ?? "";
    return {
      slug: relative(docs, file).replace(/\.mdx$/, ""),
      title: field("title"),
      description: field("description"),
      order: Number(field("order")) || 0,
    };
  });
  for (const page of pages.sort((a, b) => a.order - b.order)) {
    const chart = page.slug.startsWith("charts/");
    entries.push({
      section: "charts",
      kind: chart ? "Chart" : page.slug.startsWith("ui/") ? "Chart part" : "Guide",
      title: page.title || page.slug,
      summary: page.description,
      path: `/docs/${page.slug}`,
      top: !page.slug.includes("/"),
    });
    if (!chart) continue;
    // A chart's examples live beside the docs, one <Example title> each.
    const file = join(docs, "_examples", `${page.slug.slice("charts/".length)}.tsx`);
    watch(file);
    for (const [, title = ""] of read(file).matchAll(
      /<Example\b[^>]*?\btitle="([^"]+)"/g,
    )) {
      examples.push({
        section: "charts",
        kind: "Example",
        title,
        summary: `${page.title} example`,
        path: `/docs/${page.slug}#example-${slug(title)}`,
        keywords: page.title,
      });
    }
  }
  return [...entries, ...examples];
}

export function siteSearch(root: string): Plugin {
  return {
    name: "solidui-site:search",
    resolveId(id) {
      return id === ID ? RESOLVED : undefined;
    },
    load(id) {
      if (id !== RESOLVED) return;
      const watch = (file: string) => this.addWatchFile(file);
      const scanned = [...components(root, watch), ...charts(root, watch)];
      // The blocks' catalogs are TypeScript, so they are imported rather than
      // read: the bundler keeps the three lists and drops the rest.
      const blocks = JSON.stringify(join(root, "packages/blocks/src/catalog.ts"));
      const effects = JSON.stringify(join(root, "packages/effects/src/catalog.ts"));
      return `import { BLOCKS, CATEGORIES, PAGES } from ${blocks};
import { EFFECTS } from ${effects};

const index = (title, summary, path) => ({
  section: "blocks", kind: "Index", title, summary, path, top: true,
});
const item = (kind, base, keywords) => (entry) => ({
  section: "blocks",
  kind,
  title: entry.title,
  summary: entry.description,
  path: base + "/" + entry.name,
  keywords: keywords ? keywords(entry) : entry.name,
});

export const ENTRIES = [
  ...${JSON.stringify(scanned)},
  index("Pages", "Full landing pages, each assembled from blocks.", "/pages"),
  index("All blocks", "Page sections by kind: heroes, features, pricing and more.", "/blocks"),
  index("Effects", "Backgrounds, text effects and motion the blocks are built with.", "/effects"),
  ...PAGES.map(item("Page", "/pages")),
  ...BLOCKS.map(item("Block", "/blocks", (block) => block.name + " " + CATEGORIES[block.category].title)),
  ...EFFECTS.map(item("Effect", "/effects")),
];
`;
    },
  };
}
