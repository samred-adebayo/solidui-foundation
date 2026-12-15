import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, Index } from "solid-js";

import {
  createListCollection,
  Listbox,
  ListboxContent,
  ListboxItem,
  ListboxLabel,
} from "@/components/ui/listbox";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/listbox")({
  component: RouteComponent,
});

const countries = createListCollection({
  items: [
    { label: "United States", value: "us" },
    { label: "United Kingdom", value: "uk" },
    { label: "Canada", value: "ca" },
    { label: "Australia", value: "au" },
    { label: "Germany", value: "de" },
    { label: "France", value: "fr" },
    { label: "Japan", value: "jp", disabled: true },
  ],
});

function RouteComponent() {
  const [selected, setSelected] = createSignal<string[]>(["ca"]);
  return (
    <PreviewPage name="listbox">
      <Example title="Single" class="w-full max-w-xs">
        <Listbox collection={countries} defaultValue={["uk"]}>
          <ListboxLabel>Country</ListboxLabel>
          <ListboxContent>
            <Index each={countries.items}>
              {(item) => <ListboxItem item={item()}>{item().label}</ListboxItem>}
            </Index>
          </ListboxContent>
        </Listbox>
      </Example>

      <Example
        title="Multiple"
        description={`Selected: ${selected().join(", ") || "none"}`}
        class="w-full max-w-xs"
      >
        <Listbox
          collection={countries}
          selectionMode="multiple"
          value={selected()}
          onValueChange={(e) => setSelected(e.value)}
        >
          <ListboxLabel>Shipping to</ListboxLabel>
          <ListboxContent>
            <Index each={countries.items}>
              {(item) => <ListboxItem item={item()}>{item().label}</ListboxItem>}
            </Index>
          </ListboxContent>
        </Listbox>
      </Example>
    </PreviewPage>
  );
}
