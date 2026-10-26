/**
 * The catalog joined to the code: each block's component, and its source for
 * the Code tab. Both come from globs over packages/blocks, so a new block only
 * needs its folder and its catalog entry.
 */
import { BLOCKS, type BlockMeta } from "@solidui/blocks/catalog";
import { type Component, lazy } from "solid-js";

type BlockModule = Record<string, Component | undefined>;

const MODULES = import.meta.glob<BlockModule>(
  "../../../../packages/blocks/src/components/blocks/*/index.ts",
);

const SOURCES = import.meta.glob<string>(
  "../../../../packages/blocks/src/components/blocks/*/*.tsx",
  { query: "?raw", import: "default" },
);

/** `hero-01` → `Hero01`: the export each block's index.ts provides. */
const exportName = (name: string) =>
  name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());

/**
 * One lazy component per block, created once. `lazy()` rather than a resource
 * holding the module: prerendering serializes resource values into the HTML,
 * and a component is a function, which cannot be serialized.
 */
const COMPONENTS: Record<string, Component> = Object.fromEntries(
  BLOCKS.map((block) => {
    const load =
      MODULES[`../../../../packages/blocks/src/components/blocks/${block.name}/index.ts`];
    if (!load) throw new Error(`No folder for block "${block.name}" in packages/blocks`);
    return [
      block.name,
      lazy(async () => {
        const component = (await load())[exportName(block.name)];
        if (!component) {
          throw new Error(
            `blocks/${block.name}/index.ts does not export ${exportName(block.name)}`,
          );
        }
        return { default: component };
      }),
    ];
  }),
);

export function findBlock(name: string): BlockMeta | undefined {
  return BLOCKS.find((block) => block.name === name);
}

export function blockComponent(name: string): Component | undefined {
  return COMPONENTS[name];
}

/** The block's .tsx files, as `[filename, source]`, for the Code tab. */
export async function blockSources(name: string): Promise<Array<[string, string]>> {
  const prefix = `../../../../packages/blocks/src/components/blocks/${name}/`;
  const files = Object.keys(SOURCES)
    .filter((path) => path.startsWith(prefix))
    .sort();
  return Promise.all(
    files.map(
      async (path) =>
        [path.slice(prefix.length), await SOURCES[path]!()] as [string, string],
    ),
  );
}
