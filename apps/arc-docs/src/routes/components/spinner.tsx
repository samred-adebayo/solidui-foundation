import { createFileRoute } from "@tanstack/solid-router";

import { Spinner } from "@/components/ui/spinner";
import { Example, PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/components/spinner")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <PreviewPage name="spinner">
      <Example class="flex flex-wrap items-center gap-4" title="Sizes">
        <Spinner class="size-4" />
        <Spinner class="size-5" />
        <Spinner class="size-6" />
        <Spinner class="size-8" />
      </Example>

      <Example class="flex flex-wrap items-center gap-4" title="Colours">
        <Spinner class="size-5 text-foreground" />
        <Spinner class="size-5 text-brand" />
        <Spinner class="size-5 text-destructive" />
        <Spinner class="size-5 text-success" />
      </Example>
    </PreviewPage>
  );
}
