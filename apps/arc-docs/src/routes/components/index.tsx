import { createFileRoute } from "@tanstack/solid-router";
import SearchIcon from "lucide-solid/icons/search";
import { createMemo, createSignal, For, Show } from "solid-js";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ComponentTile, TileGrid } from "@/docs/component-tile";
import { catalog, catalogByCategory, catalogInOrder } from "@/docs/registry";

export const Route = createFileRoute("/components/")({
  component: ComponentsIndex,
});

function ComponentsIndex() {
  const [query, setQuery] = createSignal("");
  const [category, setCategory] = createSignal("all");

  const shown = createMemo(() => {
    const q = query().trim().toLowerCase();
    return catalogInOrder.filter(
      (item) =>
        (category() === "all" || item.category === category()) &&
        (!q ||
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)),
    );
  });
  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  return (
    <div>
      <header class="px-4 py-10 sm:px-8 lg:py-12">
        <h1 class="text-4xl font-semibold tracking-[-0.03em]">Components</h1>
        <p class="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">
          {catalog.length} components on Ark UI. Each has a page with live examples and
          their code, the command that installs it, and its source.
        </p>
        <div class="mt-8 flex flex-col gap-3 xl:flex-row xl:items-center">
          <InputGroup class="divide-x-0 xl:w-64">
            <InputGroupAddon class="pr-0">
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              placeholder="Find a component"
              aria-label="Find a component"
              value={query()}
              onInput={(e) => setQuery(e.currentTarget.value)}
            />
          </InputGroup>
          <ToggleGroup
            size="sm"
            aria-label="Category"
            class="flex-wrap"
            value={[category()]}
            // Pressing the current category again would leave none chosen.
            onValueChange={(e) => setCategory(e.value[0] ?? "all")}
          >
            <ToggleGroupItem value="all">All</ToggleGroupItem>
            <For each={catalogByCategory}>
              {(group) => (
                <ToggleGroupItem value={group.category}>
                  {group.label}
                  <span class="font-normal text-muted-foreground tabular-nums">
                    {group.items.length}
                  </span>
                </ToggleGroupItem>
              )}
            </For>
          </ToggleGroup>
        </div>
      </header>

      <div class="border-t border-dashed border-border">
        <Show
          when={shown().length > 0}
          fallback={
            <Empty>
              <EmptyHeader>
                <EmptyTitle>No component matches</EmptyTitle>
                <EmptyDescription>
                  Nothing here is called "{query().trim()}". Try a shorter word or another
                  category.
                </EmptyDescription>
              </EmptyHeader>
              <Button variant="outline" onClick={reset}>
                Show all components
              </Button>
            </Empty>
          }
        >
          <TileGrid class="grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            <For each={shown()}>{(item) => <ComponentTile item={item} />}</For>
          </TileGrid>
        </Show>
      </div>
    </div>
  );
}
