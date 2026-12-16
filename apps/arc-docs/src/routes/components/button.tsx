import { createFileRoute } from "@tanstack/solid-router";
import PlusIcon from "lucide-solid/icons/plus";
import RefreshCwIcon from "lucide-solid/icons/refresh-cw";
import TrashIcon from "lucide-solid/icons/trash";
import { createSignal } from "solid-js";

import { Button } from "@/components/ui/button";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/button")({
  component: RouteComponent,
});

function RouteComponent() {
  const [loading, setLoading] = createSignal(false);

  function simulateLoad() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  }

  return (
    <PreviewPage name="button">
      <Example class="flex flex-wrap items-center gap-2" title="Variants">
        <Button variant="default">Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="brand">Brand</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Sizes">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Icon sizes">
        <Button size="icon-xs" variant="outline">
          <PlusIcon />
        </Button>
        <Button size="icon-sm" variant="outline">
          <PlusIcon />
        </Button>
        <Button size="icon" variant="outline">
          <PlusIcon />
        </Button>
        <Button size="icon-lg" variant="outline">
          <PlusIcon />
        </Button>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="With icon">
        <Button>
          <PlusIcon />
          Add monitor
        </Button>
        <Button variant="outline">
          <RefreshCwIcon />
          Refresh
        </Button>
        <Button variant="destructive">
          <TrashIcon />
          Delete
        </Button>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Loading states">
        <Button loading>Save</Button>
        <Button loading loadingText="Saving…">
          Save
        </Button>
        <Button loading spinnerPlacement="end" loadingText="Saving…">
          Save
        </Button>
        <Button loading={loading()} onClick={simulateLoad} variant="brand">
          {loading() ? "Checking…" : "Run check"}
        </Button>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="Disabled">
        <Button disabled>Default</Button>
        <Button disabled variant="outline">
          Outline
        </Button>
      </Example>

      <Example class="flex flex-wrap items-center gap-2" title="As link">
        <Button
          asChild={(p) => (
            <a href="#somewhere" {...p()}>
              Go somewhere
            </a>
          )}
          variant="ghost"
        />
      </Example>
    </PreviewPage>
  );
}
