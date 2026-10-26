/**
 * Combobox — Ark UI's combobox machine, styled. Opens on click by default.
 *
 * Usage:
 *   const filterFn = useFilter({ sensitivity: "base" });
 *   const { collection, filter } = useListCollection({
 *     initialItems,
 *     filter: filterFn().contains,
 *   });
 *   <Combobox
 *     collection={collection()}
 *     onInputValueChange={(e) => filter(e.inputValue)}
 *     onOpenChange={resetFilterOnOpen(() => filter(""))}
 *   >
 *     <ComboboxLabel>Framework</ComboboxLabel>
 *     <ComboboxControl>
 *       <ComboboxInput placeholder="Search…" />
 *       <ComboboxClearTrigger />
 *       <ComboboxTrigger />
 *     </ComboboxControl>
 *     <ComboboxContent>
 *       <ComboboxEmpty>No results.</ComboboxEmpty>
 *       <For each={collection().items}>
 *         {(item) => (
 *           <ComboboxItem item={item}>
 *             <ComboboxItemText>{item.label}</ComboboxItemText>
 *             <ComboboxItemIndicator />
 *           </ComboboxItem>
 *         )}
 *       </For>
 *     </ComboboxContent>
 *   </Combobox>
 */
import {
  Combobox as ComboboxPrimitive,
  type ComboboxOpenChangeDetails,
} from "@ark-ui/solid/combobox";
import CheckIcon from "lucide-solid/icons/check";
import ChevronsUpDownIcon from "lucide-solid/icons/chevrons-up-down";
import XIcon from "lucide-solid/icons/x";
import { type ComponentProps, mergeProps, splitProps } from "solid-js";
import { Portal } from "solid-js/web";

import { cn } from "@/lib/utils";

function Combobox<T>(props: ComponentProps<typeof ComboboxPrimitive.Root<T>>) {
  // Open the popup on click by default (Ark defaults this to false); still
  // overridable per-instance via `openOnClick={false}`.
  const merged = mergeProps({ openOnClick: true }, props);
  return <ComboboxPrimitive.Root data-slot="combobox" {...merged} />;
}

/** Pair with `useCombobox()` — pass options (incl. openOnClick) to the hook. */
function ComboboxRootProvider<T>(
  props: ComponentProps<typeof ComboboxPrimitive.RootProvider<T>>,
) {
  return <ComboboxPrimitive.RootProvider data-slot="combobox" {...props} />;
}

// Clears the search query when the popup is opened by a click (not while
// typing), so reopening shows the whole collection instead of just the
// last-selected item — whose label the input still holds, keeping the
// collection filtered down to it. Clears the QUERY only, never the items: what
// lives in the collection (static, mutated, backend-loaded, async) stays the
// consumer's concern. Wire as `onOpenChange={resetFilterOnOpen(() => filter(""))}`.
function resetFilterOnOpen(clearQuery: () => void) {
  return (e: ComboboxOpenChangeDetails) => {
    if (e.reason === "input-click" || e.reason === "trigger-click") clearQuery();
  };
}

// Unstyled — re-exported so consumers can read combobox state (selected items,
// input value, etc.) without reaching into @ark-ui directly.
const ComboboxContext = ComboboxPrimitive.Context;

function ComboboxLabel(props: ComponentProps<typeof ComboboxPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.Label
      data-slot="combobox-label"
      class={cn("mb-1.5 block text-sm font-medium", local.class)}
      {...rest}
    />
  );
}

function ComboboxControl(props: ComponentProps<typeof ComboboxPrimitive.Control>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.Control
      data-slot="combobox-control"
      class={cn(
        "flex h-9 w-full items-center rounded-lg border border-border bg-popover px-3 text-sm ring-offset-background focus-within:ring-2 focus-within:ring-ring",
        local.class,
      )}
      {...rest}
    />
  );
}

function ComboboxInput(props: ComponentProps<typeof ComboboxPrimitive.Input>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-input"
      class={cn(
        "flex-1 bg-transparent outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        local.class,
      )}
      {...rest}
    />
  );
}

