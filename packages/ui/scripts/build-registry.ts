/**
 * Builds the shadcn-compatible registry: registry.json → public/r/*.json.
 *
 *   node scripts/build-registry.ts            # build
 *   node scripts/build-registry.ts --check    # fail if registry.json is stale
 *
 * registry.json is hand-authored for name/title/description/categories/files.
 * Everything derivable from source is inferred here, so it can't drift:
 *   - dependencies           npm packages imported by the item's files
 *   - registryDependencies   other items imported via @/components/ui/* or @/lib/utils
 *   - css                    the item's *.css file, converted to shadcn's CSS-in-JSON
 *   - targets                files keep their folder: components/ui/<name>/<file>
 *
 * Consumers install with:
 *   npx shadcn@latest add <REGISTRY_URL>/<name>.json
 *
 * The address is the Components site's, from packages/site/src/config.ts. Set
 * REGISTRY_URL to build for another one: the dev script points it at the local
 * server.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { assertInstallable } from "../../site/scripts/registry-dependencies.ts";
import { DEPLOYED_URL, SECTIONS, registryUrl } from "../../site/src/config.ts";

const ROOT = join(import.meta.dirname, "..");
/** The registry is served by the arc-docs site, so it is written into its public/. */
const OUT = join(ROOT, "../../apps/arc-docs/public/r");
/** Tokens live in their own package; the theme item is built from them. */
const TOKENS = join(ROOT, "../tokens/src/tokens.css");
/** Base URL the registry is served from; registryDependencies point here. */
const REGISTRY_URL = (process.env.REGISTRY_URL ?? registryUrl("components")).replace(
  /\/$/,
  "",
);
/** The site that serves it: the index's `homepage`. */
const HOMEPAGE = process.env.REGISTRY_URL
  ? REGISTRY_URL.replace(/\/r$/, "")
  : SECTIONS.components.url;

type File = { path: string; type: string; target?: string; content?: string };
type Item = {
  name: string;
  type: string;
  title?: string;
  description?: string;
  categories?: string[];
  files: File[];
  dependencies?: string[];
  registryDependencies?: string[];
  cssVars?: Record<string, Record<string, string>>;
  css?: CssTree;
};
type CssTree = { [key: string]: string | CssTree };

const registry = JSON.parse(readFileSync(join(ROOT, "registry.json"), "utf8")) as {
  items: Item[];
  [k: string]: unknown;
};
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
// Only asked whether a package is declared. Items name their dependencies
// without a version, so the `catalog:` these say never reaches the output;
// assertInstallable() below holds that true.
const versions: Record<string, string> = {
  ...pkg.dependencies,
  ...pkg.devDependencies,
};

// Peer packages every Solid + Tailwind app already has — never listed.
const IMPLICIT = new Set(["solid-js", "tailwindcss"]);

// ─── CSS → shadcn CSS-in-JSON ─────────────────────────────────────────────────
// Minimal recursive parser: blocks become nested objects, declarations become
// key/value pairs, one-line at-rules (`@custom-variant x (…);`) become keys
// with an empty-string value. Comments are dropped, whitespace collapsed.

function cssToTree(css: string): CssTree {
  const src = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let i = 0;
  const squash = (s: string) => s.replace(/\s+/g, " ").trim();

  function block(): CssTree {
    const tree: CssTree = {};
    let buf = "";
    let depth = 0; // parentheses depth, so `;` / `{` inside (…) don't split
    while (i < src.length) {
      const ch = src[i++];
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (depth > 0) {
        buf += ch;
        continue;
      }
      if (ch === "{") {
        const key = squash(buf);
        buf = "";
        const child = block();
        tree[key] =
          typeof tree[key] === "object" ? { ...(tree[key] as CssTree), ...child } : child;
      } else if (ch === "}") {
        break;
      } else if (ch === ";") {
        const stmt = squash(buf);
        buf = "";
        if (!stmt) continue;
        if (stmt.startsWith("@")) {
          // shadcn writes the block form back out, so the one-liner
          // `@custom-variant name (selector);` becomes
          // { "@custom-variant name": { "selector": { "@slot": {} } } }.
          // Other block-less at-rules (`@apply …`) are keys with an empty body.
          const m = stmt.match(/^(@custom-variant\s+[\w-]+)\s+\((.*)\)$/);
          if (m) tree[m[1]] = { [m[2]]: { "@slot": {} } };
          else tree[stmt] = {};
        } else {
          const colon = stmt.indexOf(":");
          const prop = stmt.slice(0, colon).trim();
          const value = stmt.slice(colon + 1).trim();
          if (prop in tree) {
            // Repeated declarations are intentional fallbacks in functional
            // utilities (`--x: --value(a); --x: --value(b)`). JSON can't hold
            // duplicate keys, so the losers ride along as raw text.
            throw new Error(
              `Duplicate declaration "${prop}" — split it into separate rules`,
            );
          }
          tree[prop] = value;
        }
      } else {
        buf += ch;
      }
    }
    return tree;
  }
  return block();
}

// ─── Inference from source ────────────────────────────────────────────────────

function scanImports(source: string): string[] {
  return [...source.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)].map((m) => m[1]);
}

