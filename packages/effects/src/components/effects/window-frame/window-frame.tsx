/**
 * WindowFrame — app-window chrome around real UI: a title bar with window
 * controls and an optional address, over a content area.
 *
 * For framing a product inside a hero or feature section with live components
 * rather than a screenshot, so it stays sharp, themeable and interactive.
 */
import { type JSX, Show, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type WindowFrameProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Shown in an address pill in the title bar, e.g. `app.relay.dev`. */
  address?: string;
  /** Classes for the content area under the title bar. */
  contentClass?: string;
};

export function WindowFrame(props: WindowFrameProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "address",
    "contentClass",
    "children",
  ]);

  return (
    <div
      data-slot="window-frame"
      class={cn(
        "overflow-hidden rounded-xl border border-border bg-background shadow-[0_24px_60px_-20px_rgb(0_0_0/0.25)]",
        local.class,
      )}
      {...rest}
    >
      <div class="relative flex h-9 items-center border-b border-border bg-muted/60 px-3">
        <div class="flex gap-1.5" aria-hidden="true">
          <span class="size-2.5 rounded-full bg-foreground/15" />
          <span class="size-2.5 rounded-full bg-foreground/15" />
          <span class="size-2.5 rounded-full bg-foreground/15" />
        </div>
        <Show when={local.address}>
          <div class="absolute inset-x-0 mx-auto w-fit max-w-[60%] truncate rounded-md border border-border bg-background px-3 py-0.5 text-center text-[11px] text-muted-foreground">
            {local.address}
          </div>
        </Show>
      </div>
      <div class={cn("relative", local.contentClass)}>{local.children}</div>
    </div>
  );
}
