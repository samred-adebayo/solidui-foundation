/**
 * Builds the shadcn registry this site serves: public/r/<name>.json for every
 * effect and block, plus public/r/registry.json.
 *
 *   node scripts/build-registry.ts
 *
 * Consumers install with:
 *   npx shadcn@latest add <REGISTRY_URL>/<name>.json
 *
 * Items are listed by the two catalogs (packages/effects/src/catalog.ts and
 * packages/blocks/src/catalog.ts); everything else is read from the files, so
 * it cannot drift from them:
 *   - files                  every .ts/.tsx/.css in the item's folder
 *   - dependencies           npm packages the files import
 *   - registryDependencies   `@/components/ui/*` and `@/lib/utils` → Solid Arc,
 *                            `@/components/effects/*` and `@/components/blocks/*`
 *                            → this registry
 *   - targets                files keep their folder: components/<kind>/<name>/<file>
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { BLOCKS, PAGES } from "../../../packages/blocks/src/catalog.ts";
import { EFFECTS } from "../../../packages/effects/src/catalog.ts";
import {
  assertInstallable,
  resolveRange,
} from "../../../packages/site/scripts/registry-dependencies.ts";
import {
  ARC_REGISTRY_URL,
  CHARTS_REGISTRY_URL,
  REGISTRY_URL as SITE_REGISTRY_URL,
  SITE_NAME,
  SITE_URL,
} from "../src/lib/site.ts";

const PACKAGES = join(import.meta.dirname, "../../../packages");
const OUT = join(import.meta.dirname, "../public/r");

/** The dev script points this at the local server; the build uses the site's. */
const REGISTRY_URL = (process.env.REGISTRY_URL ?? SITE_REGISTRY_URL).replace(/\/$/, "");
/** The site that serves it: the index's `homepage`. */
const HOMEPAGE = process.env.REGISTRY_URL ? REGISTRY_URL.replace(/\/r$/, "") : SITE_URL;

/** Every Solid + Tailwind app already has these; never listed as dependencies. */
const IMPLICIT = new Set(["solid-js"]);

type Kind = "effects" | "blocks" | "pages";

/** Which workspace package each kind lives in. Pages live beside the blocks they use. */
const PACKAGE: Record<Kind, string> = {
  effects: "effects",
  blocks: "blocks",
  pages: "blocks",
};
type File = { path: string; type: string; target: string; content: string };

/**
 * Versions to pin, from the packages that own the imports. Their package.json
 * files say `catalog:`, which is this workspace's shorthand and means nothing
 * to the reader's package manager, so each is resolved to the range the pnpm
 * catalog holds.
 */
const VERSIONS: Record<string, string> = Object.fromEntries(
  ["ui", "effects", "blocks"].flatMap((name) => {
    const pkg = JSON.parse(readFileSync(join(PACKAGES, name, "package.json"), "utf8"));
    const declared: Record<string, string> = {
      ...pkg.dependencies,
      ...pkg.peerDependencies,
    };
    return Object.entries(declared).map(([dep, range]) => [
      dep,
      resolveRange(dep, range),
    ]);
  }),
);

function scanImports(source: string): string[] {
  return [...source.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)].map((m) => m[1]!);
}

function packageName(spec: string): string {
  const parts = spec.split("/");
  return spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!;
}

function buildItem(
  kind: Kind,
  meta: { name: string; title: string; description: string },
) {
  const dir = join(PACKAGES, PACKAGE[kind], "src/components", kind, meta.name);
  const deps = new Set<string>();
  const regDeps = new Set<string>();

  const files: File[] = readdirSync(dir)
    .filter((f) => /\.(tsx?|css)$/.test(f) && !/\.(test|spec)\.tsx?$/.test(f))
    .sort()
    .map((f) => {
      const content = readFileSync(join(dir, f), "utf8");
      for (const spec of scanImports(content)) {
        if (spec.startsWith(".")) continue;
        if (spec === "@/lib/utils") regDeps.add(`${ARC_REGISTRY_URL}/utils.json`);
        else if (spec.startsWith("@/components/ui/"))
          regDeps.add(`${ARC_REGISTRY_URL}/${spec.split("/")[3]}.json`);
        else if (
          spec.startsWith("@/components/effects/") ||
          spec.startsWith("@/components/blocks/")
        )
          regDeps.add(`${REGISTRY_URL}/${spec.split("/")[3]}.json`);
        // `@/components/solid-charts/charts/<name>`: one item per chart, and
        // each chart item pulls in charts-core itself.
        else if (spec.startsWith("@/components/solid-charts/charts/"))
          regDeps.add(`${CHARTS_REGISTRY_URL}/${spec.split("/")[4]}.json`);
        else if (spec.startsWith("@/"))
          throw new Error(`${meta.name}/${f}: no registry for "${spec}"`);
        else if (!IMPLICIT.has(packageName(spec))) deps.add(packageName(spec));
      }
      return {
        path: `components/${kind}/${meta.name}/${f}`,
        type: f.endsWith(".css")
          ? "registry:file"
          : kind === "effects"
            ? "registry:ui"
            : "registry:block",
        target: `components/${kind}/${meta.name}/${f}`,
        content,
      };
    });

  const unknown = [...deps].filter((d) => !VERSIONS[d]);
  if (unknown.length) {
    throw new Error(
      `${meta.name}: imports ${unknown.join(", ")}, which no package.json declares`,
    );
  }

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: meta.name,
    type: kind === "effects" ? "registry:ui" : "registry:block",
    title: meta.title,
    description: meta.description,
    dependencies: [...deps].sort().map((d) => `${d}@${VERSIONS[d]}`),
    registryDependencies: [...regDeps].sort(),
    files,
  };
}

const items = [
  ...EFFECTS.map((meta) => buildItem("effects", meta)),
  ...BLOCKS.map((meta) => buildItem("blocks", meta)),
  ...PAGES.map((meta) => buildItem("pages", meta)),
];

// Before anything is written: no item may name a dependency npm cannot install.
assertInstallable("Blocks", items);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const item of items) {
  writeFileSync(join(OUT, `${item.name}.json`), `${JSON.stringify(item, null, 2)}\n`);
}
writeFileSync(
  join(OUT, "registry.json"),
  `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: SITE_NAME,
      homepage: HOMEPAGE,
      items: items.map(({ $schema: _, files, ...item }) => ({
        ...item,
        files: files.map(({ content: __, ...file }) => file),
      })),
    },
    null,
    2,
  )}\n`,
);

console.log(`Built ${items.length} items → public/r (registry URL ${REGISTRY_URL})`);
