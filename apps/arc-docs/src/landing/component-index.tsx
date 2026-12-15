/**
 * Every component as a tile: a small specimen of the real component over its
 * name, grouped by category. The whole tile is one link to the component's
 * page; the specimen under it is inert, so it cannot take focus or clicks.
 */
import { Link } from "@tanstack/solid-router";
import { For, Show } from "solid-js";
import { Dynamic } from "solid-js/web";

import { Button } from "@/components/ui/button";
import {
  catalog,
  catalogByCategory,
  type CatalogItem,
  previewPath,
} from "@/docs/registry";
import { specimens } from "@/docs/specimens";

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
            <Link to="/previews" {...p()}>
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
            {/* Every tile draws its right and bottom edge; the clip hides the outer ones. */}
            <div class="overflow-hidden border-dashed border-border lg:border-l">
              <ul class="-mr-px -mb-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                <For each={group.items}>{(item) => <Tile item={item} />}</For>
              </ul>
            </div>
          </section>
        )}
      </For>
    </>
  );
}

function Tile(props: { item: CatalogItem }) {
  const specimen = () => specimens[props.item.name];
  return (
    <li class="relative flex flex-col border-r border-b border-dashed border-border transition-colors hover:bg-muted/50 has-[a:focus-visible]:bg-muted/50">
      <div
        inert
        aria-hidden="true"
        class="pointer-events-none grid h-32 place-items-center overflow-hidden px-2 pt-3 select-none"
      >
        <div class="flex scale-[0.72] justify-center sm:scale-[0.82]">
          <Show when={specimen()}>
            {(component) => <Dynamic component={component()} />}
          </Show>
        </div>
      </div>
      <Link
        to={previewPath(props.item.name)}
        class="px-3 pt-1 pb-3 text-sm font-medium outline-none after:absolute after:inset-0"
      >
        {props.item.title}
      </Link>
    </li>
  );
}
