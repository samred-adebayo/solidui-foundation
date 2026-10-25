/**
 * ToggleGroup — a set of toggles with single or multiple selection
 * (Ark UI toggle-group). Variant/size set on the group apply to every item.
 *
 * Usage:
 *   <ToggleGroup defaultValue={["left"]} variant="outline">
 *     <ToggleGroupItem value="left" aria-label="Align left"><AlignLeftIcon /></ToggleGroupItem>
 *     <ToggleGroupItem value="center" aria-label="Align center"><AlignCenterIcon /></ToggleGroupItem>
 *   </ToggleGroup>
 *
 *   <ToggleGroup multiple>…</ToggleGroup>
 */
import { ToggleGroup as ToggleGroupPrimitive } from "@ark-ui/solid/toggle-group";
import { type ComponentProps, createContext, splitProps, useContext } from "solid-js";

import { toggleVariants, type ToggleVariantProps } from "@/components/ui/toggle/toggle";
import { cn } from "@/lib/utils";

const ToggleGroupStyleContext = createContext<ToggleVariantProps>({});

const rootClass = [
  "group/toggle-group inline-flex w-fit items-center rounded-md",
  "data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
  // Outline items fuse into one segmented control.
  "data-[variant=outline]:shadow-xs",
];

type ToggleGroupProps = ComponentProps<typeof ToggleGroupPrimitive.Root> &
  ToggleVariantProps;

function ToggleGroup(props: ToggleGroupProps) {
  const [local, rest] = splitProps(props, ["class", "variant", "size"]);
  return (
    <ToggleGroupStyleContext.Provider
      value={{
        get variant() {
          return local.variant;
        },
        get size() {
          return local.size;
        },
      }}
    >
      <ToggleGroupPrimitive.Root
        data-slot="toggle-group"
        data-variant={local.variant ?? "default"}
        class={cn(rootClass, local.class)}
        {...rest}
      />
    </ToggleGroupStyleContext.Provider>
  );
}

type ToggleGroupRootProviderProps = ComponentProps<
  typeof ToggleGroupPrimitive.RootProvider
> &
  ToggleVariantProps;

/** Pair with `useToggleGroup()` to drive it from outside. */
function ToggleGroupRootProvider(props: ToggleGroupRootProviderProps) {
  const [local, rest] = splitProps(props, ["class", "variant", "size"]);
  return (
    <ToggleGroupStyleContext.Provider
      value={{
        get variant() {
          return local.variant;
        },
        get size() {
          return local.size;
        },
      }}
    >
      <ToggleGroupPrimitive.RootProvider
        data-slot="toggle-group"
        data-variant={local.variant ?? "default"}
        class={cn(rootClass, local.class)}
        {...rest}
      />
    </ToggleGroupStyleContext.Provider>
  );
}

type ToggleGroupItemProps = ComponentProps<typeof ToggleGroupPrimitive.Item> &
  ToggleVariantProps;

function ToggleGroupItem(props: ToggleGroupItemProps) {
  const ctx = useContext(ToggleGroupStyleContext);
  const [local, rest] = splitProps(props, ["class", "variant", "size"]);
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      class={cn(
        toggleVariants({
          variant: local.variant ?? ctx.variant,
          size: local.size ?? ctx.size,
        }),
        "data-[state=on]:bg-muted",
        // Fused outline segments: square inner corners, collapse borders.
        "group-data-[variant=outline]/toggle-group:rounded-none group-data-[variant=outline]/toggle-group:shadow-none",
        "group-data-[variant=outline]/toggle-group:data-[orientation=horizontal]:not-first:-ml-px",
        "group-data-[variant=outline]/toggle-group:data-[orientation=horizontal]:first:rounded-l-md group-data-[variant=outline]/toggle-group:data-[orientation=horizontal]:last:rounded-r-md",
        "group-data-[variant=outline]/toggle-group:data-[orientation=vertical]:not-first:-mt-px",
        "group-data-[variant=outline]/toggle-group:data-[orientation=vertical]:first:rounded-t-md group-data-[variant=outline]/toggle-group:data-[orientation=vertical]:last:rounded-b-md",
        "focus-visible:z-10",
        local.class,
      )}
      {...rest}
    />
  );
}

const ToggleGroupContext = ToggleGroupPrimitive.Context;

export { ToggleGroup, ToggleGroupRootProvider, ToggleGroupItem, ToggleGroupContext };
export type { ToggleGroupProps, ToggleGroupItemProps };
export { useToggleGroup, useToggleGroupContext } from "@ark-ui/solid/toggle-group";