function ComboboxTrigger(props: ComponentProps<typeof ComboboxPrimitive.Trigger>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      class={cn(
        "-mr-1 flex shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? <ChevronsUpDownIcon class="size-4" />}
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClearTrigger(
  props: ComponentProps<typeof ComboboxPrimitive.ClearTrigger>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ComboboxPrimitive.ClearTrigger
      data-slot="combobox-clear-trigger"
      class={cn(
        "flex shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
        local.class,
      )}
      {...rest}
    >
      {local.children ?? <XIcon class="size-3.5" />}
    </ComboboxPrimitive.ClearTrigger>
  );
}

function ComboboxContent(props: ComponentProps<typeof ComboboxPrimitive.Content>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <Portal>
      <ComboboxPrimitive.Positioner class="z-50 w-(--reference-width)">
        <ComboboxPrimitive.Content
          data-slot="combobox-content"
          class={cn(
            "max-h-(--available-height) overflow-y-auto rounded-lg border border-border bg-popover p-1 text-sm shadow-md outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            local.class,
          )}
          {...rest}
        />
      </ComboboxPrimitive.Positioner>
    </Portal>
  );
}

// Ark's Empty renders its children ONLY when the collection is empty — so it
// must be the real primitive, not a plain <div> (which would always show).
function ComboboxEmpty(props: ComponentProps<typeof ComboboxPrimitive.Empty>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      class={cn("py-6 text-center text-sm text-muted-foreground", local.class)}
      {...rest}
    />
  );
}

// Optional scroll container for the items; pairs with Empty for large lists.
function ComboboxList(props: ComponentProps<typeof ComboboxPrimitive.List>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.List data-slot="combobox-list" class={cn(local.class)} {...rest} />
  );
}

function ComboboxItemGroup(props: ComponentProps<typeof ComboboxPrimitive.ItemGroup>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.ItemGroup
      data-slot="combobox-item-group"
      class={cn("", local.class)}
      {...rest}
    />
  );
}

function ComboboxItemGroupLabel(
  props: ComponentProps<typeof ComboboxPrimitive.ItemGroupLabel>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.ItemGroupLabel
      data-slot="combobox-item-group-label"
      class={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", local.class)}
      {...rest}
    />
  );
}

function ComboboxItem(props: ComponentProps<typeof ComboboxPrimitive.Item>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      class={cn(
        "relative flex cursor-default items-center rounded-md px-2 py-1.5 outline-none select-none data-highlighted:bg-muted data-disabled:pointer-events-none data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    >
      {local.children}
    </ComboboxPrimitive.Item>
  );
}

function ComboboxItemText(props: ComponentProps<typeof ComboboxPrimitive.ItemText>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ComboboxPrimitive.ItemText
      data-slot="combobox-item-text"
      class={cn("flex-1", local.class)}
      {...rest}
    />
  );
}

function ComboboxItemIndicator(
  props: ComponentProps<typeof ComboboxPrimitive.ItemIndicator>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ComboboxPrimitive.ItemIndicator
      data-slot="combobox-item-indicator"
      class={cn("ml-auto flex items-center", local.class)}
      {...rest}
    >
      {local.children ?? <CheckIcon class="size-3.5 text-muted-foreground" />}
    </ComboboxPrimitive.ItemIndicator>
  );
}

export {
  Combobox,
  ComboboxRootProvider,
  resetFilterOnOpen,
  ComboboxContext,
  ComboboxLabel,
  ComboboxControl,
  ComboboxInput,
  ComboboxTrigger,
  ComboboxClearTrigger,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItemGroup,
  ComboboxItemGroupLabel,
  ComboboxItem,
  ComboboxItemText,
  ComboboxItemIndicator,
};
// Ark data helpers, re-exported so consumers can build collections/filters
// without importing from @ark-ui directly.
export {
  createListCollection,
  useListCollection,
  useCombobox,
  useComboboxContext,
} from "@ark-ui/solid/combobox";
export { useFilter } from "@ark-ui/solid/locale";
export { useAsyncList } from "@ark-ui/solid/collection";
