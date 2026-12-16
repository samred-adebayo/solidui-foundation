/**
 * GuideRails — blueprint framing for a page: dashed vertical rails at the
 * content edges, and a full-width dashed divider with a small node where it
 * crosses each rail. Stack sections that each use it and the rails run
 * continuously down the page, the dividers marking each section's start.
 *
 * The rails sit on the inner container (`innerClass`, `max-w-6xl` by default),
 * so content built for that width lines up with them. Purely decorative
 * borders; nothing here is announced to assistive tech.
 *
 *   <GuideRails>
 *     <div class="px-6 py-20">…section…</div>
 *   </GuideRails>
 */
import { type JSX, Show, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

export type GuideRailsProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Draw the divider and nodes at the top edge. */
  top?: boolean;
  /** Draw the divider and nodes at the bottom edge too (for the last section). */
  bottom?: boolean;
  /** Classes for the railed inner container; sets its width. */
  innerClass?: string;
};

export function GuideRails(props: GuideRailsProps) {
  const [local, rest] = splitProps(props, [
    "class",
    "innerClass",
    "top",
    "bottom",
    "children",
  ]);

  return (
    // The nodes hang a few pixels outside the rails. On a window narrower than
    // the container that is outside the window, so clip sideways (and only
    // sideways: the nodes also overlap the section above).
    <div
      data-slot="guide-rails"
      class={cn("relative overflow-x-clip", local.class)}
      {...rest}
    >
      <Show when={local.top ?? true}>
        <div
          aria-hidden="true"
          class="absolute inset-x-0 top-0 border-t border-dashed border-border"
        />
      </Show>
      <Show when={local.bottom}>
        <div
          aria-hidden="true"
          class="absolute inset-x-0 bottom-0 border-t border-dashed border-border"
        />
      </Show>
      <div
        class={cn(
          "relative mx-auto w-full max-w-6xl border-x border-dashed border-border",
          local.innerClass,
        )}
      >
        <Show when={local.top ?? true}>
          <NodePair edge="top" />
        </Show>
        <Show when={local.bottom}>
          <NodePair edge="bottom" />
        </Show>
        {local.children}
      </div>
    </div>
  );
}

/** The two nodes where a divider crosses the rails. */
function NodePair(props: { edge: "top" | "bottom" }) {
  const position = () => (props.edge === "top" ? "-top-1" : "-bottom-1");
  return (
    <>
      <span
        aria-hidden="true"
        class={cn(
          "pointer-events-none absolute -left-[4.5px] z-10 size-2 rounded-full border border-border bg-background",
          position(),
        )}
      />
      <span
        aria-hidden="true"
        class={cn(
          "pointer-events-none absolute -right-[4.5px] z-10 size-2 rounded-full border border-border bg-background",
          position(),
        )}
      />
    </>
  );
}
