/** Every component as a tile, grouped by category. */
import { Link } from "@tanstack/solid-router";
import { For } from "solid-js";

import { Button } from "@/components/ui/button";
import { ComponentTile, TileGrid } from "@/docs/component-tile";
import { catalog, catalogByCategory } from "@/docs/registry";

import { SectionHeading } from "./section";

export function ComponentIndex() {
  return (
    <>
      <SectionHeading
        title={`All ${catalog.length} components`}
        lede="Each one opens a page with live examples, its install command and its source."
      >
        <Button
          variant="outline"
          asChild={(p) => (
            <Link to="/components" {...p()}>
              Open the component pages
            </Link>
          )}
        />
      </SectionHeading>

      <For each={catalogByCategory}>
        {(group) => (
          <section
            class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-[12rem_minmax(0,1fr)]"
            aria-label={group.label}
          >
            <div class="px-4 pt-5 pb-1 sm:px-6 lg:py-6">
              <h3 class="flex items-baseline gap-2 font-medium lg:sticky lg:top-20">
                {group.label}
                <span class="text-sm font-normal text-muted-foreground tabular-nums">
                  {group.items.length}
                </span>
              </h3>
            </div>
            <div class="border-dashed border-border lg:border-l">
              <TileGrid class="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                <For each={group.items}>{(item) => <ComponentTile item={item} />}</For>
              </TileGrid>
            </div>
          </section>
        )}
      </For>
    </>
  );
}
