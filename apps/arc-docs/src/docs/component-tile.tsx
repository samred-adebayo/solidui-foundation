/**
 * A component as a tile: a small specimen of the real component over its name.
 * The whole tile is one link to the component's page; the specimen under it is
 * inert, so it cannot take focus or clicks.
 *
 * Tiles sit in a grid inside a clipping box, each drawing its right and bottom
 * edge; see `TileGrid`.
 */
import { Link } from "@tanstack/solid-router";
import { type JSX, Show } from "solid-js";
import { Dynamic } from "solid-js/web";

import { cn } from "@/lib/utils";

import { type CatalogItem, componentPath } from "./registry";
import { specimens } from "./specimens";

/** The grid tiles go in. `class` sets the columns. */
export function TileGrid(props: { class?: string; children: JSX.Element }) {
  return (
    // Every tile draws its right and bottom edge; the clip hides the outer ones.
    <div class="overflow-hidden">
      <ul class={cn("-mr-px -mb-px grid", props.class)}>{props.children}</ul>
    </div>
  );
}

export function ComponentTile(props: { item: CatalogItem }) {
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
        to={componentPath(props.item.name)}
        class="px-3 pt-1 pb-3 text-sm font-medium outline-none after:absolute after:inset-0"
      >
        {props.item.title}
      </Link>
    </li>
  );
}
