import { type EffectMeta } from "@solidui/effects/catalog";
import { Link } from "@tanstack/solid-router";
import { Show } from "solid-js";

import { cn } from "@/lib/utils";
import { DEMOS } from "~/effects/demos";
import { startingValues } from "~/effects/shared";

/**
 * An effect running at card size, with its controls at their starting values.
 * Inert: it cannot take focus or clicks, and assistive tech skips it.
 */
export function EffectTile(props: { name: string; class?: string }) {
  const demo = () => DEMOS[props.name];
  return (
    <div
      inert
      aria-hidden="true"
      class={cn("relative h-40 overflow-hidden select-none", props.class)}
    >
      <Show when={demo()}>
        {(entry) => {
          const values = startingValues(entry().props);
          return entry().demo(() => values, "tile");
        }}
      </Show>
    </div>
  );
}

/** An effect as a card: the effect itself over its name and what it does. The whole card is one link. */
export function EffectCard(props: { effect: EffectMeta }) {
  return (
    <li class="relative flex flex-col border-r border-b border-dashed border-border transition-colors hover:bg-muted/50 has-[a:focus-visible]:bg-muted/50">
      <EffectTile name={props.effect.name} class="border-b border-dashed border-border" />
      <div class="flex grow flex-col gap-1 px-3 pt-3 pb-4 sm:px-4">
        <Link
          to="/effects/$name"
          params={{ name: props.effect.name }}
          class="text-sm font-medium outline-none after:absolute after:inset-0"
        >
          {props.effect.title}
        </Link>
        <p class="line-clamp-3 text-sm text-pretty text-muted-foreground">
          {props.effect.description}
        </p>
      </div>
    </li>
  );
}
