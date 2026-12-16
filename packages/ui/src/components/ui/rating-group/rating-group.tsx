/**
 * RatingGroup — star rating input with keyboard support and half steps
 * (Ark UI rating-group).
 *
 * Usage:
 *   <RatingGroup defaultValue={3}>
 *     <RatingGroupLabel>Rating</RatingGroupLabel>
 *     <RatingGroupControl />
 *   </RatingGroup>
 *
 *   <RatingGroup count={10} allowHalf readOnly value={7.5} />
 *   <RatingGroupControl icon={<HeartIcon />} />   // custom glyph
 */
import { RatingGroup as RatingGroupPrimitive } from "@ark-ui/solid/rating-group";
import StarIcon from "lucide-solid/icons/star";
import { type ComponentProps, Index, type JSX, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const rootClass = "flex flex-col gap-1.5 data-readonly:pointer-events-none";

function RatingGroup(props: ComponentProps<typeof RatingGroupPrimitive.Root>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <RatingGroupPrimitive.Root
      data-slot="rating-group"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useRatingGroup()` to drive it from outside. */
function RatingGroupRootProvider(
  props: ComponentProps<typeof RatingGroupPrimitive.RootProvider>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <RatingGroupPrimitive.RootProvider
      data-slot="rating-group"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function RatingGroupLabel(props: ComponentProps<typeof RatingGroupPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <RatingGroupPrimitive.Label
      data-slot="rating-group-label"
      class={cn(
        "text-sm leading-none font-medium select-none data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

interface RatingGroupControlProps extends ComponentProps<
  typeof RatingGroupPrimitive.Control
> {
  /** Glyph for each item. Defaults to a star. */
  icon?: JSX.Element;
}

/** With no children it renders one item per `count` plus the hidden input. */
function RatingGroupControl(props: RatingGroupControlProps) {
  const [local, rest] = splitProps(props, ["class", "children", "icon"]);
  return (
    <RatingGroupPrimitive.Control
      data-slot="rating-group-control"
      class={cn("inline-flex items-center gap-0.5", local.class)}
      {...rest}
    >
      {local.children ?? (
        <>
          <RatingGroupPrimitive.Context>
            {(ctx) => (
              <Index each={ctx().items}>
                {(index) => <RatingGroupItem index={index()} icon={local.icon} />}
              </Index>
            )}
          </RatingGroupPrimitive.Context>
          <RatingGroupPrimitive.HiddenInput />
        </>
      )}
    </RatingGroupPrimitive.Control>
  );
}

interface RatingGroupItemProps extends ComponentProps<typeof RatingGroupPrimitive.Item> {
  /** Glyph for this item. A star when left out. */
  icon?: JSX.Element;
}

/**
 * Two stacked glyphs — a muted base and a filled overlay clipped to the
 * item's fill (none / half / full).
 */
function RatingGroupItem(props: RatingGroupItemProps) {
  const [local, rest] = splitProps(props, ["class", "icon"]);
  return (
    <RatingGroupPrimitive.Item
      data-slot="rating-group-item"
      class={cn(
        "cursor-pointer rounded-sm outline-none",
        "focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-1",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    >
      <RatingGroupPrimitive.ItemContext>
        {(item) => (
          <span
            data-highlighted={item().highlighted ? "" : undefined}
            data-half={item().half ? "" : undefined}
            class={cn(
              "group/rating-glyph relative inline-flex size-5",
              "*:absolute *:inset-0 [&_svg]:size-full",
            )}
          >
            <span class="text-foreground/15 [&_svg]:fill-current">
              {local.icon ?? <StarIcon />}
            </span>
            <span
              class={cn(
                "text-warning [&_svg]:fill-current",
                "[clip-path:inset(0_100%_0_0)]",
                "group-data-highlighted/rating-glyph:[clip-path:inset(0_0_0_0)]",
                "group-data-half/rating-glyph:group-data-highlighted/rating-glyph:[clip-path:inset(0_50%_0_0)]",
              )}
            >
              {local.icon ?? <StarIcon />}
            </span>
          </span>
        )}
      </RatingGroupPrimitive.ItemContext>
    </RatingGroupPrimitive.Item>
  );
}

const RatingGroupHiddenInput = RatingGroupPrimitive.HiddenInput;
const RatingGroupItemContext = RatingGroupPrimitive.ItemContext;
const RatingGroupContext = RatingGroupPrimitive.Context;

export {
  RatingGroup,
  RatingGroupRootProvider,
  RatingGroupLabel,
  RatingGroupControl,
  RatingGroupItem,
  RatingGroupHiddenInput,
  RatingGroupItemContext,
  RatingGroupContext,
};
export type { RatingGroupControlProps, RatingGroupItemProps };
export { useRatingGroup, useRatingGroupContext } from "@ark-ui/solid/rating-group";