function packageName(spec: string): string {
  const parts = spec.split("/");
  return spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

function buildItem(item: Item): Item {
  const deps = new Set<string>();
  const regDeps = new Set<string>(item.registryDependencies ?? []);
  let css: CssTree | undefined;

  const files = item.files.map((f): File => {
    const content = readFileSync(join(ROOT, f.path), "utf8");

    if (f.path.endsWith(".css") && item.type === "registry:ui") {
      css = { ...css, ...cssToTree(content) };
    }

    for (const spec of scanImports(content)) {
      if (spec.startsWith(".")) continue;
      if (spec === "@/lib/utils") regDeps.add("utils");
      else if (spec.startsWith("@/components/ui/")) {
        const dep = spec.split("/")[3];
        if (dep !== item.name) regDeps.add(dep);
      } else if (!spec.startsWith("@/")) {
        const name = packageName(spec);
        if (!IMPLICIT.has(name)) deps.add(name);
      }
    }

    // Keep the per-component folder so cross-imports like
    // "@/components/ui/button/button" resolve after install.
    const target = f.path.replace(/^src\//, "");
    return { ...f, target, content };
  });

  // Component CSS ships via the `css` field (merged into the app stylesheet),
  // not as a file.
  const shipped =
    item.type === "registry:ui" ? files.filter((f) => !f.path.endsWith(".css")) : files;

  if (item.type === "registry:ui") regDeps.add("theme");

  const unknown = [...deps].filter((d) => !versions[d]);
  if (unknown.length)
    throw new Error(
      `${item.name}: imports ${unknown.join(", ")} which isn't in package.json`,
    );

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    dependencies: [...deps].sort(),
    registryDependencies: [...regDeps]
      .filter((d) => d !== item.name)
      .sort()
      .map((d) => (d.includes("/") ? d : `${REGISTRY_URL}/${d}.json`)),
    ...(css ? { css } : {}),
    files: shipped,
  } as Item;
}

// ─── Theme item: tokens + base from tokens.css ───────────────────────────────

function buildTheme(item: Item): Item {
  const styles = readFileSync(TOKENS, "utf8");
  const variants = readFileSync(join(ROOT, "src/styles/variants.css"), "utf8");
  const tree = cssToTree(styles);

  const themeBlock = tree["@theme inline"] as CssTree;
  const theme = Object.fromEntries(
    Object.entries(themeBlock).filter(
      // Don't wipe the consumer's palette; that's a choice for this repo only.
      // --color-white/black only exist here because we wipe the defaults.
      ([k, v]) =>
        typeof v === "string" &&
        !["--color-*", "--color-white", "--color-black"].includes(k),
    ),
  ) as Record<string, string>;
  const light = tree[":root"] as Record<string, string>;
  const dark = tree[".dark"] as Record<string, string>;
  const base = tree["@layer base"] as CssTree;

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: item.name,
    type: item.type,
    title: item.title,
    description: item.description,
    dependencies: [
      "tw-animate-css",
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
      "lucide-solid",
      "@ark-ui/solid",
    ],
    cssVars: { theme, light, dark },
    css: {
      '@import "tw-animate-css"': "",
      ...cssToTree(variants),
      "@layer base": base,
    },
    files: [],
  } as Item;
}

// ─── Main ────────────────────────────────────────────────────────────────────

function main() {
  const check = process.argv.includes("--check");

  // Sanity: every component folder is in registry.json and vice versa.
  const listed = new Set(registry.items.map((i) => i.name));
  const errors: string[] = [];
  for (const item of registry.items) {
    for (const f of item.files)
      if (!existsSync(join(ROOT, f.path))) errors.push(`${item.name}: missing ${f.path}`);
  }
  const uiDir = join(ROOT, "src/components/ui");
  for (const name of readdirSafe(uiDir))
    if (!listed.has(name))
      errors.push(`src/components/ui/${name} is not in registry.json`);
  // registry.json is written by hand, so its homepage is the one address the
  // shared config cannot reach. Fail here if the site moved and it did not.
  if (registry.homepage !== DEPLOYED_URL.components) {
    errors.push(
      `registry.json: homepage is ${JSON.stringify(registry.homepage)}, the Components site is at ${DEPLOYED_URL.components} (packages/site/src/config.ts)`,
    );
  }
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  if (check) {
    console.log(`registry.json OK (${registry.items.length} items)`);
    return;
  }

  mkdirSync(OUT, { recursive: true });
  const built = registry.items.map((item) =>
    item.name === "theme" ? buildTheme(item) : buildItem(item),
  );
  // Before anything is written: no item may name a dependency npm cannot install.
  assertInstallable("Components", built);
  for (const item of built) {
    const file = join(OUT, `${item.name}.json`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(item, null, 2) + "\n");
  }
  // Index without file contents, for browsing / `shadcn search`.
  writeFileSync(
    join(OUT, "registry.json"),
    JSON.stringify(
      {
        ...registry,
        homepage: HOMEPAGE,
        items: built.map(({ files, css, cssVars, ...rest }) => ({
          ...rest,
          files: files.map(({ content, ...f }) => f),
        })),
      },
      null,
      2,
    ) + "\n",
  );
  console.log(`Built ${built.length} items → public/r (registry URL ${REGISTRY_URL})`);
}

function readdirSafe(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

main();
