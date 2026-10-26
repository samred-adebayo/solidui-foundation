/**
 * Listbox — an always-visible selectable list with keyboard navigation,
 * typeahead and single/multiple selection (Ark UI listbox).
 *
 * Usage:
 *   const collection = createListCollection({ items: [{ label: "Apple", value: "apple" }, …] });
 *   <Listbox collection={collection}>
 *     <ListboxLabel>Fruit</ListboxLabel>
 *     <ListboxContent>
 *       <Index each={collection.items}>
 *         {(item) => <ListboxItem item={item()}>{item().label}</ListboxItem>}
 *       </Index>
 *     </ListboxContent>
 *   </Listbox>
 *
 *   <Listbox collection={collection} selectionMode="multiple">…</Listbox>
 */
import { Listbox as ListboxPrimitive } from "@ark-ui/solid/listbox";
import CheckIcon from "lucide-solid/icons/check";
import { type ComponentProps, splitProps } from "solid-js";

import { cn } from "@/lib/utils";

const rootClass = "flex w-full flex-col gap-1.5";

function Listbox<T>(props: ComponentProps<typeof ListboxPrimitive.Root<T>>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.Root
      data-slot="listbox"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

/** Pair with `useListbox()` to drive it from outside. */
function ListboxRootProvider<T>(
  props: ComponentProps<typeof ListboxPrimitive.RootProvider<T>>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.RootProvider
      data-slot="listbox"
      class={cn(rootClass, local.class)}
      {...rest}
    />
  );
}

function ListboxLabel(props: ComponentProps<typeof ListboxPrimitive.Label>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.Label
      data-slot="listbox-label"
      class={cn("text-sm leading-none font-medium select-none", local.class)}
      {...rest}
    />
  );
}

function ListboxInput(props: ComponentProps<typeof ListboxPrimitive.Input>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.Input
      data-slot="listbox-input"
      class={cn(
        "flex h-8 w-full rounded-md border border-border bg-popover px-2.5 text-sm outline-none",
        "placeholder:text-muted-foreground",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20",
        local.class,
      )}
      {...rest}
    />
  );
}

function ListboxContent(props: ComponentProps<typeof ListboxPrimitive.Content>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.Content
      data-slot="listbox-content"
      class={cn(
        "flex max-h-72 flex-col overflow-y-auto rounded-md border border-border bg-popover p-1 text-sm outline-none",
        "focus-visible:ring-3 focus-visible:ring-ring/20",
        "data-[orientation=horizontal]:max-h-none data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:overflow-x-auto",
        local.class,
      )}
      {...rest}
    />
  );
}

function ListboxItem(props: ComponentProps<typeof ListboxPrimitive.Item>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ListboxPrimitive.Item
      data-slot="listbox-item"
      class={cn(
        "relative flex cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 outline-none select-none",
        "transition-colors data-highlighted:bg-muted",
        "data-[state=checked]:font-medium",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        local.class,
      )}
      {...rest}
    >
      <ListboxPrimitive.ItemText data-slot="listbox-item-text" class="truncate">
        {local.children}
      </ListboxPrimitive.ItemText>
      <ListboxItemIndicator />
    </ListboxPrimitive.Item>
  );
}

function ListboxItemIndicator(
  props: ComponentProps<typeof ListboxPrimitive.ItemIndicator>,
) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ListboxPrimitive.ItemIndicator
      data-slot="listbox-item-indicator"
      class={cn("flex size-4 items-center justify-center", local.class)}
      {...rest}
    >
      {local.children ?? <CheckIcon class="size-3.5" />}
    </ListboxPrimitive.ItemIndicator>
  );
}

function ListboxItemGroup(props: ComponentProps<typeof ListboxPrimitive.ItemGroup>) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.ItemGroup
      data-slot="listbox-item-group"
      class={cn("flex flex-col not-first:mt-1", local.class)}
      {...rest}
    />
  );
}

function ListboxItemGroupLabel(
  props: ComponentProps<typeof ListboxPrimitive.ItemGroupLabel>,
) {
  const [local, rest] = splitProps(props, ["class"]);
  return (
    <ListboxPrimitive.ItemGroupLabel
      data-slot="listbox-item-group-label"
      class={cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", local.class)}
      {...rest}
    />
  );
}

function ListboxEmpty(props: ComponentProps<typeof ListboxPrimitive.Empty>) {
  const [local, rest] = splitProps(props, ["class", "children"]);
  return (
    <ListboxPrimitive.Empty
      data-slot="listbox-empty"
      class={cn("p-2 text-center text-sm text-muted-foreground", local.class)}
      {...rest}
    >
      {local.children ?? "No results"}
    </ListboxPrimitive.Empty>
  );
}

const ListboxItemText = ListboxPrimitive.ItemText;
const ListboxValueText = ListboxPrimitive.ValueText;
const ListboxItemContext = ListboxPrimitive.ItemContext;
const ListboxContext = ListboxPrimitive.Context;

export {
  Listbox,
  ListboxRootProvider,
  ListboxLabel,
  ListboxInput,
  ListboxContent,
  ListboxItem,
  ListboxItemText,
  ListboxItemIndicator,
  ListboxItemGroup,
  ListboxItemGroupLabel,
  ListboxEmpty,
  ListboxValueText,
  ListboxItemContext,
  ListboxContext,
};
export {
  createListCollection,
  useListbox,
  useListboxContext,
} from "@ark-ui/solid/listbox";
