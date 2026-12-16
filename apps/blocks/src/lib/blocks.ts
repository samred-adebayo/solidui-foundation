/**
 * The catalogs joined to the code: each block's and page's component, every
 * item's source for its Code tab, and what uses what. The components and
 * sources come from globs over the packages, so a new block, page or effect
 * only needs its folder and its catalog entry.
 */
import {
  BLOCKS,
  CATEGORIES,
  PAGES,
  type BlockCategory,
  type BlockMeta,
  type PageMeta,
} from "@solidui/blocks/catalog";
import { EFFECTS, type EffectMeta } from "@solidui/effects/catalog";
import { type Component, lazy } from "solid-js";
import { USES } from "virtual:usage";

type Module = Record<string, Component | undefined>;
type Kind = "blocks" | "pages";

/** Anything with a page of its own on this site. */
export type ItemKind = Kind | "effects";

const ROOT = "../../../../packages/blocks/src/components";
const EFFECTS_ROOT = "../../../../packages/effects/src/components/effects";

const MODULES: Record<Kind, Record<string, () => Promise<Module>>> = {
  blocks: import.meta.glob<Module>(
    "../../../../packages/blocks/src/components/blocks/*/index.ts",
  ),
  pages: import.meta.glob<Module>(
    "../../../../packages/blocks/src/components/pages/*/index.ts",
  ),
};

/** A file as the build highlighted it, and as it is written, for copying. */
export type Source = { html: string; code: string };

const SOURCES: Record<Kind, Record<string, () => Promise<Source>>> = {
  blocks: import.meta.glob<Source>(
    "../../../../packages/blocks/src/components/blocks/*/*.tsx",
    {
      query: "?shiki",
    },
  ),
  pages: import.meta.glob<Source>(
    "../../../../packages/blocks/src/components/pages/*/*.tsx",
    {
      query: "?shiki",
    },
  ),
};

/** `hero-01` → `Hero01`: the export each item's index.ts provides. */
const exportName = (name: string) =>
  name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());

/**
 * One lazy component per item, created once. An item may also export
 * `<Name>Preview` (navbar-01 does, to show the bar over a stand-in page); the
 * catalog renders that when it exists. `lazy()` rather than a resource holding
 * the module: prerendering serializes resource values into the HTML, and a
 * component is a function, which cannot be serialized.
 */
function components(kind: Kind, names: string[]): Record<string, Component> {
  return Object.fromEntries(
    names.map((name) => {
      const load = MODULES[kind][`${ROOT}/${kind}/${name}/index.ts`];
      if (!load)
        throw new Error(
          `No folder for "${name}" in packages/blocks/src/components/${kind}`,
        );
      return [
        name,
        lazy(async () => {
          const module = await load();
          const component =
            module[`${exportName(name)}Preview`] ?? module[exportName(name)];
          if (!component) {
            throw new Error(
              `${kind}/${name}/index.ts does not export ${exportName(name)}`,
            );
          }
          return { default: component };
        }),
      ];
    }),
  );
}

const COMPONENTS: Record<string, Component> = {
  ...components(
    "blocks",
    BLOCKS.map((block) => block.name),
  ),
  ...components(
    "pages",
    PAGES.map((page) => page.name),
  ),
};

export function findBlock(name: string): BlockMeta | undefined {
  return BLOCKS.find((block) => block.name === name);
}

export function findPage(name: string): PageMeta | undefined {
  return PAGES.find((page) => page.name === name);
}

/** The component for a block or a page; names are unique across both. */
export function itemComponent(name: string): Component | undefined {
  return COMPONENTS[name];
}

export function findEffect(name: string): EffectMeta | undefined {
  return EFFECTS.find((effect) => effect.name === name);
}

/** An effect's own files: the component and its stylesheet, not the index. */
const EFFECT_SOURCES = import.meta.glob<Source>(
  [
    "../../../../packages/effects/src/components/effects/*/*.{ts,tsx,css}",
    "!**/index.ts",
  ],
  { query: "?shiki" },
);

/** An item's files, as `[filename, source]`, for the Code tab. */
export async function itemSources(
  kind: ItemKind,
  name: string,
): Promise<Array<[string, Source]>> {
  const sources = kind === "effects" ? EFFECT_SOURCES : SOURCES[kind];
  const prefix =
    kind === "effects" ? `${EFFECTS_ROOT}/${name}/` : `${ROOT}/${kind}/${name}/`;
  const files = Object.keys(sources)
    .filter((path) => path.startsWith(prefix))
    // The component before its stylesheet.
    .sort(
      (a, b) =>
        Number(a.endsWith(".css")) - Number(b.endsWith(".css")) || a.localeCompare(b),
    );
  return Promise.all(
    files.map(
      async (path) =>
        [path.slice(prefix.length), await sources[path]!()] as [string, Source],
    ),
  );
}

// ─── Lists ────────────────────────────────────────────────────────────────────

/** The blocks by category, in catalog order, without the empty categories. */
export const BLOCK_GROUPS = (Object.keys(CATEGORIES) as BlockCategory[])
  .map((category) => ({
    category,
    ...CATEGORIES[category],
    blocks: BLOCKS.filter((block) => block.category === category),
  }))
  .filter((group) => group.blocks.length > 0);

/** `keystone-01` → `Keystone`: the name a page goes by. */
export function shortName(name: string): string {
  const word = name.replace(/-\d+$/, "");
  if (word === "saas") return "SaaS";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** The items either side of `name` in a list, for previous and next links. */
export function neighbours<T extends { name: string }>(
  list: T[],
  name: string,
): { previous?: T; next?: T } {
  const at = list.findIndex((item) => item.name === name);
  if (at === -1) return {};
  return { previous: list[at - 1], next: list[at + 1] };
}

// ─── What uses what ───────────────────────────────────────────────────────────

export type ItemUses = { ui: string[]; effects: string[]; charts: string[] };

const union = (lists: string[][]) => [...new Set(lists.flat())].sort();

/**
 * The components, effects and charts an item is built from. A page's are its
 * own plus those of every block in it; an effect's or block's are what its
 * files import.
 */
export function usesOf(name: string): ItemUses {
  const own = USES[name];
  if (!own) return { ui: [], effects: [], charts: [] };
  const parts = [
    own,
    ...own.blocks.map((block) => USES[block]).filter((u) => u !== undefined),
  ];
  return {
    ui: union(parts.map((part) => part.ui)),
    effects: union(parts.map((part) => part.effects)),
    charts: union(parts.map((part) => part.charts)),
  };
}

/** The blocks that import an effect, in catalog order. */
export function blocksUsingEffect(effect: string): BlockMeta[] {
  return BLOCKS.filter((block) => USES[block.name]?.effects.includes(effect));
}

/** The pages a block appears in. */
export function pagesUsingBlock(block: string): PageMeta[] {
  return PAGES.filter((page) => page.blocks.includes(block));
}
