import { createListCollection } from "@ark-ui/solid/collection";
import { createFileRoute } from "@tanstack/solid-router";
import { For, Index } from "solid-js";

import {
  Select,
  SelectTrigger,
  SelectValueText,
  SelectContent,
  SelectItem,
  SelectLabel,
  SelectControl,
  SelectItemGroup,
  SelectItemGroupLabel,
  SelectEmpty,
} from "@/components/ui/select";
import { SelectSeparator } from "@/components/ui/select/select";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/select")({
  component: RouteComponent,
});

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
  ],
});

const intervals = createListCollection({
  items: [
    { label: "Every 30 seconds", value: "30s" },
    { label: "Every 1 minute", value: "1m" },
    { label: "Every 5 minutes", value: "5m" },
    { label: "Every 15 minutes", value: "15m" },
  ],
});

const grouped = createListCollection({
  items: [
    { label: "SolidJS", value: "solid", group: "Reactive" },
    { label: "Vue", value: "vue", group: "Reactive" },
    { label: "React", value: "react", group: "Virtual DOM" },
    { label: "Preact", value: "preact", group: "Virtual DOM" },
  ],
});

function RouteComponent() {
  return (
    <PreviewPage name="select">
      <Example class="flex w-full max-w-sm flex-col gap-4" title="Basic">
        <Select collection={frameworks}>
          <SelectLabel>Framework</SelectLabel>
          <SelectControl>
            <SelectTrigger>
              <SelectValueText placeholder="Pick one" />
            </SelectTrigger>
          </SelectControl>
          <SelectContent>
            <Index each={frameworks.items}>
              {(item) => <SelectItem item={item()}>{item().label}</SelectItem>}
            </Index>
          </SelectContent>
        </Select>
      </Example>

      <Example class="flex w-full max-w-sm flex-col gap-4" title="Object items">
        <Select collection={intervals}>
          <SelectLabel>Check interval</SelectLabel>
          <SelectControl>
            <SelectTrigger>
              <SelectValueText placeholder="Select interval" />
            </SelectTrigger>
          </SelectControl>
          <SelectContent>
            <Index each={intervals.items}>
              {(item) => <SelectItem item={item()}>{item().label}</SelectItem>}
            </Index>
          </SelectContent>
        </Select>
      </Example>

      <Example class="flex w-full max-w-sm flex-col gap-4" title="No clear button">
        <Select collection={frameworks}>
          <SelectLabel>Framework</SelectLabel>
          <SelectControl clearTrigger={false}>
            <SelectTrigger>
              <SelectValueText placeholder="Pick one" />
            </SelectTrigger>
          </SelectControl>
          <SelectContent>
            <Index each={frameworks.items}>
              {(item) => <SelectItem item={item()}>{item().label}</SelectItem>}
            </Index>
          </SelectContent>
        </Select>
      </Example>

      <Example class="flex w-full max-w-sm flex-col gap-4" title="With empty state">
        <Select collection={createListCollection({ items: [] })}>
          <SelectLabel>Framework</SelectLabel>
          <SelectControl>
            <SelectTrigger>
              <SelectValueText placeholder="Pick one" />
            </SelectTrigger>
          </SelectControl>
          <SelectContent>
            <SelectEmpty>No frameworks found</SelectEmpty>
          </SelectContent>
        </Select>
      </Example>

      <Example class="flex w-full max-w-sm flex-col gap-4" title="With groups">
        <Select collection={grouped}>
          <SelectLabel>Framework</SelectLabel>
          <SelectControl>
            <SelectTrigger>
              <SelectValueText placeholder="Pick one" />
            </SelectTrigger>
          </SelectControl>
          <SelectContent>
            <SelectItemGroup>
              <SelectItemGroupLabel>Reactive</SelectItemGroupLabel>
              <For each={grouped.items.filter((i) => i.group === "Reactive")}>
                {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
              </For>
            </SelectItemGroup>
            <SelectSeparator />
            <SelectItemGroup>
              <SelectItemGroupLabel>Virtual DOM</SelectItemGroupLabel>
              <For each={grouped.items.filter((i) => i.group === "Virtual DOM")}>
                {(item) => <SelectItem item={item}>{item.label}</SelectItem>}
              </For>
            </SelectItemGroup>
          </SelectContent>
        </Select>
      </Example>

      <Example class="flex w-full max-w-sm flex-col gap-4" title="Multi-select">
        <Select collection={frameworks} multiple>
          <SelectLabel>Frameworks</SelectLabel>
          <SelectControl>
            <SelectTrigger>
              <SelectValueText placeholder="Pick any" />
            </SelectTrigger>
          </SelectControl>
          <SelectContent>
            <Index each={frameworks.items}>
              {(item) => <SelectItem item={item()}>{item().label}</SelectItem>}
            </Index>
          </SelectContent>
        </Select>
      </Example>
    </PreviewPage>
  );
}
