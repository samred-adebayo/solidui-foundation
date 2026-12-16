import { createFileRoute, Link } from "@tanstack/solid-router";
import { For } from "solid-js";

import { formExamples } from "../forms";

export const Route = createFileRoute("/components/forms/")({
  component: FormsIndex,
});

function FormsIndex() {
  return (
    <ul class="grid sm:grid-cols-2 xl:grid-cols-3">
      <For each={formExamples}>
        {(example) => (
          <li class="border-r border-b border-dashed border-border">
            <Link
              to={example.to}
              class="block px-4 py-5 font-medium transition-colors hover:bg-muted/50 sm:px-8"
            >
              {example.label}
            </Link>
          </li>
        )}
      </For>
    </ul>
  );
}
