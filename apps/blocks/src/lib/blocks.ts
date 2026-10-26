/**
 * The catalog joined to the code: each block's and page's component, and its
 * source for the Code tab. Both come from globs over packages/blocks, so a new
 * block or page only needs its folder and its catalog entry.
 */
import { BLOCKS, PAGES, type BlockMeta, type PageMeta } from "@solidui/blocks/catalog";
import { type Component, lazy } from "solid-js";

type Module = Record<string, Component | undefined>;
type Kind = "blocks" | "pages";

const ROOT = "../../../../packages/blocks/src/components";

const MODULES: Record<Kind, Record<string, () => Promise<Module>>> = {
  blocks: import.meta.glob<Module>(
    "../../../../packages/blocks/src/components/blocks/*/index.ts",
  ),
  pages: import.meta.glob<Module>(
    "../../../../packages/blocks/src/components/pages/*/index.ts",
  ),
};

const SOURCES: Record<Kind, Record<string, () => Promise<string>>> = {
  blocks: import.meta.glob<string>(
    "../../../../packages/blocks/src/components/blocks/*/*.tsx",
    {
      query: "?raw",
      import: "default",
    },
  ),
  pages: import.meta.glob<string>(
    "../../../../packages/blocks/src/components/pages/*/*.tsx",
    {
      query: "?raw",
      import: "default",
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

/** An item's .tsx files, as `[filename, source]`, for the Code tab. */
export async function itemSources(
  kind: Kind,
  name: string,
): Promise<Array<[string, string]>> {
  const prefix = `${ROOT}/${kind}/${name}/`;
  const files = Object.keys(SOURCES[kind])
    .filter((path) => path.startsWith(prefix))
    .sort();
  return Promise.all(
    files.map(
      async (path) =>
        [path.slice(prefix.length), await SOURCES[kind][path]!()] as [string, string],
    ),
  );
}
