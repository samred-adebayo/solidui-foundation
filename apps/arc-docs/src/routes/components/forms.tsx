import { createFileRoute, Link, Outlet } from "@tanstack/solid-router";
import { For } from "solid-js";

export const Route = createFileRoute("/components/forms")({
  component: FormsLayout,
});

export const formExamples = [
  { to: "/components/forms/basic", label: "Basic" },
  { to: "/components/forms/validation-timing", label: "Validation timing" },
  { to: "/components/forms/custom-controls", label: "Custom controls" },
  { to: "/components/forms/select", label: "Select" },
  { to: "/components/forms/date-picker", label: "Date picker" },
  { to: "/components/forms/tags-input", label: "Tags input" },
  { to: "/components/forms/array-fields", label: "Array fields" },
  { to: "/components/forms/async-validation", label: "Async validation" },
  { to: "/components/forms/slider", label: "Slider" },
  { to: "/components/forms/file-upload", label: "File upload" },
] as const;

function FormsLayout() {
  return (
    <div>
      <header class="border-b border-dashed border-border px-4 pt-10 sm:px-8 lg:pt-12">
        <h1 class="text-4xl font-semibold tracking-[-0.03em]">Forms</h1>
        <p class="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">
          Ten working forms that wire the components to TanStack Form and Zod, from a
          basic form to async validation and file upload.
        </p>
        <nav class="mt-6 -mb-px flex gap-5 overflow-x-auto" aria-label="Form examples">
          <For each={formExamples}>
            {(example) => (
              <Link
                to={example.to}
                class="shrink-0 border-b-2 border-transparent pb-2.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground"
              >
                {example.label}
              </Link>
            )}
          </For>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
