/**
 * `virtual:usage`: what each effect, block and page imports from the other
 * packages, read from the source at build time. The site uses it to link a
 * block to the effects and components it is built from, and an effect to the
 * blocks that use it.
 *
 * Read once when the module is first loaded; restart the dev server after
 * adding an import to a block.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import type { Plugin } from "vite";

export type Uses = {
  /** Solid Arc components, by registry name. */
  ui: string[];
  effects: string[];
  blocks: string[];
  charts: string[];
};

const ID = "virtual:usage";

/** The registry-form import prefixes, and which list each fills. */
const PREFIXES: Array<[keyof Uses, RegExp]> = [
  ["ui", /["']@\/components\/ui\/([a-z0-9-]+)/g],
  ["effects", /["']@\/components\/effects\/([a-z0-9-]+)/g],
  ["blocks", /["']@\/components\/blocks\/([a-z0-9-]+)/g],
  ["charts", /["']@\/components\/solid-charts\/charts\/([a-z0-9-]+)/g],
];

function scan(dir: string): Uses {
  const found: Record<keyof Uses, Set<string>> = {
    ui: new Set(),
    effects: new Set(),
    blocks: new Set(),
    charts: new Set(),
  };
  for (const file of readdirSync(dir)) {
    if (!/\.tsx?$/.test(file)) continue;
    const source = readFileSync(join(dir, file), "utf8");
    for (const [kind, pattern] of PREFIXES) {
      for (const match of source.matchAll(pattern)) found[kind].add(match[1]!);
    }
  }
  return {
    ui: [...found.ui].sort(),
    effects: [...found.effects].sort(),
    blocks: [...found.blocks].sort(),
    charts: [...found.charts].sort(),
  };
}

/** `packages` is the monorepo's packages folder. */
export function usage(packages: string): Plugin {
  const roots = [
    join(packages, "effects/src/components/effects"),
    join(packages, "blocks/src/components/blocks"),
    join(packages, "blocks/src/components/pages"),
  ];
  return {
    name: "blocks-usage",
    resolveId(id) {
      return id === ID ? `\0${ID}` : undefined;
    },
    load(id) {
      if (id !== `\0${ID}`) return undefined;
      // Names are unique across effects, blocks and pages: they share one registry.
      const uses: Record<string, Uses> = {};
      for (const root of roots) {
        for (const entry of readdirSync(root, { withFileTypes: true })) {
          if (entry.isDirectory()) uses[entry.name] = scan(join(root, entry.name));
        }
      }
      return `export const USES = ${JSON.stringify(uses)};`;
    },
  };
}
