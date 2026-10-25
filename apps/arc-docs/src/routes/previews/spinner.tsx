import { createFileRoute } from "@tanstack/solid-router";

import { Spinner } from "@/components/ui/spinner";
import { PreviewPage } from "@/docs/preview";

export const Route = createFileRoute("/previews/spinner")({
  component: RouteComponent,
});

function Section(props: { title: string; children: any }) {
  return (
    <div class="flex flex-col gap-3">
      <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {props.title}
      </p>
      <div class="flex flex-wrap items-center gap-4">{props.children}</div>
    </div>
  );
}

function RouteComponent() {
  return (
    <PreviewPage name="spinner">
      <Section title="Sizes">
        <Spinner class="size-4" />
        <Spinner class="size-5" />
        <Spinner class="size-6" />
        <Spinner class="size-8" />
      </Section>

      <Section title="Colours">
        <Spinner class="size-5 text-foreground" />
        <Spinner class="size-5 text-brand" />
        <Spinner class="size-5 text-destructive" />
        <Spinner class="size-5 text-success" />
      </Section>
    </PreviewPage>
  );
}
