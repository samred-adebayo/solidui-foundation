/** The heading block a landing-page section opens with, on any of the three sites. */
import { children, type JSX, Show } from "solid-js";

import { cn } from "@/lib/utils";

export function SectionHeading(props: {
  title: string;
  lede?: string;
  /** Controls or a link that belong with the heading, set to its right. */
  children?: JSX.Element;
  class?: string;
}) {
  // Resolved once: reading `props.children` for the test and again to render
  // would build the elements twice, which breaks hydration.
  const aside = children(() => props.children);
  return (
    <div
      class={cn(
        "flex flex-col gap-6 px-4 pt-16 pb-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between",
        props.class,
      )}
    >
      <div class="max-w-2xl">
        <h2 class="text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
          {props.title}
        </h2>
        <Show when={props.lede}>
          <p class="mt-3 text-lg leading-relaxed text-pretty text-muted-foreground">
            {props.lede}
          </p>
        </Show>
      </div>
      <Show when={aside()}>
        <div class="shrink-0">{aside()}</div>
      </Show>
    </div>
  );
}
