import { BLOCKS, CATEGORIES, PAGES, type BlockCategory } from "@solidui/blocks/catalog";
import { Link, createFileRoute } from "@tanstack/solid-router";
import { For } from "solid-js";

import { BlockThumbnail } from "~/components/block-thumbnail";

export const Route = createFileRoute("/_site/")({
  component: Catalog,
});

const GROUPS = (Object.keys(CATEGORIES) as BlockCategory[])
  .map((category) => ({
    category,
    ...CATEGORIES[category],
    blocks: BLOCKS.filter((block) => block.category === category),
  }))
  .filter((group) => group.blocks.length > 0);

function Catalog() {
  return (
    <main class="mx-auto max-w-7xl px-6 py-14">
      <h1 class="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Blocks
      </h1>
      <p class="mt-3 max-w-2xl text-muted-foreground">
        Page sections for SolidJS, built from Solid Arc components. Preview them at any
        width, read the source, and install them with the shadcn CLI.
      </p>

      <section class="mt-14">
        <h2 class="text-lg font-semibold text-foreground">Pages</h2>
        <p class="mt-1 text-sm text-muted-foreground">
          Complete pages assembled from the blocks below. Install one and get every block
          it uses.
        </p>
        <div class="mt-6 grid gap-6 lg:grid-cols-2">
          <For each={PAGES}>
            {(page) => (
              <Link
                to="/pages/$name"
                params={{ name: page.name }}
                class="group rounded-2xl border border-border bg-muted/40 p-1.5 transition-colors hover:border-foreground/20"
              >
                <BlockThumbnail name={page.name} title={page.title} />
                <div class="px-3 pt-3 pb-2">
                  <p class="text-sm font-medium text-foreground">{page.title}</p>
                  <p class="mt-1 line-clamp-2 text-xs text-muted-foreground">
                    {page.description}
                  </p>
                  <p class="mt-2 text-xs text-muted-foreground">
                    {page.blocks.length} blocks
                  </p>
                </div>
              </Link>
            )}
          </For>
        </div>
      </section>

      <For each={GROUPS}>
        {(group) => (
          <section class="mt-14">
            <h2 class="text-lg font-semibold text-foreground">{group.title}</h2>
            <p class="mt-1 text-sm text-muted-foreground">{group.description}</p>
            <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <For each={group.blocks}>
                {(block) => (
                  <Link
                    to="/blocks/$name"
                    params={{ name: block.name }}
                    class="group rounded-2xl border border-border bg-muted/40 p-1.5 transition-colors hover:border-foreground/20"
                  >
                    <BlockThumbnail name={block.name} title={block.title} />
                    <div class="px-3 pt-3 pb-2">
                      <p class="text-sm font-medium text-foreground">{block.title}</p>
                      <p class="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {block.description}
                      </p>
                    </div>
                  </Link>
                )}
              </For>
            </div>
          </section>
        )}
      </For>
    </main>
  );
}
